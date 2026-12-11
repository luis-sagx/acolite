import { useEffect, useRef, useState } from 'react'
import './community.css'
import { photoAssets } from './photoAssets'
import { marketplaceProposals, marketplaceRequests } from './marketplaceData'
import {
  AlignLeft, Award, ArrowLeft, ArrowRight, Bell, Cake, CalendarDays, Check, ChevronRight, Clock3, Coffee,
  FileText, Flower2, Gift, Heart, Home, ImagePlus, MapPin, MessageSquareText, MoreHorizontal, Package, Plus, Search,
  LockKeyhole, LogOut, Mail, Phone, Send, ShieldCheck, Sparkles, Stamp, Star, Sun, Tag, Ticket, Users, Wallet, Wheat, Wrench, X,
} from 'lucide-react'

function Badge({ children, tone = '' }) { return <span className={`community-badge ${tone}`}>{children}</span> }
function Heading({ eyebrow, title, text, action }) { return <header className="community-heading"><div><div className="community-eyebrow">{eyebrow}</div><h1>{title}</h1>{text && <p>{text}</p>}</div>{action}</header> }
function Cta({ children, onClick, secondary = false, icon: Icon = ArrowRight }) { return <button className={`community-cta ${secondary ? 'secondary' : ''}`} onClick={onClick}>{children}<Icon size={16}/></button> }

const confettiPieces = [
  ['0%', '0ms', '#f5b727', '0deg'], ['2%', '180ms', '#ffffff', '160deg'],
  ['4%', '70ms', '#7b62f6', '260deg'], ['5%', '260ms', '#f5b727', '120deg'],
  ['1%', '310ms', '#f28b72', '300deg'], ['3%', '420ms', '#ffffff', '210deg'],
  ['0%', '530ms', '#7b62f6', '340deg'], ['4%', '650ms', '#f5b727', '190deg'],
  ['95%', '90ms', '#ffffff', '270deg'], ['97%', '230ms', '#f5b727', '140deg'],
  ['99%', '360ms', '#7b62f6', '330deg'], ['100%', '460ms', '#f28b72', '230deg'],
  ['96%', '570ms', '#f5b727', '110deg'], ['98%', '680ms', '#ffffff', '320deg'],
  ['100%', '790ms', '#7b62f6', '180deg'], ['95%', '850ms', '#f5b727', '280deg'],
]

function ConfettiBurst() {
  return <div className="confirmation-confetti" aria-hidden="true">
    {confettiPieces.map(([x, delay, color, rotation], index) => <i
      className={`confetti-piece confetti-piece-${index % 3}`}
      key={`${x}-${index}`}
      style={{ '--confetti-x': x, '--confetti-delay': delay, '--confetti-drift': Number.parseFloat(x) < 50 ? '2vw' : '-2vw', '--confetti-color': color, '--confetti-rotation': rotation }}
    />)}
  </div>
}

function NeighborHome({ onNavigate, stampCount }) {
  return <div className="community-page neighbor-home-page">
    <Heading eyebrow="BARRIO CENTRAL, QUITO" title="Hola, Daniel" text="Tu comunidad te espera." action={<button className="community-cta secondary" onClick={() => onNavigate('neighbor-orders')}>Mis pedidos <Package size={16}/></button>}/>
    <section className="neighbor-question"><div><h2>¿Qué necesitas hoy?</h2><p>Describe lo que buscas y recibe propuestas de negocios confiables de tu sector.</p></div><Cta onClick={() => onNavigate('needs')} icon={Plus}>Publicar una necesidad</Cta></section>
    <section className="community-panel neighbor-categories"><div className="panel-heading"><h2>Categorías frecuentes</h2></div><div className="category-shortcuts">{[['Celebraciones',Cake],['Alimentación',Coffee],['Hogar',Home],['Servicios',Wrench],['Regalos',Gift],['Otros',MoreHorizontal]].map(([label,Icon])=><button key={label} onClick={() => onNavigate('needs')}><Icon size={20}/><span>{label}</span></button>)}</div></section>
    <div className="neighbor-home-grid">
      <section className="community-panel"><div className="panel-heading"><h2>Tus solicitudes recientes</h2><button className="community-text-button" onClick={() => onNavigate('requests')}>Ver todas <ArrowRight size={14}/></button></div><div className="neighbor-activity-card neighbor-birthday-activity"><img className="neighbor-birthday-photo" src={photoAssets.cake.src} alt={photoAssets.cake.alt} loading="lazy" decoding="async"/><div className="neighbor-birthday-copy"><Badge tone="answered">Propuesta disponible</Badge><h3>Cumpleaños para 15 personas</h3><p>Presupuesto <strong>$50</strong></p><button className="community-text-button" onClick={() => onNavigate('request-detail', { requestId: 'REQ-00032' })}>Ver solicitud <ArrowRight size={14}/></button></div></div></section>
      <section className="community-panel"><div className="panel-heading"><h2>Propuestas recibidas</h2><button className="community-text-button" onClick={() => onNavigate('received-proposals')}>Ver todas <ArrowRight size={14}/></button></div><div className="neighbor-activity-card"><Badge tone="green">Oferta colaborativa lista</Badge><h3>3 negocios participantes</h3><p>Todo cubierto · <strong>$50</strong></p><button className="community-text-button" onClick={() => onNavigate('received-proposals')}>Ver propuesta <ArrowRight size={14}/></button></div></section>
    </div>
    <section className="community-panel neighbor-stamp-summary"><div><span className="summary-icon"><Award size={20}/></span><span><strong>Sellos de beneficio</strong><small>{stampCount} sellos acumulados de 5</small></span></div><button className="community-text-button" onClick={() => onNavigate('rewards')}>Ver mis beneficios <ArrowRight size={14}/></button></section>
  </div>
}
function NeedFieldLabel({ icon: Icon, children }) {
  return <span className="need-field-label"><Icon size={16} aria-hidden="true"/> {children}</span>
}

function Needs({ onNavigate }) {
  return <div className="community-page needs-page">
    <header className="community-flow-header"><button className="community-back" type="button" aria-label="Volver al inicio" onClick={() => onNavigate('neighbor-home')}><ArrowLeft size={17} aria-hidden="true"/></button><div><h1>Cuéntanos qué necesitas</h1><p>Buscaremos negocios cercanos para ayudarte</p></div></header>
    <form className="community-panel need-form" onSubmit={event => { event.preventDefault(); onNavigate('requests') }}>
      <label className="community-field"><NeedFieldLabel icon={FileText}>Título de la solicitud</NeedFieldLabel><input defaultValue="Cumpleaños para 15 personas"/></label>
      <label className="community-field"><NeedFieldLabel icon={AlignLeft}>Descripción detallada</NeedFieldLabel><textarea defaultValue="Necesito pastel, bocaditos variados, vasos, platos, cucharas, decoración sencilla e invitaciones para un cumpleaños familiar." rows="4"/></label>
      <label className="community-field"><NeedFieldLabel icon={Tag}>Categoría</NeedFieldLabel><select defaultValue="Celebraciones"><option>Celebraciones</option><option>Alimentación</option><option>Hogar</option><option>Servicios</option></select></label>
      <label className="community-field"><NeedFieldLabel icon={Wallet}>Presupuesto máximo ($)</NeedFieldLabel><input defaultValue="50,00"/></label>
      <div className="community-field-row">
        <label className="community-field"><NeedFieldLabel icon={MapPin}>Ubicación</NeedFieldLabel><input defaultValue="Barrio Central, Quito"/></label>
        <label className="community-field"><NeedFieldLabel icon={CalendarDays}>Fecha requerida</NeedFieldLabel><input defaultValue="20 de diciembre de 2026"/></label>
      </div>
      <label className="community-field"><NeedFieldLabel icon={Users}>Cantidad / personas</NeedFieldLabel><input defaultValue="15 personas"/></label>
      <fieldset className="receipt-options"><legend><NeedFieldLabel icon={Package}>Modalidad de recepción</NeedFieldLabel></legend><label><input type="radio" name="receipt" defaultChecked/> Retiro acordado</label><label><input type="radio" name="receipt"/> Entrega a domicilio</label></fieldset>
      <div className="community-field"><span>Imágenes de referencia (opcional)</span><button className="reference-upload" type="button"><ImagePlus size={19} aria-hidden="true"/> Adjuntar foto de referencia</button></div>
      <label className="community-field"><NeedFieldLabel icon={MessageSquareText}>Observaciones</NeedFieldLabel><textarea placeholder="Agrega detalles para los negocios del sector" rows="3"/></label>
      <div className="editor-actions"><button type="button" className="community-cta secondary" onClick={() => onNavigate('neighbor-home')}>Cancelar</button><Cta onClick={() => onNavigate('requests')} icon={Send}>Publicar solicitud</Cta></div>
    </form>
  </div>
}
function Requests({ onNavigate }) {
  const [query, setQuery] = useState('')
  const [group, setGroup] = useState('Todas')
  const [status, setStatus] = useState('Todos')
  const visibleRequests = marketplaceRequests.filter(request => `${request.id} ${request.title}`.toLowerCase().includes(query.toLowerCase()) && (group === 'Todas' || request.group === group) && (status === 'Todos' || request.status === status))
  return <div className="community-page requests-page">
    <Heading eyebrow="BARRIO CENTRAL, QUITO" title="Mis solicitudes" text="Revisa tus necesidades publicadas y las propuestas recibidas." action={<div className="community-heading-actions"><button className="community-cta secondary" onClick={() => onNavigate('neighbor-orders')}>Mis pedidos <Package size={15}/></button><button className="community-cta" onClick={() => onNavigate('needs')}><Plus size={16}/> Publicar solicitud</button></div>}/>
    <section className="community-panel marketplace-list-panel"><div className="community-list-tabs" role="group" aria-label="Filtrar solicitudes">{['Todas','Activas','Historial'].map(value => <button key={value} className={group === value ? 'selected' : ''} onClick={() => setGroup(value)}>{value}</button>)}</div><div className="marketplace-list-toolbar"><label className="marketplace-search"><Search size={17}/><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Buscar por solicitud o código" aria-label="Buscar solicitudes"/></label><label className="marketplace-filter">Estado<select value={status} onChange={event => setStatus(event.target.value)}><option>Todos</option><option>Propuesta disponible</option><option>En preparación</option><option>Completada</option></select></label></div><div className="community-record-list">{visibleRequests.map(request => <article className="community-record" key={request.id}><div className="community-record-copy"><div className="community-record-heading"><span className="record-code">{request.id}</span><Badge tone={request.status === 'Completada' ? 'gold' : 'answered'}>{request.status}</Badge></div><h2>{request.title}</h2><p>{request.description}</p><div className="community-record-meta"><span><CalendarDays size={14}/>{request.deliveryDate}</span><span><Wallet size={14}/>Presupuesto {request.budgetLabel}</span><span><Users size={14}/>{request.offerCount} propuestas</span></div></div><button className="community-text-button" onClick={() => onNavigate('request-detail', { requestId: request.id })}>Ver detalle <ArrowRight size={15}/></button></article>)}</div>{visibleRequests.length === 0 && <div className="marketplace-empty">No hay solicitudes que coincidan con los filtros.</div>}</section>
  </div>
}

function RequestDetail({ onNavigate, selectedRequestId }) {
  const request = marketplaceRequests.find(item => item.id === selectedRequestId) || marketplaceRequests[0]
  const proposal = marketplaceProposals.find(item => item.id === request.proposalId)
  const steps = [['Solicitud publicada','Registrada en Barrio Central'],['Necesidad analizada','6 productos requeridos identificados automáticamente'],['Negocios compatibles encontrados','3 establecimientos del sector seleccionados'],['Propuesta en preparación','Aportaciones coordinadas dentro de tu presupuesto'],['Propuesta disponible','Lista para tu revisión y confirmación']]
  return <div className="community-page requests-page">
    <button className="community-back" onClick={() => onNavigate('requests')}><ArrowLeft size={16}/> Volver a mis solicitudes</button><Heading eyebrow={request.id} title="Seguimiento de solicitud" text={request.title} action={<Badge tone="answered">{request.status}</Badge>}/>
    <section className="community-panel request-overview"><Badge tone="answered">{request.status}</Badge><h2>{request.title}</h2><p>{request.description}</p><div className="request-meta"><span>Presupuesto: {request.budgetLabel}</span><span>Fecha: {request.deliveryDate}</span><span>Sector: {request.location}</span></div></section>
    <div className="request-progress-grid"><section className="community-panel progress-panel"><h2>Progreso de tu solicitud</h2>{steps.map((step,index)=><div className={`request-step ${request.group === 'Historial' || (request.status === 'Propuesta disponible' && index < 5) ? 'completed' : index === 2 ? 'completed' : ''}`} key={step[0]}><span className="step-check"><Check size={14}/></span><span><strong>{step[0]}</strong><small>{step[1]}</small></span></div>)}</section>
      <section className="community-panel compatible-establishments"><div className="panel-heading"><h2>Establecimientos participantes ({proposal?.participants.length || 0})</h2></div>{(proposal?.participants || []).map(participant=><div className="establishment-row" key={participant.name}><span><strong>{participant.name}</strong><small>{participant.products}</small></span><b>{participant.price}</b></div>)}<div className="proposal-total"><span>Total de la propuesta</span><strong>{proposal?.total || 'Pendiente'}</strong></div>{proposal && <Cta onClick={() => onNavigate('proposal-detail', { proposalId: proposal.id })}>Ver propuesta recibida</Cta>}
      </section></div>
  </div>
}

function ReceivedProposals({ onNavigate }) {
  return <div className="community-page"><Heading eyebrow="PARA TUS SOLICITUDES" title="Propuestas recibidas" text="Compara las propuestas de los negocios participantes." action={<button className="community-cta secondary" onClick={() => onNavigate('requests')}>Ver mis solicitudes <ArrowRight size={15}/></button>}/><section className="community-panel marketplace-list-panel"><div className="community-record-list">{marketplaceProposals.map(proposal => { const request = marketplaceRequests.find(item => item.id === proposal.requestId); if (!request) return null; return <article className="community-record proposal-record" key={proposal.id}><div className="community-record-copy"><div className="community-record-heading"><span className="record-code">{proposal.id} · {request.id}</span><Badge tone={proposal.withinBudget ? 'answered' : 'gold'}>{proposal.withinBudget ? 'Dentro del presupuesto' : 'Sobre el presupuesto'}</Badge></div><h2>{request.title}</h2><div className="community-record-meta"><span><CalendarDays size={14}/>{request.deliveryDate}</span><span><Wallet size={14}/>{proposal.total} total · Presupuesto {proposal.budget}</span><span><Users size={14}/>{proposal.participants.length} negocios</span></div><div className="proposal-participant-chips">{proposal.participants.map(participant => <span key={participant.name}><strong>{participant.name}</strong><small>{participant.products}</small></span>)}</div><div className="proposal-products-summary"><Package size={14}/>{proposal.products.join(' · ')}</div></div><button className="community-cta" onClick={() => onNavigate('proposal-detail', { proposalId: proposal.id })}>Ver propuesta <ArrowRight size={15}/></button></article>})}</div></section></div>
}

function NeighborOrders({ onNavigate, marketplaceOrders }) {
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('Todos')
  const visibleOrders = marketplaceOrders.filter(order => `${order.id} ${order.businessProducts.map(product => product.name).join(' ')} ${order.participants.map(item => item.name).join(' ')}`.toLowerCase().includes(query.toLowerCase()) && (status === 'Todos' || order.statusGroup === status))
  return <div className="community-page"><Heading eyebrow="COMPRAS DE TU BARRIO" title="Mis pedidos" text="Consulta tus pedidos activos y el historial de compras." action={<button className="community-cta secondary" onClick={() => onNavigate('neighbor-home')}>Volver al inicio <ArrowRight size={15}/></button>}/><section className="community-panel marketplace-list-panel"><div className="marketplace-list-toolbar"><label className="marketplace-search"><Search size={17}/><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Buscar código, negocio o producto" aria-label="Buscar pedidos"/></label><label className="marketplace-filter">Estado<select value={status} onChange={event => setStatus(event.target.value)}><option>Todos</option><option>Activos</option><option>Completados</option><option>Cancelados</option></select></label></div><div className="community-record-list">{visibleOrders.map(order => <article className="community-record" key={order.id}><div className="community-record-copy"><div className="community-record-heading"><span className="record-code">{order.id}</span><Badge tone={order.statusGroup === 'Completados' ? 'answered' : order.statusGroup === 'Cancelados' ? 'gold' : 'answered'}>{order.status}</Badge></div><h2>{order.businessProducts.map(item => item.name).join(' · ')}</h2><p>{order.participants.map(item => item.name).join(' · ')}</p><div className="community-record-meta"><span><CalendarDays size={14}/>{order.deliveryDate}</span><span><Wallet size={14}/>{order.total}</span><span><Users size={14}/>{order.participants.length} negocios</span></div></div><button className="community-cta" onClick={() => onNavigate('neighbor-order-detail', { orderId: order.id })}>Ver seguimiento <ArrowRight size={15}/></button></article>)}</div>{visibleOrders.length === 0 && <div className="marketplace-empty">No hay pedidos que coincidan con los filtros.</div>}</section></div>
}

function NeighborOrderDetail({ onNavigate, marketplaceOrders, selectedOrderId, onConfirmReceipt }) {
  const order = marketplaceOrders.find(item => item.id === selectedOrderId) || marketplaceOrders[0]
  const receiptReady = order.status !== 'Entregado' && order.status !== 'Cancelado' && order.participants.every(item => ['Listo para retirar', 'Entregado'].includes(item.status))
  const alreadyDelivered = order.status === 'Entregado'
  return <div className="community-page"><button className="community-back" onClick={() => onNavigate('neighbor-orders')}><ArrowLeft size={16}/> Volver a mis pedidos</button><Heading eyebrow={`PEDIDO ${order.id}`} title="Seguimiento de tu pedido" text={order.status} action={<Badge tone={alreadyDelivered ? 'answered' : order.status === 'Cancelado' ? 'gold' : 'answered'}>{order.status}</Badge>}/><div className="neighbor-order-layout"><section className="community-panel neighbor-order-products"><div className="panel-heading"><h2>Productos adquiridos</h2><strong>{order.total}</strong></div>{(order.purchasedProducts || order.businessProducts).map(item => <div className="order-product" key={item.name}><Package size={17}/><span><strong>{item.name}</strong><small>{item.detail}</small></span><b>{item.amount}</b></div>)}<div className="neighbor-order-facts"><div><span>Modalidad de entrega</span><strong>{order.fulfillment}</strong></div><div><span>Fecha acordada</span><strong>{order.deliveryDate}</strong></div><div><span>Precio total</span><strong>{order.total}</strong></div></div></section><aside className="community-panel neighbor-order-status"><h2>Estado general</h2><div className="neighbor-order-state"><span className="state-mark"><Check size={16}/></span><div><strong>{order.status}</strong><small>Pedido {order.id}</small></div></div><h3>Aportaciones por negocio</h3>{order.participants.map(participant => <article className="neighbor-contribution" key={participant.name}><div><strong>{participant.name}</strong><small>{participant.products}</small><small className="contribution-products">{participant.contributionProducts || participant.products}</small></div><Badge tone={['Listo para retirar','Entregado'].includes(participant.status) ? 'answered' : 'gold'}>{participant.status}</Badge></article>)}<div className="receipt-action"><button className="community-cta" disabled={!receiptReady && !alreadyDelivered} onClick={() => receiptReady && onConfirmReceipt(order.id)}>{alreadyDelivered ? 'Recepción confirmada' : 'Confirmar recepción'} <Check size={16}/></button>{!receiptReady && !alreadyDelivered && order.status !== 'Cancelado' && <small>Podrás confirmar cuando todos los negocios marquen su aporte como listo.</small>}{order.status === 'Cancelado' && <small>Este pedido fue cancelado y no requiere confirmación.</small>}</div></aside></div></div>
}
function NeighborProfile({ onNavigate, neighborProfile, onNeighborProfileChange }) {
  const [saved, setSaved] = useState(false)
  const update = (field, value) => { onNeighborProfileChange(profile => ({ ...profile, [field]: value })); setSaved(false) }
  const field = (label, key) => <label className="community-field"><span>{label}</span><input value={neighborProfile[key]} onChange={event => update(key,event.target.value)}/></label>
  return <div className="community-page neighbor-profile-page"><button className="community-back" onClick={() => onNavigate('neighbor-home')}><ArrowLeft size={16}/> Volver al inicio</button><Heading eyebrow="TU CUENTA EN ACOLITE" title="Perfil del vecino" text="Actualiza tus datos y preferencias para tus pedidos."/><div className="neighbor-profile-layout"><section className="community-panel neighbor-profile-form"><div className="neighbor-profile-identity"><img src={neighborProfile.photo || photoAssets.daniel.src} alt={`Fotografía de ${neighborProfile.name}`}/><span><strong>Fotografía de perfil</strong><small>Imagen de muestra · editable en este prototipo</small></span><label className="community-text-button profile-photo-upload">Cambiar foto <ArrowRight size={14}/><input type="file" accept="image/*" aria-label="Cambiar fotografía de perfil" onChange={event => { const file = event.target.files?.[0]; if (file) update('photo', URL.createObjectURL(file)) }}/></label></div>{field('Nombre completo','name')}<div className="community-field-row">{field('Teléfono','phone')}{field('Correo electrónico','email')}</div><div className="neighbor-address-list"><strong>Direcciones guardadas</strong>{field('Casa','address')}{field('Otra dirección','secondaryAddress')}</div><label className="community-field"><span>Preferencia de entrega</span><select value={neighborProfile.deliveryPreference} onChange={event => update('deliveryPreference',event.target.value)}><option>Retiro acordado</option><option>Entrega a domicilio</option><option>Consultar en cada pedido</option></select></label><div className="neighbor-profile-section"><h2>Notificaciones</h2><p>Elige qué avisos de demostración te gustaría recibir.</p>{[['orderUpdates','Actualizaciones de pedidos'],['opportunityUpdates','Propuestas y solicitudes'],['rewardUpdates','Sellos y beneficios']].map(([key,label])=><label className="profile-toggle" key={key}><span>{label}</span><input type="checkbox" checked={neighborProfile[key]} onChange={event => update(key,event.target.checked)}/></label>)}</div><div className="neighbor-profile-section security-card"><div><span className="security-icon"><ShieldCheck size={18}/></span><span><strong>Seguridad de la cuenta</strong><small>Gestión de acceso disponible cuando haya autenticación activa.</small></span></div><button type="button" className="community-cta secondary" disabled><LockKeyhole size={15}/> Gestionar contraseña</button></div><div className="editor-actions"><button className="community-cta secondary" onClick={() => onNavigate('neighbor-home')}>Volver</button><button className="community-cta" onClick={() => setSaved(true)}>Guardar cambios <Check size={15}/></button></div>{saved && <p className="profile-save-note" role="status">Cambios guardados durante esta sesión.</p>}<button className="neighbor-logout" onClick={() => onNavigate('welcome')}><LogOut size={16}/> Cerrar sesión</button></section><aside className="community-panel neighbor-profile-summary"><Badge tone="answered">Vecino de Barrio Central</Badge><h2>{neighborProfile.name}</h2><p>Los datos de contacto y entrega se usarán para mostrar el contexto de tus pedidos de ejemplo.</p><div><MapPin size={15}/>{neighborProfile.address}</div><div><Phone size={15}/>{neighborProfile.phone}</div><div><Mail size={15}/>{neighborProfile.email}</div><button className="community-cta" onClick={() => onNavigate('neighbor-orders')}>Ver mis pedidos <Package size={15}/></button></aside></div></div>
}
function ProposalDetail({ onNavigate, selectedProposalId, confirmed, onConfirm, reviewSubmitted, rating, comment, onRatingChange, onCommentChange, onSubmitReview, reviewOpen, onReviewOpenChange, confettiActive }) {
  const dialogRef = useRef(null)
  const firstStarRef = useRef(null)
  useEffect(() => {
    const dialog = dialogRef.current
    if (reviewOpen && dialog && !dialog.open) dialog.showModal()
    if (reviewOpen) firstStarRef.current?.focus()
    if (!reviewOpen && dialog?.open) dialog.close()
  }, [reviewOpen])
  const proposal = marketplaceProposals.find(item => item.id === selectedProposalId) || marketplaceProposals[0]
  const request = marketplaceRequests.find(item => item.id === proposal.requestId) || marketplaceRequests[0]
  return <div className="community-page proposal-detail-page">
    <button className="community-back" onClick={() => onNavigate('received-proposals')}><ArrowLeft size={16}/> Volver a propuestas</button><Heading eyebrow={`${proposal.id} · ${request.id}`} title="Tu propuesta colaborativa" text={`${request.title} · ${proposal.participants.length} negocios participantes`} action={<Badge tone="answered">Propuesta disponible</Badge>}/>
    <section className="community-panel proposal-shops">{proposal.participants.map((shop,index)=><div className="proposal-shop-row" key={shop.name}>{index === 0 ? <img className="shop-photo" src={photoAssets.ana.src} alt={photoAssets.ana.alt}/> : <span className={"shop-initial shop-"+index} aria-hidden="true">{shop.name[0]}</span>}<span className="proposal-shop-copy"><strong>{shop.name}</strong><small>{shop.products}</small><small className="shop-rating"><Star size={14} fill="currentColor" aria-hidden="true"/><b>{shop.rating}</b><span>({shop.reviews} valoraciones)</span></small></span><b>{shop.price}</b></div>)}</section>
    <section className="community-panel proposal-total-panel"><div><span>Subtotal</span><strong>{proposal.total}</strong></div><div><span>Total de la propuesta</span><strong>{proposal.total}</strong></div><Badge tone={proposal.withinBudget ? 'green' : 'gold'}><Check size={13}/> {proposal.withinBudget ? `Dentro del presupuesto (${proposal.budget})` : `Supera el presupuesto (${proposal.budget})`}</Badge><p>Fecha acordada: {request.deliveryDate} · Modalidad de recepción: Retiro acordado</p><div className="proposal-actions">{confirmed ? <Badge tone="gold"><Check size={13}/> Pedido confirmado</Badge> : <><Cta onClick={onConfirm} icon={Check}>Confirmar pedido</Cta><button onClick={() => onNavigate('requests')}>Rechazar propuesta</button></>}</div></section>
    {confirmed && <section className="community-panel confirmation-card"><span className="confirmation-check"><Check size={20}/></span><h2>¡Tu pedido ha sido confirmado!</h2><p>Los tres establecimientos han recibido tu confirmación para el 20 de diciembre de 2026.</p><strong>Código de pedido AC-00025</strong><button className="community-text-button" onClick={() => onNavigate('neighbor-orders')}>Ir a mis pedidos <ArrowRight size={14}/></button>{reviewSubmitted ? <div className="review-saved-note"><Star size={16} fill="currentColor"/><span>Gracias por tu valoración de {rating} de 5 estrellas.</span><button className="community-text-button" onClick={() => onNavigate('rewards')}>Ver mis beneficios <ArrowRight size={14}/></button></div> : <div className="review-invite"><span>¿Cómo fue tu experiencia?</span><small>Cuéntanos y gana 1 sello de beneficio.</small><button className="community-cta" onClick={() => onReviewOpenChange(true)}>Calificar servicio <Star size={15}/></button></div>}</section>}
    <dialog className="review-modal" ref={dialogRef} aria-labelledby="review-modal-title" onCancel={event => { event.preventDefault(); onReviewOpenChange(false) }}>
      {confettiActive && <ConfettiBurst/>}
      {!reviewSubmitted ? <form className="review-modal-content" onSubmit={event => { event.preventDefault(); if (rating > 0) onSubmitReview() }}>
        <button className="review-modal-close" type="button" aria-label="Cerrar valoración" onClick={() => onReviewOpenChange(false)}><X size={18}/></button>
        <span className="review-modal-check"><Check size={24}/></span>
        <h2 id="review-modal-title">¡Pedido confirmado!</h2>
        <p className="review-modal-intro">Los tres negocios ya recibieron tu confirmación. ¿Cómo fue tu experiencia?</p>
        <div className="review-rating-label">Califica el servicio</div>
        <div className="review-stars" role="group" aria-label="Calificación del servicio, de 1 a 5 estrellas">
          {[1,2,3,4,5].map(value => <button ref={value === 1 ? firstStarRef : null} key={value} type="button" className={value <= rating ? 'selected' : ''} aria-label={`${value} ${value === 1 ? 'estrella' : 'estrellas'}`} aria-pressed={rating === value} onClick={() => onRatingChange(value)}><Star size={28} fill={value <= rating ? 'currentColor' : 'none'}/></button>)}
        </div>
        <label className="review-comment-label" htmlFor="proposal-review-comment">Deja un comentario <span>(opcional)</span></label>
        <textarea id="proposal-review-comment" value={comment} onChange={event => onCommentChange(event.target.value)} maxLength={300} rows={3} placeholder="¿Qué destacarías de los negocios que te atendieron?"/>
        <div className="review-modal-footer"><span className="review-stamp-reward"><Stamp size={18}/> +1 sello al enviar</span><button className="community-cta" type="submit" disabled={rating === 0}>Enviar valoración <ArrowRight size={16}/></button></div>
      </form> : <div className="review-modal-content review-success" aria-live="polite">
        <span className="review-success-mark"><Stamp size={29}/></span>
        <h2 id="review-modal-title">¡Gracias por compartir!</h2>
        <p>Tu valoración ayuda a que más vecinos conozcan los negocios de su barrio.</p>
        <div className="review-earned-stamp"><span>+1</span><Stamp size={23}/><strong>Sello de beneficio</strong></div>
        <button className="community-cta" type="button" onClick={() => { onReviewOpenChange(false); onNavigate('rewards') }}>Ver mis beneficios <ArrowRight size={16}/></button>
      </div>}
    </dialog>
  </div>
}
function Rewards({ onNavigate, stampCount, reviewSubmitted }) {
  const stampsRemaining = Math.max(0, 5 - stampCount)
  return <div className="community-page rewards-page">
    <Heading eyebrow="BARRIO CENTRAL" title="Mis beneficios" text="Acumula sellos digitales con cada compra completada en negocios de tu barrio."/>
    <section className="community-panel stamp-balance"><div><div><h2>Sellos acumulados</h2><strong className="stamp-count">{stampCount} <small>de 5</small></strong></div><div className="stamp-row">{[1,2,3,4,5].map(stamp=><span className={stamp<=stampCount?'filled':''} key={stamp}><Stamp size={19}/></span>)}</div></div><p>{stampsRemaining ? `Te faltan ${stampsRemaining} ${stampsRemaining === 1 ? 'sello' : 'sellos'} para desbloquear tu recompensa.` : '¡Tu recompensa está lista para canjear!'}</p></section>
    <section className="community-panel next-discount"><div className="reward-card-illustration"><Gift size={27}/></div><div><Badge tone="gold">RECOMPENSA</Badge><h2>Descuento en tu próxima compra</h2><p>Requiere 5 sellos acumulados</p><span className={stampsRemaining ? 'stamps-insufficient' : 'stamps-ready'}>{stampsRemaining ? 'Sellos insuficientes' : '¡Lista para canjear!'}</span></div><button disabled={stampsRemaining > 0}>Canjear</button></section>
    <section className="community-panel stamp-history"><div className="panel-heading"><h2>Historial de sellos</h2></div>{reviewSubmitted && <div className="stamp-history-row earned-review-stamp"><span className="stamp-check"><Check size={15}/></span><span><strong>Valoración de pedido AC-00025</strong><small>Gracias por compartir tu experiencia</small></span><b>+1 sello</b></div>}{[['Dulces de Ana','Compra completada'],['Bazar Central','Compra completada'],['Papelería Creativa','Compra completada']].map(([name,action])=><div className="stamp-history-row" key={name}><span className="stamp-check"><Check size={15}/></span><span><strong>{name}</strong><small>{action}</small></span><b>+1 sello</b></div>)}</section>
    <section className="community-panel stamp-how"><h2>¿Cómo funcionan los sellos?</h2><p>Cada vez que completas un pedido con un microemprendimiento local en Acolite recibes un sello digital. Al reunir cinco sellos puedes canjear un descuento en tu siguiente compra.</p><button className="community-text-button" onClick={() => onNavigate('neighbor-home')}>Volver al inicio <ArrowRight size={14}/></button></section>
  </div>
}
export default function CommunityScreens({ current, onNavigate, selectedRequestId, selectedProposalId, selectedOrderId, marketplaceOrders, onConfirmReceipt, neighborProfile, onNeighborProfileChange }) {
  const [stampCount, setStampCount] = useState(3)
  const [confirmed, setConfirmed] = useState(false)
  const [reviewOpen, setReviewOpen] = useState(false)
  const [reviewSubmitted, setReviewSubmitted] = useState(false)
  const [rating, setRating] = useState(0)
  const [comment, setComment] = useState('')
  const [confettiActive, setConfettiActive] = useState(false)
  const confirmationStartedRef = useRef(false)
  useEffect(() => {
    if (!confettiActive) return undefined
    const timer = window.setTimeout(() => setConfettiActive(false), 2800)
    return () => window.clearTimeout(timer)
  }, [confettiActive])
  const screens = { 'neighbor-home': NeighborHome, needs: Needs, requests: Requests, 'request-detail': RequestDetail, 'received-proposals': ReceivedProposals, 'proposal-detail': ProposalDetail, 'neighbor-orders': NeighborOrders, 'neighbor-order-detail': NeighborOrderDetail, 'neighbor-profile': NeighborProfile, rewards: Rewards }
  const Screen = screens[current] || NeighborHome
  const screenProps = { onNavigate, stampCount, reviewSubmitted, selectedRequestId, selectedProposalId, selectedOrderId, marketplaceOrders, onConfirmReceipt, neighborProfile, onNeighborProfileChange }
  if (current === 'proposal-detail') Object.assign(screenProps, {
    confirmed, confettiActive, onConfirm: () => {
      if (confirmationStartedRef.current) return
      confirmationStartedRef.current = true
      setConfirmed(true)
      setReviewOpen(true)
      setConfettiActive(true)
    }, reviewOpen,
    onReviewOpenChange: setReviewOpen, rating, comment, onRatingChange: setRating,
    onCommentChange: setComment,
    onSubmitReview: () => { if (!reviewSubmitted) { setReviewSubmitted(true); setStampCount(count => Math.min(5, count + 1)) } },
  })
  return <Screen {...screenProps}/>
}
