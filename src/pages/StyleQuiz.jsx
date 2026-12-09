import { useMemo, useState } from 'react';
import { useMoney } from '../context/MoneyContext.jsx';
import { PRODUCT_TRAITS, PRODUCTS } from '../data/catalog.js';

export default function StyleQuiz({ renderCard, onAddToCart, onNavigate }) {
  const { fmt } = useMoney();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});

  const QUESTIONS = [
    {
      id: 'room',
      q: 'Which room are you creating?',
      options: [
        { v: 'living', label: 'Living room', icon: '🛋️' },
        { v: 'bedroom', label: 'Bedroom', icon: '🛏️' },
        { v: 'dining', label: 'Dining area', icon: '🍽️' },
        { v: 'any', label: 'A little of everything', icon: '🏡' },
      ],
    },
    {
      id: 'mood',
      q: 'How should it feel?',
      options: [
        { v: 'warm', label: 'Warm and enveloping', icon: '🕯️' },
        { v: 'airy', label: 'Light and airy', icon: '🌿' },
        { v: 'earthy', label: 'Earthy and natural', icon: '🍂' },
        { v: 'sculpt', label: 'Quiet and sculptural', icon: '🏺' },
      ],
    },
    {
      id: 'mat',
      q: 'Which materials are you drawn to?',
      options: [
        { v: 'fabric', label: 'Soft fabrics', icon: '🧶' },
        { v: 'wood', label: 'Natural wood', icon: '🪵' },
        { v: 'stone', label: 'Stone and ceramic', icon: '🪨' },
        { v: 'any', label: 'A mix of everything', icon: '✨' },
      ],
    },
    {
      id: 'budget',
      q: 'What is your budget for one piece?',
      options: [
        { v: 500, label: `Up to ${fmt(500)}`, icon: '🌱' },
        { v: 1500, label: `Up to ${fmt(1500)}`, icon: '🌳' },
        { v: 99999, label: 'No limit, show me the best', icon: '💎' },
      ],
    },
  ];

  const ROOM_NAMES = { living: 'living room', bedroom: 'bedroom', dining: 'dining area' };
  const MOOD_NAMES = {
    warm: 'warm',
    airy: 'light and airy',
    earthy: 'earthy',
    sculpt: 'quiet and sculptural',
  };
  const MAT_NAMES = { fabric: 'soft fabric', wood: 'natural wood', stone: 'stone and ceramic' };

  const choose = (id, v) => {
    const next = { ...answers, [id]: v };
    setAnswers(next);
    setTimeout(() => setStep((s) => s + 1), 220);
  };

  const results = useMemo(() => {
    if (step < QUESTIONS.length) return [];
    const a = answers;
    const maxScore = (a.room === 'any' ? 1 : 4) + 3 + (a.mat === 'any' ? 1 : 2) + 3;
    return PRODUCTS.map((p) => {
      const t = PRODUCT_TRAITS[p.id];
      let s = 0;
      const why = [];
      if (a.room === 'any') s += 1;
      else if (t.rooms.includes(a.room)) {
        s += 4;
        why.push(`suits your ${ROOM_NAMES[a.room]}`);
      }
      if (t.moods.includes(a.mood)) {
        s += 3;
        why.push(`has a ${MOOD_NAMES[a.mood]} feel`);
      }
      if (a.mat === 'any') s += 1;
      else if (t.mats.includes(a.mat)) {
        s += 2;
        why.push(`made with ${MAT_NAMES[a.mat]}`);
      }
      if (p.price <= a.budget) {
        s += 3;
        if (a.budget < 99999) why.push('fits your budget');
      } else s -= 4;
      const pct = Math.max(30, Math.min(98, Math.round((s / maxScore) * 100)));
      return { product: p, score: s, pct, why };
    })
      .sort((x, y) => y.score - x.score || y.product.rating - x.product.rating)
      .slice(0, 3);
  }, [step, answers]);

  const restart = () => {
    setStep(0);
    setAnswers({});
  };
  const done = step >= QUESTIONS.length;
  const current = QUESTIONS[Math.min(step, QUESTIONS.length - 1)];
  const total = results.reduce((sum, r) => sum + r.product.price, 0);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 animate-fadeIn">
      <nav className="text-xs text-charcoal-muted mb-4 flex items-center gap-2">
        <button onClick={() => onNavigate('home')} className="hover:underline">
          Home
        </button>
        <span>/</span>
        <span className="text-charcoal font-medium">Find Your Sanctuary</span>
      </nav>

      {!done && (
        <div className="max-w-2xl mx-auto text-center">
          <span className="text-xs font-semibold text-terracotta uppercase tracking-wider">
            Style quiz · question {step + 1} of {QUESTIONS.length}
          </span>
          <div className="h-1.5 rounded-full bg-taupe overflow-hidden mt-3 mb-8">
            <div
              className="h-full bg-terracotta transition-all duration-500"
              style={{ width: `${(step / QUESTIONS.length) * 100}%` }}
            ></div>
          </div>

          <h1
            key={current.id}
            className="font-serif text-3xl sm:text-4xl font-medium animate-fadeIn"
          >
            {current.q}
          </h1>

          <div
            key={current.id + '-opts'}
            className={`mt-8 grid gap-3 animate-fadeIn ${current.options.length === 3 ? 'grid-cols-1 sm:grid-cols-3' : 'grid-cols-1 sm:grid-cols-2'}`}
          >
            {current.options.map((opt) => (
              <button
                key={String(opt.v)}
                onClick={() => choose(current.id, opt.v)}
                className={`flex items-center gap-4 text-left rounded-2xl border p-5 transition-all hover:border-terracotta hover:shadow-cozy ${answers[current.id] === opt.v ? 'border-terracotta bg-terracotta-soft' : 'border-taupe bg-sand'}`}
              >
                <span className="text-3xl" aria-hidden="true">
                  {opt.icon}
                </span>
                <span className="text-sm font-semibold">{opt.label}</span>
              </button>
            ))}
          </div>

          {step > 0 && (
            <button
              onClick={() => setStep(step - 1)}
              className="mt-6 text-xs font-semibold text-charcoal-muted hover:text-terracotta"
            >
              &larr; Back
            </button>
          )}
        </div>
      )}

      {done && (
        <div className="animate-fadeIn">
          <div className="text-center max-w-xl mx-auto">
            <span className="text-xs font-semibold text-terracotta uppercase tracking-wider">
              Your sanctuary
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl font-medium mt-1">
              Three pieces made for you
            </h1>
            <p className="text-sm text-charcoal-muted mt-3">
              Ranked by how well they match your answers.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6">
            {results.map((r, i) => (
              <div key={r.product.id} className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-terracotta">#{i + 1} pick</span>
                  <span className="text-xs font-semibold bg-olive-soft text-olive rounded-full px-2.5 py-1">
                    {r.pct}% match
                  </span>
                </div>
                {renderCard(r.product)}
                <p className="text-[11px] text-charcoal-muted leading-relaxed px-1">
                  {r.why.length
                    ? 'Why: it ' + r.why.join(', ') + '.'
                    : 'A flexible piece that works with most rooms.'}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-3xl bg-sand border border-taupe/60 p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <p className="font-serif text-xl font-medium">The complete set</p>
              <p className="text-xs text-charcoal-muted">All three together: {fmt(total)}</p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={restart}
                className="px-5 py-3 rounded-full border border-taupe text-xs font-semibold hover:border-terracotta transition-colors"
              >
                Retake quiz
              </button>
              <button
                onClick={() => results.forEach((r) => onAddToCart(r.product, 1))}
                className="px-6 py-3 rounded-full bg-terracotta text-white text-xs font-semibold hover:bg-terracotta-hover transition-colors shadow-md"
              >
                Add all three to cart
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================
