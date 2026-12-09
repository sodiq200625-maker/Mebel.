import { useState } from 'react';
import { useMoney } from '../context/MoneyContext.jsx';
import { IconHeart, Stars } from './Icons.jsx';

// --- REUSABLE PRODUCT CARD COMPONENT ---
export default function ProductCard({
  product,
  isWishlisted,
  onToggleWishlist,
  onOpenDetail,
  onAddToCart,
}) {
  const [isHovered, setIsHovered] = useState(false);
  const { fmt } = useMoney();

  return (
    <div
      className="group cursor-pointer rounded-2xl bg-cream border border-taupe/40 overflow-hidden hover:shadow-cozy-hover transition-all duration-300 flex flex-col justify-between"
      onClick={() => onOpenDetail(product.id)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div>
        {/* Image Container */}
        <div className="relative aspect-[4/3] overflow-hidden bg-sand">
          <img
            src={isHovered && product.hoverImg ? product.hoverImg : product.primaryImg}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />

          {/* Badge */}
          {product.tag && (
            <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-cream/90 backdrop-blur-md text-[10px] font-semibold text-charcoal border border-taupe/50">
              {product.tag}
            </span>
          )}

          {/* Wishlist Button */}
          <button
            onClick={(e) => onToggleWishlist(product.id, e)}
            className="absolute top-3 right-3 p-2 rounded-full bg-cream/80 backdrop-blur-md hover:bg-cream transition-colors text-charcoal shadow-sm"
            aria-label="Wishlist"
          >
            <IconHeart filled={isWishlisted} />
          </button>
        </div>

        {/* Product Meta */}
        <div className="p-4">
          <div className="flex items-center gap-1.5 mb-1">
            <Stars rating={product.rating} />
            <span className="text-xs font-semibold text-charcoal">{product.rating.toFixed(1)}</span>
            <span className="text-[11px] text-charcoal-muted">({product.reviewsCount})</span>
          </div>

          <h3 className="text-sm font-semibold text-charcoal group-hover:text-terracotta transition-colors leading-snug">
            {product.name}
          </h3>
          <p className="text-xs text-charcoal-muted line-clamp-2 mt-1 leading-relaxed">
            {product.shortDesc}
          </p>
        </div>
      </div>

      {/* Price & Quick Add */}
      <div className="p-4 pt-0 flex items-center justify-between border-t border-transparent group-hover:border-taupe/30 transition-colors">
        <span className="text-sm font-serif font-semibold text-charcoal">{fmt(product.price)}</span>
        <button
          onClick={(e) => onAddToCart(product, 1, e)}
          className="px-3.5 py-1.5 rounded-full border border-terracotta/30 text-terracotta text-xs font-semibold hover:bg-terracotta hover:text-white transition-all"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
