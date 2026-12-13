import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Link, Route, Switch, useLocation, useParams, useSearch } from 'wouter';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronRight,
  CircleAlert,
  Crown,
  Menu,
  Minus,
  Plus,
  RefreshCw,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import {
  getGetLegacyDecorCheckoutStatusQueryKey,
  getGetLegacyDecorSummaryQueryKey,
  getListLegacyDecorCatalogQueryKey,
  useCreateLegacyDecorCheckout,
  useGetLegacyDecorCheckoutStatus,
  useGetLegacyDecorSummary,
  useListLegacyDecorCatalog,
} from '@workspace/api-client-react';
import type { LegacyDecorProduct } from '@workspace/api-client-react';
import NotFound from '@/pages/not-found';

const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 60_000, retry: 1, refetchOnWindowFocus: false } },
});
const CART_KEY = 'prince-legacy-cart-v1';
type CartLine = { productId: string; quantity: number };
type CartContextValue = { cart: CartLine[]; add: (id: string, quantity?: number) => void; setQuantity: (id: string, quantity: number) => void; remove: (id: string) => void; clear: () => void };
const CartContext = createContext<CartContextValue | null>(null);

function useCart() {
  const value = useContext(CartContext);
  if (!value) throw new Error('Cart context is missing');
  return value;
}

function readCart(): CartLine[] {
  try {
    const stored = localStorage.getItem(CART_KEY);
    if (!stored) return [];
    const parsed = JSON.parse(stored);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((line): line is CartLine => typeof line?.productId === 'string' && Number.isInteger(line.quantity) && line.quantity > 0 && line.quantity <= 20);
  } catch {
    return [];
  }
}

function formatPrice(cents: number) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(cents / 100);
}

function imageUrl(image: string) {
  return `/images/${image.replace(/^\/?images\//, '').replace(/^\/+/, '')}`;
}

function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>(readCart);
  const update = (updater: (current: CartLine[]) => CartLine[]) => {
    setCart((current) => {
      const next = updater(current);
      localStorage.setItem(CART_KEY, JSON.stringify(next));
      return next;
    });
  };
  const value = useMemo<CartContextValue>(() => ({
    cart,
    add: (id, quantity = 1) => update((current) => {
      const found = current.find((line) => line.productId === id);
      if (found) return current.map((line) => line.productId === id ? { ...line, quantity: Math.min(20, line.quantity + quantity) } : line);
      return [...current, { productId: id, quantity: Math.min(20, quantity) }];
    }),
    setQuantity: (id, quantity) => update((current) => quantity < 1 ? current.filter((line) => line.productId !== id) : current.map((line) => line.productId === id ? { ...line, quantity: Math.min(20, quantity) } : line)),
    remove: (id) => update((current) => current.filter((line) => line.productId !== id)),
    clear: () => update(() => []),
  }), [cart]);
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

function AppShell({ children }: { children: ReactNode }) {
  const { cart } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const count = cart.reduce((sum, line) => sum + line.quantity, 0);
  const closeMenu = () => setMenuOpen(false);
  return (
    <>
      <div className="topline">An heirloom collection for the ones who make a house a home</div>
      <header className="header page-shell">
        <Link href="/" className="brand" data-testid="link-home-brand" onClick={closeMenu}>
          <img src="/prince-legacy-icon.png" alt="" />
          <span className="brand-name">Prince Legacy<span className="brand-sub">Decor · Division IV</span></span>
        </Link>
        <button className="menu-toggle" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} data-testid="button-menu-toggle" onClick={() => setMenuOpen((open) => !open)}>
          {menuOpen ? <X size={21} /> : <Menu size={22} />}
        </button>
        <nav className={`nav${menuOpen ? ' open' : ''}`} aria-label="Main navigation">
          <Link href="/#collection" data-testid="link-collection" onClick={closeMenu}>The Collection</Link>
          <Link href="/#division-v" data-testid="link-division-five" onClick={closeMenu}>Division V</Link>
          <Link href="/cart" className="cart-link" data-testid="link-cart" onClick={closeMenu}>
            <ShoppingBag size={16} strokeWidth={1.6} /> Bag <span className="cart-count" data-testid="text-cart-count">{count}</span>
          </Link>
        </nav>
      </header>
      <main>{children}</main>
      <Footer />
    </>
  );
}

function Footer() {
  return <footer className="footer">
    <div className="page-shell">
      <div className="footer-main">
        <div><h3>For the heart of the home.</h3><p>Prince Legacy Decor is a personal collection of considered pieces, made for the companions who are never just pets.</p></div>
        <div><span className="eyebrow" style={{ color: '#d8bb77' }}>A note from Prince</span><p>Every piece begins with the way we live together. Thank you for letting this collection find a place in your home.</p></div>
      </div>
      <div className="footer-bottom"><span>Prince Legacy Decor</span><span>Division IV · Objects for living well together</span></div>
    </div>
  </footer>;
}

function ErrorState({ retry, message }: { retry: () => void; message?: string }) {
  return <div className="error-box" role="alert"><div><strong>We couldn’t bring the collection through.</strong><div style={{ fontSize: 12, marginTop: 5 }}>{message || 'Please try again in a moment.'}</div></div><button className="button outline" onClick={retry} data-testid="button-retry"><RefreshCw size={14} /> Try again</button></div>;
}

function ProductCard({ product, index }: { product: LegacyDecorProduct; index: number }) {
  return <article className="product-card" data-testid={`card-product-${product.id}`}>
    <Link href={`/products/${encodeURIComponent(product.id)}`} className="product-image" data-testid={`link-product-image-${product.id}`}>
      <img src={imageUrl(product.image)} alt={product.name} loading={index < 3 ? 'eager' : 'lazy'} />
    </Link>
    <div className="product-info">
      <div><Link href={`/products/${encodeURIComponent(product.id)}`} className="product-name" data-testid={`link-product-name-${product.id}`}>{product.name}</Link><div className="product-category" data-testid={`text-product-category-${product.id}`}>{product.category}</div></div>
      <div className="product-price" data-testid={`text-product-price-${product.id}`}>{formatPrice(product.priceCents)}</div>
    </div>
    <Link href={`/products/${encodeURIComponent(product.id)}`} className="card-link" data-testid={`link-product-details-${product.id}`}>Discover the piece <ArrowRight size={13} /></Link>
  </article>;
}

function HomePage() {
  const catalogQuery = useListLegacyDecorCatalog({ query: { queryKey: getListLegacyDecorCatalogQueryKey() } });
  const summaryQuery = useGetLegacyDecorSummary({ query: { queryKey: getGetLegacyDecorSummaryQueryKey() } });
  const products = catalogQuery.data?.products;
  const summary = summaryQuery.data;
  const retry = () => { void catalogQuery.refetch(); void summaryQuery.refetch(); };
  return <>
    <section className="hero">
      <div className="hero-copy">
        <p className="eyebrow hero-kicker">A home, made more ours</p>
        <h1>Good things<br />for <em>good dogs.</em></h1>
        <p>Meet the pieces Prince chose for a life lived side by side. Thoughtful comforts, at home in the rooms we love.</p>
        <a href="#collection" className="button" data-testid="button-explore-collection">Explore the collection <ArrowDown size={14} /></a>
      </div>
      <div className="hero-image"><img src="/images/prince-legacy-hero.jpg" alt="Prince, a cream-white curly dog, wearing his black and gold Stretch Luxe outfit at home" fetchPriority="high" /></div>
    </section>
    <section className="intro-band">
      <span className="eyebrow">The Prince point of view</span>
      <h2>Because the best things in a home are the ones you share.</h2>
      <p>A considered edit for the daily rituals, favorite corners, and familiar company that make a home feel like yours.</p>
    </section>
    <section className="catalog-section page-shell" id="collection">
      <div className="section-heading">
        <div><span className="eyebrow" style={{ color: '#9b7b38' }}>Division IV · The home collection</span><h2>Made to belong.</h2></div>
        <p data-testid="text-catalog-summary">{summary ? `${summary.productCount} pieces · ${summary.categories.join(' · ')}` : catalogQuery.isLoading ? 'Gathering the collection' : ''}</p>
      </div>
      {catalogQuery.isLoading && <div className="loading-grid" aria-label="Loading collection"><div><div className="skeleton skeleton-image" /><div className="skeleton skeleton-line" /></div><div><div className="skeleton skeleton-image" /><div className="skeleton skeleton-line" /></div><div><div className="skeleton skeleton-image" /><div className="skeleton skeleton-line" /></div></div>}
      {catalogQuery.isError && <ErrorState retry={retry} message="The catalog is temporarily unavailable." />}
      {!catalogQuery.isLoading && !catalogQuery.isError && products?.length === 0 && <div className="empty-state"><Crown size={28} /><h2>A little quiet in the shop.</h2><p>There are no pieces to show just now. Please return soon.</p></div>}
      {!!products?.length && <div className="product-grid">{products.map((product, index) => <ProductCard key={product.id} product={product} index={index} />)}</div>}
      {summaryQuery.isError && !catalogQuery.isError && <p role="status" style={{ color: '#687367', fontSize: 12, marginTop: 24 }}>Collection details are temporarily unavailable.</p>}
    </section>
    <section className="coming" id="division-v">
      <div><span className="eyebrow">The next chapter</span><h2>Division V<br />is taking shape.</h2><p>{catalogQuery.data?.comingSoonLabel || 'A new chapter is on its way. We are making room for what comes next.'}</p></div>
      <div className="coming-stamp">Coming<br />soon</div>
    </section>
  </>;
}

function ProductPage() {
  const params = useParams<{ id: string }>();
  const productId = params.id ? decodeURIComponent(params.id) : '';
  const catalogQuery = useListLegacyDecorCatalog({ query: { queryKey: getListLegacyDecorCatalogQueryKey() } });
  const summaryQuery = useGetLegacyDecorSummary({ query: { queryKey: getGetLegacyDecorSummaryQueryKey() } });
  const { add } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const product = catalogQuery.data?.products.find((item) => item.id === productId);
  if (catalogQuery.isLoading) return <div className="page-shell inner-page"><div className="detail-layout"><div className="skeleton skeleton-image" /><div><div className="skeleton skeleton-line" /><div className="skeleton skeleton-line" /></div></div></div>;
  if (catalogQuery.isError) return <div className="page-shell inner-page"><ErrorState retry={() => void catalogQuery.refetch()} /></div>;
  if (!product) return <div className="page-shell inner-page"><div className="empty-state"><h1>Piece not found.</h1><p>This piece may have moved from the collection.</p><Link href="/" className="button" data-testid="link-back-to-collection">Return to the collection</Link></div></div>;
  return <div className="page-shell inner-page">
    <div className="breadcrumb"><Link href="/" data-testid="link-breadcrumb-home">Collection</Link><ChevronRight size={12} /><span data-testid="text-product-breadcrumb">{product.name}</span></div>
    <div className="detail-layout">
      <img className="detail-image" src={imageUrl(product.image)} alt={product.name} data-testid={`img-product-detail-${product.id}`} />
      <section className="detail-info">
        <span className="eyebrow" style={{ color: '#9b7b38' }}>{product.division} · {product.category}</span>
        <h1 data-testid="text-product-title">{product.name}</h1>
        <p className="detail-price" data-testid="text-product-detail-price">{formatPrice(product.priceCents)}</p>
        <div className="detail-description" data-testid="text-product-description">{product.description}</div>
        <div className="quantity-row" aria-label="Quantity">
          <button className="qty-control" aria-label="Decrease quantity" data-testid="button-quantity-decrease" onClick={() => setQuantity((value) => Math.max(1, value - 1))}><Minus size={14} /></button>
          <span className="qty-value" data-testid="text-product-quantity">{quantity}</span>
          <button className="qty-control" aria-label="Increase quantity" data-testid="button-quantity-increase" onClick={() => setQuantity((value) => Math.min(20, value + 1))}><Plus size={14} /></button>
        </div>
        <div className="detail-actions">
          <button className="button" onClick={() => { add(product.id, quantity); setAdded(true); }} data-testid="button-add-to-cart">{added ? <><Check size={15} /> Added to your bag</> : <>Add to bag <ShoppingBag size={15} /></>}</button>
          <Link href="/cart" className="button outline" data-testid="button-view-cart">View bag</Link>
        </div>
        {summaryQuery.data?.checkoutEnabled === false && <p className="shipping-note" data-testid="text-product-checkout-notice">Checkout is not yet available while shipping is being configured.</p>}
      </section>
    </div>
  </div>;
}

function CartPage() {
  const { cart, setQuantity, remove } = useCart();
  const catalogQuery = useListLegacyDecorCatalog({ query: { queryKey: getListLegacyDecorCatalogQueryKey() } });
  const summaryQuery = useGetLegacyDecorSummary({ query: { queryKey: getGetLegacyDecorSummaryQueryKey() } });
  const checkoutMutation = useCreateLegacyDecorCheckout();
  const checkoutWasCancelled = new URLSearchParams(useSearch()).get('checkout') === 'cancelled';
  const [, setLocation] = useLocation();
  const products = catalogQuery.data?.products || [];
  const cartProducts = cart.map((line) => ({ line, product: products.find((product) => product.id === line.productId) })).filter((item): item is { line: CartLine; product: LegacyDecorProduct } => !!item.product);
  const subtotal = cartProducts.reduce((sum, item) => sum + item.product.priceCents * item.line.quantity, 0);
  const checkoutEnabled = catalogQuery.data?.checkoutEnabled === true && summaryQuery.data?.checkoutEnabled === true;
  const loading = catalogQuery.isLoading || summaryQuery.isLoading;
  const checkout = () => {
    if (!checkoutEnabled || cartProducts.length === 0 || checkoutMutation.isPending) return;
    checkoutMutation.mutate({ data: { items: cartProducts.map(({ line }) => ({ productId: line.productId, quantity: line.quantity })), platform: 'web' } }, {
      onSuccess: (session) => { window.location.assign(session.checkoutUrl); },
    });
  };
  return <div className="page-shell inner-page">
    <span className="eyebrow" style={{ color: '#9b7b38' }}>Your considered selection</span>
    <h1 className="cart-title" data-testid="text-cart-title">Your bag</h1>
    {checkoutWasCancelled && <p className="quiet-note" role="status" data-testid="text-checkout-cancelled">Checkout was cancelled. Your saved bag is still here whenever you are ready.</p>}
    {catalogQuery.isError && <ErrorState retry={() => void catalogQuery.refetch()} />}
    {!cart.length ? <div className="empty-state"><ShoppingBag size={27} strokeWidth={1.4} /><h2>Your bag is waiting.</h2><p>Choose a piece that feels at home, and it will be kept here for you.</p><Link href="/" className="button" data-testid="link-shop-collection">Explore the collection <ArrowRight size={14} /></Link></div> :
    <div className="cart-layout">
      <section aria-label="Items in your bag">
        {cartProducts.map(({ line, product }) => <article className="cart-row" key={product.id} data-testid={`row-cart-item-${product.id}`}>
          <Link href={`/products/${encodeURIComponent(product.id)}`} data-testid={`link-cart-product-${product.id}`}><img src={imageUrl(product.image)} alt={product.name} /></Link>
          <div><h3>{product.name}</h3><p>{product.category}</p><div className="cart-qty">
            <button aria-label={`Decrease ${product.name}`} data-testid={`button-cart-decrease-${product.id}`} onClick={() => setQuantity(product.id, line.quantity - 1)}><Minus size={12} /></button>
            <span data-testid={`text-cart-quantity-${product.id}`}>{line.quantity}</span>
            <button aria-label={`Increase ${product.name}`} data-testid={`button-cart-increase-${product.id}`} onClick={() => setQuantity(product.id, Math.min(20, line.quantity + 1))}><Plus size={12} /></button>
            <button className="remove-button" aria-label={`Remove ${product.name}`} data-testid={`button-cart-remove-${product.id}`} onClick={() => remove(product.id)}><Trash2 size={12} /> Remove</button>
          </div></div>
          <div className="cart-row-price" data-testid={`text-cart-line-total-${product.id}`}>{formatPrice(product.priceCents * line.quantity)}</div>
        </article>)}
        {!catalogQuery.isLoading && cartProducts.length < cart.length && <p role="status">Some saved items are not currently in the catalog.</p>}
      </section>
      <aside className="summary-box">
        <h2>Order summary</h2>
        <div className="summary-line"><span>Items</span><span>{cart.reduce((sum, line) => sum + line.quantity, 0)}</span></div>
        <div className="summary-line summary-total"><span>Subtotal</span><span data-testid="text-cart-subtotal">{formatPrice(subtotal)}</span></div>
        <div className="summary-line"><span>Shipping</span><span>Included (U.S.)</span></div>
        <div className="summary-line"><span>Tax</span><span>Included in prices</span></div>
        <button className="button" onClick={checkout} disabled={loading || !checkoutEnabled || checkoutMutation.isPending || cartProducts.length === 0} data-testid="button-checkout">
          {checkoutMutation.isPending ? 'Preparing checkout…' : 'Continue to checkout'} <ArrowRight size={14} />
        </button>
        {loading && <p className="quiet-note" role="status">Checking checkout availability…</p>}
        {!loading && !checkoutEnabled && <p className="quiet-note" data-testid="text-checkout-disabled">Checkout is not available yet. Shipping is still being configured; your bag will stay saved on this device.</p>}
        {checkoutMutation.isError && <p className="quiet-note" role="alert" data-testid="text-checkout-error">Checkout could not be started. Your bag is still saved. Please try again.</p>}
        <p className="quiet-note" data-testid="text-return-policy">Exchanges are accepted within 30 days. No refunds, except where required by law.</p>
        <p className="quiet-note">Payment details are entered only on Stripe’s secure checkout page. This site never collects card data.</p>
      </aside>
    </div>}
  </div>;
}

function CheckoutSuccessPage() {
  const search = useSearch();
  const params = new URLSearchParams(search);
  const sessionId = params.get('session_id') || '';
  const query = useGetLegacyDecorCheckoutStatus(sessionId, { query: { enabled: !!sessionId, queryKey: getGetLegacyDecorCheckoutStatusQueryKey(sessionId), refetchInterval: (query) => query.state.data?.status === 'complete' || query.state.data?.status === 'expired' ? false : 4000 } });
  const status = query.data;
  return <div className="page-shell inner-page">
    <div className="status-panel">
      <div className="status-mark">{status?.paymentStatus === 'paid' ? <Check size={25} /> : query.isError ? <CircleAlert size={25} /> : <RefreshCw size={23} />}</div>
      {!sessionId ? <><h1>We couldn’t find your checkout.</h1><p>There is no Checkout session to verify. Your saved bag is still here.</p></> :
        query.isLoading ? <><h1>Confirming your order.</h1><p>We are checking your Stripe Checkout session. This page will update when its status is available.</p></> :
        query.isError ? <><h1>Status is taking a moment.</h1><p>We could not verify this session just now. Your checkout may still be processing.</p><button className="button outline" onClick={() => void query.refetch()} data-testid="button-refresh-status"><RefreshCw size={14} /> Check again</button></> :
        status?.paymentStatus === 'paid' ? <><h1>Thank you for choosing Prince.</h1><p>Your payment has been confirmed. We are grateful to have a little place in your home.</p></> :
        status?.status === 'expired' ? <><h1>This checkout has expired.</h1><p>Your saved bag remains on this device. You can return to it whenever you are ready.</p></> :
        <><h1>Checkout is not complete yet.</h1><p>Your payment status is <strong>{status?.paymentStatus?.replaceAll('_', ' ')}</strong>. If you just paid, please allow a moment for confirmation.</p></>}
      {status && <div className="status-details" data-testid="status-checkout-details">
        <div><span>Session</span><strong data-testid="text-session-id">{status.sessionId}</strong></div>
        <div><span>Checkout</span><strong data-testid="text-session-status">{status.status}</strong></div>
        <div><span>Payment</span><strong data-testid="text-payment-status">{status.paymentStatus.replaceAll('_', ' ')}</strong></div>
        {status.amountTotalCents !== null && <div><span>Total</span><strong data-testid="text-payment-total">{formatPrice(status.amountTotalCents)}</strong></div>}
      </div>}
      <div className="status-links"><Link href="/" className="button" data-testid="link-success-home">Back to the collection</Link><Link href="/cart" className="button outline" data-testid="link-success-cart">View saved bag</Link></div>
    </div>
  </div>;
}

function CheckoutCancelPage() {
  return <div className="page-shell inner-page"><div className="status-panel">
    <div className="status-mark"><ArrowLeft size={24} /></div>
    <span className="eyebrow" style={{ color: '#9b7b38' }}>Nothing lost</span>
    <h1>Take your time.</h1>
    <p>Checkout was canceled. The pieces you chose remain saved in your bag on this device, ready whenever you are.</p>
    <div className="status-links"><Link href="/cart" className="button" data-testid="link-return-to-cart">Return to your bag</Link><Link href="/" className="button outline" data-testid="link-cancel-home">Keep browsing</Link></div>
  </div></div>;
}

function RoutedPages() {
  const [location] = useLocation();
  return <AppShell><Switch>
    <Route path="/" component={HomePage} />
    <Route path="/products/:id" component={ProductPage} />
    <Route path="/cart" component={CartPage} />
    <Route path="/checkout/success" component={CheckoutSuccessPage} />
    <Route path="/checkout/cancel" component={CheckoutCancelPage} />
    <Route component={NotFound} />
  </Switch><span aria-hidden="true" data-route={location} style={{ display: 'none' }} /></AppShell>;
}

function App() {
  return <QueryClientProvider client={queryClient}><CartProvider><RoutedPages /></CartProvider></QueryClientProvider>;
}

export default App;
