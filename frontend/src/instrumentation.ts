// Runs once when the Next.js server instance starts (dev and prod, Node runtime).
// This is the standard, non-Vercel-specific place to validate required env vars.
export function register() {
  if (!process.env.RESEND_API_KEY) {
    console.warn(
      "Missing RESEND_API_KEY — contact form email will not work. Set RESEND_API_KEY in environment variables."
    );
    return;
  }
}