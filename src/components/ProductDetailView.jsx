import { useEffect, useMemo, useState } from 'react';
import { useMoney } from '../context/MoneyContext.jsx';
import { IconHeart, Stars } from './Icons.jsx';
import ProductCard from './ProductCard.jsx';

// --- PRODUCT DETAIL VIEW COMPONENT ---
export default function ProductDetailView({
  product,
  isWishlisted,
  onToggleWishlist,
  onAddToCart,
  onNavigateHome,
  onNavigateShop,
  onOpenProduct,
  allProducts,
  wishlist = [],
}) {
  const { fmt } = useMoney();
  const [activeImg, setActiveImg] = useState(product.primaryImg);
  const [activeTab, setActiveTab] = useState('materials');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setActiveImg(product.primaryImg);
  }, [product]);

  const relatedProducts = useMemo(() => {
    return allProducts
      .filter((p) => p.category === product.category && p.id !== product.id)
      .slice(0, 3);
  }, [allProducts, product]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Breadcrumb */}
      <nav className="text-xs text-charcoal-muted mb-6 flex items-center gap-2">
        <button onClick={onNavigateHome} className="hover:underline">
          Home
        </button>
        <span>/</span>
        <button onClick={onNavigateShop} className="hover:underline">
          Shop
        </button>
        <span>/</span>
        <span className="text-charcoal font-medium">{product.name}</span>
      </nav>

      {/* Main Product Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14">
        {/* Gallery Column */}
        <div className="space-y-4">
          <div className="rounded-3xl overflow-hidden bg-sand border border-taupe shadow-cozy aspect-[4/3]">
            <img src={activeImg} alt={product.name} className="w-full h-full object-cover" />
          </div>

          {/* Thumbnails */}
          <div className="flex gap-3">
            {product.gallery.map((imgUrl, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImg(imgUrl)}
                className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${
                  activeImg === imgUrl
                    ? 'border-terracotta shadow-sm scale-105'
                    : 'border-transparent opacity-70 hover:opacity-100'
                }`}
              >
                <img src={imgUrl} alt="Thumbnail" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Product Meta Column */}
        <div className="flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-terracotta uppercase tracking-wider">
                {product.categoryName}
              </span>
              <button
                onClick={(e) => onToggleWishlist(product.id, e)}
                className="p-2 rounded-full border border-taupe"
              >
                <IconHeart filled={isWishlisted} />
              </button>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl font-medium mt-2">{product.name}</h1>

            <div className="flex items-center gap-2 mt-3">
              <Stars rating={product.rating} />
              <span className="text-xs font-semibold">{product.rating.toFixed(1)}</span>
              <span className="text-xs text-charcoal-muted">
                ({product.reviewsCount} verified reviews)
              </span>
            </div>

            <div className="text-2xl font-serif font-semibold text-charcoal mt-4">
              {fmt(product.price)}
            </div>

            <p className="text-xs sm:text-sm text-charcoal-muted leading-relaxed mt-4">
              {product.fullDesc}
            </p>

            {/* Quantity & CTA */}
            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <div className="flex items-center border border-taupe rounded-full bg-sand px-3 py-2 w-32 justify-between">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-2 text-base font-bold text-charcoal-muted"
                >
                  -
                </button>
                <span className="text-xs font-semibold">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-2 text-base font-bold text-charcoal-muted"
                >
                  +
                </button>
              </div>

              <button
                onClick={() => onAddToCart(product, quantity)}
                className="flex-1 py-3.5 px-6 rounded-full bg-terracotta text-white text-xs font-semibold hover:bg-terracotta-hover transition-colors shadow-md text-center"
              >
                Add to Cart • {fmt(product.price * quantity)}
              </button>
            </div>
          </div>

          {/* Accordions / Tabs */}
          <div className="mt-10 border-t border-taupe pt-6">
            <div className="flex gap-6 border-b border-taupe/60 pb-2 text-xs font-medium">
              <button
                onClick={() => setActiveTab('materials')}
                className={`pb-2 transition-colors ${activeTab === 'materials' ? 'border-b-2 border-terracotta text-terracotta font-semibold' : 'text-charcoal-muted'}`}
              >
                Materials & Care
              </button>
              <button
                onClick={() => setActiveTab('dimensions')}
                className={`pb-2 transition-colors ${activeTab === 'dimensions' ? 'border-b-2 border-terracotta text-terracotta font-semibold' : 'text-charcoal-muted'}`}
              >
                Dimensions
              </button>
              <button
                onClick={() => setActiveTab('delivery')}
                className={`pb-2 transition-colors ${activeTab === 'delivery' ? 'border-b-2 border-terracotta text-terracotta font-semibold' : 'text-charcoal-muted'}`}
              >
                Delivery & Returns
              </button>
            </div>

            <div className="py-4 text-xs text-charcoal-muted leading-relaxed">
              {activeTab === 'materials' && <p>{product.materials}</p>}
              {activeTab === 'dimensions' && (
                <p>
                  {product.dimensions} (Weight: {product.weight})
                </p>
              )}
              {activeTab === 'delivery' && (
                <p>
                  Complimentary White Glove delivery included. Assembled directly in your chosen
                  room by our logistics team.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* You May Also Like Section */}
      {relatedProducts.length > 0 && (
        <div className="mt-16 pt-12 border-t border-taupe">
          <h3 className="font-serif text-2xl font-medium mb-6">Complete the Sanctuary</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {relatedProducts.map((rel) => (
              <ProductCard
                key={rel.id}
                product={rel}
                isWishlisted={wishlist.includes(rel.id)}
                onToggleWishlist={onToggleWishlist}
                onOpenDetail={onOpenProduct}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
