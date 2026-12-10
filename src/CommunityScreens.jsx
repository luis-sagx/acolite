import { useEffect, useRef, useState } from 'react'
import './community.css'
import { photoAssets } from './photoAssets'
import {
  Award, ArrowLeft, ArrowRight, Bell, Cake, Check, ChevronRight, Clock3, Coffee,
  Flower2, Gift, Heart, Home, ImagePlus, MapPin, MoreHorizontal, Package, Plus,
  Send, Sparkles, Stamp, Star, Sun, Ticket, Users, Wallet, Wheat, Wrench, X,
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
    <Heading eyebrow="BARRIO CENTRAL, QUITO" title="Hola, Daniel" text="Tu comunidad te espera." action={<button className="community-icon-action" aria-label="Notificaciones"><Bell size={18}/></button>}/>
    <section className="neighbor-question"><div><h2>¿Qué necesitas hoy?</h2><p>Describe lo que buscas y recibe propuestas de negocios confiables de tu sector.</p></div><Cta onClick={() => onNavigate('needs')} icon={Plus}>Publicar una necesidad</Cta></section>
    <section className="community-panel neighbor-categories"><div className="panel-heading"><h2>Categorías frecuentes</h2></div><div className="category-shortcuts">{[['Celebraciones',Cake],['Alimentación',Coffee],['Hogar',Home],['Servicios',Wrench],['Regalos',Gift],['Otros',MoreHorizontal]].map(([label,Icon])=><button key={label} onClick={() => onNavigate('needs')}><Icon size={20}/><span>{label}</span></button>)}</div></section>
    <div className="neighbor-home-grid">
      <section className="community-panel"><div className="panel-heading"><h2>Tus solicitudes recientes</h2><button className="community-text-button" onClick={() => onNavigate('requests')}>Ver todas <ArrowRight size={14}/></button></div><div className="neighbor-activity-card neighbor-birthday-activity"><img className="neighbor-birthday-photo" src={photoAssets.cake.src} alt={photoAssets.cake.alt} loading="lazy" decoding="async"/><div className="neighbor-birthday-copy"><Badge tone="answered">Propuesta disponible</Badge><h3>Cumpleaños para 15 personas</h3><p>Presupuesto <strong>$50</strong></p><button className="community-text-button" onClick={() => onNavigate('requests')}>Ver solicitud <ArrowRight size={14}/></button></div></div></section>
      <section className="community-panel"><div className="panel-heading"><h2>Propuestas recibidas</h2></div><div className="neighbor-activity-card"><Badge tone="green">Oferta colaborativa lista</Badge><h3>3 negocios participantes</h3><p>Todo cubierto · <strong>$50</strong></p><button className="community-text-button" onClick={() => onNavigate('proposal-detail')}>Ver propuesta <ArrowRight size={14}/></button></div></section>
    </div>
    <section className="community-panel neighbor-stamp-summary"><div><span className="summary-icon"><Award size={20}/></span><span><strong>Sellos de beneficio</strong><small>{stampCount} sellos acumulados de 5</small></span></div><button className="community-text-button" onClick={() => onNavigate('rewards')}>Ver mis beneficios <ArrowRight size={14}/></button></section>
  </div>
}
function Needs({ onNavigate }) {
  return <div className="community-page needs-page">
    <header className="community-flow-header"><button className="community-back" onClick={() => onNavigate('neighbor-home')}><ArrowLeft size={17}/></button><div><h1>Cuéntanos qué necesitas</h1><p>Buscaremos negocios cercanos para ayudarte</p></div></header>
    <form className="community-panel need-form" onSubmit={event => { event.preventDefault(); onNavigate('requests') }}>
      <label className="community-field"><span>Título de la solicitud</span><input defaultValue="Cumpleaños para 15 personas"/></label>
      <label className="community-field"><span>Descripción detallada</span><textarea defaultValue="Necesito pastel, bocaditos variados, vasos, platos, cucharas, decoración sencilla e invitaciones para un cumpleaños familiar." rows="4"/></label>
      <label className="community-field"><span>Categoría</span><select defaultValue="Celebraciones"><option>Celebraciones</option><option>Alimentación</option><option>Hogar</option><option>Servicios</option></select></label>
      <label className="community-field"><span>Presupuesto máximo ($)</span><input defaultValue="50,00"/></label>
      <div className="community-field-row"><label className="community-field"><span>Ubicación</span><input defaultValue="Barrio Central, Quito"/></label><label className="community-field"><span>Fecha requerida</span><input defaultValue="20 de diciembre de 2026"/></label></div>
      <label className="community-field"><span>Cantidad / personas</span><input defaultValue="15 personas"/></label>
      <fieldset className="receipt-options"><legend>Modalidad de recepción</legend><label><input type="radio" name="receipt" defaultChecked/> Retiro acordado</label><label><input type="radio" name="receipt"/> Entrega a domicilio</label></fieldset>
      <div className="community-field"><span>Imágenes de referencia (opcional)</span><button className="reference-upload" type="button"><ImagePlus size={19}/> Adjuntar foto de referencia</button></div>
      <label className="community-field"><span>Observaciones</span><textarea placeholder="Agrega detalles para los negocios del sector" rows="3"/></label>
      <div className="editor-actions"><button type="button" className="community-cta secondary" onClick={() => onNavigate('neighbor-home')}>Cancelar</button><Cta onClick={() => onNavigate('requests')} icon={Send}>Publicar solicitud</Cta></div>
    </form>
  </div>
}
function Requests({ onNavigate }) {
  const steps = [['Solicitud publicada','Registrada en Barrio Central'],['Necesidad analizada','6 productos requeridos identificados automáticamente'],['Negocios compatibles encontrados','3 establecimientos del sector seleccionados'],['Propuesta en preparación','Aportaciones coordinadas dentro de tu presupuesto'],['Propuesta disponible','Lista para tu revisión y confirmación']]
  return <div className="community-page requests-page">
    <Heading eyebrow="BARRIO CENTRAL, QUITO" title="Seguimiento de solicitud" text="Tu solicitud y las propuestas del sector." action={<Badge tone="answered">Propuesta disponible</Badge>}/>
    <section className="community-panel request-overview"><Badge tone="answered">Propuesta disponible</Badge><h2>Cumpleaños para 15 personas</h2><p>Pastel, bocaditos, vasos, platos, cucharas, decoración e invitaciones.</p><div className="request-meta"><span>Presupuesto: $50,00</span><span>Fecha: 20 dic 2026</span><span>Sector: Barrio Central</span></div></section>
    <div className="request-progress-grid"><section className="community-panel progress-panel"><h2>Progreso inteligente de tu solicitud</h2>{steps.map(step=><div className="request-step completed" key={step[0]}><span className="step-check"><Check size={14}/></span><span><strong>{step[0]}</strong><small>{step[1]}</small></span></div>)}</section>
      <section className="community-panel compatible-establishments"><div className="panel-heading"><h2>Establecimientos encontrados (3)</h2></div>{[['Dulces de Ana','Pastel y bocaditos','$25'],['Bazar Central','Vasos, platos y cucharas','$10'],['Papelería Creativa','Decoración e invitaciones','$15']].map(([name,offer,price])=><div className="establishment-row" key={name}><span><strong>{name}</strong><small>{offer}</small></span><b>{price}</b></div>)}<div className="proposal-total"><span>Total de la propuesta</span><strong>$50,00</strong></div><Cta onClick={() => onNavigate('proposal-detail')}>Ver propuesta recibida</Cta></section>
    </div>
  </div>
}
function ProposalDetail({ onNavigate, confirmed, onConfirm, reviewSubmitted, rating, comment, onRatingChange, onCommentChange, onSubmitReview, reviewOpen, onReviewOpenChange, confettiActive }) {
  const dialogRef = useRef(null)
  const firstStarRef = useRef(null)
  useEffect(() => {
    const dialog = dialogRef.current
    if (reviewOpen && dialog && !dialog.open) dialog.showModal()
    if (reviewOpen) firstStarRef.current?.focus()
    if (!reviewOpen && dialog?.open) dialog.close()
  }, [reviewOpen])
  const shops = [['Dulces de Ana','$25','Pastel y bocaditos','4,9','36'],['Bazar Central','$10','Vasos, platos y cucharas','4,8','29'],['Papelería Creativa','$15','Decoración e invitaciones','4,9','41']]
  return <div className="community-page proposal-detail-page">
    <Heading eyebrow="BARRIO CENTRAL, QUITO" title="Tu propuesta colaborativa" text="Cumpleaños para 15 personas · 3 negocios participantes" action={<Badge tone="answered">Propuesta disponible</Badge>}/>
    <section className="community-panel proposal-shops">{shops.map(([name,price,items,rating,count],index)=><div className="proposal-shop-row" key={name}>{index === 0 ? <img className="shop-photo" src={photoAssets.ana.src} alt={photoAssets.ana.alt}/> : <span className={"shop-initial shop-"+index} aria-hidden="true">{name[0]}</span>}<span className="proposal-shop-copy"><strong>{name}</strong><small>{items}</small><small className="shop-rating"><Star size={14} fill="currentColor" aria-hidden="true"/><b>{rating}</b><span>({count} valoraciones)</span></small></span><b>{price}</b></div>)}</section>
    <section className="community-panel proposal-total-panel"><div><span>Subtotal</span><strong>$50,00</strong></div><div><span>Total de la propuesta</span><strong>$50,00</strong></div><Badge tone="green"><Check size={13}/> Dentro de tu presupuesto ($50,00)</Badge><p>Fecha acordada: 20 de diciembre de 2026 · Modalidad de recepción: Retiro acordado</p><div className="proposal-actions">{confirmed ? <Badge tone="gold"><Check size={13}/> Pedido confirmado</Badge> : <><Cta onClick={onConfirm} icon={Check}>Confirmar pedido</Cta><button onClick={() => onNavigate('requests')}>Rechazar propuesta</button></>}</div></section>
    {confirmed && <section className="community-panel confirmation-card"><span className="confirmation-check"><Check size={20}/></span><h2>¡Tu pedido ha sido confirmado!</h2><p>Los tres establecimientos han recibido tu confirmación para el 20 de diciembre de 2026.</p><strong>Código de pedido AC-00025</strong>{reviewSubmitted ? <div className="review-saved-note"><Star size={16} fill="currentColor"/><span>Gracias por tu valoración de {rating} de 5 estrellas.</span><button className="community-text-button" onClick={() => onNavigate('rewards')}>Ver mis beneficios <ArrowRight size={14}/></button></div> : <div className="review-invite"><span>¿Cómo fue tu experiencia?</span><small>Cuéntanos y gana 1 sello de beneficio.</small><button className="community-cta" onClick={() => onReviewOpenChange(true)}>Calificar servicio <Star size={15}/></button></div>}</section>}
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
export default function CommunityScreens({ current, onNavigate }) {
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
  const screens = { 'neighbor-home': NeighborHome, needs: Needs, requests: Requests, 'proposal-detail': ProposalDetail, rewards: Rewards }
  const Screen = screens[current] || NeighborHome
  const screenProps = { onNavigate, stampCount, reviewSubmitted }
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
