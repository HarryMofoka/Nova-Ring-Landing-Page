import Link from "next/link";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-black text-white px-6 py-28">
      <div className="max-w-2xl mx-auto space-y-6">
        <Link href="/" className="text-xs font-mono uppercase tracking-widest text-silver hover:text-white">
          ← Back to Nova
        </Link>
        <h1 className="text-4xl font-extralight tracking-widest uppercase">Contact Nova</h1>
        <p className="text-sm font-mono text-silver leading-relaxed">
          Questions about Founders Batch 01 reservations, sizing kits, or automotive NFC
          compatibility? Reach our team directly.
        </p>
        <div className="rounded-2xl border border-white/15 bg-white/[0.03] p-6 space-y-3 font-mono text-xs text-silver">
          <p>General &amp; Reservations: concierge@novaring.example</p>
          <p>Press &amp; Partnerships: press@novaring.example</p>
          <p>Studio Hours: Mon–Fri, 09:00–17:00 SAST</p>
        </div>
      </div>
    </main>
  );
}
