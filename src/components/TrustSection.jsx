import { useMoney } from '../context/MoneyContext.jsx';
import { FREE_DELIVERY_USD } from '../data/catalog.js';
import { IconLeaf, IconRefresh, IconShield, IconTruck } from './Icons.jsx';

// --- REUSABLE TRUST & VALUES SECTION ---
export default function TrustSection() {
  const { fmt } = useMoney();
  return (
    <section className="bg-sand/60 border-y border-taupe/60 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="flex items-start gap-4">
            <IconTruck />
            <div>
              <h4 className="text-sm font-semibold text-charcoal">Free White-Glove Shipping</h4>
              <p className="text-xs text-charcoal-muted mt-1 leading-relaxed">
                Delivered, unboxed, and assembled in your home on orders over{' '}
                {fmt(FREE_DELIVERY_USD)}.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <IconRefresh />
            <div>
              <h4 className="text-sm font-semibold text-charcoal">30-Day Calm Trial</h4>
              <p className="text-xs text-charcoal-muted mt-1 leading-relaxed">
                Experience the furniture in your space for a full month before deciding.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <IconShield />
            <div>
              <h4 className="text-sm font-semibold text-charcoal">10-Year Craft Guarantee</h4>
              <p className="text-xs text-charcoal-muted mt-1 leading-relaxed">
                Built from kiln-dried solid woods engineered to last generations.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <IconLeaf />
            <div>
              <h4 className="text-sm font-semibold text-charcoal">Sustainable Craftsmanship</h4>
              <p className="text-xs text-charcoal-muted mt-1 leading-relaxed">
                FSC-certified timber and zero-VOC natural oil finishes.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================================
