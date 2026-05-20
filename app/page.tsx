export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";
  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-20">
        <div className="inline-block bg-[#58a6ff]/10 text-[#58a6ff] text-sm font-medium px-3 py-1 rounded-full mb-6">
          For Remote Teams on Discord
        </div>
        <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
          Track Voice Channel Attendance<br />
          <span className="text-[#58a6ff]">Without the Guesswork</span>
        </h1>
        <p className="text-[#8b949e] text-lg mb-8 max-w-xl mx-auto">
          Connect your Discord server and instantly monitor who joins voice channels, how long they stay, and generate attendance reports your team actually needs.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors text-lg"
        >
          Start Tracking — $15/mo
        </a>
        <p className="text-[#8b949e] text-sm mt-3">Cancel anytime. No credit card required to try.</p>
        <div className="mt-12 grid grid-cols-3 gap-6 text-center">
          <div className="bg-[#161b22] rounded-xl p-5 border border-[#30363d]">
            <div className="text-2xl font-bold text-[#58a6ff]">Real-time</div>
            <div className="text-[#8b949e] text-sm mt-1">Join &amp; leave tracking</div>
          </div>
          <div className="bg-[#161b22] rounded-xl p-5 border border-[#30363d]">
            <div className="text-2xl font-bold text-[#58a6ff]">Auto</div>
            <div className="text-[#8b949e] text-sm mt-1">Weekly reports</div>
          </div>
          <div className="bg-[#161b22] rounded-xl p-5 border border-[#30363d]">
            <div className="text-2xl font-bold text-[#58a6ff]">All</div>
            <div className="text-[#8b949e] text-sm mt-1">Channels covered</div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff]/40 rounded-2xl p-8 max-w-sm mx-auto text-center shadow-lg shadow-[#58a6ff]/5">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-wider mb-2">Pro Plan</div>
          <div className="text-5xl font-bold text-white mb-1">$15</div>
          <div className="text-[#8b949e] mb-6">per month</div>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited voice channel tracking",
              "Real-time join/leave webhooks",
              "Daily & weekly attendance reports",
              "Engagement metrics dashboard",
              "Export to CSV",
              "Up to 5 Discord servers"
            ].map((f) => (
              <li key={f} className="flex items-center gap-3 text-[#c9d1d9]">
                <span className="text-[#58a6ff] font-bold">✓</span> {f}
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg transition-colors"
          >
            Get Started Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">How does it connect to Discord?</h3>
            <p className="text-[#8b949e] text-sm">You invite our Discord bot to your server. It listens to voice state events via the Discord Gateway API and sends data to your dashboard in real-time — no polling, no delays.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">What data is stored?</h3>
            <p className="text-[#8b949e] text-sm">We store join/leave timestamps, channel names, and Discord user IDs. No message content is ever read or stored. Data is retained for 90 days.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">Can I export attendance reports?</h3>
            <p className="text-[#8b949e] text-sm">Yes. Export any date range as a CSV file directly from the dashboard. Perfect for sharing with stakeholders or importing into spreadsheets.</p>
          </div>
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-sm">
        &copy; {new Date().getFullYear()} Discord Voice Attendance Tracker. All rights reserved.
      </footer>
    </main>
  );
}
