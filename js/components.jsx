// --- REUSABLE PRODUCT CARD COMPONENT ---
function ProductCard({ product, isWishlisted, onToggleWishlist, onOpenDetail, onAddToCart }) {
  const [isHovered, setIsHovered] = useState(false);
  const { fmt } = useMoney();

  return (
    <div
      className="group cursor-pointer rounded-2xl bg-cream border border-taupe/40 overflow-hidden hover:shadow-cozy-hover hover:-translate-y-1 transition-all duration-500 flex flex-col justify-between h-full"
      onClick={() => onOpenDetail(product.id)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div>
        <div className="relative aspect-[4/3] overflow-hidden bg-sand">
          <img
            src={isHovered && product.hoverImg ? product.hoverImg : product.primaryImg}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />

          {product.tag && (
            <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-cream/90 backdrop-blur-md text-[10px] font-semibold text-charcoal border border-taupe/50">
              {product.tag}
            </span>
          )}

          <button
            onClick={(e) => onToggleWishlist(product.id, e)}
            className="absolute top-3 right-3 p-2 rounded-full bg-cream/80 backdrop-blur-md hover:bg-cream transition-colors text-charcoal shadow-sm"
            aria-label="Wishlist"
          >
            <IconHeart filled={isWishlisted} />
          </button>
        </div>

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

// --- PRODUCT DETAIL VIEW COMPONENT ---
function ProductDetailView({ product, isWishlisted, onToggleWishlist, onAddToCart, onNavigateHome, onNavigateShop, onOpenProduct, allProducts, wishlist = [] }) {
  const { fmt } = useMoney();
  const [activeImg, setActiveImg] = useState(product.primaryImg);
  const [activeTab, setActiveTab] = useState('materials');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setActiveImg(product.primaryImg);
  }, [product]);

  const relatedProducts = useMemo(() => {
    return allProducts.filter(p => p.category === product.category && p.id !== product.id).slice(0, 3);
  }, [allProducts, product]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 animate-fadeIn">
      <nav className="text-xs text-charcoal-muted mb-6 flex items-center gap-2">
        <button onClick={onNavigateHome} className="hover:underline">Home</button>
        <span>/</span>
        <button onClick={onNavigateShop} className="hover:underline">Shop</button>
        <span>/</span>
        <span className="text-charcoal font-medium">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14">
        <div className="space-y-4">
          <div className="rounded-3xl overflow-hidden bg-sand border border-taupe shadow-cozy aspect-[4/3]">
            <img src={activeImg} alt={product.name} className="w-full h-full object-cover" />
          </div>

          <div className="flex gap-3">
            {product.gallery.map((imgUrl, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImg(imgUrl)}
                className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${
                  activeImg === imgUrl ? 'border-terracotta shadow-sm scale-105' : 'border-transparent opacity-70 hover:opacity-100'
                }`}
              >
                <img src={imgUrl} alt="Thumbnail" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-terracotta uppercase tracking-wider">{product.categoryName}</span>
              <button onClick={(e) => onToggleWishlist(product.id, e)} className="p-2 rounded-full border border-taupe">
                <IconHeart filled={isWishlisted} />
              </button>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl font-medium mt-2">{product.name}</h1>

            <div className="flex items-center gap-2 mt-3">
              <Stars rating={product.rating} />
              <span className="text-xs font-semibold">{product.rating.toFixed(1)}</span>
              <span className="text-xs text-charcoal-muted">({product.reviewsCount} verified reviews)</span>
            </div>

            <div className="text-2xl font-serif font-semibold text-charcoal mt-4">
              {fmt(product.price)}
            </div>

            <p className="text-xs sm:text-sm text-charcoal-muted leading-relaxed mt-4">
              {product.fullDesc}
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <div className="flex items-center border border-taupe rounded-full bg-sand px-3 py-2 w-32 justify-between">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-2 text-base font-bold text-charcoal-muted">-</button>
                <span className="text-xs font-semibold">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className="px-2 text-base font-bold text-charcoal-muted">+</button>
              </div>

              <button
                onClick={() => onAddToCart(product, quantity)}
                className="flex-1 py-3.5 px-6 rounded-full bg-terracotta text-white text-xs font-semibold hover:bg-terracotta-hover transition-colors shadow-md text-center"
              >
                Add to Cart • {fmt(product.price * quantity)}
              </button>
            </div>
          </div>

          <div className="mt-10 border-t border-taupe pt-6">
            <div className="flex gap-6 border-b border-taupe/60 pb-2 text-xs font-medium">
              <button onClick={() => setActiveTab('materials')} className={`pb-2 transition-colors ${activeTab === 'materials' ? 'border-b-2 border-terracotta text-terracotta font-semibold' : 'text-charcoal-muted'}`}>
                Materials & Care
              </button>
              <button onClick={() => setActiveTab('dimensions')} className={`pb-2 transition-colors ${activeTab === 'dimensions' ? 'border-b-2 border-terracotta text-terracotta font-semibold' : 'text-charcoal-muted'}`}>
                Dimensions
              </button>
              <button onClick={() => setActiveTab('delivery')} className={`pb-2 transition-colors ${activeTab === 'delivery' ? 'border-b-2 border-terracotta text-terracotta font-semibold' : 'text-charcoal-muted'}`}>
                Delivery & Returns
              </button>
            </div>

            <div className="py-4 text-xs text-charcoal-muted leading-relaxed">
              {activeTab === 'materials' && <p>{product.materials}</p>}
              {activeTab === 'dimensions' && <p>{product.dimensions} (Weight: {product.weight})</p>}
              {activeTab === 'delivery' && <p>Complimentary White Glove delivery included. Assembled directly in your chosen room by our logistics team.</p>}
            </div>
          </div>
        </div>
      </div>

      {relatedProducts.length > 0 && (
        <div className="mt-16 pt-12 border-t border-taupe">
          <h3 className="font-serif text-2xl font-medium mb-6">Complete the Sanctuary</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {relatedProducts.map(rel => (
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

// --- REUSABLE TRUST & VALUES SECTION ---
function TrustSection() {
  const { fmt } = useMoney();
  return (
    <section className="bg-sand/60 border-y border-taupe/60 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="flex items-start gap-4">
            <IconTruck />
            <div>
              <h4 className="text-sm font-semibold text-charcoal">Free White-Glove Shipping</h4>
              <p className="text-xs text-charcoal-muted mt-1 leading-relaxed">Delivered, unboxed, and assembled in your home on orders over {fmt(FREE_DELIVERY_USD)}.</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <IconRefresh />
            <div>
              <h4 className="text-sm font-semibold text-charcoal">30-Day Calm Trial</h4>
              <p className="text-xs text-charcoal-muted mt-1 leading-relaxed">Experience the furniture in your space for a full month before deciding.</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <IconShield />
            <div>
              <h4 className="text-sm font-semibold text-charcoal">10-Year Craft Guarantee</h4>
              <p className="text-xs text-charcoal-muted mt-1 leading-relaxed">Built from kiln-dried solid woods engineered to last generations.</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <IconLeaf />
            <div>
              <h4 className="text-sm font-semibold text-charcoal">Sustainable Craftsmanship</h4>
              <p className="text-xs text-charcoal-muted mt-1 leading-relaxed">FSC-certified timber and zero-VOC natural oil finishes.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================================
//  COZY WEATHER
// ============================================================
function WeatherPage({ renderCard, onNavigate }) {
  const [query, setQuery] = useState('');
  const [place, setPlace] = useState(null);
  const [data, setData] = useState(null);
  const [status, setStatus] = useState('loading');
  const [errorMsg, setErrorMsg] = useState('');
  const [unit, setUnit] = useState('C');

  const CITY_CHIPS = ['Seoul', 'Busan', 'London', 'New York', 'Tokyo', 'Paris'];

  const loadForecast = async (p) => {
    try {
      const url = 'https://api.open-meteo.com/v1/forecast'
        + `?latitude=${p.lat}&longitude=${p.lon}`
        + '&current=temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m,is_day'
        + '&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=5';
      const res = await fetch(url);
      if (!res.ok) throw new Error('forecast failed');
      const json = await res.json();
      setPlace(p);
      setData(json);
      setStatus('ready');
    } catch (e) {
      setStatus('error');
      setErrorMsg('We could not reach the weather service. Please check your connection and try again.');
    }
  };

  const searchCity = async (name) => {
    const q = (name !== undefined ? name : query).trim();
    if (!q) return;
    setStatus('loading');
    setErrorMsg('');
    try {
      const res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=1&language=en&format=json`);
      if (!res.ok) throw new Error('geocoding failed');
      const json = await res.json();
      if (!json.results || json.results.length === 0) {
        setStatus('error');
        setErrorMsg(`We could not find "${q}". Try the spelling in English or a larger nearby city.`);
        return;
      }
      const r = json.results[0];
      await loadForecast({ name: r.name, country: r.country || '', lat: r.latitude, lon: r.longitude });
    } catch (e) {
      setStatus('error');
      setErrorMsg('We could not reach the weather service. Please check your connection and try again.');
    }
  };

  const useMyLocation = () => {
    if (!navigator.geolocation) {
      setStatus('error');
      setErrorMsg('Your browser does not support location. Please type a city instead.');
      return;
    }
    setStatus('loading');
    navigator.geolocation.getCurrentPosition(
      (pos) => loadForecast({ name: 'Your location', country: '', lat: pos.coords.latitude, lon: pos.coords.longitude }),
      () => { setStatus('error'); setErrorMsg('Location permission was not given. Please type a city instead.'); },
      { timeout: 10000 }
    );
  };

  useEffect(() => { searchCity('Seoul'); }, []);

  const temp = (c) => unit === 'C' ? Math.round(c) : Math.round(c * 9 / 5 + 32);

  const current = data && data.current;
  const info = current ? describeWeather(current.weather_code, current.is_day) : null;
  const advice = current ? cozyAdvice({ feelsC: current.apparent_temperature, code: current.weather_code, isDay: current.is_day }) : null;
  const picks = advice ? advice.ids.map(id => PRODUCTS.find(p => p.id === id)).filter(Boolean) : [];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 animate-fadeIn">
      <nav className="text-xs text-charcoal-muted mb-4 flex items-center gap-2">
        <button onClick={() => onNavigate('home')} className="hover:underline">Home</button>
        <span>/</span>
        <span className="text-charcoal font-medium">Cozy Weather</span>
      </nav>

      <div className="max-w-2xl">
        <span className="text-xs font-semibold text-terracotta uppercase tracking-wider">Live weather</span>
        <h1 className="font-serif text-3xl sm:text-5xl font-medium mt-1 leading-tight">What does today's weather ask for?</h1>
        <p className="text-sm text-charcoal-muted mt-3 leading-relaxed">
          Type any city in the world. We read the weather there right now and suggest the furniture that suits the day.
        </p>
      </div>

      <form
        onSubmit={(e) => { e.preventDefault(); searchCity(); }}
        className="mt-6 flex flex-col sm:flex-row gap-3 max-w-2xl"
      >
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search a city, e.g. Seoul, Busan, London…"
          aria-label="City name"
          className="flex-1 bg-sand border border-taupe rounded-full px-5 py-3 text-sm focus:outline-none focus:border-terracotta"
        />
        <div className="flex gap-3">
          <button type="submit" className="px-6 py-3 rounded-full bg-terracotta text-white text-xs font-semibold hover:bg-terracotta-hover transition-colors shadow-md">
            Check weather
          </button>
          <button type="button" onClick={useMyLocation} className="px-4 py-3 rounded-full border border-taupe bg-sand text-xs font-semibold hover:border-terracotta transition-colors" title="Use my current location">
            📍 My location
          </button>
        </div>
      </form>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        {CITY_CHIPS.map(city => (
          <button
            key={city}
            onClick={() => { setQuery(city); searchCity(city); }}
            className="px-3.5 py-1.5 rounded-full bg-sand text-xs font-medium hover:bg-taupe/50 transition-colors"
          >
            {city}
          </button>
        ))}
        <span className="flex-1"></span>
        <div className="flex rounded-full border border-taupe overflow-hidden text-xs font-semibold" role="group" aria-label="Temperature unit">
          <button onClick={() => setUnit('C')} className={`px-3 py-1.5 ${unit === 'C' ? 'bg-terracotta text-white' : 'bg-sand'}`}>°C</button>
          <button onClick={() => setUnit('F')} className={`px-3 py-1.5 ${unit === 'F' ? 'bg-terracotta text-white' : 'bg-sand'}`}>°F</button>
        </div>
      </div>

      {status === 'loading' && (
        <div className="mt-8 rounded-3xl bg-sand border border-taupe/60 p-10 text-center text-sm text-charcoal-muted animate-pulse">
          Looking up the sky…
        </div>
      )}

      {status === 'error' && (
        <div className="mt-8 rounded-3xl bg-sand border border-terracotta/40 p-8 text-center">
          <p className="text-sm text-charcoal">{errorMsg}</p>
          <button onClick={() => searchCity('Seoul')} className="mt-3 text-xs font-semibold text-terracotta underline">Try Seoul instead</button>
        </div>
      )}

      {status === 'ready' && current && (
        <div className="mt-8 animate-fadeIn">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            <div className="lg:col-span-3 rounded-3xl bg-sand border border-taupe/60 p-6 sm:p-8 shadow-cozy">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-wider font-semibold text-charcoal-muted">Right now in</p>
                  <h2 className="font-serif text-2xl sm:text-3xl font-medium">{place.name}{place.country ? `, ${place.country}` : ''}</h2>
                </div>
                <span className="text-5xl sm:text-6xl" aria-hidden="true">{info.icon}</span>
              </div>

              <div className="mt-4 flex items-end gap-4">
                <span className="font-serif text-6xl sm:text-7xl font-medium leading-none">{temp(current.temperature_2m)}°</span>
                <div className="pb-1">
                  <p className="text-base font-medium">{info.label}</p>
                  <p className="text-xs text-charcoal-muted">Feels like {temp(current.apparent_temperature)}°{unit}</p>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-3 text-center">
                <div className="rounded-2xl bg-cream border border-taupe/40 py-3">
                  <p className="text-[11px] text-charcoal-muted">Humidity</p>
                  <p className="text-sm font-semibold">{current.relative_humidity_2m}%</p>
                </div>
                <div className="rounded-2xl bg-cream border border-taupe/40 py-3">
                  <p className="text-[11px] text-charcoal-muted">Wind</p>
                  <p className="text-sm font-semibold">{Math.round(current.wind_speed_10m)} km/h</p>
                </div>
                <div className="rounded-2xl bg-cream border border-taupe/40 py-3">
                  <p className="text-[11px] text-charcoal-muted">Today</p>
                  <p className="text-sm font-semibold">{temp(data.daily.temperature_2m_min[0])}° / {temp(data.daily.temperature_2m_max[0])}°</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-2 rounded-3xl bg-terracotta-soft border border-terracotta/30 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <p className="text-xs uppercase tracking-wider font-semibold text-terracotta">Cozy index</p>
                <p className="font-serif text-5xl font-medium mt-1">{advice.score}<span className="text-xl text-charcoal-muted">/100</span></p>
                <div className="h-2 rounded-full bg-cream/80 overflow-hidden mt-3">
                  <div className="h-full bg-terracotta rounded-full transition-all duration-700" style={{ width: `${advice.score}%` }}></div>
                </div>
              </div>
              <div className="mt-5">
                <h3 className="font-serif text-xl font-medium leading-snug">{advice.title}</h3>
                <p className="text-xs text-charcoal-muted leading-relaxed mt-2">{advice.text}</p>
              </div>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-5 gap-2 sm:gap-3">
            {data.daily.time.map((day, i) => {
              const d = describeWeather(data.daily.weather_code[i], 1);
              const label = i === 0 ? 'Today' : new Date(day + 'T12:00:00').toLocaleDateString(undefined, { weekday: 'short' });
              return (
                <div key={day} className="rounded-2xl bg-sand border border-taupe/50 py-3 px-1 text-center">
                  <p className="text-[11px] font-semibold text-charcoal-muted">{label}</p>
                  <p className="text-2xl my-1" aria-hidden="true">{d.icon}</p>
                  <p className="text-xs font-semibold">{temp(data.daily.temperature_2m_max[i])}°</p>
                  <p className="text-[11px] text-charcoal-muted">{temp(data.daily.temperature_2m_min[i])}°</p>
                </div>
              );
            })}
          </div>

          <div className="mt-12">
            <h3 className="font-serif text-2xl font-medium">Picked for {place.name === 'Your location' ? 'your weather' : place.name + ' today'}</h3>
            <p className="text-xs text-charcoal-muted mt-1 mb-6">Matched to the temperature and sky right now.</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {picks.map(p => renderCard(p))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================
//  STYLE QUIZ
// ============================================================
function StyleQuiz({ renderCard, onAddToCart, onNavigate }) {
  const { fmt } = useMoney();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});

  const QUESTIONS = [
    { id: 'room', q: 'Which room are you creating?', options: [
      { v: 'living', label: 'Living room', icon: '🛋️' },
      { v: 'bedroom', label: 'Bedroom', icon: '🛏️' },
      { v: 'dining', label: 'Dining area', icon: '🍽️' },
      { v: 'any', label: 'A little of everything', icon: '🏡' },
    ] },
    { id: 'mood', q: 'How should it feel?', options: [
      { v: 'warm', label: 'Warm and enveloping', icon: '🕯️' },
      { v: 'airy', label: 'Light and airy', icon: '🌿' },
      { v: 'earthy', label: 'Earthy and natural', icon: '🍂' },
      { v: 'sculpt', label: 'Quiet and sculptural', icon: '🏺' },
    ] },
    { id: 'mat', q: 'Which materials are you drawn to?', options: [
      { v: 'fabric', label: 'Soft wool & linen', icon: '🧶' },
      { v: 'wood', label: 'Natural wood', icon: '🪵' },
      { v: 'stone', label: 'Stone and ceramic', icon: '🪨' },
      { v: 'any', label: 'A mix of everything', icon: '✨' },
    ] },
    { id: 'budget', q: 'What is your budget for one piece?', options: [
      { v: 600, label: `Up to ${fmt(600)}`, icon: '🌱' },
      { v: 1700, label: `Up to ${fmt(1700)}`, icon: '🌳' },
      { v: 99999, label: 'No limit, show me the best', icon: '💎' },
    ] },
  ];

  const ROOM_NAMES = { living: 'living room', bedroom: 'bedroom', dining: 'dining area' };
  const MOOD_NAMES = { warm: 'warm', airy: 'light and airy', earthy: 'earthy', sculpt: 'quiet and sculptural' };
  const MAT_NAMES = { fabric: 'soft wool & linen', wood: 'natural wood', stone: 'stone and ceramic' };

  const choose = (id, v) => {
    const next = { ...answers, [id]: v };
    setAnswers(next);
    setTimeout(() => setStep(s => s + 1), 220);
  };

  const results = useMemo(() => {
    if (step < QUESTIONS.length) return [];
    const a = answers;
    const maxScore = (a.room === 'any' ? 1 : 4) + 3 + (a.mat === 'any' ? 1 : 2) + 3;
    return PRODUCTS.map(p => {
      const t = PRODUCT_TRAITS[p.id];
      let s = 0;
      const why = [];
      if (a.room === 'any') s += 1;
      else if (t.rooms.includes(a.room)) { s += 4; why.push(`suits your ${ROOM_NAMES[a.room]}`); }
      if (t.moods.includes(a.mood)) { s += 3; why.push(`has a ${MOOD_NAMES[a.mood]} feel`); }
      if (a.mat === 'any') s += 1;
      else if (t.mats.includes(a.mat)) { s += 2; why.push(`made with ${MAT_NAMES[a.mat]}`); }
      if (p.price <= a.budget) { s += 3; if (a.budget < 99999) why.push('fits your budget'); }
      else s -= 4;
      const pct = Math.max(30, Math.min(98, Math.round((s / maxScore) * 100)));
      return { product: p, score: s, pct, why };
    }).sort((x, y) => y.score - x.score || y.product.rating - x.product.rating).slice(0, 3);
  }, [step, answers]);

  const restart = () => { setStep(0); setAnswers({}); };
  const done = step >= QUESTIONS.length;
  const current = QUESTIONS[Math.min(step, QUESTIONS.length - 1)];
  const total = results.reduce((sum, r) => sum + r.product.price, 0);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 animate-fadeIn">
      <nav className="text-xs text-charcoal-muted mb-4 flex items-center gap-2">
        <button onClick={() => onNavigate('home')} className="hover:underline">Home</button>
        <span>/</span>
        <span className="text-charcoal font-medium">Find Your Sanctuary</span>
      </nav>

      {!done && (
        <div className="max-w-2xl mx-auto text-center">
          <span className="text-xs font-semibold text-terracotta uppercase tracking-wider">Style quiz · question {step + 1} of {QUESTIONS.length}</span>
          <div className="h-1.5 rounded-full bg-taupe overflow-hidden mt-3 mb-8">
            <div className="h-full bg-terracotta transition-all duration-500" style={{ width: `${(step / QUESTIONS.length) * 100}%` }}></div>
          </div>

          <h1 key={current.id} className="font-serif text-3xl sm:text-4xl font-medium animate-fadeIn">{current.q}</h1>

          <div key={current.id + '-opts'} className={`mt-8 grid gap-3 animate-fadeIn ${current.options.length === 3 ? 'grid-cols-1 sm:grid-cols-3' : 'grid-cols-1 sm:grid-cols-2'}`}>
            {current.options.map(opt => (
              <button
                key={String(opt.v)}
                onClick={() => choose(current.id, opt.v)}
                className={`flex items-center gap-4 text-left rounded-2xl border p-5 transition-all hover:border-terracotta hover:shadow-cozy ${answers[current.id] === opt.v ? 'border-terracotta bg-terracotta-soft' : 'border-taupe bg-sand'}`}
              >
                <span className="text-3xl" aria-hidden="true">{opt.icon}</span>
                <span className="text-sm font-semibold">{opt.label}</span>
              </button>
            ))}
          </div>

          {step > 0 && (
            <button onClick={() => setStep(step - 1)} className="mt-6 text-xs font-semibold text-charcoal-muted hover:text-terracotta">&larr; Back</button>
          )}
        </div>
      )}

      {done && (
        <div className="animate-fadeIn">
          <div className="text-center max-w-xl mx-auto">
            <span className="text-xs font-semibold text-terracotta uppercase tracking-wider">Your sanctuary</span>
            <h1 className="font-serif text-3xl sm:text-5xl font-medium mt-1">Three pieces made for you</h1>
            <p className="text-sm text-charcoal-muted mt-3">Ranked by how well they match your answers.</p>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6">
            {results.map((r, i) => (
              <div key={r.product.id} className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-terracotta">#{i + 1} pick</span>
                  <span className="text-xs font-semibold bg-olive-soft text-olive rounded-full px-2.5 py-1">{r.pct}% match</span>
                </div>
                {renderCard(r.product)}
                <p className="text-[11px] text-charcoal-muted leading-relaxed px-1">
                  {r.why.length ? 'Why: it ' + r.why.join(', ') + '.' : 'A flexible piece that works with most rooms.'}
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
              <button onClick={restart} className="px-5 py-3 rounded-full border border-taupe text-xs font-semibold hover:border-terracotta transition-colors">Retake quiz</button>
              <button
                onClick={() => results.forEach(r => onAddToCart(r.product, 1))}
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
//  ROOM PLANNER
// ============================================================
function RoomPlanner({ onAddToCart, onOpenDetail, onNavigate }) {
  const { fmt } = useMoney();
  const [productId, setProductId] = useState('p1');
  const [widthM, setWidthM] = useState(4.5);
  const [lengthM, setLengthM] = useState(3.8);

  const PRESETS = [
    { label: 'Compact Studio (4×4 m)', w: 4.0, l: 4.0 },
    { label: 'Living Room', w: 5.0, l: 4.0 },
    { label: 'Open Plan', w: 6.5, l: 5.0 },
  ];
  const plannable = PRODUCTS.filter(p => FOOTPRINTS[p.id]);
  const product = PRODUCTS.find(p => p.id === productId);
  const fp = FOOTPRINTS[productId];

  const W = Math.round(widthM * 100);
  const L = Math.round(lengthM * 100);

  const plan = useMemo(() => {
    const options = [{ w: fp.w, d: fp.d, rotated: false }, { w: fp.d, d: fp.w, rotated: true }].map(o => {
      const fits = o.w <= W && o.d <= L;
      let margin;
      if (fp.place === 'wall') margin = L - o.d;
      else if (fp.place === 'center') margin = Math.min((W - o.w) / 2, (L - o.d) / 2);
      else margin = Math.min((W - o.w) / 2, L - o.d);
      return { ...o, fits, margin };
    });
    const fitting = options.filter(o => o.fits).sort((a, b) => b.margin - a.margin);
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
    good:    { label: 'Fits comfortably', color: '#707A5E', icon: '✅' },
    tight:   { label: 'Fits, but it will be snug', color: '#C9962B', icon: '🟡' },
    cramped: { label: 'Fits, but very cramped', color: '#C86D51', icon: '🟠' },
    no:      { label: 'Too big for this room', color: '#B5483A', icon: '⛔' },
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

  const pad = 60;
  const cw = Math.max(W, plan.w);
  const ch = Math.max(L, plan.d);
  const fs = Math.max(cw, ch) / 28;
  const need = fp.need;
  let zone;
  if (fp.place === 'wall') zone = { x: plan.x, y: plan.d, w: plan.w, h: need };
  else if (fp.place === 'center') zone = { x: plan.x - need, y: plan.y - need, w: plan.w + need * 2, h: plan.d + need * 2 };
  else zone = { x: plan.x - need, y: 0, w: plan.w + need * 2, h: plan.d + need };

  const gridX = []; for (let gx = 100; gx < W; gx += 100) gridX.push(gx);
  const gridY = []; for (let gy = 100; gy < L; gy += 100) gridY.push(gy);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 animate-fadeIn">
      <nav className="text-xs text-charcoal-muted mb-4 flex items-center gap-2">
        <button onClick={() => onNavigate('home')} className="hover:underline">Home</button>
        <span>/</span>
        <span className="text-charcoal font-medium">Room Planner</span>
      </nav>

      <div className="max-w-2xl">
        <span className="text-xs font-semibold text-terracotta uppercase tracking-wider">Will it fit?</span>
        <h1 className="font-serif text-3xl sm:text-5xl font-medium mt-1 leading-tight">See it in your room before you buy</h1>
        <p className="text-sm text-charcoal-muted mt-3 leading-relaxed">
          Choose a piece, set the size of your room, and we draw it to scale, including the space you need to walk around it.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-5 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-charcoal-muted mb-3">1 · Choose a piece</h2>
            <div className="grid grid-cols-1 gap-2 max-h-72 overflow-y-auto pr-1">
              {plannable.map(p => (
                <button
                  key={p.id}
                  onClick={() => setProductId(p.id)}
                  className={`flex items-center gap-3 text-left rounded-2xl border p-2.5 transition-all ${productId === p.id ? 'border-terracotta bg-terracotta-soft' : 'border-taupe bg-sand hover:border-terracotta/50'}`}
                >
                  <img src={p.primaryImg} alt="" className="w-12 h-12 rounded-xl object-cover" />
                  <span className="flex-1">
                    <span className="block text-xs font-semibold leading-snug">{p.name}</span>
                    <span className="block text-[11px] text-charcoal-muted">{FOOTPRINTS[p.id].w} × {FOOTPRINTS[p.id].d} cm</span>
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-charcoal-muted mb-3">2 · Your room size</h2>
            <div className="flex flex-wrap gap-2 mb-4">
              {PRESETS.map(pr => (
                <button
                  key={pr.label}
                  onClick={() => { setWidthM(pr.w); setLengthM(pr.l); }}
                  className="px-3.5 py-1.5 rounded-full bg-sand text-xs font-medium hover:bg-taupe/50 transition-colors"
                >
                  {pr.label}
                </button>
              ))}
            </div>
            <label className="block text-xs font-medium mb-1">Width: <strong>{widthM.toFixed(1)} m</strong></label>
            <input type="range" min="2" max="8" step="0.1" value={widthM} onChange={(e) => setWidthM(parseFloat(e.target.value))} className="w-full mb-4" />
            <label className="block text-xs font-medium mb-1">Length: <strong>{lengthM.toFixed(1)} m</strong></label>
            <input type="range" min="2" max="8" step="0.1" value={lengthM} onChange={(e) => setLengthM(parseFloat(e.target.value))} className="w-full" />
          </div>
        </div>

        <div className="lg:col-span-3">
          <div className="rounded-3xl bg-sand border border-taupe/60 p-4 sm:p-6 shadow-cozy">
            <svg viewBox={`${-pad} ${-pad} ${cw + pad * 2} ${ch + pad * 2}`} className="w-full h-auto" role="img" aria-label={`Floor plan of a ${widthM.toFixed(1)} by ${lengthM.toFixed(1)} metre room with ${product.name}`} style={{ maxHeight: '460px' }}>
              <rect x="0" y="0" width={W} height={L} style={{ fill: 'rgb(var(--c-cream))', stroke: 'rgb(var(--c-charcoal))' }} strokeWidth="3" vectorEffect="non-scaling-stroke" />
              {gridX.map(gx => <line key={'gx' + gx} x1={gx} y1="0" x2={gx} y2={L} style={{ stroke: 'rgb(var(--c-taupe))' }} strokeWidth="1" vectorEffect="non-scaling-stroke" />)}
              {gridY.map(gy => <line key={'gy' + gy} x1="0" y1={gy} x2={W} y2={gy} style={{ stroke: 'rgb(var(--c-taupe))' }} strokeWidth="1" vectorEffect="non-scaling-stroke" />)}

              {plan.status !== 'no' && (
                <rect
                  x={Math.max(0, zone.x)} y={Math.max(0, zone.y)}
                  width={Math.min(W, zone.x + zone.w) - Math.max(0, zone.x)}
                  height={Math.min(L, zone.y + zone.h) - Math.max(0, zone.y)}
                  fill={st.color} fillOpacity="0.1" stroke={st.color} strokeDasharray="6 5" strokeWidth="1.5" vectorEffect="non-scaling-stroke" rx="6"
                />
              )}

              <rect x={plan.x} y={plan.y} width={plan.w} height={plan.d} rx="8" fill={st.color} fillOpacity="0.85" stroke={st.color} strokeWidth="2" vectorEffect="non-scaling-stroke" />
              <text x={plan.x + plan.w / 2} y={plan.y + plan.d / 2} textAnchor="middle" dominantBaseline="middle" fontSize={fs} fontWeight="600" fill="#fff">
                {plan.w} × {plan.d} cm
              </text>

              <text x={cw / 2} y={-pad / 2.4} textAnchor="middle" fontSize={fs} style={{ fill: 'rgb(var(--c-charcoal-muted))' }}>{widthM.toFixed(1)} m</text>
              <text x={-pad / 2.2} y={ch / 2} textAnchor="middle" fontSize={fs} transform={`rotate(-90 ${-pad / 2.2} ${ch / 2})`} style={{ fill: 'rgb(var(--c-charcoal-muted))' }}>{lengthM.toFixed(1)} m</text>
            </svg>
            <p className="text-[11px] text-charcoal-muted text-center mt-2">Each grid square is 1 m × 1 m. Dashed area = space to walk.</p>
          </div>

          <div className="mt-5 rounded-3xl border p-5 sm:p-6" style={{ borderColor: st.color + '66', background: st.color + '14' }}>
            <p className="font-serif text-xl font-medium flex items-center gap-2"><span aria-hidden="true">{st.icon}</span> {st.label}</p>
            <p className="text-xs sm:text-sm text-charcoal-muted leading-relaxed mt-2">{message}</p>
            <p className="text-xs text-charcoal-muted mt-1">The piece takes up about {floorUsed}% of your floor.</p>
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

// Render App
