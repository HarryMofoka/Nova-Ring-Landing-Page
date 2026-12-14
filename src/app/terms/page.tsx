import Link from "next/link";

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-black text-white px-6 py-28">
      <div className="max-w-2xl mx-auto space-y-6">
        <Link href="/" className="text-xs font-mono uppercase tracking-widest text-silver hover:text-white">
          ← Back to Nova
        </Link>
        <h1 className="text-4xl font-extralight tracking-widest uppercase">Terms of Service</h1>
        <p className="text-sm font-mono text-silver leading-relaxed">
          Reservations submitted on this site hold a non-binding waitlist spot for Founders Batch 01.
          No payment is charged until final sizing confirmation and shipping dispatch.
        </p>
        <p className="text-sm font-mono text-silver leading-relaxed">
          Hardware specifications, NFC partner integrations, and water-resistance ratings are
          subject to final production certification.
        </p>
      </div>
    </main>
  );
}
