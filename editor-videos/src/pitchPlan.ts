export type Shot = {
  start: number;
  end: number;
  mode: "intro" | "presenter" | "split" | "graphic" | "product" | "close";
  chapter: string;
  title?: string;
  detail?: string;
  screen?: string;
  diagram?: "problem" | "solution" | "party";
  focus?: [number, number, number, number];
  cards?: string[];
};

// Times in seconds from the original recording. Cuts are declared separately.
export const shots: Shot[] = [
  {start: 0, end: 6.4, mode: "intro", chapter: "Acolite", title: "Conectamos\ntu barrio"},
  {start: 6.4, end: 13.32, mode: "split", chapter: "La pregunta", title: "¿Qué necesita\ntu comunidad?", cards: ["Necesidades de vecinos", "Oportunidades de venta"]},
  {start: 13.32, end: 20.4, mode: "presenter", chapter: "Presentación", title: "Luis Sagnay", detail: "Universidad de las Fuerzas Armadas ESPE"},
  {start: 20.4, end: 27.6, mode: "split", chapter: "El propósito", title: "Más oportunidades\npara los negocios\nde barrio"},
  {start: 27.6, end: 35.6, mode: "split", chapter: "El problema", title: "Hacerse visible", cards: ["Visibilidad comercial", "Captación de clientes"]},
  {start: 35.6, end: 41.32, mode: "presenter", chapter: "El problema", title: "Competencia y herramientas digitales"},
  {start: 41.32, end: 52.76, mode: "graphic", chapter: "El problema", title: "Cerca en el barrio.\nLejos al comprar.", diagram: "problem"},
  {start: 52.76, end: 57.08, mode: "product", chapter: "La solución", title: "Así nace Acolite", screen: "home"},
  {start: 57.08, end: 66.64, mode: "graphic", chapter: "La solución", title: "La necesidad\ninicia la venta", diagram: "solution"},
  {start: 66.64, end: 72.36, mode: "product", chapter: "Para negocios", title: "Registra tu negocio", detail: "Productos, servicios, precios y ubicación", screen: "register", focus: [.08,.16,.69,.67]},
  {start: 72.36, end: 77, mode: "product", chapter: "Para vecinos", title: "Publica lo que necesitas", detail: "Describe la solicitud e indica tu presupuesto", screen: "request", focus: [.25,.12,.55,.68]},
  {start: 77, end: 87.64, mode: "product", chapter: "La conexión", title: "Oportunidades cercanas", detail: "Vista de oportunidades comerciales del prototipo", screen: "opportunities", focus: [.19,.26,.74,.52]},
  {start: 87.64, end: 93.12, mode: "split", chapter: "El diferenciador", title: "Colaborar\nentre negocios"},
  {start: 93.12, end: 105.44, mode: "graphic", chapter: "Un ejemplo", title: "Una fiesta.\nUn presupuesto.", detail: "Solicitud de cumpleaños", diagram: "party"},
  {start: 105.44, end: 111.04, mode: "product", chapter: "Una propuesta conjunta", title: "Varios comercios,\nuna oferta", screen: "collaboration", focus: [.18,.18,.75,.65]},
  {start: 111.04, end: 116.52, mode: "presenter", chapter: "Colaboración", title: "Una necesidad, varias oportunidades"},
  {start: 116.52, end: 121.32, mode: "product", chapter: "Fidelización", title: "Recompensas", detail: "Sellos digitales para los vecinos", screen: "rewards", focus: [.18,.16,.74,.48]},
  {start: 121.32, end: 125.76, mode: "product", chapter: "Para negocios", title: "Desempeño comercial", screen: "performance", focus: [.19,.19,.71,.66]},
  {start: 125.76, end: 132.6, mode: "split", chapter: "Los beneficios", title: "Visibilidad\ny nuevas ventas"},
  {start: 132.6, end: 141, mode: "split", chapter: "Los beneficios", title: "Relaciones\nque se quedan", cards: ["Captar y fidelizar", "Colaborar en el barrio"]},
  {start: 141, end: 148.52, mode: "presenter", chapter: "El objetivo", title: "Impulsar el comercio de barrio"},
  {start: 148.52, end: 158.8, mode: "split", chapter: "El equipo", title: "Distintas miradas.\nUn mismo barrio.", detail: "Entender qué necesitan los microemprendedores."},
  {start: 158.8, end: 170.36, mode: "split", chapter: "El proceso", title: "Diseñar con\nlos usuarios", cards: ["Investigación", "Acercamiento", "Prototipo"]},
  {start: 170.36, end: 181.72, mode: "presenter", chapter: "La invitación", title: "Tecnología y colaboración local"},
  {start: 181.72, end: 195, mode: "close", chapter: "Acolite", title: "Conectamos necesidades.\nGeneramos oportunidades."},
];
