import { useMemo, useState } from 'react';
import { useMoney } from '../context/MoneyContext.jsx';
import { FOOTPRINTS, PRODUCTS } from '../data/catalog.js';

export default function RoomPlanner({ onAddToCart, onOpenDetail, onNavigate }) {
  const { fmt } = useMoney();
  const [productId, setProductId] = useState('p1');
  const [widthM, setWidthM] = useState(4.5);
  const [lengthM, setLengthM] = useState(3.8);

  const PRESETS = [
    { label: 'Cozy bedroom', w: 3.2, l: 3.4 },
    { label: 'Living room', w: 5.0, l: 4.0 },
    { label: 'Open plan', w: 6.5, l: 5.0 },
  ];
  const plannable = PRODUCTS.filter((p) => FOOTPRINTS[p.id]);
  const product = PRODUCTS.find((p) => p.id === productId);
  const fp = FOOTPRINTS[productId];

  const W = Math.round(widthM * 100);
  const L = Math.round(lengthM * 100);

  // Try the piece both ways round and keep the roomier option
  const plan = useMemo(() => {
    const options = [
      { w: fp.w, d: fp.d, rotated: false },
      { w: fp.d, d: fp.w, rotated: true },
    ].map((o) => {
      const fits = o.w <= W && o.d <= L;
      let margin;
      if (fp.place === 'wall') margin = L - o.d;
      else if (fp.place === 'center') margin = Math.min((W - o.w) / 2, (L - o.d) / 2);
      else margin = Math.min((W - o.w) / 2, L - o.d);
      return { ...o, fits, margin };
    });
    const fitting = options.filter((o) => o.fits).sort((a, b) => b.margin - a.margin);
    const best = fitting[0] || options[0];
    let status;
    if (!best.fits) status = 'no';
    else if (best.margin >= fp.need) status = 'good';
    else if (best.margin >= fp.need * 0.6) status = 'tight';
    else status = 'cramped';
    const x = (W - best.w) / 2;
    const y = fp.place === 'center' ? (L - best.d) / 2 : 0;
    return { ...best, status, x, y };
  }, [productId, W, L]);

  const STATUS = {
    good: { label: 'Fits comfortably', color: '#707A5E', icon: '✅' },
    tight: { label: 'Fits, but it will be snug', color: '#C9962B', icon: '🟡' },
    cramped: { label: 'Fits, but very cramped', color: '#C86D51', icon: '🟠' },
    no: { label: 'Too big for this room', color: '#B5483A', icon: '⛔' },
  };
  const st = STATUS[plan.status];

  const floorUsed = Math.round(((plan.w * plan.d) / (W * L)) * 100);
  const margin = Math.max(0, Math.round(plan.margin));

  let message;
  if (plan.status === 'no') {
    message = `${product.name} needs ${fp.w} × ${fp.d} cm of floor. Your room is ${W} × ${L} cm, so it will not fit. Try a larger room or a smaller piece.`;
  } else {
    message = `You will have about ${margin} cm of free space ${fp.hint}${plan.status === 'good' ? ', which is plenty.' : `. We recommend at least ${fp.need} cm.`}${plan.rotated ? ' We turned it 90° so it fits better.' : ''}`;
  }

  // Drawing (units are centimetres)
  const pad = 60;
  const cw = Math.max(W, plan.w);
  const ch = Math.max(L, plan.d);
  const fs = Math.max(cw, ch) / 28;
  const need = fp.need;
  let zone;
  if (fp.place === 'wall') zone = { x: plan.x, y: plan.d, w: plan.w, h: need };
  else if (fp.place === 'center')
    zone = { x: plan.x - need, y: plan.y - need, w: plan.w + need * 2, h: plan.d + need * 2 };
  else zone = { x: plan.x - need, y: 0, w: plan.w + need * 2, h: plan.d + need };

  const gridX = [];
  for (let gx = 100; gx < W; gx += 100) gridX.push(gx);
  const gridY = [];
  for (let gy = 100; gy < L; gy += 100) gridY.push(gy);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 animate-fadeIn">
      <nav className="text-xs text-charcoal-muted mb-4 flex items-center gap-2">
        <button onClick={() => onNavigate('home')} className="hover:underline">
          Home
        </button>
        <span>/</span>
        <span className="text-charcoal font-medium">Room Planner</span>
      </nav>

      <div className="max-w-2xl">
        <span className="text-xs font-semibold text-terracotta uppercase tracking-wider">
          Will it fit?
        </span>
        <h1 className="font-serif text-3xl sm:text-5xl font-medium mt-1 leading-tight">
          See it in your room before you buy
        </h1>
        <p className="text-sm text-charcoal-muted mt-3 leading-relaxed">
          Choose a piece, set the size of your room, and we draw it to scale, including the space
          you need to walk around it.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Controls */}
        <div className="lg:col-span-2 space-y-6">
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-charcoal-muted mb-3">
              1 · Choose a piece
            </h2>
            <div className="grid grid-cols-1 gap-2">
              {plannable.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setProductId(p.id)}
                  className={`flex items-center gap-3 text-left rounded-2xl border p-2.5 transition-all ${productId === p.id ? 'border-terracotta bg-terracotta-soft' : 'border-taupe bg-sand hover:border-terracotta/50'}`}
                >
                  <img src={p.primaryImg} alt="" className="w-12 h-12 rounded-xl object-cover" />
                  <span className="flex-1">
                    <span className="block text-xs font-semibold leading-snug">{p.name}</span>
                    <span className="block text-[11px] text-charcoal-muted">
                      {FOOTPRINTS[p.id].w} × {FOOTPRINTS[p.id].d} cm
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-charcoal-muted mb-3">
              2 · Your room size
            </h2>
            <div className="flex flex-wrap gap-2 mb-4">
              {PRESETS.map((pr) => (
                <button
                  key={pr.label}
                  onClick={() => {
                    setWidthM(pr.w);
                    setLengthM(pr.l);
                  }}
                  className="px-3.5 py-1.5 rounded-full bg-sand text-xs font-medium hover:bg-taupe/50 transition-colors"
                >
                  {pr.label}
                </button>
              ))}
            </div>
            <label className="block text-xs font-medium mb-1">
              Width: <strong>{widthM.toFixed(1)} m</strong>
            </label>
            <input
              type="range"
              min="2"
              max="8"
              step="0.1"
              value={widthM}
              onChange={(e) => setWidthM(parseFloat(e.target.value))}
              className="w-full mb-4"
            />
            <label className="block text-xs font-medium mb-1">
              Length: <strong>{lengthM.toFixed(1)} m</strong>
            </label>
            <input
              type="range"
              min="2"
              max="8"
              step="0.1"
              value={lengthM}
              onChange={(e) => setLengthM(parseFloat(e.target.value))}
              className="w-full"
            />
          </div>
        </div>

        {/* Floor plan */}
        <div className="lg:col-span-3">
          <div className="rounded-3xl bg-sand border border-taupe/60 p-4 sm:p-6 shadow-cozy">
            <svg
              viewBox={`${-pad} ${-pad} ${cw + pad * 2} ${ch + pad * 2}`}
              className="w-full h-auto"
              role="img"
              aria-label={`Floor plan of a ${widthM.toFixed(1)} by ${lengthM.toFixed(1)} metre room with ${product.name}`}
              style={{ maxHeight: '460px' }}
            >
              {/* room */}
              <rect
                x="0"
                y="0"
                width={W}
                height={L}
                style={{ fill: 'rgb(var(--c-cream))', stroke: 'rgb(var(--c-charcoal))' }}
                strokeWidth="3"
                vectorEffect="non-scaling-stroke"
              />
              {gridX.map((gx) => (
                <line
                  key={'gx' + gx}
                  x1={gx}
                  y1="0"
                  x2={gx}
                  y2={L}
                  style={{ stroke: 'rgb(var(--c-taupe))' }}
                  strokeWidth="1"
                  vectorEffect="non-scaling-stroke"
                />
              ))}
              {gridY.map((gy) => (
                <line
                  key={'gy' + gy}
                  x1="0"
                  y1={gy}
                  x2={W}
                  y2={gy}
                  style={{ stroke: 'rgb(var(--c-taupe))' }}
                  strokeWidth="1"
                  vectorEffect="non-scaling-stroke"
                />
              ))}

              {/* walking space */}
              {plan.status !== 'no' && (
                <rect
                  x={Math.max(0, zone.x)}
                  y={Math.max(0, zone.y)}
                  width={Math.min(W, zone.x + zone.w) - Math.max(0, zone.x)}
                  height={Math.min(L, zone.y + zone.h) - Math.max(0, zone.y)}
                  fill={st.color}
                  fillOpacity="0.1"
                  stroke={st.color}
                  strokeDasharray="6 5"
                  strokeWidth="1.5"
                  vectorEffect="non-scaling-stroke"
                  rx="6"
                />
              )}

              {/* the piece */}
              <rect
                x={plan.x}
                y={plan.y}
                width={plan.w}
                height={plan.d}
                rx="8"
                fill={st.color}
                fillOpacity="0.85"
                stroke={st.color}
                strokeWidth="2"
                vectorEffect="non-scaling-stroke"
              />
              <text
                x={plan.x + plan.w / 2}
                y={plan.y + plan.d / 2}
                textAnchor="middle"
                dominantBaseline="middle"
                fontSize={fs}
                fontWeight="600"
                fill="#fff"
              >
                {plan.w} × {plan.d} cm
              </text>

              {/* dimension labels */}
              <text
                x={cw / 2}
                y={-pad / 2.4}
                textAnchor="middle"
                fontSize={fs}
                style={{ fill: 'rgb(var(--c-charcoal-muted))' }}
              >
                {widthM.toFixed(1)} m
              </text>
              <text
                x={-pad / 2.2}
                y={ch / 2}
                textAnchor="middle"
                fontSize={fs}
                transform={`rotate(-90 ${-pad / 2.2} ${ch / 2})`}
                style={{ fill: 'rgb(var(--c-charcoal-muted))' }}
              >
                {lengthM.toFixed(1)} m
              </text>
            </svg>
            <p className="text-[11px] text-charcoal-muted text-center mt-2">
              Each grid square is 1 m × 1 m. Dashed area = space to walk.
            </p>
          </div>

          {/* Verdict */}
          <div
            className="mt-5 rounded-3xl border p-5 sm:p-6"
            style={{ borderColor: st.color + '66', background: st.color + '14' }}
          >
            <p className="font-serif text-xl font-medium flex items-center gap-2">
              <span aria-hidden="true">{st.icon}</span> {st.label}
            </p>
            <p className="text-xs sm:text-sm text-charcoal-muted leading-relaxed mt-2">{message}</p>
            <p className="text-xs text-charcoal-muted mt-1">
              The piece takes up about {floorUsed}% of your floor.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <button
                onClick={() => onAddToCart(product, 1)}
                className="px-6 py-3 rounded-full bg-terracotta text-white text-xs font-semibold hover:bg-terracotta-hover transition-colors shadow-md"
              >
                Add to cart · {fmt(product.price)}
              </button>
              <button
                onClick={() => onOpenDetail(productId)}
                className="px-5 py-3 rounded-full border border-taupe text-xs font-semibold hover:border-terracotta transition-colors"
              >
                View details
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
