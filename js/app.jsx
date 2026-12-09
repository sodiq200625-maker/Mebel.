// --- MAIN APP COMPONENT ---
function App() {
  const scrollY = useScrollY();

  // First-loading curtain state
  const [isInitialLoading, setIsInitialLoading] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => setIsInitialLoading(false), 1250);
    return () => clearTimeout(timer);
  }, []);

  // Navigation state
  const [currentView, setCurrentView] = useState('home');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedProductId, setSelectedProductId] = useState(null);
  const [sortOption, setSortOption] = useState('featured');

  // Drawer & Modal states
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [checkoutModalOpen, setCheckoutModalOpen] = useState(false);
  const [policyModal, setPolicyModal] = useState(null);

  // E-commerce state
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [toastMessage, setToastMessage] = useState(null);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);

  // --- Currency ---
  const [currency, setCurrencyState] = useState(() => {
    try { return localStorage.getItem('mebel-currency') || 'USD'; } catch (e) { return 'USD'; }
  });
  const [rates, setRates] = useState(FALLBACK_RATES);
  const [rateStatus, setRateStatus] = useState('loading');
  const [rateUpdated, setRateUpdated] = useState('');

  const setCurrency = (code) => {
    setCurrencyState(code);
    try { localStorage.setItem('mebel-currency', code); } catch (e) {}
  };

  useEffect(() => {
    let cancelled = false;
    fetch('https://open.er-api.com/v6/latest/USD')
      .then(r => r.json())
      .then(data => {
        if (cancelled || !data || data.result !== 'success') throw new Error('bad rates');
        const next = {};
        CURRENCIES.forEach(c => { next[c.code] = data.rates[c.code] || FALLBACK_RATES[c.code]; });
        setRates(next);
        setRateStatus('live');
        setRateUpdated(data.time_last_update_utc ? new Date(data.time_last_update_utc).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' }) : '');
      })
      .catch(() => { if (!cancelled) setRateStatus('offline'); });
    return () => { cancelled = true; };
  }, []);

  const fmt = (usd) => {
    const info = CURRENCIES.find(c => c.code === currency) || CURRENCIES[0];
    let value = usd * (rates[currency] || 1);
    if (currency === 'KRW') value = Math.round(value / 1000) * 1000;
    else if (currency === 'JPY' || currency === 'RUB') value = Math.round(value / 100) * 100;
    else value = Math.round(value);
    try {
      return new Intl.NumberFormat(info.locale, { style: 'currency', currency, maximumFractionDigits: 0 }).format(value);
    } catch (e) {
      return currency + ' ' + value.toLocaleString();
    }
  };
  const money = { fmt, currency, rates, rateStatus, rateUpdated, setCurrency };

  // --- Evening (warm dark) mode ---
  const [evening, setEvening] = useState(() => {
    try { return localStorage.getItem('mebel-evening') === '1'; } catch (e) { return false; }
  });
  useEffect(() => {
    document.documentElement.classList.toggle('evening', evening);
    try { localStorage.setItem('mebel-evening', evening ? '1' : '0'); } catch (e) {}
  }, [evening]);

  // Image fallback handler
  useEffect(() => {
    const onImgError = (ev) => {
      const el = ev.target;
      if (el && el.tagName === 'IMG' && el.dataset.fallback !== '1') {
        el.dataset.fallback = '1';
        el.src = IMG_FALLBACK;
      }
    };
    window.addEventListener('error', onImgError, true);
    return () => window.removeEventListener('error', onImgError, true);
  }, []);

  // Esc closes modals
  useEffect(() => {
    const onKey = (ev) => {
      if (ev.key === 'Escape') {
        setIsCartOpen(false); setIsSearchOpen(false); setPolicyModal(null); setCheckoutModalOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const toggleWishlist = (id, e) => {
    if (e) e.stopPropagation();
    if (wishlist.includes(id)) {
      setWishlist(wishlist.filter(item => item !== id));
      showToast("Removed from your wishlist sanctuary");
    } else {
      setWishlist([...wishlist, id]);
      showToast("Saved to your wishlist sanctuary");
    }
  };

  const addToCart = (product, quantity = 1, e) => {
    if (e) e.stopPropagation();
    setCart(prevCart => {
      const existingIndex = prevCart.findIndex(item => item.product.id === product.id);
      if (existingIndex > -1) {
        return prevCart.map((item, i) => i === existingIndex ? { ...item, quantity: item.quantity + quantity } : item);
      }
      return [...prevCart, { product, quantity, selectedColor: 'Natural Finish' }];
    });
    showToast(`Added ${product.name} to your cart`);
    setIsCartOpen(true);
  };

  const updateCartQuantity = (productId, delta) => {
    setCart(prevCart =>
      prevCart.map(item => {
        if (item.product.id === productId) {
          const newQty = item.quantity + delta;
          return newQty > 0 ? { ...item, quantity: newQty } : null;
        }
        return item;
      }).filter(Boolean)
    );
  };

  const cartSubtotal = useMemo(() => {
    return cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  }, [cart]);

  const cartItemCount = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.quantity, 0);
  }, [cart]);

  const filteredProducts = useMemo(() => {
    let list = PRODUCTS;
    if (selectedCategory !== 'all') {
      list = list.filter(p => p.category === selectedCategory);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(p => p.name.toLowerCase().includes(q) || p.shortDesc.toLowerCase().includes(q) || p.categoryName.toLowerCase().includes(q));
    }
    if (sortOption === 'price-low') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortOption === 'price-high') {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (sortOption === 'rating') {
      list = [...list].sort((a, b) => b.rating - a.rating);
    }
    return list;
  }, [selectedCategory, searchQuery, sortOption]);

  const openProductDetail = (productId) => {
    setSelectedProductId(productId);
    setCurrentView('productDetail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToView = (viewName, category = 'all') => {
    setCurrentView(viewName);
    if (category) setSelectedCategory(category);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const selectedProductObj = useMemo(() => {
    return PRODUCTS.find(p => p.id === selectedProductId) || PRODUCTS[0];
  }, [selectedProductId]);

  const renderCard = (product) => (
    <ProductCard
      key={product.id}
      product={product}
      isWishlisted={wishlist.includes(product.id)}
      onToggleWishlist={toggleWishlist}
      onOpenDetail={openProductDetail}
      onAddToCart={addToCart}
    />
  );

  const NAV_ITEMS = [
    { label: 'Shop', view: 'shop', category: 'all' },
    { label: 'Collections', view: 'shop', category: 'sofas' },
    { label: 'Cozy Weather', view: 'weather', isNew: true },
    { label: 'Style Quiz', view: 'quiz', isNew: true },
    { label: 'Room Planner', view: 'planner', isNew: true },
    { label: 'Our Philosophy', view: 'about' },
    { label: 'Contact', view: 'contact' },
  ];
  const isNavActive = (item) =>
    item.view === 'shop' && currentView === 'shop'
      ? (item.category === 'all' ? selectedCategory !== 'sofas' : selectedCategory === 'sofas')
      : currentView === item.view;

  // Smooth scroll parallax offsets for the Hero section ("furniture moving away as you scroll")
  const heroImgTranslateY = Math.min(scrollY * 0.28, 160);
  const heroImgScale = 1 + Math.min(scrollY * 0.00025, 0.14);
  const heroTextTranslateY = Math.min(scrollY * -0.14, 0);
  const heroTextOpacity = Math.max(1 - scrollY / 520, 0.15);

  return (
    <MoneyCtx.Provider value={money}>
    <CozyLoader isLoading={isInitialLoading} />
    <div className="min-h-screen flex flex-col justify-between bg-cream text-charcoal">

      {/* --- ANNOUNCEMENT BANNER --- */}
      <div className="bg-sand border-b border-taupe/60 text-xs py-2 px-4 text-center tracking-wide font-medium text-charcoal-muted flex justify-center items-center gap-2">
        <span>🕯️ Complimentary White-Glove Home Delivery on orders over {fmt(FREE_DELIVERY_USD)}</span>
        <span className="hidden md:inline">•</span>
        <span className="hidden md:inline">30-Day Calm In-Home Trial</span>
      </div>

      {/* --- STICKY HEADER --- */}
      <header className="sticky top-0 z-40 bg-cream/90 backdrop-blur-md border-b border-taupe/40 transition-all">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">

          <button
            onClick={() => navigateToView('home')}
            className="text-left group flex items-baseline gap-1 shrink-0"
            aria-label="MEBEL Home"
          >
            <span className="font-serif text-2xl sm:text-3xl font-semibold tracking-wider text-charcoal group-hover:text-terracotta transition-colors">
              MEBEL
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-terracotta inline-block"></span>
          </button>

          <nav className="hidden xl:flex items-center gap-6 text-sm tracking-wide font-medium" aria-label="Main">
            {NAV_ITEMS.map(item => (
              <button
                key={item.label}
                onClick={() => navigateToView(item.view, item.category || 'all')}
                className={`transition-colors relative py-1 whitespace-nowrap ${isNavActive(item) ? 'text-terracotta font-semibold' : 'text-charcoal-muted hover:text-charcoal'}`}
              >
                {item.label}
                {item.isNew && <span className="absolute -top-1.5 -right-5 text-[8px] leading-none font-bold bg-terracotta text-white rounded-full px-1 py-0.5">NEW</span>}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-1 sm:gap-3">
            <label className="relative flex items-center" title={rateStatus === 'live' ? `Live exchange rates${rateUpdated ? ' · updated ' + rateUpdated : ''}` : rateStatus === 'loading' ? 'Loading exchange rates…' : 'Offline: showing approximate rates'}>
              <span className="sr-only">Currency</span>
              <span className={`absolute left-2 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full ${rateStatus === 'live' ? 'bg-olive' : rateStatus === 'loading' ? 'bg-taupe-muted animate-pulse' : 'bg-terracotta'}`}></span>
              <select
                value={currency}
                onChange={(e) => { setCurrency(e.target.value); showToast(`Prices now shown in ${e.target.value}`); }}
                className="appearance-none bg-sand border border-taupe rounded-full pl-5 pr-2 py-1.5 text-xs font-semibold text-charcoal cursor-pointer"
              >
                {CURRENCIES.map(c => <option key={c.code} value={c.code}>{c.flag} {c.code}</option>)}
              </select>
            </label>

            <button
              onClick={() => setEvening(!evening)}
              className="p-2 text-charcoal hover:text-terracotta transition-colors"
              aria-label={evening ? 'Switch to daylight mode' : 'Switch to cozy evening mode'}
              title={evening ? 'Daylight mode' : 'Cozy evening mode'}
            >
              {evening ? <IconSun /> : <IconMoon />}
            </button>

            <button
              onClick={() => setIsSearchOpen(true)}
              className="p-2 text-charcoal hover:text-terracotta transition-colors"
              aria-label="Search items"
            >
              <IconSearch />
            </button>

            <button
              onClick={() => navigateToView('wishlist')}
              className="p-2 text-charcoal hover:text-terracotta transition-colors relative"
              aria-label="View Wishlist"
            >
              <IconHeart filled={wishlist.length > 0} />
              {wishlist.length > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-terracotta text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </button>

            <button
              onClick={() => setIsCartOpen(true)}
              className="p-2 text-charcoal hover:text-terracotta transition-colors relative flex items-center gap-1.5"
              aria-label="View Shopping Cart"
            >
              <IconBag />
              {cartItemCount > 0 && <span className="text-xs font-semibold hidden sm:inline">{fmt(cartSubtotal)}</span>}
              {cartItemCount > 0 && (
                <span className="w-5 h-5 bg-terracotta text-white text-xs font-bold rounded-full flex items-center justify-center">
                  {cartItemCount}
                </span>
              )}
            </button>
          </div>
        </div>

        <nav className="xl:hidden border-t border-taupe/40" aria-label="Main (compact)">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center gap-2 overflow-x-auto no-scrollbar py-2">
            <button
              onClick={() => navigateToView('home')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${currentView === 'home' ? 'bg-terracotta text-white' : 'bg-sand text-charcoal hover:bg-taupe/50'}`}
            >
              Home
            </button>
            {NAV_ITEMS.map(item => (
              <button
                key={item.label}
                onClick={() => navigateToView(item.view, item.category || 'all')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${isNavActive(item) ? 'bg-terracotta text-white' : 'bg-sand text-charcoal hover:bg-taupe/50'}`}
              >
                {item.label}{item.isNew && <span className="ml-1 text-[8px] font-bold align-top opacity-80">NEW</span>}
              </button>
            ))}
          </div>
        </nav>
      </header>

      {/* --- SEARCH OVERLAY MODAL --- */}
      {isSearchOpen && (
        <div className="fixed inset-0 z-50 bg-charcoal/40 backdrop-blur-sm flex items-start justify-center pt-20 px-4">
          <div className="bg-cream rounded-2xl max-w-2xl w-full p-6 shadow-cozy border border-taupe relative animate-fadeIn">
            <div className="flex items-center justify-between border-b border-taupe/60 pb-3">
              <div className="flex items-center gap-3 flex-1">
                <IconSearch />
                <input
                  type="text"
                  placeholder="Search furniture, lighting, rugs, or decor..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  autoFocus
                  className="w-full bg-transparent text-base focus:outline-none text-charcoal"
                />
              </div>
              <button onClick={() => { setIsSearchOpen(false); setSearchQuery(''); }} aria-label="Close search" className="p-1 text-charcoal-muted hover:text-charcoal">
                <IconClose />
              </button>
            </div>

            <div className="mt-4 max-h-80 overflow-y-auto space-y-3">
              {searchQuery.trim() && filteredProducts.length === 0 ? (
                <p className="text-sm text-charcoal-muted text-center py-8">No sanctuaries found for "{searchQuery}"</p>
              ) : (
                filteredProducts.slice(0, 6).map(item => (
                  <div
                    key={item.id}
                    onClick={() => {
                      openProductDetail(item.id);
                      setIsSearchOpen(false);
                      setSearchQuery('');
                    }}
                    className="flex items-center gap-4 p-2 rounded-xl hover:bg-sand/60 cursor-pointer transition-colors"
                  >
                    <img src={item.primaryImg} alt={item.name} className="w-12 h-12 object-cover rounded-lg" />
                    <div className="flex-1">
                      <h4 className="text-sm font-semibold">{item.name}</h4>
                      <span className="text-xs text-charcoal-muted">{item.categoryName} • {fmt(item.price)}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* --- TOAST NOTIFICATION POPUP --- */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-charcoal text-cream px-5 py-3 rounded-xl shadow-lg text-xs font-medium flex items-center gap-3 animate-slideUp" role="status">
          <span>🕯️ {toastMessage}</span>
        </div>
      )}

      {/* --- DYNAMIC MAIN CONTENT PAGES --- */}
      <main className="flex-grow">

        {/* VIEW 1: HOME PAGE */}
        {currentView === 'home' && (
          <div>
            {/* PARALLAX HERO SECTION (Furniture gently drifts away as you scroll) */}
            <section className="relative max-w-6xl mx-auto my-6 px-4 sm:px-6 lg:px-8">
              <div className="relative rounded-3xl overflow-hidden shadow-cozy min-h-[500px] sm:min-h-[600px] flex items-center bg-sand">
                <img
                  src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=80"
                  alt="Cozy Scandinavian Living Room Sanctuary"
                  style={{
                    transform: `translate3d(0, ${heroImgTranslateY}px, 0) scale(${heroImgScale})`,
                    willChange: 'transform'
                  }}
                  className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-75 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-cream/95 via-cream/70 to-transparent sm:w-3/4"></div>

                <div
                  style={{
                    transform: `translate3d(0, ${heroTextTranslateY}px, 0)`,
                    opacity: heroTextOpacity,
                    willChange: 'transform, opacity'
                  }}
                  className="relative z-10 p-8 sm:p-14 max-w-xl"
                >
                  <span className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-semibold text-terracotta mb-3 bg-cream/80 backdrop-blur-xs px-3 py-1 rounded-full border border-taupe/50">
                    <span>🕯️</span> Quiet Luxury & Japandi Craft
                  </span>
                  <h1 className="font-serif text-3xl sm:text-5xl font-medium tracking-tight leading-tight text-charcoal mb-4">
                    Crafting Sanctuaries of Calm & Warmth
                  </h1>
                  <p className="text-sm sm:text-base text-charcoal-muted leading-relaxed mb-8">
                    Thoughtfully sculpted furniture designed to slow down the evening. Natural oak grains, tactile wool bouclé, and warm lantern light.
                  </p>
                  <div className="flex flex-wrap items-center gap-4">
                    <button
                      onClick={() => navigateToView('shop', 'all')}
                      className="px-7 py-3.5 rounded-full bg-terracotta text-white text-xs sm:text-sm font-semibold hover:bg-terracotta-hover transition-all shadow-md hover:shadow-lg"
                    >
                      Shop All 12 Pieces
                    </button>
                    <button
                      onClick={() => navigateToView('quiz')}
                      className="px-6 py-3.5 rounded-full border border-charcoal/20 bg-cream/80 backdrop-blur-sm text-xs sm:text-sm font-medium hover:bg-cream transition-colors"
                    >
                      Take Style Quiz
                    </button>
                  </div>
                </div>

                {/* Subtle scroll down cue */}
                <div
                  style={{ opacity: Math.max(1 - scrollY / 180, 0) }}
                  className="hidden sm:flex absolute bottom-5 right-8 z-10 items-center gap-2 text-[11px] font-medium tracking-wider uppercase text-charcoal bg-cream/80 backdrop-blur-sm px-3.5 py-1.5 rounded-full border border-taupe/50"
                >
                  <span>Scroll to explore</span>
                  <span className="animate-bounce">↓</span>
                </div>
              </div>
            </section>

            {/* STUDIO TOOLS */}
            <ScrollReveal>
              <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10">
                <div className="text-center max-w-xl mx-auto mb-8">
                  <span className="text-xs font-semibold text-terracotta tracking-wider uppercase">Try it yourself</span>
                  <h2 className="font-serif text-2xl sm:text-3xl font-medium mt-1">Your Home, Your Way</h2>
                  <p className="text-xs sm:text-sm text-charcoal-muted mt-2">Three little tools that make choosing furniture calmer, and a bit more fun.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {[
                    { view: 'weather', icon: '🌤️', title: 'Cozy Weather', tag: 'Live data', text: 'Type any city. We check the weather there right now and suggest the pieces that suit the day.' },
                    { view: 'quiz', icon: '🪴', title: 'Find Your Sanctuary', tag: '1 minute', text: 'Four quick questions about your room and mood, and we pick your best-matching pieces.' },
                    { view: 'planner', icon: '📐', title: 'Room Planner', tag: 'Will it fit?', text: 'Enter your room size and see a to-scale drawing of how a sofa, bed, rug or table would sit in it.' },
                  ].map(tool => (
                    <button
                      key={tool.view}
                      onClick={() => navigateToView(tool.view)}
                      className="group text-left rounded-3xl bg-sand border border-taupe/60 p-6 hover:border-terracotta/50 hover:shadow-cozy-hover transition-all"
                    >
                      <div className="flex items-center justify-between mb-5">
                        <span className="text-3xl" aria-hidden="true">{tool.icon}</span>
                        <span className="text-[10px] font-semibold uppercase tracking-wider text-olive bg-olive-soft rounded-full px-2.5 py-1">{tool.tag}</span>
                      </div>
                      <h3 className="font-serif text-xl font-medium group-hover:text-terracotta transition-colors">{tool.title}</h3>
                      <p className="text-xs text-charcoal-muted leading-relaxed mt-2">{tool.text}</p>
                      <span className="inline-block mt-4 text-xs font-semibold text-terracotta">Open &rarr;</span>
                    </button>
                  ))}
                </div>
              </section>
            </ScrollReveal>

            {/* FEATURED CATEGORIES GRID */}
            <ScrollReveal>
              <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8">
                  <div>
                    <span className="text-xs font-semibold text-terracotta tracking-wider uppercase">Curated Spaces</span>
                    <h2 className="font-serif text-2xl sm:text-3xl font-medium mt-1">Explore by Category</h2>
                  </div>
                  <button
                    onClick={() => navigateToView('shop', 'all')}
                    className="text-xs font-semibold text-terracotta hover:underline mt-2 sm:mt-0 flex items-center gap-1"
                  >
                    <span>View All Categories</span> &rarr;
                  </button>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                  {CATEGORIES.filter(c => c.id !== 'all').map(cat => (
                    <div
                      key={cat.id}
                      onClick={() => navigateToView('shop', cat.id)}
                      className="group cursor-pointer rounded-2xl bg-sand p-3 border border-taupe/40 hover:border-terracotta/40 transition-all hover:shadow-cozy text-center"
                    >
                      <div className="img-zoom-container rounded-xl h-28 mb-3">
                        <img src={cat.image} alt={cat.name} className="w-full h-full object-cover" />
                      </div>
                      <h3 className="text-xs font-semibold text-charcoal group-hover:text-terracotta transition-colors">{cat.name}</h3>
                    </div>
                  ))}
                </div>
              </section>
            </ScrollReveal>

            {/* SIGNATURE COLLECTIONS (8 Featured Pieces with Staggered Scroll Reveal) */}
            <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
              <ScrollReveal>
                <div className="text-center max-w-lg mx-auto mb-10">
                  <span className="text-xs font-semibold text-terracotta tracking-wider uppercase">Handpicked Pieces</span>
                  <h2 className="font-serif text-3xl font-medium mt-1">Signature Collections</h2>
                  <p className="text-xs text-charcoal-muted mt-2">Every piece is sustainably sourced, precision-assembled, and finished with organic matte oils.</p>
                </div>
              </ScrollReveal>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {PRODUCTS.slice(0, 8).map((product, idx) => (
                  <ScrollReveal key={product.id} delay={(idx % 4) * 90}>
                    <ProductCard
                      product={product}
                      isWishlisted={wishlist.includes(product.id)}
                      onToggleWishlist={toggleWishlist}
                      onOpenDetail={openProductDetail}
                      onAddToCart={addToCart}
                    />
                  </ScrollReveal>
                ))}
              </div>

              <div className="text-center mt-10">
                <button
                  onClick={() => navigateToView('shop', 'all')}
                  className="px-7 py-3 rounded-full border border-terracotta text-terracotta text-xs font-semibold hover:bg-terracotta hover:text-white transition-all"
                >
                  Explore Full Catalog ({PRODUCTS.length} Pieces) &rarr;
                </button>
              </div>
            </section>

            {/* VALUE & PHILOSOPHY BANNER WITH SUBTLE DEPTH DRIFT */}
            <ScrollReveal>
              <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
                <div className="rounded-3xl bg-sand p-8 sm:p-14 border border-taupe/60 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
                  <div>
                    <span className="text-xs font-semibold text-olive uppercase tracking-wider">Natural Materials</span>
                    <h2 className="font-serif text-2xl sm:text-4xl font-medium mt-2 leading-tight">
                      Built from sustainably harvested European Oak, Mulberry Paper & Natural Clay
                    </h2>
                    <p className="text-xs sm:text-sm text-charcoal-muted mt-4 leading-relaxed">
                      We reject throwaway culture. MEBEL collaborates with artisan workshops to craft heirloom furniture that ages gracefully alongside your home memories.
                    </p>
                    <div className="mt-6 flex gap-6 text-xs font-medium text-charcoal">
                      <div><strong className="block text-base font-serif text-terracotta">100%</strong> FSC-Certified Timber</div>
                      <div><strong className="block text-base font-serif text-terracotta">Zero</strong> VOC Organic Finishes</div>
                    </div>
                  </div>
                  <div className="rounded-2xl overflow-hidden shadow-cozy h-64 sm:h-80 img-zoom-container">
                    <img
                      src="https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&w=1000&q=80"
                      alt="Wood Crafting Details"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </section>
            </ScrollReveal>

            {/* TRUST & VALUES SECTION */}
            <ScrollReveal>
              <TrustSection />
            </ScrollReveal>
          </div>
        )}

        {/* VIEW 2: SHOP CATALOG PAGE */}
        {currentView === 'shop' && (
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
            <nav className="text-xs text-charcoal-muted mb-4 flex items-center gap-2">
              <button onClick={() => navigateToView('home')} className="hover:underline">Home</button>
              <span>/</span>
              <span className="text-charcoal font-medium capitalize">Shop ({selectedCategory})</span>
            </nav>

            <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-taupe/60 pb-6 mb-8 gap-4">
              <div>
                <h1 className="font-serif text-3xl sm:text-4xl font-medium">Furniture Sanctuary Collection</h1>
                <p className="text-xs text-charcoal-muted mt-1">Explore {PRODUCTS.length} quiet luxury pieces for living, dining, resting, and ambient lighting.</p>
              </div>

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

            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-4 mb-8">
              {CATEGORIES.map(cat => (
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

            {filteredProducts.length === 0 ? (
              <div className="text-center py-20 bg-sand/40 rounded-3xl">
                <p className="text-base text-charcoal font-medium">No items matched your category filter.</p>
                <button
                  onClick={() => setSelectedCategory('all')}
                  className="mt-3 text-xs text-terracotta underline font-semibold"
                >
                  Clear Category Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {filteredProducts.map((product, idx) => (
                  <ScrollReveal key={product.id} delay={(idx % 4) * 75}>
                    <ProductCard
                      product={product}
                      isWishlisted={wishlist.includes(product.id)}
                      onToggleWishlist={toggleWishlist}
                      onOpenDetail={openProductDetail}
                      onAddToCart={addToCart}
                    />
                  </ScrollReveal>
                ))}
              </div>
            )}
          </div>
        )}

        {/* VIEW 3: PRODUCT DETAIL PAGE */}
        {currentView === 'productDetail' && (
          <ProductDetailView
            product={selectedProductObj}
            isWishlisted={wishlist.includes(selectedProductObj.id)}
            onToggleWishlist={toggleWishlist}
            onAddToCart={addToCart}
            onNavigateHome={() => navigateToView('home')}
            onNavigateShop={() => navigateToView('shop', 'all')}
            onOpenProduct={openProductDetail}
            allProducts={PRODUCTS}
            wishlist={wishlist}
          />
        )}

        {/* VIEW 4: ABOUT PAGE */}
        {currentView === 'about' && (
          <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 animate-fadeIn">
            <nav className="text-xs text-charcoal-muted mb-6 flex items-center gap-2">
              <button onClick={() => navigateToView('home')} className="hover:underline">Home</button>
              <span>/</span>
              <span className="text-charcoal font-medium">Our Philosophy</span>
            </nav>

            <span className="text-xs font-semibold text-terracotta uppercase tracking-wider">The MEBEL Heritage</span>
            <h1 className="font-serif text-3xl sm:text-5xl font-medium mt-2 mb-6">Designing Warmth, Stillness & Sanctuary</h1>

            <div className="rounded-2xl overflow-hidden mb-8 h-80 shadow-cozy">
              <img src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80" alt="MEBEL Showroom Aesthetic" className="w-full h-full object-cover" />
            </div>

            <div className="prose prose-stone max-w-none text-sm text-charcoal-muted leading-relaxed space-y-4">
              <p>
                Founded with a singular vision, <strong>MEBEL</strong> bridges the quiet simplicity of Scandinavian living (Hygge) with Japanese reverence for raw natural texture (Wabi-Sabi). We believe your home should be a calming sanctuary from the noise of modern life.
              </p>
              <p>
                Every table, lounge chair, rug, and lighting fixture in our showroom begins with ethical material selection: FSC-certified solid European white oak, unglazed stoneware clay, handmade mulberry paper, and organic wool textiles.
              </p>
              <p>
                We reject mass manufacturing in favor of slow, durable craftsmanship that gains character over decades.
              </p>
            </div>

            <div className="mt-12 p-8 bg-sand rounded-3xl border border-taupe flex flex-col sm:flex-row items-center justify-between gap-6">
              <div>
                <h3 className="font-serif text-xl font-medium">Experience Our Calm Showroom</h3>
                <p className="text-xs text-charcoal-muted mt-1">Visit our studio space for personal design consultations & tea.</p>
              </div>
              <button onClick={() => navigateToView('contact')} className="px-6 py-3 rounded-full bg-terracotta text-white text-xs font-semibold whitespace-nowrap">
                Schedule Visit
              </button>
            </div>
          </div>
        )}

        {/* VIEW 5: CONTACT PAGE */}
        {currentView === 'contact' && (
          <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 animate-fadeIn">
            <nav className="text-xs text-charcoal-muted mb-6 flex items-center gap-2">
              <button onClick={() => navigateToView('home')} className="hover:underline">Home</button>
              <span>/</span>
              <span className="text-charcoal font-medium">Contact Us</span>
            </nav>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div>
                <span className="text-xs font-semibold text-terracotta uppercase tracking-wider">Get in Touch</span>
                <h1 className="font-serif text-3xl font-medium mt-1 mb-4">We are here to assist your sanctuary</h1>
                <p className="text-xs text-charcoal-muted leading-relaxed mb-6">
                  Have questions regarding dimensions, fabric swatches, or custom interior advice? Send us a message or pop into our physical studio.
                </p>

                <div className="space-y-4 text-xs">
                  <div>
                    <strong className="block font-semibold text-charcoal">MEBEL Studio & Showroom:</strong>
                    <span className="text-charcoal-muted">Hannam-daero 42-gil, Yongsan-gu, Seoul</span>
                  </div>
                  <div>
                    <strong className="block font-semibold text-charcoal">Concierge Email:</strong>
                    <span className="text-charcoal-muted">hello@mebel-sanctuary.com</span>
                  </div>
                  <div>
                    <strong className="block font-semibold text-charcoal">Customer Care Hours:</strong>
                    <span className="text-charcoal-muted">Mon–Sat: 10:00 - 19:00 KST</span>
                  </div>
                </div>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  showToast("Thank you! Your message has been sent to our concierge.");
                  e.target.reset();
                }}
                className="bg-sand p-6 rounded-2xl border border-taupe space-y-4"
              >
                <h3 className="font-serif text-lg font-medium">Send a Message</h3>
                <div>
                  <label className="block text-xs font-medium text-charcoal-muted mb-1">Your Name</label>
                  <input type="text" required className="w-full bg-cream border border-taupe rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-terracotta" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-charcoal-muted mb-1">Email Address</label>
                  <input type="email" required className="w-full bg-cream border border-taupe rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-terracotta" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-charcoal-muted mb-1">Message</label>
                  <textarea rows="4" required className="w-full bg-cream border border-taupe rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-terracotta resize-none"></textarea>
                </div>
                <button type="submit" className="w-full py-3 rounded-full bg-terracotta text-white text-xs font-semibold hover:bg-terracotta-hover transition-colors">
                  Send Enquiry
                </button>
              </form>
            </div>
          </div>
        )}

        {/* VIEW 6: WISHLIST VIEW */}
        {currentView === 'wishlist' && (
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fadeIn">
            <nav className="text-xs text-charcoal-muted mb-4 flex items-center gap-2">
              <button onClick={() => navigateToView('home')} className="hover:underline">Home</button>
              <span>/</span>
              <span className="text-charcoal font-medium">Wishlist Sanctuary</span>
            </nav>

            <h1 className="font-serif text-3xl font-medium mb-6">Your Saved Pieces ({wishlist.length})</h1>

            {wishlist.length === 0 ? (
              <div className="text-center py-20 bg-sand/40 rounded-3xl">
                <p className="text-sm text-charcoal-muted mb-4">Your wishlist is currently empty.</p>
                <button onClick={() => navigateToView('shop', 'all')} className="px-6 py-2.5 bg-terracotta text-white text-xs font-semibold rounded-full">
                  Explore Collection
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {PRODUCTS.filter(p => wishlist.includes(p.id)).map(product => (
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
        )}

        {/* VIEW 7: COZY WEATHER */}
        {currentView === 'weather' && (
          <WeatherPage renderCard={renderCard} onNavigate={navigateToView} />
        )}

        {/* VIEW 8: STYLE QUIZ */}
        {currentView === 'quiz' && (
          <StyleQuiz renderCard={renderCard} onAddToCart={addToCart} onNavigate={navigateToView} />
        )}

        {/* VIEW 9: ROOM PLANNER */}
        {currentView === 'planner' && (
          <RoomPlanner onAddToCart={addToCart} onOpenDetail={openProductDetail} onNavigate={navigateToView} />
        )}

      </main>

      {/* --- SLIDE-OVER CART DRAWER --- */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <div
            className="absolute inset-0 bg-charcoal/40 backdrop-blur-xs transition-opacity"
            onClick={() => setIsCartOpen(false)}
          ></div>

          <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
            <div className="w-screen max-w-md bg-cream shadow-drawer border-l border-taupe p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-taupe">
                  <div className="flex items-center gap-2">
                    <IconBag />
                    <h2 className="font-serif text-xl font-medium">Your Shopping Sanctuary</h2>
                  </div>
                  <button onClick={() => setIsCartOpen(false)} className="p-1 text-charcoal-muted hover:text-charcoal">
                    <IconClose />
                  </button>
                </div>

                <div className="mt-6 space-y-4 max-h-[55vh] overflow-y-auto pr-1">
                  {cart.length === 0 ? (
                    <p className="text-xs text-charcoal-muted text-center py-12">Your cart is feeling light. Add cozy pieces to begin.</p>
                  ) : (
                    cart.map(item => (
                      <div key={item.product.id} className="flex gap-4 p-3 rounded-2xl bg-sand/60 border border-taupe/40">
                        <img src={item.product.primaryImg} alt={item.product.name} className="w-20 h-20 object-cover rounded-xl" />
                        <div className="flex-1 flex flex-col justify-between">
                          <div>
                            <div className="flex justify-between items-start">
                              <h4 className="text-xs font-semibold text-charcoal leading-snug">{item.product.name}</h4>
                              <button onClick={() => updateCartQuantity(item.product.id, -item.quantity)} className="text-[10px] text-charcoal-muted hover:text-red-500">Remove</button>
                            </div>
                            <span className="text-[11px] text-charcoal-muted mt-0.5 block">{item.selectedColor}</span>
                          </div>

                          <div className="flex justify-between items-center mt-2">
                            <div className="flex items-center border border-taupe rounded-lg bg-cream">
                              <button onClick={() => updateCartQuantity(item.product.id, -1)} className="px-2 py-0.5 text-xs">-</button>
                              <span className="px-2 text-xs font-semibold">{item.quantity}</span>
                              <button onClick={() => updateCartQuantity(item.product.id, 1)} className="px-2 py-0.5 text-xs">+</button>
                            </div>
                            <span className="text-xs font-semibold">{fmt(item.product.price * item.quantity)}</span>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {cart.length > 0 && (
                <div className="border-t border-taupe pt-4 space-y-3">
                  <div>
                    <div className="h-1.5 rounded-full bg-taupe overflow-hidden">
                      <div className="h-full bg-olive transition-all duration-500" style={{ width: `${Math.min(100, (cartSubtotal / FREE_DELIVERY_USD) * 100)}%` }}></div>
                    </div>
                    <p className="text-[11px] text-charcoal-muted mt-1.5">
                      {cartSubtotal >= FREE_DELIVERY_USD
                        ? '🎉 You have unlocked free white-glove delivery'
                        : `Add ${fmt(FREE_DELIVERY_USD - cartSubtotal)} more for free white-glove delivery`}
                    </p>
                  </div>
                  <div className="flex justify-between text-xs text-charcoal-muted">
                    <span>Delivery</span>
                    <span className={cartSubtotal >= FREE_DELIVERY_USD ? 'text-olive font-semibold' : ''}>
                      {cartSubtotal >= FREE_DELIVERY_USD ? 'Free (White Glove)' : 'Calculated at checkout'}
                    </span>
                  </div>
                  <div className="flex justify-between text-base font-serif font-semibold text-charcoal">
                    <span>Subtotal</span>
                    <span>{fmt(cartSubtotal)}</span>
                  </div>
                  <button
                    onClick={() => {
                      setIsCartOpen(false);
                      setCheckoutModalOpen(true);
                    }}
                    className="w-full py-3.5 rounded-full bg-terracotta text-white text-xs font-semibold hover:bg-terracotta-hover transition-colors shadow-md"
                  >
                    Proceed to Checkout
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* --- CHECKOUT SIMULATOR MODAL --- */}
      {checkoutModalOpen && (
        <div className="fixed inset-0 z-50 bg-charcoal/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-cream rounded-3xl max-w-md w-full p-6 shadow-cozy border border-taupe text-center animate-fadeIn">
            <span className="text-3xl">🕊️</span>
            <h3 className="font-serif text-2xl font-medium mt-2">Order Confirmed</h3>
            <p className="text-xs text-charcoal-muted mt-2 leading-relaxed">
              Thank you for exploring the MEBEL sanctuary. Our concierge will coordinate your white-glove room placement shortly.
            </p>
            <div className="my-6 p-4 bg-sand rounded-2xl text-xs text-left space-y-1 border border-taupe/40">
              <div className="flex justify-between"><span>Items ({cartItemCount}):</span> <strong>{fmt(cartSubtotal)}</strong></div>
              <div className="flex justify-between"><span>Delivery:</span> <strong className={cartSubtotal >= FREE_DELIVERY_USD ? 'text-olive' : ''}>{cartSubtotal >= FREE_DELIVERY_USD ? 'Free White Glove' : 'Standard Courier'}</strong></div>
              <div className="flex justify-between pt-2 border-t border-taupe font-bold"><span>Total:</span> <strong>{fmt(cartSubtotal)}</strong></div>
            </div>
            <button
              onClick={() => {
                setCart([]);
                setCheckoutModalOpen(false);
              }}
              className="w-full py-3 rounded-full bg-terracotta text-white text-xs font-semibold"
            >
              Return to Store
            </button>
          </div>
        </div>
      )}

      {/* --- POLICY MODAL --- */}
      {policyModal && (
        <div className="fixed inset-0 z-50 bg-charcoal/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-cream rounded-3xl max-w-lg w-full p-6 shadow-cozy border border-taupe relative animate-fadeIn">
            <button onClick={() => setPolicyModal(null)} className="absolute top-4 right-4 text-charcoal-muted hover:text-charcoal">
              <IconClose />
            </button>
            <h3 className="font-serif text-2xl font-medium capitalize mb-3">{policyModal} Information</h3>
            <div className="text-xs text-charcoal-muted leading-relaxed space-y-3 max-h-64 overflow-y-auto">
              {policyModal === 'shipping' && (
                <p>We deliver nationwide & internationally. All orders above {fmt(FREE_DELIVERY_USD)} receive white-glove assembly, package removal, and room placement free of charge.</p>
              )}
              {policyModal === 'returns' && (
                <p>Enjoy 30 days in your home. If a piece does not bring calm to your room, contact our concierge for a hassle-free return and full refund.</p>
              )}
              {policyModal === 'privacy' && (
                <p>Your sanctuary privacy is paramount. We never sell or distribute client information to third parties.</p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* --- FOOTER --- */}
      <footer className="bg-sand border-t border-taupe mt-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            <div className="md:col-span-1">
              <button onClick={() => navigateToView('home')} className="font-serif text-2xl font-semibold tracking-wider text-charcoal block mb-3">
                MEBEL
              </button>
              <p className="text-xs text-charcoal-muted leading-relaxed">
                Scandinavian and Japandi furniture crafted for warm, calm home sanctuaries.
              </p>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-charcoal uppercase tracking-wider mb-3">Explore</h4>
              <ul className="space-y-2 text-xs text-charcoal-muted">
                <li><button onClick={() => navigateToView('shop', 'sofas')} className="hover:text-terracotta">Sofas & Loungers</button></li>
                <li><button onClick={() => navigateToView('shop', 'tables')} className="hover:text-terracotta">Dining & Sideboards</button></li>
                <li><button onClick={() => navigateToView('shop', 'beds')} className="hover:text-terracotta">Beds & Bedrooms</button></li>
                <li><button onClick={() => navigateToView('shop', 'lighting')} className="hover:text-terracotta">Ambient Lighting</button></li>
                <li><button onClick={() => navigateToView('quiz')} className="hover:text-terracotta">Style Quiz</button></li>
                <li><button onClick={() => navigateToView('planner')} className="hover:text-terracotta">Room Planner</button></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-charcoal uppercase tracking-wider mb-3">Concierge</h4>
              <ul className="space-y-2 text-xs text-charcoal-muted">
                <li><button onClick={() => setPolicyModal('shipping')} className="hover:text-terracotta">Shipping & Assembly</button></li>
                <li><button onClick={() => setPolicyModal('returns')} className="hover:text-terracotta">30-Day Home Trial</button></li>
                <li><button onClick={() => setPolicyModal('privacy')} className="hover:text-terracotta">Privacy Policy</button></li>
                <li><button onClick={() => navigateToView('contact')} className="hover:text-terracotta">Contact Support</button></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-charcoal uppercase tracking-wider mb-3">Stay Connected</h4>
              <p className="text-xs text-charcoal-muted mb-3">Receive seasonal design lookbooks and quiet sanctuary inspiration.</p>

              {newsletterSuccess ? (
                <div className="text-xs text-emerald-700 font-medium">✓ Welcome to our quiet newsletter family.</div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (newsletterEmail) setNewsletterSuccess(true);
                  }}
                  className="flex gap-2"
                >
                  <input
                    type="email"
                    placeholder="Your email..."
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    required
                    className="w-full bg-cream border border-taupe rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-terracotta"
                  />
                  <button type="submit" className="px-4 py-2 bg-terracotta text-white rounded-xl text-xs font-semibold hover:bg-terracotta-hover transition-colors">
                    Join
                  </button>
                </form>
              )}
            </div>
          </div>

          <div className="pt-8 border-t border-taupe/60 flex flex-col sm:flex-row items-center justify-between text-xs text-charcoal-muted gap-4">
            <div className="text-center sm:text-left space-y-1">
              <span className="block">© {new Date().getFullYear()} MEBEL. Quiet Luxury Furniture.</span>
              <span className="block text-[11px] text-charcoal-light">
                {rateStatus === 'live'
                  ? `Live rate: 1 USD = ${(rates[currency] || 1).toLocaleString(undefined, { maximumFractionDigits: 2 })} ${currency}${rateUpdated ? ' · updated ' + rateUpdated : ''}`
                  : rateStatus === 'loading' ? 'Loading exchange rates…' : 'Exchange rates are approximate (offline)'}
              </span>
            </div>
            <div className="flex items-center gap-4">
              <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" className="hover:text-terracotta">Instagram</a>
              <a href="https://www.pinterest.com/" target="_blank" rel="noopener noreferrer" className="hover:text-terracotta">Pinterest</a>
              <a href="https://telegram.org/" target="_blank" rel="noopener noreferrer" className="hover:text-terracotta">Telegram</a>
            </div>
          </div>
        </div>
      </footer>

    </div>
    </MoneyCtx.Provider>
  );
}

