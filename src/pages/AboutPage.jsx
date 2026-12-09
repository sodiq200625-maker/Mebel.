export default function AboutPage({ navigateToView }) {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
      <nav className="text-xs text-charcoal-muted mb-6 flex items-center gap-2">
        <button onClick={() => navigateToView('home')} className="hover:underline">
          Home
        </button>
        <span>/</span>
        <span className="text-charcoal font-medium">Our Philosophy</span>
      </nav>

      <span className="text-xs font-semibold text-terracotta uppercase tracking-wider">
        The MEBEL Heritage
      </span>
      <h1 className="font-serif text-3xl sm:text-5xl font-medium mt-2 mb-6">
        Designing Warmth, Stillness & Sanctuary
      </h1>

      <div className="rounded-2xl overflow-hidden mb-8 h-80 shadow-cozy">
        <img
          src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80"
          alt="MEBEL Showroom Aesthetic"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="prose prose-stone max-w-none text-sm text-charcoal-muted leading-relaxed space-y-4">
        <p>
          Founded with a singular vision, <strong>MEBEL</strong> bridges the quiet simplicity of
          Scandinavian living (Hygge) with Japanese reverence for raw natural texture (Wabi-Sabi).
          We believe your home should be a calming sanctuary from the noise of modern life.
        </p>
        <p>
          Every table, lounge chair, and lighting fixture in our showroom begins with ethical
          material selection: FSC-certified solid European white oak, unglazed Kyoto stoneware clay,
          and organic linen textiles.
        </p>
        <p>
          We reject mass manufacturing in favor of slow, durable craftsmanship that gains character
          over decades.
        </p>
      </div>

      <div className="mt-12 p-8 bg-sand rounded-3xl border border-taupe flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <h3 className="font-serif text-xl font-medium">Experience Our Calm Showroom</h3>
          <p className="text-xs text-charcoal-muted mt-1">
            Visit our studio space for personal design consultations & tea.
          </p>
        </div>
        <button
          onClick={() => navigateToView('contact')}
          className="px-6 py-3 rounded-full bg-terracotta text-white text-xs font-semibold whitespace-nowrap"
        >
          Schedule Visit
        </button>
      </div>
    </div>
  );
}
