import { useEffect, useMemo, useState } from 'react';
import { MoneyCtx } from './context/MoneyContext.jsx';
import {
  CURRENCIES,
  FALLBACK_RATES,
  FREE_DELIVERY_USD,
  IMG_FALLBACK,
  PRODUCTS,
} from './data/catalog.js';
import {
  IconBag,
  IconClose,
  IconHeart,
  IconMoon,
  IconSearch,
  IconSun,
} from './components/Icons.jsx';
import ProductCard from './components/ProductCard.jsx';
import ProductDetailView from './components/ProductDetailView.jsx';
import WeatherPage from './pages/WeatherPage.jsx';
import StyleQuiz from './pages/StyleQuiz.jsx';
import RoomPlanner from './pages/RoomPlanner.jsx';
import HomePage from './pages/HomePage.jsx';
import ShopPage from './pages/ShopPage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import ContactPage from './pages/ContactPage.jsx';
import WishlistPage from './pages/WishlistPage.jsx';

// --- MAIN APP COMPONENT ---
export default function App() {
  // Navigation state: 'home', 'shop', 'productDetail', 'about', 'contact', 'wishlist'
  const [currentView, setCurrentView] = useState('home');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedProductId, setSelectedProductId] = useState(null);
  const [sortOption, setSortOption] = useState('featured');

  // Drawer & Modal states
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [checkoutModalOpen, setCheckoutModalOpen] = useState(false);
  const [policyModal, setPolicyModal] = useState(null); // 'shipping', 'returns', 'privacy'

  // E-commerce state
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [toastMessage, setToastMessage] = useState(null);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);

  // --- Currency (live exchange rates) ---
  const [currency, setCurrencyState] = useState(() => {
    try {
      return localStorage.getItem('mebel-currency') || 'USD';
    } catch (e) {
      return 'USD';
    }
  });
  const [rates, setRates] = useState(FALLBACK_RATES);
  const [rateStatus, setRateStatus] = useState('loading'); // 'loading' | 'live' | 'offline'
  const [rateUpdated, setRateUpdated] = useState('');

  const setCurrency = (code) => {
    setCurrencyState(code);
    try {
      localStorage.setItem('mebel-currency', code);
    } catch (e) {}
  };

  useEffect(() => {
    let cancelled = false;
    fetch('https://open.er-api.com/v6/latest/USD')
      .then((r) => r.json())
      .then((data) => {
        if (cancelled || !data || data.result !== 'success') throw new Error('bad rates');
        const next = {};
        CURRENCIES.forEach((c) => {
          next[c.code] = data.rates[c.code] || FALLBACK_RATES[c.code];
        });
        setRates(next);
        setRateStatus('live');
        setRateUpdated(
          data.time_last_update_utc
            ? new Date(data.time_last_update_utc).toLocaleDateString(undefined, {
                day: 'numeric',
                month: 'short',
                year: 'numeric',
              })
            : '',
        );
      })
      .catch(() => {
        if (!cancelled) setRateStatus('offline');
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // Convert a USD price into the chosen currency and format it nicely
  const fmt = (usd) => {
    const info = CURRENCIES.find((c) => c.code === currency) || CURRENCIES[0];
    let value = usd * (rates[currency] || 1);
    if (currency === 'KRW') value = Math.round(value / 1000) * 1000;
    else if (currency === 'JPY' || currency === 'RUB') value = Math.round(value / 100) * 100;
    else value = Math.round(value);
    try {
      return new Intl.NumberFormat(info.locale, {
        style: 'currency',
        currency,
        maximumFractionDigits: 0,
      }).format(value);
    } catch (e) {
      return currency + ' ' + value.toLocaleString();
    }
  };
  const money = { fmt, currency, rates, rateStatus, rateUpdated, setCurrency };

  // --- Evening (warm dark) mode ---
  const [evening, setEvening] = useState(() => {
    try {
      return localStorage.getItem('mebel-evening') === '1';
    } catch (e) {
      return false;
    }
  });
  useEffect(() => {
    document.documentElement.classList.toggle('evening', evening);
    try {
      localStorage.setItem('mebel-evening', evening ? '1' : '0');
    } catch (e) {}
  }, [evening]);

  // Photos that fail to load get a calm placeholder instead of a broken-image icon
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

  // Esc closes any open popup
  useEffect(() => {
    const onKey = (ev) => {
      if (ev.key === 'Escape') {
        setIsCartOpen(false);
        setIsSearchOpen(false);
        setPolicyModal(null);
        setCheckoutModalOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Toast notification trigger
  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Wishlist toggle
  const toggleWishlist = (id, e) => {
    if (e) e.stopPropagation();
    if (wishlist.includes(id)) {
      setWishlist(wishlist.filter((item) => item !== id));
      showToast('Removed from your wishlist sanctuary');
    } else {
      setWishlist([...wishlist, id]);
      showToast('Saved to your wishlist sanctuary');
    }
  };

  // Add to Cart
  const addToCart = (product, quantity = 1, e) => {
    if (e) e.stopPropagation();
    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex((item) => item.product.id === product.id);
      if (existingIndex > -1) {
        return prevCart.map((item, i) =>
          i === existingIndex ? { ...item, quantity: item.quantity + quantity } : item,
        );
      }
      return [...prevCart, { product, quantity, selectedColor: 'Standard Finish' }];
    });
    showToast(`Added ${product.name} to your cart`);
    setIsCartOpen(true);
  };

  const updateCartQuantity = (productId, delta) => {
    setCart((prevCart) =>
      prevCart
        .map((item) => {
          if (item.product.id === productId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean),
    );
  };

  // Cart calculations
  const cartSubtotal = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  }, [cart]);

  const cartItemCount = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.quantity, 0);
  }, [cart]);

  // Filtered & Sorted products
  const filteredProducts = useMemo(() => {
    let list = PRODUCTS;
    if (selectedCategory !== 'all') {
      list = list.filter((p) => p.category === selectedCategory);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.shortDesc.toLowerCase().includes(q) ||
          p.categoryName.toLowerCase().includes(q),
      );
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

  // Navigation helpers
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
    return PRODUCTS.find((p) => p.id === selectedProductId) || PRODUCTS[0];
  }, [selectedProductId]);

  // One place that builds a product card, so every page behaves the same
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
      ? item.category === 'all'
        ? selectedCategory !== 'sofas'
        : selectedCategory === 'sofas'
      : currentView === item.view;

  return (
    <MoneyCtx.Provider value={money}>
      <div className="min-h-screen flex flex-col justify-between bg-cream text-charcoal">
        {/* --- ANNOUNCEMENT BANNER --- */}
        <div className="bg-sand border-b border-taupe/60 text-xs py-2 px-4 text-center tracking-wide font-medium text-charcoal-muted flex justify-center items-center gap-2">
          <span>
            ✨ Complimentary White-Glove Home Delivery on orders over {fmt(FREE_DELIVERY_USD)}
          </span>
          <span className="hidden md:inline">•</span>
          <span className="hidden md:inline">30-Day Calm In-Home Trial</span>
          <span className="hidden lg:inline">•</span>
          <span className="hidden lg:inline">Demo store: checkout is a simulation</span>
        </div>

        {/* --- STICKY HEADER --- */}
        <header className="sticky top-0 z-40 bg-cream/90 backdrop-blur-md border-b border-taupe/40 transition-all">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
            {/* Logo */}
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

            {/* Desktop Navigation Links */}
            <nav
              className="hidden xl:flex items-center gap-6 text-sm tracking-wide font-medium"
              aria-label="Main"
            >
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.label}
                  onClick={() => navigateToView(item.view, item.category || 'all')}
                  className={`transition-colors relative py-1 whitespace-nowrap ${isNavActive(item) ? 'text-terracotta font-semibold' : 'text-charcoal-muted hover:text-charcoal'}`}
                >
                  {item.label}
                  {item.isNew && (
                    <span className="absolute -top-1.5 -right-5 text-[8px] leading-none font-bold bg-terracotta text-white rounded-full px-1 py-0.5">
                      NEW
                    </span>
                  )}
                </button>
              ))}
            </nav>

            {/* Header Action Icons */}
            <div className="flex items-center gap-1 sm:gap-3">
              {/* Live currency switcher */}
              <label
                className="relative flex items-center"
                title={
                  rateStatus === 'live'
                    ? `Live exchange rates${rateUpdated ? ' · updated ' + rateUpdated : ''}`
                    : rateStatus === 'loading'
                      ? 'Loading exchange rates…'
                      : 'Offline: showing approximate rates'
                }
              >
                <span className="sr-only">Currency</span>
                <span
                  className={`absolute left-2 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full ${rateStatus === 'live' ? 'bg-olive' : rateStatus === 'loading' ? 'bg-taupe-muted animate-pulse' : 'bg-terracotta'}`}
                ></span>
                <select
                  value={currency}
                  onChange={(e) => {
                    setCurrency(e.target.value);
                    showToast(`Prices now shown in ${e.target.value}`);
                  }}
                  className="appearance-none bg-sand border border-taupe rounded-full pl-5 pr-2 py-1.5 text-xs font-semibold text-charcoal cursor-pointer"
                >
                  {CURRENCIES.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.flag} {c.code}
                    </option>
                  ))}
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
                {cartItemCount > 0 && (
                  <span className="text-xs font-semibold hidden sm:inline">
                    {fmt(cartSubtotal)}
                  </span>
                )}
                {cartItemCount > 0 && (
                  <span className="w-5 h-5 bg-terracotta text-white text-xs font-bold rounded-full flex items-center justify-center">
                    {cartItemCount}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Phone & tablet navigation (the full menu only fits on large screens) */}
          <nav className="xl:hidden border-t border-taupe/40" aria-label="Main (compact)">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center gap-2 overflow-x-auto no-scrollbar py-2">
              <button
                onClick={() => navigateToView('home')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${currentView === 'home' ? 'bg-terracotta text-white' : 'bg-sand text-charcoal hover:bg-taupe/50'}`}
              >
                Home
              </button>
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.label}
                  onClick={() => navigateToView(item.view, item.category || 'all')}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${isNavActive(item) ? 'bg-terracotta text-white' : 'bg-sand text-charcoal hover:bg-taupe/50'}`}
                >
                  {item.label}
                  {item.isNew && (
                    <span className="ml-1 text-[8px] font-bold align-top opacity-80">NEW</span>
                  )}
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
                    placeholder="Search furniture, lighting, or decor..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    autoFocus
                    className="w-full bg-transparent text-base focus:outline-none text-charcoal"
                  />
                </div>
                <button
                  onClick={() => {
                    setIsSearchOpen(false);
                    setSearchQuery('');
                  }}
                  aria-label="Close search"
                  className="p-1 text-charcoal-muted hover:text-charcoal"
                >
                  <IconClose />
                </button>
              </div>

              {/* Realtime Quick Results */}
              <div className="mt-4 max-h-80 overflow-y-auto space-y-3">
                {searchQuery.trim() && filteredProducts.length === 0 ? (
                  <p className="text-sm text-charcoal-muted text-center py-8">
                    No sanctuaries found for "{searchQuery}"
                  </p>
                ) : (
                  filteredProducts.slice(0, 5).map((item) => (
                    <div
                      key={item.id}
                      onClick={() => {
                        openProductDetail(item.id);
                        setIsSearchOpen(false);
                        setSearchQuery('');
                      }}
                      className="flex items-center gap-4 p-2 rounded-xl hover:bg-sand/60 cursor-pointer transition-colors"
                    >
                      <img
                        src={item.primaryImg}
                        alt={item.name}
                        className="w-12 h-12 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <h4 className="text-sm font-semibold">{item.name}</h4>
                        <span className="text-xs text-charcoal-muted">
                          {item.categoryName} • {fmt(item.price)}
                        </span>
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
          <div
            className="fixed bottom-6 right-6 z-50 bg-charcoal text-cream px-5 py-3 rounded-xl shadow-lg text-xs font-medium flex items-center gap-3 animate-slideUp"
            role="status"
          >
            <span>🌱 {toastMessage}</span>
          </div>
        )}

        {/* --- DYNAMIC MAIN CONTENT PAGES --- */}
        <main className="flex-grow">
          {/* VIEW 1: HOME PAGE */}
          {currentView === 'home' && (
            <HomePage
              navigateToView={navigateToView}
              wishlist={wishlist}
              toggleWishlist={toggleWishlist}
              openProductDetail={openProductDetail}
              addToCart={addToCart}
            />
          )}

          {/* VIEW 2: SHOP CATALOG PAGE */}
          {currentView === 'shop' && (
            <ShopPage
              navigateToView={navigateToView}
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              sortOption={sortOption}
              setSortOption={setSortOption}
              filteredProducts={filteredProducts}
              wishlist={wishlist}
              toggleWishlist={toggleWishlist}
              openProductDetail={openProductDetail}
              addToCart={addToCart}
            />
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
          {currentView === 'about' && <AboutPage navigateToView={navigateToView} />}

          {/* VIEW 5: CONTACT PAGE */}
          {currentView === 'contact' && (
            <ContactPage navigateToView={navigateToView} showToast={showToast} />
          )}

          {/* VIEW 6: WISHLIST VIEW */}
          {currentView === 'wishlist' && (
            <WishlistPage
              wishlist={wishlist}
              navigateToView={navigateToView}
              toggleWishlist={toggleWishlist}
              openProductDetail={openProductDetail}
              addToCart={addToCart}
            />
          )}

          {/* VIEW 7: COZY WEATHER */}
          {currentView === 'weather' && (
            <WeatherPage renderCard={renderCard} onNavigate={navigateToView} />
          )}

          {/* VIEW 8: STYLE QUIZ */}
          {currentView === 'quiz' && (
            <StyleQuiz
              renderCard={renderCard}
              onAddToCart={addToCart}
              onNavigate={navigateToView}
            />
          )}

          {/* VIEW 9: ROOM PLANNER */}
          {currentView === 'planner' && (
            <RoomPlanner
              onAddToCart={addToCart}
              onOpenDetail={openProductDetail}
              onNavigate={navigateToView}
            />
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
                {/* Cart Header */}
                <div>
                  <div className="flex items-center justify-between pb-4 border-b border-taupe">
                    <div className="flex items-center gap-2">
                      <IconBag />
                      <h2 className="font-serif text-xl font-medium">Your Shopping Sanctuary</h2>
                    </div>
                    <button
                      onClick={() => setIsCartOpen(false)}
                      className="p-1 text-charcoal-muted hover:text-charcoal"
                    >
                      <IconClose />
                    </button>
                  </div>

                  {/* Cart Items List */}
                  <div className="mt-6 space-y-4 max-h-[55vh] overflow-y-auto pr-1">
                    {cart.length === 0 ? (
                      <p className="text-xs text-charcoal-muted text-center py-12">
                        Your cart is feeling light. Add cozy pieces to begin.
                      </p>
                    ) : (
                      cart.map((item) => (
                        <div
                          key={item.product.id}
                          className="flex gap-4 p-3 rounded-2xl bg-sand/60 border border-taupe/40"
                        >
                          <img
                            src={item.product.primaryImg}
                            alt={item.product.name}
                            className="w-20 h-20 object-cover rounded-xl"
                          />
                          <div className="flex-1 flex flex-col justify-between">
                            <div>
                              <div className="flex justify-between items-start">
                                <h4 className="text-xs font-semibold text-charcoal leading-snug">
                                  {item.product.name}
                                </h4>
                                <button
                                  onClick={() =>
                                    updateCartQuantity(item.product.id, -item.quantity)
                                  }
                                  className="text-[10px] text-charcoal-muted hover:text-red-500"
                                >
                                  Remove
                                </button>
                              </div>
                              <span className="text-[11px] text-charcoal-muted mt-0.5 block">
                                {item.selectedColor}
                              </span>
                            </div>

                            <div className="flex justify-between items-center mt-2">
                              <div className="flex items-center border border-taupe rounded-lg bg-cream">
                                <button
                                  onClick={() => updateCartQuantity(item.product.id, -1)}
                                  className="px-2 py-0.5 text-xs"
                                >
                                  -
                                </button>
                                <span className="px-2 text-xs font-semibold">{item.quantity}</span>
                                <button
                                  onClick={() => updateCartQuantity(item.product.id, 1)}
                                  className="px-2 py-0.5 text-xs"
                                >
                                  +
                                </button>
                              </div>
                              <span className="text-xs font-semibold">
                                {fmt(item.product.price * item.quantity)}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                {/* Cart Footer / Subtotal */}
                {cart.length > 0 && (
                  <div className="border-t border-taupe pt-4 space-y-3">
                    {/* Progress toward free white-glove delivery */}
                    <div>
                      <div className="h-1.5 rounded-full bg-taupe overflow-hidden">
                        <div
                          className="h-full bg-olive transition-all duration-500"
                          style={{
                            width: `${Math.min(100, (cartSubtotal / FREE_DELIVERY_USD) * 100)}%`,
                          }}
                        ></div>
                      </div>
                      <p className="text-[11px] text-charcoal-muted mt-1.5">
                        {cartSubtotal >= FREE_DELIVERY_USD
                          ? '🎉 You have unlocked free white-glove delivery'
                          : `Add ${fmt(FREE_DELIVERY_USD - cartSubtotal)} more for free white-glove delivery`}
                      </p>
                    </div>
                    <div className="flex justify-between text-xs text-charcoal-muted">
                      <span>Delivery</span>
                      <span
                        className={
                          cartSubtotal >= FREE_DELIVERY_USD ? 'text-olive font-semibold' : ''
                        }
                      >
                        {cartSubtotal >= FREE_DELIVERY_USD
                          ? 'Free (White Glove)'
                          : 'Calculated at checkout'}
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
            <div className="bg-cream rounded-3xl max-w-md w-full p-6 shadow-cozy border border-taupe text-center">
              <span className="text-3xl">🕊️</span>
              <h3 className="font-serif text-2xl font-medium mt-2">Demo Order Complete</h3>
              <p className="text-xs text-charcoal-muted mt-2 leading-relaxed">
                Thank you for trying the MEBEL store. This is a demonstration checkout: no payment
                was taken and no order was placed.
              </p>
              <div className="my-6 p-4 bg-sand rounded-2xl text-xs text-left space-y-1 border border-taupe/40">
                <div className="flex justify-between">
                  <span>Items ({cartItemCount}):</span> <strong>{fmt(cartSubtotal)}</strong>
                </div>
                <div className="flex justify-between">
                  <span>Delivery:</span>{' '}
                  <strong className={cartSubtotal >= FREE_DELIVERY_USD ? 'text-olive' : ''}>
                    {cartSubtotal >= FREE_DELIVERY_USD
                      ? 'Free White Glove'
                      : 'Quoted at real checkout'}
                  </strong>
                </div>
                <div className="flex justify-between pt-2 border-t border-taupe font-bold">
                  <span>Demo total:</span> <strong>{fmt(cartSubtotal)}</strong>
                </div>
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

        {/* --- POLICY / TERMS FOOTER MODAL --- */}
        {policyModal && (
          <div className="fixed inset-0 z-50 bg-charcoal/40 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-cream rounded-3xl max-w-lg w-full p-6 shadow-cozy border border-taupe relative">
              <button
                onClick={() => setPolicyModal(null)}
                className="absolute top-4 right-4 text-charcoal-muted hover:text-charcoal"
              >
                <IconClose />
              </button>
              <h3 className="font-serif text-2xl font-medium capitalize mb-3">
                {policyModal} Information
              </h3>
              <div className="text-xs text-charcoal-muted leading-relaxed space-y-3 max-h-64 overflow-y-auto">
                {policyModal === 'shipping' && (
                  <p>
                    We deliver nationwide across Russia & internationally. All orders above{' '}
                    {fmt(FREE_DELIVERY_USD)} receive white-glove assembly, package removal, and room
                    placement free of charge.
                  </p>
                )}
                {policyModal === 'returns' && (
                  <p>
                    Enjoy 30 days in your home. If a piece does not bring calm to your room, contact
                    our concierge for a hassle-free return and full refund.
                  </p>
                )}
                {policyModal === 'privacy' && (
                  <p>
                    Your sanctuary privacy is paramount. We never sell or distribute client
                    information to third parties.
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* --- FOOTER --- */}
        <footer className="bg-sand border-t border-taupe mt-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
              {/* Col 1: Brand info */}
              <div className="md:col-span-1">
                <button
                  onClick={() => navigateToView('home')}
                  className="font-serif text-2xl font-semibold tracking-wider text-charcoal block mb-3"
                >
                  MEBEL
                </button>
                <p className="text-xs text-charcoal-muted leading-relaxed">
                  Scandinavian and Japandi furniture crafted for warm, calm home sanctuaries.
                </p>
              </div>

              {/* Col 2: Navigation Links */}
              <div>
                <h4 className="text-xs font-semibold text-charcoal uppercase tracking-wider mb-3">
                  Explore
                </h4>
                <ul className="space-y-2 text-xs text-charcoal-muted">
                  <li>
                    <button
                      onClick={() => navigateToView('shop', 'sofas')}
                      className="hover:text-terracotta"
                    >
                      Sofas & Loungers
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => navigateToView('shop', 'tables')}
                      className="hover:text-terracotta"
                    >
                      Dining & Tables
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => navigateToView('shop', 'beds')}
                      className="hover:text-terracotta"
                    >
                      Beds & Bedrooms
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => navigateToView('shop', 'lighting')}
                      className="hover:text-terracotta"
                    >
                      Ambient Lighting
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => navigateToView('quiz')}
                      className="hover:text-terracotta"
                    >
                      Style Quiz
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => navigateToView('planner')}
                      className="hover:text-terracotta"
                    >
                      Room Planner
                    </button>
                  </li>
                </ul>
              </div>

              {/* Col 3: Customer Care */}
              <div>
                <h4 className="text-xs font-semibold text-charcoal uppercase tracking-wider mb-3">
                  Concierge
                </h4>
                <ul className="space-y-2 text-xs text-charcoal-muted">
                  <li>
                    <button
                      onClick={() => setPolicyModal('shipping')}
                      className="hover:text-terracotta"
                    >
                      Shipping & Assembly
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => setPolicyModal('returns')}
                      className="hover:text-terracotta"
                    >
                      30-Day Home Trial
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => setPolicyModal('privacy')}
                      className="hover:text-terracotta"
                    >
                      Privacy Policy
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => navigateToView('contact')}
                      className="hover:text-terracotta"
                    >
                      Contact Support
                    </button>
                  </li>
                </ul>
              </div>

              {/* Col 4: Newsletter */}
              <div>
                <h4 className="text-xs font-semibold text-charcoal uppercase tracking-wider mb-3">
                  Stay Connected
                </h4>
                <p className="text-xs text-charcoal-muted mb-3">
                  Receive seasonal design lookbooks and quiet sanctuary inspiration.
                </p>

                {newsletterSuccess ? (
                  <div className="text-xs text-emerald-700 font-medium">
                    ✓ Welcome to our quiet newsletter family.
                  </div>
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
                    <button
                      type="submit"
                      className="px-4 py-2 bg-terracotta text-white rounded-xl text-xs font-semibold hover:bg-terracotta-hover transition-colors"
                    >
                      Join
                    </button>
                  </form>
                )}
              </div>
            </div>

            {/* Bottom Copyright */}
            <div className="pt-8 border-t border-taupe/60 flex flex-col sm:flex-row items-center justify-between text-xs text-charcoal-muted gap-4">
              <div className="text-center sm:text-left space-y-1">
                <span className="block">
                  © {new Date().getFullYear()} MEBEL. Quiet Luxury Furniture. Demo store for
                  presentation.
                </span>
                <span className="block text-[11px] text-charcoal-light">
                  {rateStatus === 'live'
                    ? `Live rate: 1 USD = ${(rates[currency] || 1).toLocaleString(undefined, { maximumFractionDigits: 2 })} ${currency}${rateUpdated ? ' · updated ' + rateUpdated : ''}`
                    : rateStatus === 'loading'
                      ? 'Loading exchange rates…'
                      : 'Exchange rates are approximate (offline)'}
                </span>
              </div>
              <div className="flex items-center gap-4">
                <a
                  href="https://www.instagram.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-terracotta"
                >
                  Instagram
                </a>
                <a
                  href="https://www.pinterest.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-terracotta"
                >
                  Pinterest
                </a>
                <a
                  href="https://telegram.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-terracotta"
                >
                  Telegram
                </a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </MoneyCtx.Provider>
  );
}
