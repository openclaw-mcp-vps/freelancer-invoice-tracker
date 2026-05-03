export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#58a6ff]/10 text-[#58a6ff] text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-6 border border-[#58a6ff]/20">
          For Freelancers &amp; Consultants
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Stop Chasing Invoices.<br />
          <span className="text-[#58a6ff]">Automate Your Follow-Ups.</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Track unpaid invoices across all your clients and let automated, professional follow-up emails do the chasing — so you can focus on the work.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors duration-150"
        >
          Start Tracking — $19/mo
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">Cancel anytime. No setup fees.</p>

        <div className="mt-14 grid grid-cols-3 gap-6 text-center">
          <div>
            <div className="text-2xl font-bold text-white">3x</div>
            <div className="text-sm text-[#8b949e] mt-1">Faster payment collection</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-white">100%</div>
            <div className="text-sm text-[#8b949e] mt-1">Automated follow-ups</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-white">∞</div>
            <div className="text-sm text-[#8b949e] mt-1">Clients &amp; invoices</div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <div className="bg-[#161b22] border border-[#30363d] rounded-2xl p-8 text-center">
          <div className="text-sm font-semibold text-[#58a6ff] uppercase tracking-widest mb-2">Pro Plan</div>
          <div className="text-5xl font-bold text-white mb-1">$19</div>
          <div className="text-[#8b949e] mb-6">per month</div>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited clients & invoices",
              "Automated overdue email follow-ups",
              "Customizable escalation rules",
              "Professional email templates",
              "Payment status dashboard",
              "CSV export & reporting"
            ].map((feature) => (
              <li key={feature} className="flex items-center gap-3 text-sm">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg text-base transition-colors duration-150 text-center"
          >
            Get Started Now
          </a>
          <p className="mt-3 text-xs text-[#8b949e]">Secure checkout via Lemon Squeezy</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-10">Frequently Asked Questions</h2>
        <div className="space-y-6">
          <div className="border-b border-[#30363d] pb-6">
            <h3 className="font-semibold text-white mb-2">How do automated follow-ups work?</h3>
            <p className="text-[#8b949e] text-sm">Once you add an invoice, our system monitors its due date. When payment is overdue, it automatically sends professional follow-up emails on a schedule you configure — from gentle reminders to firm escalation notices.</p>
          </div>
          <div className="border-b border-[#30363d] pb-6">
            <h3 className="font-semibold text-white mb-2">Can I customize the email templates?</h3>
            <p className="text-[#8b949e] text-sm">Yes. You can fully customize the tone, content, and timing of each follow-up stage. Set different templates for 7-day, 14-day, and 30-day overdue milestones to match your client relationships.</p>
          </div>
          <div className="pb-6">
            <h3 className="font-semibold text-white mb-2">Is my billing data secure?</h3>
            <p className="text-[#8b949e] text-sm">Absolutely. Payments are processed by Lemon Squeezy, a trusted merchant of record. We never store your card details. Your invoice data is encrypted and stored securely.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#30363d] py-8 text-center text-sm text-[#8b949e]">
        &copy; {new Date().getFullYear()} Invoice Tracker. All rights reserved.
      </footer>
    </main>
  );
}
