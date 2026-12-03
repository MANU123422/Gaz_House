import { useEffect, useState } from 'react'
import type { CSSProperties } from 'react'
import {
  ArrowLeft,
  Bell,
  Check,
  ChevronRight,
  Clock3,
  Heart,
  Home,
  MapPin,
  Minus,
  Package,
  Plus,
  Search,
  ShieldCheck,
  ShoppingBag,
  Truck,
  UserRound,
  X,
} from 'lucide-react'
import MapView from './MapView'
import ChatAssistant from './ChatAssistant'
import { gasBrands } from './data/brands'
import { ALL_COMMUNES, abidjanCommunes } from './data/communes'
import './App.css'

type View = 'home' | 'map' | 'orders' | 'account'

type Product = {
  id: number
  name: string
  description: string
  price: number
  color: string
  icon: string
}

type Order = {
  id: number
  product: string
  quantity: number
  total: number
  status: 'En cours' | 'Livrée'
  date: string
  commune?: string
  address?: string
  phone?: string
}

const products: Product[] = [
  { id: 1, name: 'Bouteille 12 kg', description: 'Pour usages domestiques', price: 9000, color: '#e6a51d', icon: '12' },
  { id: 2, name: 'Bouteille 6 kg', description: 'Pratique et légère', price: 5500, color: '#69a9ca', icon: '6' },
  { id: 3, name: 'Bouteille 2.7 kg', description: 'Idéale en extérieur', price: 3500, color: '#63ae83', icon: '2.7' },
]

function App() {
  const [view, setView] = useState<View>('home')
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [quantity, setQuantity] = useState(1)
  const [selectedCommune, setSelectedCommune] = useState(() =>
    abidjanCommunes.find((commune) => commune.name === localStorage.getItem('gaz-house-commune-v2'))?.name ?? ALL_COMMUNES,
  )
  const [selectedBrand, setSelectedBrand] = useState(gasBrands[0].name)
  const [search, setSearch] = useState('')
  const [favorites, setFavorites] = useState<number[]>(() => {
    const saved = localStorage.getItem('gaz-house-favorites')
    return saved ? JSON.parse(saved) : []
  })
  const [customerName, setCustomerName] = useState(() => localStorage.getItem('gaz-house-name') ?? '')
  const [customerPhone, setCustomerPhone] = useState(() => localStorage.getItem('gaz-house-phone') ?? '')
  const [deliveryAddress, setDeliveryAddress] = useState(() => localStorage.getItem('gaz-house-address') ?? '')
  const [toast, setToast] = useState('')
  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('gaz-house-orders')
    return saved ? JSON.parse(saved) : [
      { id: 1042, product: 'Bouteille 12 kg', quantity: 1, total: 9000, status: 'Livrée', date: '28 Nov. 2026' },
    ]
  })

  useEffect(() => {
    localStorage.setItem('gaz-house-orders', JSON.stringify(orders))
  }, [orders])

  useEffect(() => {
    localStorage.setItem('gaz-house-commune-v2', selectedCommune)
  }, [selectedCommune])

  useEffect(() => {
    localStorage.setItem('gaz-house-favorites', JSON.stringify(favorites))
  }, [favorites])

  useEffect(() => {
    localStorage.setItem('gaz-house-name', customerName)
  }, [customerName])

  useEffect(() => {
    localStorage.setItem('gaz-house-phone', customerPhone)
  }, [customerPhone])

  useEffect(() => {
    localStorage.setItem('gaz-house-address', deliveryAddress)
  }, [deliveryAddress])

  useEffect(() => {
    if (!toast) return
    const timeout = window.setTimeout(() => setToast(''), 3200)
    return () => window.clearTimeout(timeout)
  }, [toast])

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase()),
  )

  const formatPrice = (price: number) =>
    new Intl.NumberFormat('fr-CI', { maximumFractionDigits: 0 }).format(price)

  const placeOrder = () => {
    if (!selectedProduct || !customerName.trim() || !customerPhone.trim() || !deliveryAddress.trim()) {
      setToast('Renseignez vos coordonnées de livraison')
      return
    }
    const order: Order = {
      id: 1000 + orders.length + 1,
      product: `${selectedProduct.name} · ${selectedBrand}`,
      quantity,
      total: selectedProduct.price * quantity,
      status: 'En cours',
      date: 'Aujourd’hui',
      commune: selectedCommune,
      address: deliveryAddress,
      phone: customerPhone,
    }
    setOrders((current) => [order, ...current])
    setSelectedProduct(null)
    setQuantity(1)
    setToast('Commande confirmée — suivi disponible')
    setView('orders')
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <button className="brand" type="button" onClick={() => setView('home')} aria-label="Accueil Gaz House">
          <span className="brand-mark"><span /></span>
          <span>Gaz House</span>
        </button>
        <div className="header-actions">
          {view !== 'home' && (
            <button className="icon-button" type="button" onClick={() => setView('home')} aria-label="Retour">
              <ArrowLeft size={20} />
            </button>
          )}
          {view === 'home' && (
            <>
              <button className="header-icon" type="button" onClick={() => setToast('Aucune nouvelle notification')} aria-label="Notifications">
                <Bell size={19} />
                {orders.some((order) => order.status === 'En cours') && <i />}
              </button>
              <button className="header-cart" type="button" onClick={() => setView('orders')} aria-label="Voir les commandes">
                <ShoppingBag size={18} />
                <span>Commandes</span>
                {orders.length > 0 && <b>{orders.length}</b>}
              </button>
            </>
          )}
        </div>
      </header>

      <main>
        {view === 'home' && (
          <>
            <section className="welcome">
              <span className="hero-badge"><ShieldCheck size={14} /> Livraison locale sécurisée</span>
              <p>Votre énergie, simplement</p>
              <h1>Le gaz livré.<br /><strong>Sans détour.</strong></h1>
              <div className="hero-benefits">
                <span><Truck size={16} /> Livraison rapide</span>
                <span><Check size={16} /> Prix transparents</span>
              </div>
              <div className="hero-location">
                <label className="location commune-location">
                  <MapPin size={16} />
                  <select value={selectedCommune} onChange={(event) => setSelectedCommune(event.target.value)} aria-label="Commune de livraison">
                    <option value={ALL_COMMUNES}>{ALL_COMMUNES}</option>
                    {abidjanCommunes.map((commune) => <option key={commune.name} value={commune.name}>{commune.name}</option>)}
                  </select>
                </label>
                <button className="location map-trigger" type="button" onClick={() => setView('map')}>
                  <span>Explorer la carte</span>
                  <ChevronRight size={16} />
                </button>
              </div>
              <div className="hero-cylinder" aria-hidden="true">
                <span className="hero-cylinder-valve" />
                <span className="hero-cylinder-emblem">GH</span>
                <span className="hero-cylinder-label">GAZ<br />BUTANE</span>
              </div>
            </section>

            <section className="delivery-card">
              <div className="delivery-icon"><Home size={22} /></div>
              <div>
                <span>Zone sélectionnée</span>
                <strong>{selectedCommune === ALL_COMMUNES ? 'District autonome d’Abidjan' : `${selectedCommune}, Abidjan`}</strong>
              </div>
              <span className="status-label">13 zones à choisir</span>
            </section>
            <button className="coverage-strip" type="button" onClick={() => setView('map')}>
              <span className="coverage-count">13</span>
              <span><strong>communes d’Abidjan</strong><small>sélectionnables pour votre zone de livraison</small></span>
              <ChevronRight size={18} />
            </button>

            <section className="brands-section">
              <div className="section-heading">
                <h2>Choisir une marque</h2>
                <span>Gaz butane</span>
              </div>
              <div className="brand-grid">
                {gasBrands.map((brand) => (
                  <button
                    className={`brand-card ${selectedBrand === brand.name ? 'selected' : ''}`}
                    type="button"
                    key={brand.name}
                    onClick={() => setSelectedBrand(brand.name)}
                    aria-pressed={selectedBrand === brand.name}
                  >
                    <span className="brand-cylinder" style={{ '--brand-color': brand.color } as CSSProperties} aria-hidden="true">
                      <span className="brand-valve" />
                      <strong>{brand.name}</strong>
                      <small>GAZ</small>
                    </span>
                    <span className="brand-caption"><strong>{brand.name}</strong><small>{brand.formats}</small></span>
                  </button>
                ))}
              </div>
              <p className="brand-note">Illustrations indicatives. Sélectionnez une marque pour votre commande ; les formats et tarifs dépendent du revendeur.</p>
              <div className="brand-sources">
                {gasBrands.map((brand) => (
                  <a key={brand.name} href={brand.website} target="_blank" rel="noreferrer">{brand.name} ↗</a>
                ))}
              </div>
            </section>

            <label className="search">
              <Search size={18} />
              <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Rechercher une bouteille" />
              {search && <button type="button" onClick={() => setSearch('')} aria-label="Effacer"><X size={16} /></button>}
            </label>

            <section className="products-section">
              <div className="section-heading">
                <h2>Nos bouteilles</h2>
                <span>{filteredProducts.length} produits</span>
              </div>
              <p className="price-note">Prix indicatifs, à confirmer auprès du point de vente.</p>
              <div className="product-grid">
                {filteredProducts.map((product) => (
                  <article className="product-card" key={product.id}>
                    <div className="product-visual" style={{ '--bottle': product.color } as CSSProperties}>
                      <button
                        className={`favorite-button ${favorites.includes(product.id) ? 'active' : ''}`}
                        type="button"
                        onClick={() => setFavorites((current) =>
                          current.includes(product.id)
                            ? current.filter((id) => id !== product.id)
                            : [...current, product.id],
                        )}
                        aria-label={favorites.includes(product.id) ? `Retirer ${product.name} des favoris` : `Ajouter ${product.name} aux favoris`}
                        aria-pressed={favorites.includes(product.id)}
                      >
                        <Heart size={16} fill={favorites.includes(product.id) ? 'currentColor' : 'none'} />
                      </button>
                      <div className="bottle">
                        <span className="bottle-valve" />
                        <span className="bottle-logo"><span>G</span></span>
                        <strong>{product.icon}</strong>
                        <small>KG</small>
                      </div>
                    </div>
                    <div className="product-info">
                      <h3>{product.name}</h3>
                      <p>{product.description}</p>
                      <div className="product-footer">
                        <strong>{formatPrice(product.price)} <span>F</span></strong>
                        <button type="button" onClick={() => setSelectedProduct(product)} aria-label={`Commander ${product.name}`}>
                          <Plus size={18} />
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </>
        )}

        {view === 'map' && (
          <MapView
            commune={selectedCommune}
            communes={abidjanCommunes}
            onCommuneChange={setSelectedCommune}
          />
        )}

        {view === 'orders' && (
          <section className="page-view">
            <p className="eyebrow">Activité</p>
            <h1>Mes commandes</h1>
            {orders.length === 0 ? (
              <div className="empty-state"><ShoppingBag size={36} /><h2>Aucune commande</h2><p>Vos prochaines commandes apparaîtront ici.</p></div>
            ) : (
              <div className="order-list">
                {orders.map((order) => (
                  <article className="order-card" key={order.id}>
                    <div className={`order-status ${order.status === 'Livrée' ? 'delivered' : ''}`}>
                      {order.status === 'Livrée' ? <Check size={17} /> : <Clock3 size={17} />}
                    </div>
                    <div className="order-details">
                      <div><span>Commande #{order.id}</span><strong>{order.status}</strong></div>
                      <h3>{order.product}</h3>
                      <p>{order.quantity} bouteille{order.quantity > 1 ? 's' : ''} · {order.commune ?? 'Yopougon'} · {order.date}</p>
                      {order.address && <p className="order-address"><MapPin size={13} /> {order.address}</p>}
                      <div className="order-progress" aria-label={order.status === 'Livrée' ? 'Commande livrée' : 'Commande en cours de préparation'}>
                        <span className="complete" /><i className={order.status === 'Livrée' ? 'complete' : 'current'} /><i className={order.status === 'Livrée' ? 'complete' : ''} />
                      </div>
                      <div className="order-progress-label">
                        <span>Confirmée</span><span>{order.status === 'Livrée' ? 'En livraison' : 'Préparation'}</span><span>Livrée</span>
                      </div>
                      <strong className="order-total">{formatPrice(order.total)} F</strong>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        )}

        {view === 'account' && (
          <section className="page-view">
            <p className="eyebrow">Profil</p>
            <h1>Mon compte</h1>
            <div className="profile-card">
              <div className="avatar">GH</div>
              <div><strong>{customerName.trim() || 'Compte invité'}</strong><span>{customerPhone.trim() || 'Profil prêt pour vos prochaines commandes'}</span></div>
            </div>
            <div className="profile-form">
              <label>
                <span>Nom complet</span>
                <input value={customerName} onChange={(event) => setCustomerName(event.target.value)} placeholder="Votre nom" />
              </label>
              <label>
                <span>Téléphone</span>
                <input value={customerPhone} onChange={(event) => setCustomerPhone(event.target.value)} inputMode="tel" placeholder="+225 07 00 00 00 00" />
              </label>
              <label>
                <span>Adresse principale</span>
                <input value={deliveryAddress} onChange={(event) => setDeliveryAddress(event.target.value)} placeholder="Quartier, rue, repère" />
              </label>
            </div>
            <div className="settings-list">
              <button type="button" onClick={() => setView('map')}><MapPin size={20} /><span><strong>Commune de livraison</strong><small>{selectedCommune === ALL_COMMUNES ? 'District autonome d’Abidjan' : `${selectedCommune}, Abidjan`}</small></span><ChevronRight size={18} /></button>
              <button type="button" onClick={() => setView('orders')}><Package size={20} /><span><strong>Mes commandes</strong><small>{orders.length} commande{orders.length > 1 ? 's' : ''}</small></span><ChevronRight size={18} /></button>
              <button type="button" onClick={() => setToast('Livraison disponible de 7h00 à 21h00')}><Clock3 size={20} /><span><strong>Heures de livraison</strong><small>7h00 – 21h00</small></span><ChevronRight size={18} /></button>
            </div>
          </section>
        )}
      </main>

      <nav className="bottom-nav" aria-label="Navigation principale">
        <button type="button" className={view === 'home' ? 'active' : ''} onClick={() => setView('home')}><Home size={21} /><span>Accueil</span></button>
        <button type="button" className={view === 'map' ? 'active' : ''} onClick={() => setView('map')}><MapPin size={21} /><span>Carte</span></button>
        <button type="button" className={view === 'orders' ? 'active' : ''} onClick={() => setView('orders')}><ShoppingBag size={21} /><span>Commandes</span>{orders.some((order) => order.status === 'En cours') && <i />}</button>
        <button type="button" className={view === 'account' ? 'active' : ''} onClick={() => setView('account')}><UserRound size={21} /><span>Compte</span></button>
      </nav>

      {selectedProduct && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setSelectedProduct(null)
        }}>
          <section className="checkout-sheet" role="dialog" aria-modal="true" aria-label="Commander une bouteille">
            <div className="sheet-grip" />
            <div className="sheet-header">
              <div>
                <p>Votre commande</p>
                <h2>{selectedProduct.name}</h2>
              </div>
              <button type="button" onClick={() => setSelectedProduct(null)} aria-label="Fermer"><X size={20} /></button>
            </div>
            <label className="brand-select">
              <span>Marque souhaitée</span>
              <select value={selectedBrand} onChange={(event) => setSelectedBrand(event.target.value)}>
                {gasBrands.map((brand) => <option key={brand.name} value={brand.name}>{brand.name}</option>)}
              </select>
            </label>
            <div className="checkout-product">
              <div className="mini-bottle" style={{ '--bottle': selectedProduct.color } as CSSProperties}><strong>{selectedProduct.icon}</strong></div>
              <div><span>{selectedProduct.description}</span><strong>{formatPrice(selectedProduct.price)} F</strong></div>
              <div className="quantity">
                <button type="button" onClick={() => setQuantity((value) => Math.max(1, value - 1))} aria-label="Réduire"><Minus size={16} /></button>
                <span>{quantity}</span>
                <button type="button" onClick={() => setQuantity((value) => Math.min(9, value + 1))} aria-label="Ajouter"><Plus size={16} /></button>
              </div>
            </div>
            <div className="checkout-fields">
              <label>
                <span>Nom complet</span>
                <input value={customerName} onChange={(event) => setCustomerName(event.target.value)} placeholder="Votre nom" />
              </label>
              <label>
                <span>Téléphone</span>
                <input value={customerPhone} onChange={(event) => setCustomerPhone(event.target.value)} inputMode="tel" placeholder="+225 07 00 00 00 00" />
              </label>
              <label className="checkout-address-field">
                <span>Adresse précise</span>
                <input value={deliveryAddress} onChange={(event) => setDeliveryAddress(event.target.value)} placeholder="Quartier, rue, repère" />
              </label>
            </div>
            <div className="delivery-address">
              <MapPin size={19} />
              <div><span>Livraison · {selectedCommune === ALL_COMMUNES ? 'Commune à préciser' : selectedCommune}</span><strong>{deliveryAddress.trim() || 'Adresse à renseigner'}</strong></div>
              <ChevronRight size={18} />
            </div>
            <div className="checkout-total">
              <span>Total</span>
              <strong>{formatPrice(selectedProduct.price * quantity)} F</strong>
            </div>
            <button
              className="order-button"
              type="button"
              onClick={() => {
                if (selectedCommune === ALL_COMMUNES) {
                  setSelectedProduct(null)
                  setView('map')
                  return
                }
                placeOrder()
              }}
            >
              {selectedCommune === ALL_COMMUNES ? 'Choisir une commune' : 'Confirmer la commande'}
            </button>
          </section>
        </div>
      )}
      <ChatAssistant
        products={products}
        selectedCommune={selectedCommune}
        onOpenMap={() => setView('map')}
        onOpenOrders={() => setView('orders')}
        onOpenAccount={() => setView('account')}
        onStartPurchase={(product) => {
          setView('home')
          setQuantity(1)
          setSelectedProduct(product)
        }}
      />
      {toast && (
        <div className="toast" role="status">
          <Check size={17} />
          <span>{toast}</span>
        </div>
      )}
    </div>
  )
}

export default App
