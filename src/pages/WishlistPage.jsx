import { PRODUCTS } from '../data/catalog.js';
import ProductCard from '../components/ProductCard.jsx';

export default function WishlistPage({
  wishlist,
  navigateToView,
  toggleWishlist,
  openProductDetail,
  addToCart,
}) {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <nav className="text-xs text-charcoal-muted mb-4 flex items-center gap-2">
        <button onClick={() => navigateToView('home')} className="hover:underline">
          Home
        </button>
        <span>/</span>
        <span className="text-charcoal font-medium">Wishlist Sanctuary</span>
      </nav>

      <h1 className="font-serif text-3xl font-medium mb-6">
        Your Saved Pieces ({wishlist.length})
      </h1>

      {wishlist.length === 0 ? (
        <div className="text-center py-20 bg-sand/40 rounded-3xl">
          <p className="text-sm text-charcoal-muted mb-4">Your wishlist is currently empty.</p>
          <button
            onClick={() => navigateToView('shop', 'all')}
            className="px-6 py-2.5 bg-terracotta text-white text-xs font-semibold rounded-full"
          >
            Explore Collection
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PRODUCTS.filter((p) => wishlist.includes(p.id)).map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isWishlisted={true}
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
