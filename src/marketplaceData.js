// Local demonstration records shared by the entrepreneur and neighbor routes.
export const marketplaceRequests = [
  {
    id: 'REQ-00032', title: 'Cumpleaños para 15 personas',
    description: 'Pastel, bocaditos, menaje y decoración para una celebración familiar.',
    budget: 50, budgetLabel: '$50,00', deliveryDate: '20 dic 2026',
    location: 'Barrio Central, Quito', status: 'Propuesta disponible', group: 'Activa',
    offerCount: 3, proposalId: 'PROP-00032',
  },
  {
    id: 'REQ-00031', title: 'Refrigerios para una reunión',
    description: 'Opciones dulces y saladas para 12 asistentes.',
    budget: 35, budgetLabel: '$35,00', deliveryDate: '18 dic 2026',
    location: 'La Floresta, Quito', status: 'En preparación', group: 'Activa',
    offerCount: 2, proposalId: 'PROP-00031',
  },
  {
    id: 'REQ-00030', title: 'Bocaditos para una reunión',
    description: 'Una bandeja de bocaditos y menaje para un encuentro pequeño.',
    budget: 32, budgetLabel: '$32,00', deliveryDate: '10 dic 2026',
    location: 'Barrio Central, Quito', status: 'Cancelada', group: 'Historial',
    offerCount: 1, proposalId: 'PROP-00030',
  },
  {
    id: 'REQ-00027', title: 'Desayuno familiar de domingo',
    description: 'Pan, bocaditos y detalles para compartir en familia.',
    budget: 42, budgetLabel: '$42,00', deliveryDate: '5 dic 2026',
    location: 'Barrio Central, Quito', status: 'Completada', group: 'Historial',
    offerCount: 2, proposalId: 'PROP-00027',
  },
]

export const marketplaceProposals = [
  {
    id: 'PROP-00032', requestId: 'REQ-00032',
    participants: [
      { name: 'Dulces de Ana', price: '$25,00', products: 'Pastel y bocaditos', rating: '4,9', reviews: 36 },
      { name: 'Bazar Central', price: '$10,00', products: 'Vasos, platos y cucharas', rating: '4,8', reviews: 29 },
      { name: 'Papelería Creativa', price: '$15,00', products: 'Decoración e invitaciones', rating: '4,9', reviews: 41 },
    ],
    products: ['Pastel personalizado', 'Bocaditos surtidos', 'Vasos, platos y cucharas', 'Decoración e invitaciones'],
    total: '$50,00', budget: '$50,00', withinBudget: true,
  },
  {
    id: 'PROP-00031', requestId: 'REQ-00031',
    participants: [
      { name: 'Dulces de Ana', price: '$22,00', products: 'Bocaditos y cupcakes', rating: '4,9', reviews: 36 },
      { name: 'Bazar Central', price: '$10,00', products: 'Bebidas y servilletas', rating: '4,8', reviews: 29 },
    ],
    products: ['Bocaditos surtidos', 'Cupcakes', 'Bebidas y servilletas'],
    total: '$32,00', budget: '$35,00', withinBudget: true,
  },
  {
    id: 'PROP-00027', requestId: 'REQ-00027',
    participants: [
      { name: 'Dulces de Ana', price: '$26,00', products: 'Pan y bocaditos', rating: '4,9', reviews: 36 },
      { name: 'Bazar Central', price: '$18,00', products: 'Canasta y bebidas', rating: '4,8', reviews: 29 },
    ],
    products: ['Pan artesanal', 'Bocaditos', 'Canasta y bebidas'],
    total: '$44,00', budget: '$42,00', withinBudget: false,
  },
  {
    id: 'PROP-00030', requestId: 'REQ-00030',
    participants: [
      { name: 'Dulces de Ana', price: '$18,00', products: 'Bandeja de bocaditos', rating: '4,9', reviews: 36 },
      { name: 'Bazar Central', price: '$12,00', products: 'Menaje', rating: '4,8', reviews: 29 },
    ],
    products: ['Bandeja de bocaditos', 'Menaje'],
    total: '$30,00', budget: '$32,00', withinBudget: true,
  },
]

export const marketplaceOrders = [
  {
    id: 'AC-00025', buyer: 'Daniel', buyerLocation: 'Barrio Central',
    status: 'En preparación', statusGroup: 'Activos', deliveryDate: '20 dic 2026',
    fulfillment: 'Retiro acordado', businessValue: '$25,00', total: '$50,00',
    requestId: 'REQ-00032', proposalId: 'PROP-00032',
    businessProducts: [
      { name: 'Pastel personalizado', detail: '1 unidad', amount: '$15,00' },
      { name: 'Bocaditos surtidos', detail: '30 unidades', amount: '$10,00' },
    ],
    purchasedProducts: [
      { name: 'Pastel personalizado', detail: '1 unidad', amount: '$15,00' },
      { name: 'Bocaditos surtidos', detail: '30 unidades', amount: '$10,00' },
      { name: 'Vasos, platos y cucharas', detail: '1 paquete', amount: '$10,00' },
      { name: 'Decoración e invitaciones', detail: '1 conjunto', amount: '$15,00' },
    ],
    participants: [
      { name: 'Dulces de Ana', products: 'Pastel y bocaditos', contributionProducts: 'Pastel personalizado · Bocaditos surtidos', amount: '$25,00', status: 'En preparación' },
      { name: 'Bazar Central', products: 'Vasos, platos y cucharas', contributionProducts: 'Vasos, platos y cucharas', amount: '$10,00', status: 'Listo para retirar' },
      { name: 'Papelería Creativa', products: 'Decoración e invitaciones', contributionProducts: 'Decoración e invitaciones', amount: '$15,00', status: 'En preparación' },
    ],
  },
  {
    id: 'AC-00024', buyer: 'Valeria', buyerLocation: 'La Floresta',
    status: 'Entregado', statusGroup: 'Completados', deliveryDate: '12 dic 2026',
    fulfillment: 'Entrega acordada', businessValue: '$24,00', total: '$42,00',
    requestId: 'REQ-00027', proposalId: 'PROP-00027',
    businessProducts: [{ name: 'Caja de cupcakes', detail: '12 unidades', amount: '$24,00' }],
    participants: [
      { name: 'Dulces de Ana', products: 'Caja de cupcakes', amount: '$24,00', status: 'Entregado' },
      { name: 'Bazar Central', products: 'Bebidas y canasta', amount: '$18,00', status: 'Entregado' },
    ],
  },
  {
    id: 'AC-00026', buyer: 'Lucía', buyerLocation: 'Barrio Central',
    status: 'Listo para retirar', statusGroup: 'Activos', deliveryDate: '18 dic 2026',
    fulfillment: 'Retiro acordado', businessValue: '$22,00', total: '$32,00',
    requestId: 'REQ-00031', proposalId: 'PROP-00031',
    businessProducts: [
      { name: 'Bocaditos surtidos', detail: '24 unidades', amount: '$14,00' },
      { name: 'Cupcakes', detail: '6 unidades', amount: '$8,00' },
    ],
    purchasedProducts: [
      { name: 'Bocaditos surtidos', detail: '24 unidades', amount: '$14,00' },
      { name: 'Cupcakes', detail: '6 unidades', amount: '$8,00' },
      { name: 'Bebidas y servilletas', detail: '1 conjunto', amount: '$10,00' },
    ],
    participants: [
      { name: 'Dulces de Ana', products: 'Bocaditos y cupcakes', contributionProducts: 'Bocaditos surtidos · Cupcakes', amount: '$22,00', status: 'Listo para retirar' },
      { name: 'Bazar Central', products: 'Bebidas y servilletas', contributionProducts: 'Bebidas y servilletas', amount: '$10,00', status: 'Listo para retirar' },
    ],
  },
  {
    id: 'AC-00023', buyer: 'Camila', buyerLocation: 'Barrio Central',
    status: 'Cancelado', statusGroup: 'Cancelados', deliveryDate: '10 dic 2026',
    fulfillment: 'Retiro acordado', businessValue: '$18,00', total: '$30,00',
    requestId: 'REQ-00030', proposalId: 'PROP-00030',
    businessProducts: [{ name: 'Bandeja de bocaditos', detail: '24 unidades', amount: '$18,00' }],
    participants: [
      { name: 'Dulces de Ana', products: 'Bandeja de bocaditos', amount: '$18,00', status: 'Cancelado' },
      { name: 'Bazar Central', products: 'Menaje', amount: '$12,00', status: 'Cancelado' },
    ],
  },
]

export const formatMoney = value => `$${Number(value).toFixed(2).replace('.', ',')}`

export const initialBusinessProfile = {
  name: 'Dulces de Ana', logo: '', description: 'Pastelería artesanal para celebraciones y reuniones del barrio.',
  category: 'Pastelería y repostería', location: 'Barrio Central, Quito', phone: '099 999 9999',
  email: 'ana@ejemplo.com', hours: 'Lun–Sáb · 08:00–18:00', delivery: true, pickup: true, available: true,
}

export const initialNeighborProfile = {
  name: 'Daniel López', photo: '', phone: '098 765 4321', email: 'daniel@ejemplo.com',
  address: 'Barrio Central, Quito', secondaryAddress: 'La Floresta, Quito', deliveryPreference: 'Retiro acordado',
  orderUpdates: true, opportunityUpdates: true, rewardUpdates: true,
}
