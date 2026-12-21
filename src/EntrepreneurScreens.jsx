import './entrepreneur.css'
import { useState } from 'react'
import { photoAssets } from './photoAssets'
import { marketplaceOrders, marketplaceRequests, marketplaceProposals } from './marketplaceData'
import {
  ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight, Bell, CalendarDays,
  Cake, Check, ChevronRight, CircleHelp, Clock3, Coins, Coffee, Ellipsis, Eye,
  Filter, Flower2, HandHeart, Heart, MapPin, MessageCircle, Package, Plus,
  BriefcaseBusiness,
  ImagePlus, Search, Send, ShoppingBag, Sparkles, Star, Store, Sun, Tag, TrendingUp, Users,
  CheckCircle2,
} from 'lucide-react'

const products = [
  { name: 'Pastel personalizado', type: 'Pastelería · desde 15 personas', price: '$25', stock: 'Disponible', photo: photoAssets.cake },
  { name: 'Cupcakes', type: 'Repostería · caja x6', price: '$12', stock: 'Disponible', photo: photoAssets.cupcake },
  { name: 'Bocaditos', type: 'Eventos · bandeja', price: '$10', stock: 'Disponible', photo: photoAssets.pastries },
  { name: 'Galletas decoradas', type: 'Repostería · por unidad', price: '$8', stock: 'Disponible', photo: photoAssets.decoratedCookies },
  { name: 'Pastel de temporada', type: 'Pastelería · desde 10 personas', price: '$22', stock: 'Disponible', photo: photoAssets.seasonalTart },
  { name: 'Bandeja de bocaditos', type: 'Eventos · bandeja x24', price: '$18', stock: 'Disponible', photo: photoAssets.pastriesTray },
  { name: 'Caja de cupcakes', type: 'Repostería · caja x12', price: '$20', stock: 'Disponible', photo: photoAssets.cupcakeBox },
  { name: 'Macarons surtidos', type: 'Repostería · caja x8', price: '$14', stock: 'Disponible', photo: photoAssets.macarons },
]
const opportunities = [
  { title: 'Cumpleaños para 15 personas', kind: 'Celebración familiar', date: '20 dic 2026', people: 'Barrio Central · 800 m', amount: '$50', badge: 'Compatible con tu catálogo', icon: Cake, tone: 'sun' },
  { title: 'Refrigerios para una reunión', kind: 'Reunión vecinal · 12 asistentes', date: '18 dic 2026', people: 'Barrio Central · 1,1 km', amount: '$35', badge: 'Compatible con tu catálogo', icon: Coffee, tone: 'leaf' },
  { title: 'Aniversario familiar', kind: 'Celebración · 25 personas', date: '28 dic 2026', people: 'La Floresta · 1,4 km', amount: '$80', badge: 'Compatible con tu catálogo', icon: Flower2, tone: 'flower' },
  { title: 'Desayuno sorpresa familiar', kind: 'Encuentro familiar', date: '22 dic 2026', people: 'Barrio Central · 950 m', amount: '$42', badge: 'Compatible con tu catálogo', icon: Sun, tone: 'sun' },
]

function Pill({ children, tone = '' }) { return <span className={`entre-pill ${tone}`}>{children}</span> }
function Button({ children, kind = 'primary', onClick, icon: Icon }) { return <button className={`entre-button ${kind}`} onClick={onClick}>{Icon && <Icon size={16} />}{children}</button> }
function SectionTitle({ eyebrow, title, text, action }) { return <div className="entre-heading"><div>{eyebrow && <div className="entre-eyebrow">{eyebrow}</div>}<h1>{title}</h1>{text && <p>{text}</p>}</div>{action}</div> }
function StatCard({ label, value, change, icon: Icon, tone }) { const isRating = tone === 'gold'; return <article className={`entre-stat${isRating ? ' rating-stat' : ''}`}><span className={`stat-icon ${tone}`}><Icon size={18} /></span><span className="stat-label">{label}</span><strong>{isRating && <Star className="score-star" size={17} fill="currentColor" aria-hidden="true"/>}{value}</strong><small><TrendingUp size={13} /> {change}</small></article> }
function ProductCard({ product, onEdit }) { return <article className="product-photo-card"><img src={product.photo.src} alt={product.photo.alt} /><div className="product-photo-content"><div className="product-photo-name"><strong>{product.name}</strong><small>{product.type}</small></div><strong className="product-price">{product.price}</strong><Pill tone={product.stock === 'Agotado' ? 'muted' : 'available'}>{product.stock}</Pill><button className="row-action" onClick={onEdit}>Editar <ChevronRight size={15} /></button></div></article> }

function DashboardMetric({ label, value, description, icon: Icon, emphasis = false, children }) {
  return <div className={`dashboard-metric${emphasis ? ' dashboard-metric-income' : ''}`}>
    <dt><Icon size={15} aria-hidden="true" />{label}</dt>
    <dd className="dashboard-metric-value">{value}{children}</dd>
    <dd className="dashboard-metric-note">{description}</dd>
  </div>
}

const commercialActivity = [
  { label: 'Solicitudes recibidas', value: 28 },
  { label: 'Pedidos completados', value: 24 },
]
const commercialActivityScale = [0, 10, 20, 30]

function CommercialSummary() {
  return <section className="entre-panel commercial-summary" aria-labelledby="commercial-summary-title">
    <div className="panel-heading">
      <div>
        <h2 id="commercial-summary-title">Resumen comercial</h2>
        <p>El movimiento de Dulces de Ana</p>
      </div>
    </div>
    <div className="commercial-summary-grid">
      <figure className="commercial-activity">
        <figcaption>Actividad comercial</figcaption>
        <dl className="commercial-bars">
          {commercialActivity.map(({ label, value }) => <div className="commercial-bar" key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
            <dd className="commercial-track" aria-hidden="true">
              <span style={{ width: `${100 * value / commercialActivityScale.at(-1)}%` }} />
            </dd>
          </div>)}
        </dl>
        <div className="commercial-scale" aria-hidden="true">
          {commercialActivityScale.map(tick => <span key={tick}>{tick}</span>)}
        </div>
      </figure>
      <dl className="commercial-growth">
        <dt><ArrowUpRight size={17} aria-hidden="true" />Evolución de ingresos</dt>
        <dd className="commercial-growth-value">+14%</dd>
        <dd className="commercial-growth-period">Este mes</dd>
      </dl>
    </div>
    <figure className="commercial-review">
      <blockquote>“Excelente presentación y sabor puntual para nuestra reunión.”</blockquote>
      <figcaption><Star size={14} fill="currentColor" aria-hidden="true" />Valoración 5,0 · Vecina del sector</figcaption>
    </figure>
  </section>
}

function Dashboard({ onNavigate }) {
  const rating = 4.9
  return <div className="entre-page dashboard-page">
    <SectionTitle eyebrow="DULCES DE ANA · PASTELERÍA Y REPOSTERÍA" title="Hola, Ana" text="Barrio Central, Quito" action={<button className="entre-notify" aria-label="Notificaciones"><Bell size={18}/><i/></button>}/>
    <dl className="dashboard-metrics">
      <DashboardMetric label="Nuevas oportunidades" value="5" description="Compatibles con tu catálogo" icon={Eye} />
      <DashboardMetric label="Pedidos activos" value="3" description="En coordinación" icon={ShoppingBag} />
      <DashboardMetric label="Ingresos del mes" value="$480" description="Ventas de diciembre" icon={Coins} emphasis />
      <DashboardMetric label="Calificación" value={`${String(rating).replace('.', ',')} / 5`} description="36 valoraciones" icon={Star}>
        <span className="dashboard-rating-stars" aria-hidden="true">
          {Array.from({ length: 5 }, (_, index) => <span className="dashboard-rating-star" key={index}>
            <Star size={13} />
            <Star size={13} fill="currentColor" style={{ clipPath: `inset(0 ${Math.max(0, index + 1 - rating) * 100}% 0 0)` }} />
          </span>)}
        </span>
      </DashboardMetric>
    </dl>
    <CommercialSummary />
    <div className="dashboard-content-grid">
      <section className="entre-panel featured-opportunity"><div className="featured-opportunity-image"><img src={photoAssets.cake.src} alt={photoAssets.cake.alt}/></div><div className="featured-opportunity-copy"><div className="panel-heading"><div><h2>Oportunidad destacada</h2><p>Una solicitud compatible con tu catálogo.</p></div><button className="text-action" onClick={() => onNavigate('opportunities')}>Ver todas <ArrowRight size={14}/></button></div><Pill tone="available">Compatible con tu catálogo · $50</Pill><h3>Cumpleaños para 15 personas</h3><p>Barrio Central · A 800 metros · 20 de diciembre de 2026</p><p className="compatible-products">Pastel personalizado y bocaditos</p><Button onClick={() => onNavigate('opportunity-detail')} icon={ArrowRight}>Ver oportunidad</Button></div></section>
      <section className="entre-panel quick-access"><div className="panel-heading"><div><h2>Accesos rápidos</h2></div></div>
        <button className="quick-action-tile" onClick={() => onNavigate('product')}><span className="quick-action-icon"><Plus size={19}/></span><span className="quick-action-copy"><strong>Agregar producto</strong><small>Publica algo nuevo en tu catálogo</small></span><ArrowRight className="quick-action-arrow" size={17}/></button>
        <button className="quick-action-tile" onClick={() => onNavigate('opportunities')}><span className="quick-action-icon"><BriefcaseBusiness size={18}/></span><span className="quick-action-copy"><strong>Ver oportunidades</strong><small>Encuentra pedidos de tu sector</small></span><ArrowRight className="quick-action-arrow" size={17}/></button>
        <button className="quick-action-tile" onClick={() => onNavigate('orders')}><span className="quick-action-icon"><Package size={18}/></span><span className="quick-action-copy"><strong>Consultar pedido</strong><small>Revisa la coordinación actual</small></span><ArrowRight className="quick-action-arrow" size={17}/></button>
        <button className="quick-action-tile" onClick={() => onNavigate('performance')}><span className="quick-action-icon"><TrendingUp size={18}/></span><span className="quick-action-copy"><strong>Rendimiento comercial</strong><small>Revisa tus ventas y colaboraciones</small></span><ArrowRight className="quick-action-arrow" size={17}/></button>
      </section>
    </div>
  </div>
}

function Catalog({ onNavigate }) {
  return <div className="entre-page"><SectionTitle eyebrow="DULCES DE ANA" title="Mi catálogo" text="Productos y servicios disponibles en tu barrio." action={<div className="catalog-add-actions"><Button kind="outline" onClick={() => onNavigate('product')} icon={Plus}>Agregar servicio</Button><Button onClick={() => onNavigate('product')} icon={Plus}>Agregar producto</Button></div>} />
    <div className="catalog-controls"><div className="catalog-tabs"><button className="selected">Todos <span>8</span></button><button>Productos</button><button>Servicios</button></div><div className="catalog-tools"><button className="filter-button"><Filter size={15}/> Disponibles <ChevronRight size={14}/></button><span className="catalog-count">8 publicaciones</span></div></div>
    <section className="product-gallery" aria-label="Productos de Dulces de Ana">{products.map(product => <ProductCard key={product.name} product={product} onEdit={() => onNavigate('product')}/>)}</section>
  </div>
}

function ProductEditor({ onNavigate }) {
  return <div className="entre-page"><button className="back-action" onClick={() => onNavigate('catalog')}><ArrowLeft size={16}/> Mi catálogo / Agregar producto</button><SectionTitle eyebrow="" title="Agregar producto" text="Publica un producto o servicio de Dulces de Ana." />
    <div className="editor-grid"><section className="entre-panel editor-form"><div className="product-kind"><button className="selected">Producto</button><button>Servicio</button></div><div className="field-block"><label>Nombre</label><input defaultValue="Pastel personalizado"/></div><div className="field-block"><label>Descripción</label><textarea defaultValue="Bizcocho artesanal de vainilla o chocolate con relleno de fruta y decoración personalizada." rows="4"/></div><div className="field-block"><label>Categoría</label><select defaultValue="Pastelería y repostería"><option>Pastelería y repostería</option><option>Bocaditos y eventos</option><option>Panadería</option></select></div><div className="field-row"><div className="field-block"><label>Precio ($)</label><div className="price-field"><span>$</span><input defaultValue="25,00"/></div></div><div className="field-block"><label>Unidad de venta</label><input defaultValue="Porción / unidad"/></div></div><div className="field-row"><div className="field-block"><label>Cantidad disponible</label><input defaultValue="8"/></div><div className="field-block"><label>Tiempo de preparación</label><input defaultValue="48 horas"/></div></div><div className="field-block"><label>Estado de disponibilidad</label><select defaultValue="Disponible"><option>Disponible</option><option>Bajo pedido</option><option>Pausado temporalmente</option></select></div><div className="field-block"><label>Etiquetas descriptivas</label><input defaultValue="Pastel, cumpleaños, personalizado"/></div><div className="editor-actions"><Button kind="quiet" onClick={() => onNavigate('catalog')}>Cancelar</Button><Button onClick={() => onNavigate('catalog')} icon={Check}>Guardar publicación</Button></div></section><aside className="editor-aside"><div className="photo-uploader"><ImagePlus size={28}/><strong>Fotografía del producto</strong><small>Una imagen ayuda a tus vecinos a encontrarlo.</small><Button kind="outline" icon={Plus}>Cargar fotografía</Button></div><div className="preview-card"><div className="preview-label"><Eye size={14}/> Fotografía y vista previa</div><img className="product-preview-photo" src={photoAssets.cake.src} alt={photoAssets.cake.alt}/><Pill tone="available"><i/> Dulces de Ana</Pill><h3>Pastel personalizado</h3><p>Bizcocho artesanal con decoración personalizada.</p><strong>$25,00</strong></div></aside></div>
  </div>
}

function Opportunities({ onNavigate }) {
  return <div className="entre-page"><SectionTitle eyebrow="EN TU SECTOR" title="Oportunidades comerciales" text="Solicitudes de vecinos de tu sector que coinciden con tu catálogo." />
    <div className="opportunity-controls"><div className="opportunity-tabs"><button className="selected">Nuevas <span>3</span></button><button>Mis participaciones <span>1</span></button></div><button className="filter-button"><Filter size={15}/> Filtros</button></div>
    <div className="opportunity-list">{opportunities.slice(0, 3).map((item, index) => { const Icon = item.icon; return <article className="opportunity-card" key={item.title}><div className={`opportunity-illustration ${item.tone}`}><Icon size={32} strokeWidth={1.7}/></div><div className="opportunity-info"><div className="opportunity-top"><Pill>{item.badge}</Pill><button className="more-button" aria-label="Más opciones"><Ellipsis size={19}/></button></div><h3>{item.title}</h3><div className="opportunity-kind">{item.kind}</div><p className="opportunity-description">Celebración familiar que requiere pastel, bocaditos, menaje desechable y decoración.</p><div className="opportunity-meta"><span><MapPin size={14}/>{item.people}</span><span><CalendarDays size={14}/>{item.date}</span></div><div className="compatible-tags"><small>Compatibles:</small><span>{index === 0 ? 'Pastel, Bocaditos' : index === 1 ? 'Bocaditos, Cupcakes' : 'Pastel personalizado, Galletas decoradas'}</span></div></div><div className="opportunity-side"><small>PRESUPUESTO</small><strong>{item.amount}</strong><Button onClick={() => onNavigate('opportunity-detail')}>Ver detalles <ArrowRight size={14}/></Button><button className="discard-opportunity">Descartar</button></div></article>})}</div>
  </div>
}

function OpportunityDetail({ onNavigate }) {
  return <div className="entre-page"><button className="back-action" onClick={() => onNavigate('opportunities')}><ArrowLeft size={16}/> Volver a oportunidades</button>
    <SectionTitle eyebrow="" title="Detalle de oportunidad comercial" text="Esta solicitud coincide con los productos registrados en tu catálogo."/>
    <section className="entre-panel opportunity-request"><div className="opportunity-request-photo"><img src={photoAssets.cake.src} alt={photoAssets.cake.alt}/></div><div className="opportunity-request-content"><div className="opportunity-request-head"><div><Pill tone="available">Solicitud de vecino</Pill><h2>Cumpleaños para 15 personas</h2><p>Presupuesto máximo <strong>$50,00</strong></p></div><Button onClick={() => onNavigate('proposals')}>Participar en esta oportunidad <ArrowRight size={14}/></Button></div><p>Busco organizar un cumpleaños familiar sencillo para 15 personas en casa. Necesito pastel, bocaditos variados, vasos, platos, cucharas, decoración y tarjetas de invitación.</p><div className="detail-facts"><div><MapPin size={16}/><span><strong>Barrio Central · 800 m</strong><small>Ubicación del comprador</small></span></div><div><CalendarDays size={16}/><span><strong>20 de diciembre de 2026</strong><small>Fecha requerida</small></span></div><div><Users size={16}/><span><strong>15 personas</strong><small>Retiro acordado</small></span></div></div></div></section>
    <section className="detail-grid opportunity-detail-lower"><div className="entre-panel detail-contributions"><div className="panel-heading"><div><h3>Productos requeridos</h3></div><Pill tone="available">En tu catálogo</Pill></div>{[['Pastel','$25,00','En tu catálogo'],['Bocaditos','$10,00','En tu catálogo'],['Vasos y platos','$10,00','Otro negocio'],['Cucharas','$2,00','Otro negocio'],['Decoración','$2,00','Otro negocio'],['Invitaciones','$1,00','Otro negocio']].map(([name,price,status])=><div className="contribution-row" key={name}><Package size={18}/><span><strong>{name}</strong><small>{status}</small></span><b>{price}</b></div>)}</div><aside className="detail-aside"><section className="entre-panel"><div className="panel-heading"><div><h3>Otros establecimientos compatibles</h3></div></div><div className="collab-person"><span className="collab-avatar avatar-peach">B</span><span><strong>Bazar Central</strong><small>Vasos, platos y cucharas</small></span></div><div className="collab-person"><span className="collab-avatar avatar-sage">P</span><span><strong>Papelería Creativa</strong><small>Decoración e invitaciones</small></span></div><Button onClick={() => onNavigate('proposals')}>Crear mi propuesta <ArrowRight size={14}/></Button></section></aside></section>
  </div>
}

function Proposals({ onNavigate }) {
  return <div className="entre-page"><button className="back-action" onClick={() => onNavigate('opportunity-detail')}><ArrowLeft size={16}/> Cumpleaños para 15 personas / Crear mi propuesta</button><SectionTitle eyebrow="PRESUPUESTO GENERAL: $50,00" title="Crear mi propuesta" text="Selecciona productos de tu catálogo para participar." action={<Pill tone="deadline"><Clock3 size={13}/> Presupuesto $50</Pill>} />
    <div className="proposal-layout"><section className="entre-panel proposal-form"><h2>Selección de productos de tu catálogo</h2>{[['Pastel personalizado','Precio especial para propuesta','$15,00'],['Bocaditos surtidos (30 u.)','Precio de catálogo','$10,00'],['Cupcakes artesanales (6 u.)','Opcional','$0,00']].map(([name,note,price],index)=><div className="proposal-product-row" key={name}><input type="checkbox" defaultChecked={index<2}/><span><strong>{name}</strong><small>{note}</small></span><label>Cantidad<input defaultValue={index===0?'1':index===1?'1':'0'}/></label><label>Precio ($)<input defaultValue={price.replace('$','')}/></label><b>Subtotal {price}</b></div>)}<div className="proposal-total"><span>Total de tu aportación</span><small>Se integrará con los demás negocios</small><strong>$25,00</strong></div><label className="terms-check"><input type="checkbox" defaultChecked/> Confirmo disponibilidad para el 20 de diciembre de 2026</label><div className="field-row"><div className="field-block"><label>Tiempo de preparación</label><input defaultValue="48 horas"/></div><div className="field-block"><label>Condiciones</label><input defaultValue="Retiro en Barrio Central"/></div></div><div className="field-block"><label>Observaciones</label><textarea defaultValue="Pastel de vainilla con relleno de frutilla y bocaditos mixtos recién horneados." rows="3"/></div><div className="editor-actions"><Button kind="quiet" onClick={() => onNavigate('opportunity-detail')}>Cancelar</Button><Button onClick={() => onNavigate('offer')} icon={Send}>Enviar mi propuesta</Button></div></section><aside className="proposal-aside"><Pill tone="available">Cumpleaños para 15 personas</Pill><h3>Presupuesto general</h3><strong className="proposal-budget">$50,00</strong><div className="aside-stat"><Users size={16}/><span><strong>3 establecimientos</strong><small>pueden completar esta solicitud</small></span></div></aside></div>
  </div>
}

function Offer({ onNavigate }) {
  return <div className="entre-page"><button className="back-action" onClick={() => onNavigate('opportunity-detail')}><ArrowLeft size={16}/> Cumpleaños para 15 personas</button><SectionTitle eyebrow="" title="Oferta colaborativa" text="Cumpleaños para 15 personas · En coordinación" action={<Pill tone="available">En coordinación</Pill>} />
    <div className="offer-overview-grid"><section className="entre-panel offer-total-card"><div className="panel-heading"><h2>Resumen de la oferta</h2></div><div className="offer-total-row"><span>Presupuesto</span><strong>$50</strong></div><div className="offer-total-row"><span>Total oferta</span><strong>$50</strong></div><div className="offer-total-row"><span>Restante</span><strong>$0</strong></div><Pill tone="available"><Check size={12}/> Dentro del presupuesto</Pill></section><section className="entre-panel offer-total-card"><div className="panel-heading"><h2>Productos requeridos</h2></div><div className="covered-products">{['Pastel','Bocaditos','Vasos y platos','Cucharas','Decoración','Invitaciones'].map(item=><span key={item}><Check size={14}/>{item}</span>)}</div><Pill tone="available">Todos los productos requeridos están cubiertos</Pill></section></div>
    <div className="offer-grid"><section className="entre-panel offer-coordination"><div className="panel-heading"><div><h2>Negocios participantes (3)</h2><p>Negocios y aportaciones</p></div></div><div className="collab-person"><span className="collab-avatar avatar-sage">A</span><span><strong>Dulces de Ana (Tú)</strong><small>$25 · Pastel y bocaditos</small></span><Pill tone="available">Confirmado <Check size={12}/></Pill></div><div className="collab-person"><span className="collab-avatar avatar-peach">B</span><span><strong>Bazar Central</strong><small>$10 · Vasos, platos y cucharas</small></span><Pill tone="available">Confirmado <Check size={12}/></Pill></div><div className="collab-person"><span className="collab-avatar avatar-sage">P</span><span><strong>Papelería Creativa</strong><small>$15 · Decoración e invitaciones</small></span><Pill tone="available">Confirmado <Check size={12}/></Pill></div></section><aside className="offer-side"><section className="entre-panel"><h2>Coordinación entre negocios</h2><div className="coordination-message"><strong>Bazar Central</strong><p>Listos los vasos y platos biodegradables para el 20 de dic.</p></div><div className="coordination-message"><strong>Papelería Creativa</strong><p>Confirmado, coordinamos entrega conjunta en Barrio Central.</p></div><Button onClick={() => onNavigate('orders')}>Confirmar mi aportación</Button><Button kind="outline" onClick={() => onNavigate('proposals')}>Editar mi aportación</Button><button className="discard-opportunity">Abandonar</button></section></aside></div>
  </div>
}

function Orders({ onNavigate, marketplaceOrders = seededOrders }) {
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('Todos')
  const visibleOrders = marketplaceOrders.filter(order => {
    const matchesQuery = `${order.id} ${order.buyer} ${order.businessProducts.map(product => product.name).join(' ')}`.toLowerCase().includes(query.toLowerCase())
    return matchesQuery && (status === 'Todos' || order.statusGroup === status)
  })
  return <div className="entre-page"><SectionTitle eyebrow="DULCES DE ANA" title="Gestión de pedidos" text="Consulta tus aportaciones y el estado de cada pedido." />
    <section className="entre-panel marketplace-list-panel"><div className="marketplace-list-toolbar"><label className="marketplace-search"><Search size={17}/><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Buscar código, comprador o producto" aria-label="Buscar pedidos"/></label><label className="marketplace-filter">Estado<select value={status} onChange={event => setStatus(event.target.value)}><option>Todos</option><option>Activos</option><option>Completados</option><option>Cancelados</option></select></label></div>
      <div className="marketplace-record-list">{visibleOrders.map(order => <article className="marketplace-record" key={order.id}><div className="marketplace-record-main"><div className="marketplace-record-heading"><span className="record-code">{order.id}</span><Pill tone={order.status === 'En preparación' ? 'preparing' : order.status === 'Entregado' ? 'ready' : 'muted'}>{order.status}</Pill></div><h2>{order.buyer}</h2><p>{order.businessProducts.map(item => `${item.detail} · ${item.name}`).join(' / ')}</p><div className="marketplace-record-meta"><span><CalendarDays size={14}/>{order.deliveryDate}</span><span><Package size={14}/>{order.businessProducts.length} productos</span></div></div><div className="marketplace-record-value"><small>Valor de tu negocio</small><strong>{order.businessValue}</strong><button className="text-action" onClick={() => onNavigate('order-detail', { orderId: order.id })}>Ver detalle <ArrowRight size={14}/></button></div></article>)}</div>
      {visibleOrders.length === 0 && <div className="marketplace-empty">No hay pedidos que coincidan con la búsqueda.</div>}
    </section>
  </div>
}

function OrderDetail({ onNavigate, selectedOrderId, marketplaceOrders = seededOrders }) {
  const order = marketplaceOrders.find(item => item.id === selectedOrderId) || marketplaceOrders[0]
  const offerRoute = order.proposalId === 'PROP-00032' ? 'offer' : 'orders'
  return <div className="entre-page"><button className="back-action" onClick={() => onNavigate('orders')}><ArrowLeft size={16}/> Volver a pedidos</button><SectionTitle eyebrow="PEDIDO COLABORATIVO" title={`Pedido ${order.id}`} text={`${order.requestId} · ${order.status}`} action={<Pill tone={order.status === 'En preparación' ? 'preparing' : order.status === 'Entregado' ? 'ready' : 'muted'}>{order.status}</Pill>} />
    <section className="entre-panel order-detail-summary"><div><strong>Comprador: {order.buyer}</strong><span>{order.buyerLocation} · {order.deliveryDate} · {order.fulfillment}</span></div><Button kind="outline" icon={MessageCircle}>Contactar</Button></section>
    <div className="order-detail-grid"><section className="entre-panel order-list"><div className="panel-heading"><div><h2>Productos de Dulces de Ana</h2></div><Pill tone="available">Total Dulces de Ana {order.businessValue}</Pill></div>{order.businessProducts.map(product => <div className="order-product" key={product.name}><Package size={18}/><span><strong>{product.detail} × {product.name}</strong></span><b>{product.amount}</b></div>)}<h3>Otros negocios participantes</h3>{order.participants.filter(participant => participant.name !== 'Dulces de Ana').map((participant,index) => <div className="collab-person" key={participant.name}><span className={`collab-avatar ${index % 2 ? 'avatar-sage' : 'avatar-peach'}`}>{participant.name[0]}</span><span><strong>{participant.name}</strong><small>{participant.products}</small></span><Pill tone={participant.status === 'Listo para retirar' ? 'ready' : participant.status === 'Cancelado' ? 'muted' : 'preparing'}>{participant.status}</Pill></div>)}</section><aside className="entre-panel order-timeline"><h2>Seguimiento del pedido</h2>{['Confirmado','En preparación','Listo para retirar','Entregado'].map((step,index)=><div className={`timeline-step ${index <= (order.status === 'Entregado' ? 3 : order.status === 'En preparación' ? 1 : 0) ? 'done' : ''}`} key={step}><i/>{step}{step === order.status && ' (actual)'}</div>)}<Button onClick={() => onNavigate(offerRoute)}>Ver oferta colaborativa</Button><Button kind="outline" icon={MessageCircle}>Contactar</Button></aside></div>
  </div>
}

function BusinessProfile({ onNavigate, businessProfile, onBusinessProfileChange }) {
  const [saved, setSaved] = useState(false)
  const update = (field, value) => { onBusinessProfileChange(profile => ({ ...profile, [field]: value })); setSaved(false) }
  const field = (label, key, placeholder = '') => <label className="field-block"><span>{label}</span><input value={businessProfile[key]} placeholder={placeholder} onChange={event => update(key, event.target.value)}/></label>
  return <div className="entre-page"><button className="back-action" onClick={() => onNavigate('dashboard')}><ArrowLeft size={16}/> Volver al inicio</button><SectionTitle eyebrow="CONFIGURACIÓN DEL NEGOCIO" title={`Perfil de ${businessProfile.name}`} text="Mantén al día la información que ven los vecinos." action={<Pill tone={businessProfile.available ? 'available' : 'muted'}>{businessProfile.available ? 'Disponible' : 'Pausado'}</Pill>}/><div className="business-profile-layout"><section className="entre-panel business-profile-form"><div className="business-profile-brand"><img src={businessProfile.logo || photoAssets.ana.src} alt={`Logotipo de ${businessProfile.name}`}/><span><strong>Logotipo del negocio</strong><small>Imagen de muestra · editable en este prototipo</small></span><label className="entre-button outline profile-upload">Cambiar imagen<input type="file" accept="image/*" aria-label="Cambiar logotipo" onChange={event => { const file = event.target.files?.[0]; if (file) update('logo', URL.createObjectURL(file)) }}/></label></div>{field('Nombre comercial','name')}<div className="field-block"><label htmlFor="business-description">Descripción</label><textarea id="business-description" value={businessProfile.description} onChange={event => update('description',event.target.value)} rows="3"/></div><div className="field-row"><div className="field-block"><label htmlFor="business-category">Categoría</label><select id="business-category" value={businessProfile.category} onChange={event => update('category',event.target.value)}><option>Pastelería y repostería</option><option>Alimentación preparada</option><option>Papelería y detalles</option><option>Bazar y suministros</option></select></div>{field('Ubicación','location')}</div><div className="field-row">{field('Teléfono','phone')}{field('Correo electrónico','email')}</div>{field('Horarios de atención','hours')}<fieldset className="business-delivery-settings"><legend>Modalidades de entrega</legend><label><input type="checkbox" checked={businessProfile.pickup} onChange={event => update('pickup',event.target.checked)}/> Retiro en el negocio</label><label><input type="checkbox" checked={businessProfile.delivery} onChange={event => update('delivery',event.target.checked)}/> Entrega en el sector</label></fieldset><label className="business-availability"><input type="checkbox" checked={businessProfile.available} onChange={event => update('available',event.target.checked)}/><span><strong>Negocio disponible</strong><small>Recibir solicitudes compatibles</small></span></label><div className="editor-actions"><Button kind="quiet" onClick={() => onNavigate('dashboard')}>Cancelar</Button><Button icon={Check} onClick={() => setSaved(true)}>Guardar cambios</Button></div>{saved && <p className="profile-save-note" role="status">Cambios guardados durante esta sesión.</p>}</section><aside className="entre-panel business-profile-preview"><Pill tone={businessProfile.available ? 'available' : 'muted'}>{businessProfile.available ? 'Abierto a pedidos' : 'No disponible'}</Pill><h2>{businessProfile.name}</h2><p>{businessProfile.description}</p><div><Store size={15}/>{businessProfile.category}</div><div><MapPin size={15}/>{businessProfile.location}</div><div><Clock3 size={15}/>{businessProfile.hours}</div></aside></div></div>
}

function BusinessPerformance({ onNavigate, marketplaceOrders, businessProfile }) {
  const nonCancelled = marketplaceOrders.filter(order => order.statusGroup !== 'Cancelados')
  const completed = nonCancelled.filter(order => order.statusGroup === 'Completados')
  const income = completed.reduce((sum, order) => sum + Number(order.businessValue.replace('$','').replace(',','.')), 0)
  const acceptedRatio = Math.round((nonCancelled.length / Math.max(1, marketplaceProposals.length)) * 100)
  const collaborators = [...new Set(nonCancelled.flatMap(order => order.participants.map(item => item.name)).filter(name => name !== businessProfile.name))]
  const activity = marketplaceOrders.map(order => ({ id: order.id, date: order.deliveryDate.split(' ')[0], amount: Number(order.businessValue.replace('$','').replace(',','.')), status: order.status }))
  const maxValue = Math.max(...activity.map(item => item.amount), 1)
  const productCounts = nonCancelled.flatMap(order => order.businessProducts.map(item => item.name)).reduce((counts, name) => ({ ...counts, [name]: (counts[name] || 0) + 1 }), {})
  const topProducts = Object.entries(productCounts).sort(([,a], [,b]) => b - a).slice(0,4)
  return <div className="entre-page"><button className="back-action" onClick={() => onNavigate('dashboard')}><ArrowLeft size={16}/> Volver al inicio</button><SectionTitle eyebrow="DULCES DE ANA · DATOS DE MUESTRA" title="Rendimiento comercial" text="Una vista de los pedidos y oportunidades que aparecen en este prototipo." action={<Button kind="outline" onClick={() => onNavigate('business-profile')} icon={Store}>Perfil del negocio</Button>}/><div className="performance-stat-grid"><StatCard label="Ingresos completados" value={formatPerformanceMoney(income)} change="Según pedidos completados" icon={Coins} tone="gold"/><StatCard label="Solicitudes recibidas" value={String(marketplaceRequests.length)} change="Solicitudes de muestra" icon={Eye} tone="lavender"/><StatCard label="Conversión a pedido" value={`${acceptedRatio}%`} change={`${nonCancelled.length} pedidos de ${marketplaceProposals.length} propuestas`} icon={TrendingUp} tone="mint"/><StatCard label="Pedidos completados" value={String(completed.length)} change="En los datos de muestra" icon={Package} tone="peach"/></div><div className="performance-content-grid"><section className="entre-panel performance-chart-panel"><div className="panel-heading"><div><h2>Ventas vinculadas a pedidos</h2><p>Valor de la aportación por código de pedido</p></div><Pill tone="deadline">Muestra local</Pill></div><div className="performance-bars">{activity.map(item=><div className="performance-bar-row" key={item.id}><span>{item.id}<small>{item.date} dic · {item.status}</small></span><div className="performance-track"><i style={{width:`${Math.max(8,item.amount/maxValue*100)}%`}}/></div><strong>{formatPerformanceMoney(item.amount)}</strong></div>)}</div><p className="performance-footnote">Los importes ilustran el valor de cada aportación registrada en los pedidos de ejemplo.</p></section><aside className="entre-panel performance-side"><div className="panel-heading"><div><h2>Resumen del negocio</h2></div></div><div className="performance-side-stat"><span>Calificación de muestra</span><strong><Star size={16} fill="currentColor"/> 4,9</strong></div><div className="performance-side-stat"><span>Negocios colaboradores</span><strong>{collaborators.length}</strong></div><div className="collaborator-chips">{collaborators.map(name=><Pill key={name} tone="available">{name}</Pill>)}</div><h3>Productos más vendidos</h3>{topProducts.map(([product,count])=><div className="performance-product" key={product}><Package size={15}/><span>{product}</span><b>{count} pedidos</b></div>)}</aside></div></div>
}

const formatPerformanceMoney = value => `$${value.toFixed(2).replace('.', ',')}`

function Pricing({ onNavigate }) {
  const plans = [
    { name: 'Gratis', price: '$0', period: 'para siempre', proposals: '5 propuestas al mes', description: 'Para empezar a conectar con vecinos de tu sector.', featured: false },
    { name: 'Pro', price: '$6', period: 'por mes', proposals: 'Propuestas sin límite', description: 'Para negocios que quieren responder a todas las solicitudes compatibles.', featured: true },
  ]
  const included = ['Explora todas las oportunidades de tu zona', 'Invitaciones colaborativas sin límite', 'Perfil de negocio y catálogo', 'Gestión de pedidos confirmados']
  return <div className="entre-page pricing-page">
    <SectionTitle eyebrow="PLANES PARA TU NEGOCIO" title="Crece a tu ritmo" text="Elige las herramientas que acompañan el crecimiento de tu negocio." />
    <div className="pricing-grid">
      {plans.map(plan => <article className={`pricing-card${plan.featured ? ' featured' : ''}`} key={plan.name}>
        {plan.featured && <Pill tone="available">Más oportunidades</Pill>}
        <div className="pricing-card-heading"><div><h2>{plan.name}</h2><p>{plan.description}</p></div></div>
        <div className="pricing-price"><strong>{plan.price}</strong><span>/{plan.period}</span></div>
        <div className="pricing-quota"><span>Propuestas enviadas</span><strong>{plan.proposals}</strong></div>
        <ul>{included.map(item => <li key={item}><CheckCircle2 size={17}/>{item}</li>)}</ul>
        <Button kind={plan.featured ? 'primary' : 'outline'} onClick={() => plan.featured ? onNavigate('opportunities') : onNavigate('dashboard')}>{plan.featured ? 'Elegir Pro' : 'Plan actual'}</Button>
      </article>)}
    </div>
    <p className="pricing-note">La cantidad de solicitudes depende de la actividad de tu zona. Acolite no garantiza un número mensual. Ver solicitudes e invitaciones para colaborar no consume propuestas. En Gratis, el cupo se usa al enviar una propuesta a una solicitud pública.</p>
  </div>
}

const seededOrders = marketplaceOrders
export default function EntrepreneurScreens({ current, onNavigate, selectedOrderId, marketplaceOrders: sharedOrders, businessProfile, onBusinessProfileChange }) {
  const screens = { dashboard: Dashboard, catalog: Catalog, product: ProductEditor, opportunities: Opportunities, 'opportunity-detail': OpportunityDetail, proposals: Proposals, offer: Offer, orders: Orders, 'order-detail': OrderDetail, 'business-profile': BusinessProfile, performance: BusinessPerformance, pricing: Pricing }
  const Screen = screens[current] || Dashboard
  return <Screen current={current} onNavigate={onNavigate} selectedOrderId={selectedOrderId} marketplaceOrders={sharedOrders || seededOrders} businessProfile={businessProfile} onBusinessProfileChange={onBusinessProfileChange}/>
}
