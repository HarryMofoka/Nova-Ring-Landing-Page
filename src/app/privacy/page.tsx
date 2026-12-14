import Link from "next/link";

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-black text-white px-6 py-28">
      <div className="max-w-2xl mx-auto space-y-6">
        <Link href="/" className="text-xs font-mono uppercase tracking-widest text-silver hover:text-white">
          ← Back to Nova
        </Link>
        <h1 className="text-4xl font-extralight tracking-widest uppercase">Privacy Policy</h1>
        <p className="text-sm font-mono text-silver leading-relaxed">
          Nova collects only the contact details and ring finish/size preferences you explicitly
          submit through the reservation form. We never sell personal data or share biometric
          telemetry with third-party advertisers.
        </p>
        <p className="text-sm font-mono text-silver leading-relaxed">
          To request deletion of a waitlist reservation, email privacy@novaring.example or reach
          out through our Contact page.
        </p>
      </div>
    </main>
  );
}
