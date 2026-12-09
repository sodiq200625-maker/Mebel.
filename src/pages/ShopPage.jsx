import { CATEGORIES } from '../data/catalog.js';
import ProductCard from '../components/ProductCard.jsx';

export default function ShopPage({
  navigateToView,
  selectedCategory,
  setSelectedCategory,
  sortOption,
  setSortOption,
  filteredProducts,
  wishlist,
  toggleWishlist,
  openProductDetail,
  addToCart,
}) {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* BREADCRUMB */}
      <nav className="text-xs text-charcoal-muted mb-4 flex items-center gap-2">
        <button onClick={() => navigateToView('home')} className="hover:underline">
          Home
        </button>
        <span>/</span>
        <span className="text-charcoal font-medium capitalize">Shop ({selectedCategory})</span>
      </nav>

      <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-taupe/60 pb-6 mb-8 gap-4">
        <div>
          <h1 className="font-serif text-3xl sm:text-4xl font-medium">
            Furniture Sanctuary Collection
          </h1>
          <p className="text-xs text-charcoal-muted mt-1">
            Explore quiet luxury pieces for living, dining, resting, and ambient lighting.
          </p>
        </div>

        {/* Sorting dropdown */}
        <div className="flex items-center gap-3">
          <span className="text-xs text-charcoal-muted font-medium">Sort by:</span>
          <select
            value={sortOption}
            onChange={(e) => setSortOption(e.target.value)}
            className="bg-sand border border-taupe text-xs rounded-xl px-3 py-2 font-medium focus:outline-none"
          >
            <option value="featured">Featured First</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
          </select>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-4 mb-8">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
              selectedCategory === cat.id
                ? 'bg-terracotta text-white shadow-sm'
                : 'bg-sand text-charcoal hover:bg-taupe/50'
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Grid */}
      {filteredProducts.length === 0 ? (
        <div className="text-center py-20 bg-sand/40 rounded-3xl">
          <p className="text-base text-charcoal font-medium">
            No items matched your category filter.
          </p>
          <button
            onClick={() => setSelectedCategory('all')}
            className="mt-3 text-xs text-terracotta underline font-semibold"
          >
            Clear Category Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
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
      )}
    </div>
  );
}
