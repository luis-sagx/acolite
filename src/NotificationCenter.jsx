import { useMemo, useState } from 'react'
import './notifications.css'
import { ArrowLeft, ArrowRight, Award, Bell, BriefcaseBusiness, Check, FileText, Package, Users } from 'lucide-react'

export const notificationItems = {
  entrepreneur: [
    { id: 'maker-opportunity-32', group: 'Oportunidades', title: 'Nueva oportunidad compatible', detail: 'Cumpleaños para 15 personas · presupuesto $50,00', time: 'Hace 12 min', action: 'Ver oportunidad', route: 'opportunities', icon: BriefcaseBusiness },
    { id: 'maker-invite-32', group: 'Colaboración', title: 'Bazar Central te invitó a colaborar', detail: 'Aportación para el pedido AC-00025', time: 'Hace 35 min', action: 'Ver colaboración', route: 'offer', icon: Users },
    { id: 'maker-proposal-31', group: 'Propuestas', title: 'Tu propuesta fue incluida', detail: 'Refrigerios para una reunión · PROP-00031', time: 'Ayer', action: 'Ver propuestas', route: 'proposals', icon: FileText },
    { id: 'maker-order-confirmed-25', group: 'Pedidos', title: 'Pedido AC-00025 confirmado', detail: 'Daniel confirmó la propuesta colaborativa.', time: 'Ayer', action: 'Ver pedido', route: 'order-detail', context: { orderId: 'AC-00025' }, icon: Package },
    { id: 'maker-order-ready-26', group: 'Pedidos', title: 'Bazar Central marcó su aporte como listo', detail: 'Pedido AC-00026 · retiro acordado para el 18 dic.', time: '2 dic', action: 'Ver pedido', route: 'order-detail', context: { orderId: 'AC-00026' }, icon: Check },
    { id: 'maker-reward-ana', group: 'Recompensas', title: 'Recibiste una nueva calificación', detail: 'Valeria calificó su compra con 5 estrellas.', time: '3 dic', action: 'Ver rendimiento', route: 'performance', icon: Award },
  ],
  neighbor: [
    { id: 'neighbor-opportunity-32', group: 'Oportunidades', title: 'Encontramos negocios para tu solicitud', detail: 'Cumpleaños para 15 personas · 3 negocios compatibles', time: 'Hace 12 min', action: 'Ver solicitud', route: 'request-detail', context: { requestId: 'REQ-00032' }, icon: BriefcaseBusiness },
    { id: 'neighbor-invite-32', group: 'Colaboración', title: 'Los negocios coordinaron tu pedido', detail: 'Bazar Central y Papelería Creativa participan en AC-00025.', time: 'Hace 35 min', action: 'Ver propuesta', route: 'proposal-detail', context: { proposalId: 'PROP-00032' }, icon: Users },
    { id: 'neighbor-proposal-31', group: 'Propuestas', title: 'Recibiste una propuesta', detail: 'Refrigerios para una reunión · $32,00 de $35,00', time: 'Ayer', action: 'Ver propuesta', route: 'proposal-detail', context: { proposalId: 'PROP-00031' }, icon: FileText },
    { id: 'neighbor-order-confirmed-25', group: 'Pedidos', title: 'Pedido AC-00025 confirmado', detail: 'Los tres negocios recibieron tu confirmación.', time: 'Ayer', action: 'Ver pedido', route: 'neighbor-order-detail', context: { orderId: 'AC-00025' }, icon: Package },
    { id: 'neighbor-order-ready-26', group: 'Pedidos', title: 'Tu pedido AC-00026 está listo', detail: 'Todas las aportaciones están listas para retirar.', time: '2 dic', action: 'Confirmar recepción', route: 'neighbor-order-detail', context: { orderId: 'AC-00026' }, icon: Check },
    { id: 'neighbor-reward-review', group: 'Recompensas', title: 'Ganaste un sello de beneficio', detail: 'Tu valoración de servicio sumó un sello.', time: '3 dic', action: 'Ver beneficios', route: 'rewards', icon: Award },
  ],
}

const notificationGroups = ['Todas', 'Oportunidades', 'Colaboración', 'Propuestas', 'Pedidos', 'Recompensas']

export default function NotificationCenter({ role, readIds, onMarkRead, onMarkAllRead, onNavigate }) {
  const [group, setGroup] = useState('Todas')
  const [unreadOnly, setUnreadOnly] = useState(false)
  const items = notificationItems[role] || notificationItems.neighbor
  const visibleItems = useMemo(() => items.filter(item => (group === 'Todas' || item.group === group) && (!unreadOnly || !readIds.includes(item.id))), [items, group, unreadOnly, readIds])
  const unreadCount = items.filter(item => !readIds.includes(item.id)).length
  const maker = role === 'entrepreneur'
  return <div className="notification-page">
    <button className="notification-back" onClick={() => onNavigate(maker ? 'dashboard' : 'neighbor-home')}><ArrowLeft size={16}/> Volver al inicio</button>
    <header className="notification-heading"><div><span>{maker ? 'DULCES DE ANA' : 'BARRIO CENTRAL, QUITO'}</span><h1>Notificaciones</h1><p>{unreadCount ? `${unreadCount} avisos sin leer` : 'Ya revisaste todos tus avisos.'}</p></div><span className="notification-heading-mark"><Bell size={23}/></span></header>
    <section className="notification-workspace">
      <div className="notification-controls"><div className="notification-filter-list" role="group" aria-label="Filtrar notificaciones">{notificationGroups.map(value => <button key={value} className={group === value ? 'selected' : ''} onClick={() => setGroup(value)}>{value}</button>)}</div><div className="notification-control-actions"><label><input type="checkbox" checked={unreadOnly} onChange={event => setUnreadOnly(event.target.checked)}/> Solo sin leer</label><button disabled={!unreadCount} onClick={onMarkAllRead}>Marcar todas como leídas <Check size={14}/></button></div></div>
      <div className="notification-list" aria-live="polite">{visibleItems.map(item => { const Icon = item.icon; const read = readIds.includes(item.id); return <article className={`notification-item ${read ? 'is-read' : 'is-unread'}`} key={item.id}><span className={`notification-icon notification-${item.group.toLowerCase()}`}><Icon size={18}/></span><div className="notification-copy"><div className="notification-item-meta"><span>{item.group}</span><time>{item.time}</time></div><h2>{item.title}</h2><p>{item.detail}</p><button className="notification-action" onClick={() => { onMarkRead(item.id); onNavigate(item.route, item.context) }}>{item.action}<ArrowRight size={14}/></button></div><div className="notification-read-state">{read ? <span>Leída</span> : <><i aria-label="Sin leer"/><button onClick={() => onMarkRead(item.id)} aria-label={`Marcar como leída: ${item.title}`}>Marcar leída</button></>}</div></article>})}{visibleItems.length === 0 && <div className="notification-empty">No hay notificaciones en este filtro.</div>}</div>
    </section>
  </div>
}
