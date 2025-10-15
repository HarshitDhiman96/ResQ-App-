import { SignupForm } from "@/components/auth/signup-form";
import { ThemeProvider } from "@/components/theme-provider";

export default function SignupPage() {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
      <SignupForm />
    </ThemeProvider>
  );
}