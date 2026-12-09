import { CATEGORIES, PRODUCTS } from '../data/catalog.js';
import ProductCard from '../components/ProductCard.jsx';
import TrustSection from '../components/TrustSection.jsx';

export default function HomePage({
  navigateToView,
  wishlist,
  toggleWishlist,
  openProductDetail,
  addToCart,
}) {
  return (
    <div>
      {/* HERO SECTION */}
      <section className="relative max-w-6xl mx-auto my-6 px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden shadow-cozy min-h-[480px] sm:min-h-[580px] flex items-center">
          <img
            src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=80"
            alt="Cozy Scandinavian Room"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-cream/90 via-cream/60 to-transparent sm:w-2/3"></div>

          <div className="relative z-10 p-8 sm:p-14 max-w-xl">
            <span className="text-xs uppercase tracking-widest font-semibold text-terracotta mb-2 block">
              Quiet Luxury & Japandi Craft
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl font-medium tracking-tight leading-tight text-charcoal mb-4">
              Crafting Sanctuaries of Calm & Warmth
            </h1>
            <p className="text-sm sm:text-base text-charcoal-muted leading-relaxed mb-8">
              Thoughtfully sculpted furniture designed to slow down the day. Natural wood grains,
              tactile linen, and serene Scandinavian geometry.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <button
                onClick={() => navigateToView('shop', 'all')}
                className="px-7 py-3.5 rounded-full bg-terracotta text-white text-xs sm:text-sm font-semibold hover:bg-terracotta-hover transition-all shadow-md hover:shadow-lg"
              >
                Shop the Collection
              </button>
              <button
                onClick={() => navigateToView('about')}
                className="px-6 py-3.5 rounded-full border border-charcoal/20 bg-cream/70 backdrop-blur-sm text-xs sm:text-sm font-medium hover:bg-cream transition-colors"
              >
                Our Story
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* STUDIO TOOLS: the interactive features */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10">
        <div className="text-center max-w-xl mx-auto mb-8">
          <span className="text-xs font-semibold text-terracotta tracking-wider uppercase">
            Try it yourself
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-medium mt-1">Your Home, Your Way</h2>
          <p className="text-xs sm:text-sm text-charcoal-muted mt-2">
            Three little tools that make choosing furniture calmer, and a bit more fun.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              view: 'weather',
              icon: '🌤️',
              title: 'Cozy Weather',
              tag: 'Live data',
              text: 'Type any city. We check the weather there right now and suggest the pieces that suit the day.',
            },
            {
              view: 'quiz',
              icon: '🪴',
              title: 'Find Your Sanctuary',
              tag: '1 minute',
              text: 'Four quick questions about your room and mood, and we pick your best-matching pieces.',
            },
            {
              view: 'planner',
              icon: '📐',
              title: 'Room Planner',
              tag: 'Will it fit?',
              text: 'Enter your room size and see a to-scale drawing of how a sofa, bed or table would sit in it.',
            },
          ].map((tool) => (
            <button
              key={tool.view}
              onClick={() => navigateToView(tool.view)}
              className="group text-left rounded-3xl bg-sand border border-taupe/60 p-6 hover:border-terracotta/50 hover:shadow-cozy-hover transition-all"
            >
              <div className="flex items-center justify-between mb-5">
                <span className="text-3xl" aria-hidden="true">
                  {tool.icon}
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-olive bg-olive-soft rounded-full px-2.5 py-1">
                  {tool.tag}
                </span>
              </div>
              <h3 className="font-serif text-xl font-medium group-hover:text-terracotta transition-colors">
                {tool.title}
              </h3>
              <p className="text-xs text-charcoal-muted leading-relaxed mt-2">{tool.text}</p>
              <span className="inline-block mt-4 text-xs font-semibold text-terracotta">
                Open &rarr;
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* FEATURED CATEGORIES GRID */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8">
          <div>
            <span className="text-xs font-semibold text-terracotta tracking-wider uppercase">
              Curated Spaces
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-medium mt-1">
              Explore by Category
            </h2>
          </div>
          <button
            onClick={() => navigateToView('shop', 'all')}
            className="text-xs font-semibold text-terracotta hover:underline mt-2 sm:mt-0 flex items-center gap-1"
          >
            <span>View All Categories</span> &rarr;
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {CATEGORIES.filter((c) => c.id !== 'all').map((cat) => (
            <div
              key={cat.id}
              onClick={() => navigateToView('shop', cat.id)}
              className="group cursor-pointer rounded-2xl bg-sand p-3 border border-taupe/40 hover:border-terracotta/40 transition-all hover:shadow-cozy text-center"
            >
              <div className="img-zoom-container rounded-xl h-28 mb-3">
                <img src={cat.image} alt={cat.name} className="w-full h-full object-cover" />
              </div>
              <h3 className="text-xs font-semibold text-charcoal group-hover:text-terracotta transition-colors">
                {cat.name}
              </h3>
            </div>
          ))}
        </div>
      </section>

      {/* HIGHLIGHT PRODUCT GRID */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="text-center max-w-lg mx-auto mb-10">
          <span className="text-xs font-semibold text-terracotta tracking-wider uppercase">
            Handpicked Pieces
          </span>
          <h2 className="font-serif text-3xl font-medium mt-1">Signature Collections</h2>
          <p className="text-xs text-charcoal-muted mt-2">
            Every piece is sustainably sourced, precision-assembled, and finished with organic matte
            oils.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PRODUCTS.slice(0, 4).map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isWishlisted={wishlist.includes(product.id)}
              onToggleWishlist={toggleWishlist}
              onOpenDetail={openProductDetail}
              onAddToCart={addToCart}
            />
          ))}
        </div>
      </section>

      {/* VALUE & PHILOSOPHY BANNER */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="rounded-3xl bg-sand p-8 sm:p-14 border border-taupe/60 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div>
            <span className="text-xs font-semibold text-olive uppercase tracking-wider">
              Natural Materials
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl font-medium mt-2 leading-tight">
              Built from sustainably harvested European Oak & Natural Clay
            </h2>
            <p className="text-xs sm:text-sm text-charcoal-muted mt-4 leading-relaxed">
              We reject throwaway culture. MEBEL collaborates with artisan workshops to craft
              heirloom furniture that ages gracefully alongside your home memories.
            </p>
            <div className="mt-6 flex gap-6 text-xs font-medium text-charcoal">
              <div>
                <strong className="block text-base font-serif text-terracotta">100%</strong>{' '}
                FSC-Certified Timber
              </div>
              <div>
                <strong className="block text-base font-serif text-terracotta">Zero</strong> VOC
                Organic Finishes
              </div>
            </div>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-cozy h-64 sm:h-80">
            <img
              src="https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&w=1000&q=80"
              alt="Wood Crafting Details"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* TRUST & VALUES SECTION */}
      <TrustSection />
    </div>
  );
}
