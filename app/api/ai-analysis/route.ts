import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { z, ZodError } from "zod";

type RiskLevel = "CRITICAL" | "WARNING" | "OPERATIONAL";

type BaseItem = {
  location?: string;
  type?: string;
  riskLevel: RiskLevel;
  details: string;
};

export interface SafetyAnalysisResult {
  analysisId?: string;
  timestamp?: string;
  overallRiskLevel: RiskLevel;
  criticalIssuesCount: number;
  warningIssuesCount: number;
  complianceScore: number;
  fireExtinguishers: BaseItem[];
  firstAidKits: BaseItem[];
  emergencyExits: BaseItem[];
  emergencyLighting: BaseItem[];
  fireAlarms: BaseItem[];
  sprinklerHoseSystems: BaseItem[];
  safetySignage: BaseItem[];
  recommendations: string[];
  rawGemini?: any;
  validationErrors?: any;
  bestEffort?: boolean;
}

const RiskLevelSchema = z.enum(["CRITICAL", "WARNING", "OPERATIONAL"]);
const BaseItemSchema = z.object({
  location: z.string().optional(),
  type: z.string().optional(),
  riskLevel: RiskLevelSchema,
  details: z.string(),
});

const SafetyAnalysisSchema = z.object({
  overallRiskLevel: RiskLevelSchema,
  criticalIssuesCount: z.number(),
  warningIssuesCount: z.number(),
  complianceScore: z.number(),
  fireExtinguishers: z.array(BaseItemSchema),
  firstAidKits: z.array(BaseItemSchema),
  emergencyExits: z.array(BaseItemSchema),
  emergencyLighting: z.array(BaseItemSchema),
  fireAlarms: z.array(BaseItemSchema),
  sprinklerHoseSystems: z.array(BaseItemSchema),
  safetySignage: z.array(BaseItemSchema),
  recommendations: z.array(z.string()),
});

const GEMINI_API_KEY = process.env.GEMINI_API_KEY || "AIzaSyDuriPBcV3D9IzL2NGhB2nbZfDusUPE36M";
const USE_MOCK = process.env.MOCK_GEMINI === "1";

let genAI: GoogleGenerativeAI | null = null;
if (!USE_MOCK) {
  if (GEMINI_API_KEY) {
    genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
  }
}

function stripCodeFences(text: string): string {
  return text.replace(/```json/gi, "").replace(/```/g, "").trim();
}

function extractBalancedJson(text: string): string | null {
  const start = text.indexOf("{");
  if (start === -1) return null;
  let depth = 0;
  for (let i = start; i < text.length; i++) {
    const ch = text[i];
    if (ch === "{") depth++;
    else if (ch === "}") depth--;
    if (depth === 0) {
      return text.slice(start, i + 1);
    }
  }
  return null;
}

const SAMPLE_GEMINI_RESPONSE = {
  overallRiskLevel: "WARNING",
  criticalIssuesCount: 1,
  warningIssuesCount: 2,
  complianceScore: 72,
  fireExtinguishers: [
    { location: "Loading bay - near rollup door", riskLevel: "CRITICAL", details: "Seal missing; pressure gauge in red." }
  ],
  firstAidKits: [
    { location: "Main corridor", riskLevel: "WARNING", details: "Signage present but kit not inventoried recently." }
  ],
  emergencyExits: [
    { location: "Exit A (north)", riskLevel: "OPERATIONAL", details: "Clear path." }
  ],
  emergencyLighting: [
    { location: "Corridor 1", riskLevel: "WARNING", details: "Battery backup unknown." }
  ],
  fireAlarms: [
    { location: "Warehouse ceiling", riskLevel: "OPERATIONAL", details: "Smoke detectors visible." }
  ],
  sprinklerHoseSystems: [
    { location: "Storage area", riskLevel: "OPERATIONAL", details: "Sprinkler heads visible; maintain 18-inch clearance." }
  ],
  safetySignage: [
    { type: "Exit Sign", riskLevel: "OPERATIONAL", details: "Exit signs present." }
  ],
  recommendations: [
    "Immediate: Replace the missing seal and recharge the extinguisher.",
    "Schedule monthly inventory for first aid kit."
  ]
};

async function sleep(ms: number) {
  return new Promise((res) => setTimeout(res, ms));
}

async function analyzeWithGemini(imageBuffer: Buffer): Promise<any> {
  if (USE_MOCK) {
    console.log("MOCK_GEMINI=1 -> returning sample Gemini response");
    await sleep(100);
    return SAMPLE_GEMINI_RESPONSE;
  }

  if (!genAI) {
    throw new Error("API key missing; genAI client not initialized");
  }

  const model = genAI.getGenerativeModel({ model: "gemini-1.5-pro" });
  const imageBase64 = imageBuffer.toString("base64");

  const prompt = `
You are an expert AI safety auditor analyzing images focusing strictly on safety-related equipment compliance within workplaces and educational institutions.

Analyze the uploaded image and provide a detailed safety assessment in JSON format.

Return ONLY a valid JSON object with this exact structure:

{
  "overallRiskLevel": "CRITICAL" | "WARNING" | "OPERATIONAL",
  "criticalIssuesCount": number,
  "warningIssuesCount": number,
  "complianceScore": number,
  "fireExtinguishers": [{"location": string, "riskLevel": string, "details": string}],
  "firstAidKits": [{"location": string, "riskLevel": string, "details": string}],
  "emergencyExits": [{"location": string, "riskLevel": string, "details": string}],
  "emergencyLighting": [{"location": string, "riskLevel": string, "details": string}],
  "fireAlarms": [{"location": string, "riskLevel": string, "details": string}],
  "sprinklerHoseSystems": [{"location": string, "riskLevel": string, "details": string}],
  "safetySignage": [{"type": string, "riskLevel": string, "details": string}],
  "recommendations": [string]
}

Focus on visible safety equipment and provide specific, actionable recommendations.
`;

  const maxAttempts = 3;
  let attempt = 0;
  let lastError: any = null;

  while (attempt < maxAttempts) {
    attempt++;
    try {
      const result = await model.generateContent([
        prompt,
        {
          inlineData: {
            data: imageBase64,
            mimeType: "image/jpeg"
          }
        }
      ]);

      const response = await result.response;
      let text = (await response.text()).toString().trim();
      text = stripCodeFences(text);

      const jsonStr = extractBalancedJson(text) || text.match(/\{[\s\S]*\}/)?.[0];
      if (!jsonStr) {
        throw new Error("Gemini did not return a JSON object");
      }

      const parsed = JSON.parse(jsonStr);
      return parsed;
    } catch (err: any) {
      lastError = err;
      const message = (err && err.message) ? err.message.toLowerCase() : "";
      console.warn(`Gemini call attempt ${attempt} failed: ${message}`);

      if (attempt < maxAttempts && (message.includes("timeout") || message.includes("429") || message.includes("quota"))) {
        const backoff = 500 * attempt;
        console.log(`Retrying in ${backoff}ms...`);
        await sleep(backoff);
        continue;
      }
      break;
    }
  }

  console.error("Gemini generateContent failed:", lastError);
  throw lastError || new Error("Gemini call failed");
}

function bestEffortMap(data: any, zodError?: any): SafetyAnalysisResult {
  const makeItems = (cand: any): BaseItem[] => {
    if (!cand) return [];
    if (Array.isArray(cand)) {
      return cand.map((it: any) => ({
        location: it.location || it.place || it.where || undefined,
        type: it.type || undefined,
        riskLevel: (it.riskLevel || it.severity || "WARNING") as RiskLevel,
        details: typeof it.details === "string" ? it.details : JSON.stringify(it, null, 2)
      }));
    }
    return [];
  };

  const overallRisk = (data.overallRiskLevel || "WARNING") as RiskLevel;
  const criticalCount = Number(data.criticalIssuesCount ?? 0);
  const warningCount = Number(data.warningIssuesCount ?? 0);
  const compliance = Number(data.complianceScore ?? Math.max(0, 100 - criticalCount * 20 - warningCount * 10));

  const mapped: SafetyAnalysisResult = {
    analysisId: `safety_${Date.now()}`,
    timestamp: new Date().toISOString(),
    overallRiskLevel: overallRisk,
    criticalIssuesCount: criticalCount,
    warningIssuesCount: warningCount,
    complianceScore: compliance,
    fireExtinguishers: makeItems(data.fireExtinguishers ?? []),
    firstAidKits: makeItems(data.firstAidKits ?? []),
    emergencyExits: makeItems(data.emergencyExits ?? []),
    emergencyLighting: makeItems(data.emergencyLighting ?? []),
    fireAlarms: makeItems(data.fireAlarms ?? []),
    sprinklerHoseSystems: makeItems(data.sprinklerHoseSystems ?? []),
    safetySignage: makeItems(data.safetySignage ?? []),
    recommendations: Array.isArray(data.recommendations) ? data.recommendations : [],
    rawGemini: data,
    validationErrors: zodError ? zodError : null,
    bestEffort: true
  };

  return mapped;
}

function convertGeminiToStructured(data: any): SafetyAnalysisResult {
  try {
    const safe = SafetyAnalysisSchema.safeParse(data);
    if (safe.success) {
      const validated = safe.data as SafetyAnalysisResult;
      return {
        ...validated,
        analysisId: `safety_${Date.now()}`,
        timestamp: new Date().toISOString(),
        rawGemini: data,
        bestEffort: false
      };
    } else {
      console.warn("Gemini response failed validation:", safe.error.format());
      return bestEffortMap(data, safe.error.format());
    }
  } catch (err) {
    console.error("convertGeminiToStructured unexpected error:", err);
    return bestEffortMap(data, err instanceof Error ? err.message : String(err));
  }
}

async function analyzeRoomSafetyWithGemini(buffer: Buffer): Promise<SafetyAnalysisResult> {
  const geminiData = await analyzeWithGemini(buffer);
  const result = convertGeminiToStructured(geminiData);
  result.analysisId = result.analysisId ?? `safety_${Date.now()}`;
  result.timestamp = result.timestamp ?? new Date().toISOString();
  return result;
}

export async function POST(req: NextRequest) {
  try {
    if (!GEMINI_API_KEY && !USE_MOCK) {
      return NextResponse.json(
        {
          error: "Gemini API key not configured. Set GEMINI_API_KEY in environment or set MOCK_GEMINI=1 for demo.",
          code: "API_KEY_MISSING"
        },
        { status: 500 }
      );
    }

    const formData = await req.formData();
    const file = formData.get("file") as File | null;

    if (!file || typeof (file as any).arrayBuffer !== "function") {
      return NextResponse.json({ error: "No file uploaded or invalid file", code: "MISSING_FILE" }, { status: 400 });
    }

    const fileType = (file as any).type || "";
    if (!fileType.startsWith("image/")) {
      return NextResponse.json({ error: "Invalid file type. Please upload an image.", code: "INVALID_FILE_TYPE" }, { status: 400 });
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    console.log(`Processing image (size=${buffer.length} bytes) ... useMock=${USE_MOCK}`);

    const analysis = await analyzeRoomSafetyWithGemini(buffer);

    return NextResponse.json({ 
      success: true, 
      analysis, 
      provider: USE_MOCK ? "mock" : "gemini", 
      timestamp: new Date().toISOString() 
    }, { status: 200 });
  } catch (err: any) {
    console.error("Safety Analysis Error:", err);

    let code = "ANALYSIS_ERROR";
    let message = "Safety assessment failed";

    const msg = (err && err.message) ? err.message.toLowerCase() : "";

    if (msg.includes("api key")) {
      code = "API_AUTH_FAILED";
      message = "Gemini API authentication failed. Check your GEMINI_API_KEY";
    } else if (msg.includes("quota") || msg.includes("429")) {
      code = "API_QUOTA_EXCEEDED";
      message = "Gemini API quota exceeded or rate limited.";
    } else if (msg.includes("json") || msg.includes("parse")) {
      code = "INVALID_PROVIDER_RESPONSE";
      message = "Provider returned malformed JSON.";
    } else {
      message = err.message || message;
    }

    return NextResponse.json({ error: message, code }, { status: 500 });
  }
}