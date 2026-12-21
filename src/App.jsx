import { useState } from 'react'
import EntrepreneurScreens from './EntrepreneurScreens'
import CommunityScreens from './CommunityScreens'
import NotificationCenter, { notificationItems } from './NotificationCenter'
import { initialBusinessProfile, initialNeighborProfile, marketplaceOrders as initialMarketplaceOrders } from './marketplaceData'
import './shell.css'
import './fidelity.css'
import './motion.css'
import { photoAssets } from './photoAssets'
import {
  ArrowLeft, ArrowRight, ArrowUpRight, Bell, BookOpen, BriefcaseBusiness,
  Check, ClipboardList, Eye, EyeOff, Heart, Home, Leaf, LockKeyhole,
  Award, FileText, Layers, LogOut, Mail, MapPin, ShieldCheck, Sparkles,
  Store, UserRound, Users,
} from 'lucide-react'

const flows = [
  { id: 'welcome', label: 'Bienvenida', group: 'Comenzar' },
  { id: 'login', label: 'Iniciar sesión', group: 'Comenzar' },
  { id: 'signup', label: 'Crear cuenta', group: 'Comenzar' },
  { id: 'microbusiness', label: 'Registrar negocio', group: 'Comenzar' },
  { id: 'dashboard', label: 'Inicio emprendedor', group: 'Emprendedor' },
  { id: 'catalog', label: 'Mi catálogo', group: 'Emprendedor' },
  { id: 'product', label: 'Editar producto', group: 'Emprendedor' },
  { id: 'opportunities', label: 'Oportunidades', group: 'Emprendedor' },
  { id: 'opportunity-detail', label: 'Detalle de oportunidad', group: 'Emprendedor' },
  { id: 'proposals', label: 'Mis propuestas', group: 'Emprendedor' },
  { id: 'offer', label: 'Oferta colaborativa', group: 'Emprendedor' },
  { id: 'orders', label: 'Pedidos', group: 'Emprendedor' },
  { id: 'order-detail', label: 'Detalle de pedido', group: 'Emprendedor' },
  { id: 'business-profile', label: 'Perfil del negocio', group: 'Emprendedor' },
  { id: 'performance', label: 'Rendimiento comercial', group: 'Emprendedor' },
  { id: 'pricing', label: 'Planes', group: 'Emprendedor' },
  { id: 'neighbor-orders', label: 'Mis pedidos', group: 'Comunidad' },
  { id: 'neighbor-order-detail', label: 'Seguimiento de pedido', group: 'Comunidad' },
  { id: 'neighbor-profile', label: 'Perfil del vecino', group: 'Comunidad' },
  { id: 'neighbor-home', label: 'Inicio comunidad', group: 'Comunidad' },
  { id: 'needs', label: 'Publicar necesidad', group: 'Comunidad' },
  { id: 'requests', label: 'Mis solicitudes', group: 'Comunidad' },
  { id: 'request-detail', label: 'Detalle de solicitud', group: 'Comunidad' },
  { id: 'received-proposals', label: 'Propuestas recibidas', group: 'Comunidad' },
  { id: 'proposal-detail', label: 'Detalle de propuesta', group: 'Comunidad' },
  { id: 'rewards', label: 'Mis recompensas', group: 'Comunidad' },
  { id: 'notifications', label: 'Notificaciones', group: 'Compartido' },
]

function Brand({ compact = false }) {
  const logo = compact ? '/isotipo-transparente.png' : '/logotipo-transparente.png'
  return <div className={`brand ${compact ? 'brand-compact' : ''}`}><img className={compact ? 'brand-logo brand-isotype' : 'brand-logo brand-wordmark'} src={logo} alt="Acolite" /></div>
}

const entrepreneurNavigation = [
  ['dashboard', 'Inicio', Home], ['opportunities', 'Oportunidades', BriefcaseBusiness],
  ['catalog', 'Catálogo', BookOpen], ['orders', 'Pedidos', ClipboardList],
  ['pricing', 'Planes', Sparkles],
]
const neighborNavigation = [
  ['neighbor-home', 'Inicio', Home], ['requests', 'Solicitudes', FileText],
  ['received-proposals', 'Propuestas', Layers], ['rewards', 'Beneficios', Award],
]

const relatedNavigation = {
  orders: ['order-detail'],
  requests: ['request-detail'],
  'received-proposals': ['proposal-detail'],
}
const isNavigationActive = (id, current) => id === current || relatedNavigation[id]?.includes(current)

function productNavigationItems(role) {
  return role === 'entrepreneur' ? entrepreneurNavigation : neighborNavigation
}

function ProductSidebar({ role, current, onNavigate }) {
  const maker = role === 'entrepreneur'
  const items = productNavigationItems(role)
  const counterpart = maker ? ['neighbor-home', 'Vista de Vecino'] : ['dashboard', 'Vista de Emprendedor']
  return <aside className="product-sidebar">
      <div className="sidebar-top">
        <button className="sidebar-brand" onClick={() => onNavigate(maker ? 'dashboard' : 'neighbor-home')} aria-label="Ir al inicio"><Brand compact /></button>
        <nav className="product-side-links" aria-label={maker ? 'Menú del emprendedor' : 'Menú del vecino'}>
          {items.map(([id, label, Icon]) => <button key={id} className={isNavigationActive(id, current) ? 'active' : ''} aria-current={isNavigationActive(id, current) ? 'page' : undefined} title={label} onClick={() => onNavigate(id)}><Icon size={20} strokeWidth={1.75}/><span>{label}</span></button>)}
        </nav>
      </div>
      <div className="sidebar-bottom">
        {maker && <button onClick={() => onNavigate('business-profile')} title="Configuración"><Store size={19}/><span>Configuración</span></button>}
        <button className="switch-role" onClick={() => onNavigate(counterpart[0])} title={counterpart[1]}><Users size={18}/><span>{counterpart[1]}</span></button>
        <button onClick={() => onNavigate('welcome')} title="Cerrar sesión"><LogOut size={18}/><span>Cerrar sesión</span></button>
      </div>
    </aside>
}

function ProductHeader({ role, onNavigate, unreadCount }) {
  const maker = role === 'entrepreneur'
  const profile = maker ? photoAssets.ana : photoAssets.daniel
  return <header className="product-header">
      <div className="mobile-brand"><Brand /></div>
      <div className="header-context"><span>{maker ? 'Tu negocio en La Floresta' : 'Tu comunidad en La Floresta'}</span></div>
      <div className="header-actions"><button className="header-icon" onClick={() => onNavigate('notifications', { role })} aria-label={`Notificaciones${unreadCount ? `, ${unreadCount} sin leer` : ''}`}><Bell size={20}/>{unreadCount > 0 && <i/>}</button><button className="header-profile" onClick={() => onNavigate(maker ? 'business-profile' : 'neighbor-profile')} aria-label={`Perfil de ${maker ? 'Ana Martínez' : 'Daniel'}`}><img src={profile.src} alt="" /></button></div>
    </header>
}

function ProductMobileNav({ role, current, onNavigate }) {
  const maker = role === 'entrepreneur'
  const items = productNavigationItems(role)
  return <nav className="product-mobile-nav" aria-label={maker ? 'Navegación principal del emprendedor' : 'Navegación principal del vecino'}>
      {items.map(([id, label, Icon]) => <button key={id} className={isNavigationActive(id, current) ? 'active' : ''} aria-current={isNavigationActive(id, current) ? 'page' : undefined} onClick={() => onNavigate(id)}><Icon size={20} strokeWidth={1.75}/><span>{label}</span></button>)}
    </nav>
}

function FeatureCard({ icon: Icon, title, text, tint = '' }) {
  return <div className={`feature-card ${tint}`}><span className="feature-icon"><Icon size={19} /></span><div><strong>{title}</strong><p>{text}</p></div><ArrowUpRight className="feature-arrow" size={17} /></div>
}

function Welcome({ onNavigate }) {
  return <>
    <header className="welcome-brandbar"><div className="welcome-brand"><Brand/><span>Conectamos necesidades, impulsamos negocios locales</span></div><button className="welcome-login" onClick={() => onNavigate('login')}>Iniciar sesión <ArrowRight size={16}/></button></header>
    <div className="welcome-layout">
      <section className="welcome-copy">
        <h1>Conectamos <span>tu barrio</span></h1>
        <p className="lead">Publica lo que necesitas en tu sector o haz crecer tu emprendimiento respondiendo a pedidos reales de vecinos cercanos.</p>
        <p className="welcome-location"><MapPin size={16} aria-hidden="true"/> Comercio vecinal en Quito</p>
        <div className="welcome-market-mark" aria-hidden="true">
          <img src="/isotipo-transparente.png" alt=""/>
        </div>
      </section>
      <section className="welcome-entry" aria-labelledby="welcome-role-heading">
        <h2 className="welcome-role-heading" id="welcome-role-heading">¿Cómo deseas ingresar?</h2>
        <div className="welcome-role-list">
          <button className="welcome-role-card" onClick={() => onNavigate('signup', 'maker')}><span className="role-visual"><img src={photoAssets.ana.src} alt=""/><span className="role-icon"><Store size={16}/></span></span><span><strong>Soy emprendedor</strong><small>Recibe oportunidades de venta, colabora con otros locales y gestiona tus pedidos.</small></span><ArrowRight size={18}/></button>
          <button className="welcome-role-card" onClick={() => onNavigate('signup', 'neighbor')}><span className="role-visual"><img src={photoAssets.daniel.src} alt=""/><span className="role-icon"><Users size={16}/></span></span><span><strong>Soy vecino</strong><small>Publica una necesidad, recibe propuestas a tu medida y acumula sellos de beneficio.</small></span><ArrowRight size={18}/></button>
        </div>
        <div className="welcome-demo"><span>Acceso rápido de demostración</span><button onClick={() => onNavigate('dashboard')}>Ana</button><button onClick={() => onNavigate('neighbor-home')}>Daniel</button></div>
      </section>
    </div>
  </>
}

function FormField({ label, placeholder, icon: Icon, type = 'text', helper, value }) {
  const [visible, setVisible] = useState(false)
  return <label className="form-field"><span>{label}</span><div className="input-wrap">{Icon && <Icon size={17} />}<input type={type === 'password' && visible ? 'text' : type} placeholder={placeholder} defaultValue={value} />{type === 'password' && <button type="button" className="reveal" onClick={() => setVisible(!visible)} aria-label={visible ? 'Ocultar contraseña' : 'Mostrar contraseña'}>{visible ? <EyeOff size={17} /> : <Eye size={17} />}</button>}</div>{helper && <small>{helper}</small>}</label>
}

function AuthLayout({ children, asideTitle, asideText, onNavigate }) {
  return <div className="auth-layout"><section className="auth-panel"><div className="auth-brand"><Brand compact /><span className="secure"><ShieldCheck size={14} /> Un espacio seguro</span></div>{children}</section><aside className="auth-aside"><Sparkles className="aside-flower" size={50} strokeWidth={1.2} /><div className="aside-content"><div className="eyebrow light"><span className="eyebrow-line" /> LO LOCAL TIENE ALGO ESPECIAL</div><h2>{asideTitle}</h2><p>{asideText}</p><div className="aside-quote"><span>“</span><div>Cuando apoyas un negocio local, toda una comunidad crece contigo.<small>— La gente de Acolite</small></div></div></div><button className="aside-back" onClick={() => onNavigate('welcome')}><ArrowLeft size={16} /> Volver a conocer Acolite</button><div className="aside-decoration deco-one"/><div className="aside-decoration deco-two"/></aside></div>
}

function Login({ onNavigate }) {
  return <AuthLayout onNavigate={onNavigate} asideTitle={<>Conectamos necesidades con negocios locales</>} asideText="Gestiona tu catálogo, responde a solicitudes de vecinos de tu barrio o realiza pedidos colaborativos con total transparencia."><div className="form-content"><h1>Bienvenido de nuevo</h1><p className="form-intro">Ingresa con tu correo electrónico para continuar en tu barrio.</p><form onSubmit={event => { event.preventDefault(); onNavigate('neighbor-home') }}><FormField label="Correo electrónico" placeholder="correo@ejemplo.com" icon={Mail} type="email" /><FormField label="Contraseña" placeholder="Ingresa tu contraseña" icon={LockKeyhole} type="password" /><label className="remember-session"><input type="checkbox" defaultChecked/> Recordar sesión</label><button className="forgot" type="button">Olvidé mi contraseña</button><button className="button button-primary form-submit" type="submit">Iniciar sesión <ArrowRight size={17} /></button></form><div className="login-role-entry"><span>Entrar como</span><button onClick={() => onNavigate('dashboard')}>Emprendedor</button><button onClick={() => onNavigate('neighbor-home')}>Vecino</button></div><div className="form-switch">¿No tienes cuenta? <button onClick={() => onNavigate('signup')}>Crear una cuenta</button></div></div></AuthLayout>
}

function Signup({ onNavigate, initialRole = 'maker' }) {
  const [role, setRole] = useState(initialRole)
  return <AuthLayout onNavigate={onNavigate} asideTitle={<>Únete a la red comercial de tu barrio</>} asideText="Crea tu cuenta en pocos pasos para ofrecer tus productos y servicios o publicar necesidades para recibir propuestas locales."><div className="form-content signup-content"><h1>Crea tu cuenta</h1><div className="selected-role"><div><small>Perfil seleccionado</small><strong>{role === 'maker' ? 'Emprendedor' : 'Vecino'}</strong></div><button className={role === 'maker' ? 'selected' : ''} onClick={() => setRole('maker')}>Emprendedor</button><button className={role === 'neighbor' ? 'selected' : ''} onClick={() => setRole('neighbor')}>Vecino</button></div><p className="form-intro">Completa tus datos personales para comenzar.</p><form onSubmit={event => { event.preventDefault(); onNavigate(role === 'maker' ? 'microbusiness' : 'neighbor-home') }}><FormField label="Nombres" placeholder="Ana" icon={UserRound} value="Ana"/><FormField label="Apellidos" placeholder="Martínez" value="Martínez"/><FormField label="Correo electrónico" placeholder="ana@ejemplo.com" icon={Mail} type="email" value="ana@ejemplo.com"/><FormField label="Teléfono" placeholder="09 9999 9999" value="0999999999"/><FormField label="Contraseña" placeholder="Mínimo 8 caracteres" icon={LockKeyhole} type="password"/><FormField label="Confirmar contraseña" placeholder="Repite tu contraseña" icon={LockKeyhole} type="password"/><label className="terms-check"><input type="checkbox" defaultChecked/> Acepto los términos y condiciones y la política de privacidad de Acolite.</label><button className="button button-primary form-submit" type="submit">Crear cuenta <ArrowRight size={17}/></button></form><div className="form-switch">¿Ya tienes una cuenta? <button onClick={() => onNavigate('login')}>Iniciar sesión</button></div></div></AuthLayout>
}

function BusinessForm({ onNavigate }) {
  const [category, setCategory] = useState('')
  return <AuthLayout onNavigate={onNavigate} asideTitle={<>Registra tu negocio</>} asideText="Completa el perfil de tu emprendimiento para ofrecer tus productos y servicios a vecinos cercanos."><div className="form-content business-content"><h1>Registra tu negocio</h1><p className="form-intro">Completa el perfil de tu emprendimiento.</p><form onSubmit={event => { event.preventDefault(); onNavigate('dashboard') }}><section className="business-section"><h2>Información comercial</h2><button type="button" className="business-photo"><Store size={21}/><span><strong>Fotografía o logotipo</strong><small>Cambiar imagen</small></span></button><FormField label="Nombre comercial" placeholder="Dulces de Ana" value="Dulces de Ana"/><label className="form-field"><span>Categoría</span><div className="input-wrap"><select value={category} onChange={event => setCategory(event.target.value)}><option value="">Pastelería y repostería</option><option>Alimentación preparada</option><option>Papelería y detalles</option><option>Bazar y suministros</option></select><span className="select-arrow" /></div></label><label className="form-field"><span>Descripción</span><textarea defaultValue="Elaboración artesanal de pasteles personalizados, cupcakes, bocaditos y galletas decoradas para eventos familiares en Quito." rows="3"/></label></section><section className="business-section"><h2>Ubicación</h2><div className="business-field-grid"><FormField label="Provincia" value="Pichincha"/><FormField label="Ciudad" value="Quito"/><FormField label="Barrio o sector" value="Barrio Central"/><FormField label="Dirección" value="Barrio Central, Quito"/></div><button className="business-location" type="button"><MapPin size={16}/> Seleccionar ubicación</button></section><section className="business-section"><h2>Contacto y atención</h2><FormField label="Teléfono" value="0999999999"/><FormField label="Correo electrónico" value="ana@ejemplo.com"/><label className="terms-check"><input type="checkbox" defaultChecked/> Entrega a domicilio en el sector</label><label className="terms-check"><input type="checkbox" defaultChecked/> Retiro en establecimiento</label></section><button className="button button-primary form-submit" type="submit">Registrar negocio <ArrowRight size={17}/></button><button type="button" className="back-link" onClick={() => onNavigate('signup')}>Cancelar</button></form></div></AuthLayout>
}

export default function App() {
  const [current, setCurrent] = useState('welcome')
  const [signupRole, setSignupRole] = useState('maker')
  const [screenContext, setScreenContext] = useState({})
  const [marketplaceOrders, setMarketplaceOrders] = useState(initialMarketplaceOrders)
  const [businessProfile, setBusinessProfile] = useState(initialBusinessProfile)
  const [neighborProfile, setNeighborProfile] = useState(initialNeighborProfile)
  const [readNotificationIds, setReadNotificationIds] = useState([])
  const navigate = (id, context) => {
    if (context === 'maker' || context === 'neighbor') setSignupRole(context)
    setScreenContext(context && typeof context === 'object' ? context : {})
    if (flows.some(flow => flow.id === id)) setCurrent(id)
  }
  const confirmOrderReceipt = orderId => setMarketplaceOrders(orders => orders.map(order => {
    if (order.id !== orderId || ['Cancelado', 'Entregado'].includes(order.status)) return order
    if (!order.participants.every(participant => ['Listo para retirar', 'Entregado'].includes(participant.status))) return order
    return { ...order, status: 'Entregado', statusGroup: 'Completados', participants: order.participants.map(participant => ({ ...participant, status: 'Entregado' })) }
  }))
  const markNotificationRead = id => setReadNotificationIds(ids => ids.includes(id) ? ids : [...ids, id])
  const markAllNotificationsRead = role => setReadNotificationIds(ids => [...new Set([...ids, ...(notificationItems[role] || []).map(item => item.id)])])
  const notificationRole = screenContext.role === 'entrepreneur' ? 'entrepreneur' : 'neighbor'
  const unreadCount = (notificationItems[notificationRole] || []).filter(item => !readNotificationIds.includes(item.id)).length
  const renderScreen = () => {
    if (current === 'login') return <Login onNavigate={navigate} />
    if (current === 'signup') return <Signup onNavigate={navigate} initialRole={signupRole} />
    if (current === 'microbusiness') return <BusinessForm onNavigate={navigate} />
    if (current === 'notifications') return <NotificationCenter role={notificationRole} readIds={readNotificationIds} onMarkRead={markNotificationRead} onMarkAllRead={() => markAllNotificationsRead(notificationRole)} onNavigate={navigate}/>
    if (['dashboard', 'catalog', 'product', 'opportunities', 'opportunity-detail', 'proposals', 'offer', 'orders', 'order-detail', 'business-profile', 'performance', 'pricing'].includes(current)) return <EntrepreneurScreens current={current} onNavigate={navigate} selectedOrderId={screenContext.orderId} marketplaceOrders={marketplaceOrders} businessProfile={businessProfile} onBusinessProfileChange={setBusinessProfile} />
    if (['neighbor-home', 'needs', 'requests', 'request-detail', 'received-proposals', 'proposal-detail', 'neighbor-orders', 'neighbor-order-detail', 'neighbor-profile', 'rewards'].includes(current)) return <CommunityScreens current={current} onNavigate={navigate} selectedRequestId={screenContext.requestId} selectedProposalId={screenContext.proposalId} selectedOrderId={screenContext.orderId} marketplaceOrders={marketplaceOrders} onConfirmReceipt={confirmOrderReceipt} neighborProfile={neighborProfile} onNeighborProfileChange={setNeighborProfile} />
    return <Welcome onNavigate={navigate} />
  }
  const makerView = ['dashboard', 'catalog', 'product', 'opportunities', 'opportunity-detail', 'proposals', 'offer', 'orders', 'order-detail', 'business-profile', 'performance', 'pricing'].includes(current) || (current === 'notifications' && notificationRole === 'entrepreneur')
  const communityView = ['neighbor-home', 'needs', 'requests', 'request-detail', 'received-proposals', 'proposal-detail', 'neighbor-orders', 'neighbor-order-detail', 'neighbor-profile', 'rewards'].includes(current) || (current === 'notifications' && notificationRole === 'neighbor')
  const authView = ['login', 'signup', 'microbusiness'].includes(current)
  const appShellClass = `app-shell ${makerView ? 'maker-view' : ''} ${communityView ? 'community-view' : ''} ${authView ? 'auth-view' : ''} ${current === 'welcome' ? 'welcome-view' : ''}`
  const productRole = makerView ? 'entrepreneur' : 'neighbor'
  const productView = makerView || communityView
  return <div className={appShellClass}>
    {productView && <ProductSidebar role={productRole} current={current} onNavigate={navigate}/>}
    <div className="main-area">
      {productView && <ProductHeader role={productRole} onNavigate={navigate} unreadCount={(notificationItems[productRole] || []).filter(item => !readNotificationIds.includes(item.id)).length}/>}
      <main key={current} className={makerView ? 'screen screen-entrepreneur' : communityView ? 'screen screen-community' : current === 'welcome' ? 'screen screen-welcome' : 'screen screen-auth'}>{renderScreen()}</main>
      {productView && <ProductMobileNav role={productRole} current={current} onNavigate={navigate}/>}
    </div>
  </div>
}
