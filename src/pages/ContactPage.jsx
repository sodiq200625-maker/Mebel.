export default function ContactPage({ navigateToView, showToast }) {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
      <nav className="text-xs text-charcoal-muted mb-6 flex items-center gap-2">
        <button onClick={() => navigateToView('home')} className="hover:underline">
          Home
        </button>
        <span>/</span>
        <span className="text-charcoal font-medium">Contact Us</span>
      </nav>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div>
          <span className="text-xs font-semibold text-terracotta uppercase tracking-wider">
            Get in Touch
          </span>
          <h1 className="font-serif text-3xl font-medium mt-1 mb-4">
            We are here to assist your sanctuary
          </h1>
          <p className="text-xs text-charcoal-muted leading-relaxed mb-6">
            Have questions regarding dimensions, fabric swatches, or custom interior advice? Send us
            a message or pop into our physical studio.
          </p>

          <div className="space-y-4 text-xs">
            <div>
              <strong className="block font-semibold text-charcoal">
                MEBEL Studio & Showroom:
              </strong>
              <span className="text-charcoal-muted">Ulitsa Arbat 24, Moscow, Russia</span>
            </div>
            <div>
              <strong className="block font-semibold text-charcoal">Concierge Email:</strong>
              <span className="text-charcoal-muted">hello@mebel.ru</span>
            </div>
            <div>
              <strong className="block font-semibold text-charcoal">Customer Care Hours:</strong>
              <span className="text-charcoal-muted">Mon–Sat: 10:00 - 19:00 MSK</span>
            </div>
            <p className="text-[11px] text-charcoal-light italic pt-2">
              Demo contact details: replace with your real address and email before launch.
            </p>
          </div>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            showToast('Thank you! Your message has been sent to our concierge.');
            e.target.reset();
          }}
          className="bg-sand p-6 rounded-2xl border border-taupe space-y-4"
        >
          <h3 className="font-serif text-lg font-medium">Send a Message</h3>
          <div>
            <label className="block text-xs font-medium text-charcoal-muted mb-1">Your Name</label>
            <input
              type="text"
              required
              className="w-full bg-cream border border-taupe rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-terracotta"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-charcoal-muted mb-1">
              Email Address
            </label>
            <input
              type="email"
              required
              className="w-full bg-cream border border-taupe rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-terracotta"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-charcoal-muted mb-1">Message</label>
            <textarea
              rows="4"
              required
              className="w-full bg-cream border border-taupe rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-terracotta resize-none"
            ></textarea>
          </div>
          <button
            type="submit"
            className="w-full py-3 rounded-full bg-terracotta text-white text-xs font-semibold hover:bg-terracotta-hover transition-colors"
          >
            Send Enquiry
          </button>
        </form>
      </div>
    </div>
  );
}
