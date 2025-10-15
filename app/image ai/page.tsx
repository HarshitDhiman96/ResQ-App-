"use client";

import React, { useState, useRef } from "react";

type AnalysisResult = {
  summary?: string;
  labels?: Array<{ name: string; confidence?: number }>;
  text?: string;
  metadata?: Record<string, any>;
};

export default function Page() {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const API_URL = process.env.NEXT_PUBLIC_AI_API_URL || "";
  const API_KEY = process.env.NEXT_PUBLIC_AI_API_KEY || "";

  const handleFileChange = (f?: File) => {
    setError(null);
    setResult(null);
    const chosen = f ?? (inputRef.current?.files ? inputRef.current.files[0] : null);
    if (!chosen) return;
    setFile(chosen);
    const url = URL.createObjectURL(chosen);
    setPreviewUrl(url);
  };

  const reset = () => {
    setFile(null);
    setPreviewUrl(null);
    setResult(null);
    setError(null);
    if (inputRef.current) inputRef.current.value = "";
  };

  const analyzeImage = async () => {
    if (!file) return setError("Please upload an image first.");
    if (!API_URL) return setError("API URL not configured. Set NEXT_PUBLIC_AI_API_URL in .env.local");
    if (!API_KEY) return setError("API key not configured. Set NEXT_PUBLIC_AI_API_KEY in .env.local");

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const fd = new FormData();
      fd.append("image", file);

      const res = await fetch(API_URL, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${API_KEY}`,
        },
        body: fd,
      });

      if (!res.ok) {
        const text = await res.text();
        throw new Error(`API error ${res.status}: ${text}`);
      }

      const data = await res.json();

      const parsed: AnalysisResult = {
        summary: data.summary ?? data.description ?? data.caption ?? undefined,
        labels: data.labels ?? data.objects ?? data.predictions ?? undefined,
        text: data.text ?? data.ocr ?? undefined,
        metadata: data.metadata ?? data ?? undefined,
      };

      setResult(parsed);
    } catch (err: any) {
      console.error(err);
      setError(err?.message ?? "Unknown error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-start justify-center p-6 bg-gray-50">
      <div className="w-full max-w-3xl bg-white shadow-lg rounded-2xl p-6">
        <h1 className="text-2xl font-semibold mb-4">AI Image Analyzer</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="col-span-2">
            <label className="block mb-2 text-sm">Upload image</label>
            <div className="border-2 border-dashed rounded-lg p-4">
              <input
                ref={inputRef}
                type="file"
                accept="image/*"
                onChange={(e) => handleFileChange(e.target.files ? e.target.files[0] : undefined)}
                className="mb-3"
              />

              <div className="flex gap-2">
                <button
                  onClick={analyzeImage}
                  disabled={loading || !file}
                  className="px-4 py-2 rounded-lg shadow-sm hover:opacity-95 bg-blue-600 text-white disabled:opacity-50"
                >
                  {loading ? "Analyzing..." : "Analyze Image"}
                </button>

                <button onClick={reset} className="px-4 py-2 rounded-lg border hover:bg-gray-50">
                  Reset
                </button>

                <button
                  onClick={() => inputRef.current?.click()}
                  className="px-4 py-2 rounded-lg border hover:bg-gray-50"
                >
                  Choose another
                </button>
              </div>

              {error && <p className="text-sm text-red-600 mt-3">Error: {error}</p>}
            </div>

            <div className="mt-4">
              <label className="block mb-2 text-sm">Analysis result</label>
              <div className="min-h-[120px] border rounded-lg p-3 bg-gray-50">
                {loading && <p>Waiting for response...</p>}
                {!loading && !result && <p className="text-sm text-gray-500">No result yet. Upload and click Analyze.</p>}

                {result && (
                  <div>
                    {result.summary && <p className="mb-2 font-medium">Summary: {result.summary}</p>}

                    {result.labels && (
                      <div className="mb-2">
                        <p className="font-medium">Labels / Objects:</p>
                        <ul className="list-disc pl-6">
                          {result.labels.map((l, i) => (
                            <li key={i}>
                              {typeof l === "string" ? l : `${l.name}${l.confidence ? ` — ${Math.round((l.confidence as number) * 100)}%` : ""}`}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {result.text && (
                      <div className="mb-2">
                        <p className="font-medium">Detected text (OCR):</p>
                        <pre className="whitespace-pre-wrap">{result.text}</pre>
                      </div>
                    )}

                    <details className="mt-2">
                      <summary className="cursor-pointer">Raw response (JSON)</summary>
                      <pre className="mt-2 max-h-64 overflow-auto text-xs whitespace-pre-wrap">{JSON.stringify(result.metadata, null, 2)}</pre>
                    </details>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div>
            <label className="block mb-2 text-sm">Preview</label>
            <div className="h-72 w-full rounded-lg border flex items-center justify-center overflow-hidden bg-gray-100">
              {previewUrl ? (
                <img src={previewUrl} alt="preview" className="object-contain w-full h-full" />
              ) : (
                <div className="text-sm text-gray-500">No image selected</div>
              )}
            </div>

            <div className="mt-3 text-xs text-gray-500">
              Tip: If your AI API expects base64 JSON instead of multipart/form-data, convert the file to base64 and send JSON.
            </div>
          </div>
        </div>

        <div className="mt-6 text-sm text-gray-600">
          <strong>Notes:</strong>
          <ul className="list-disc pl-5">
            <li>Keep your API key secret; public builds may expose NEXT_PUBLIC variables. For production, proxy the request through a server-side route to hide the key.</li>
            <li>If your API returns a different shape, adapt the parsing logic around <code>parsed</code> above.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}