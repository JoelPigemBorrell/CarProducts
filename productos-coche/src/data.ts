export interface Product {
  id: number;
  name: string;
  description: string;
  link: string;
}

export const products: Product[] = [
  { id: 1, name: "Cargador USB rápido para coche AINOPE", description: "Compacto, eficiente y muy valorado.", link: "https://amzn.to/3Utvm3J" },
  { id: 2, name: "Soporte para gafas de sol", description: "Muy práctico y barato.", link: "https://amzn.to/45Nh1pc" },
  { id: 3, name: "Martillo rompecristales Resqme", description: "Compacto, gran visibilidad.", link: "https://amzn.to/47rbgyH" },
  { id: 4, name: "Cubo de basura compacto para coche", description: "Mantiene el interior limpio y ordenado.", link: "https://amzn.to/41B3FtI" },
  { id: 5, name: "Luz de emergencia V16", description: "Homologada por la DGT.", link: "https://amzn.to/4mArzh8" },
  { id: 6, name: "Ganchos para colgar objetos en el asiento", description: "Prácticos y baratos.", link: "https://amzn.to/4lyodu5" },
  { id: 7, name: "Kit de primeros auxilios", description: "Certificación CE.", link: "https://amzn.to/4oGHwnY" },
  { id: 8, name: "Pinzas de batería", description: "Muy vendidos y confiables.", link: "https://amzn.to/45fJkfQ" },
  { id: 9, name: "Compresor de aire portátil Xiaomi", description: "Hincha neumáticos y funciona como linterna.", link: "https://amzn.to/4fKmRv6" },
  { id: 10, name: "Portaequipajes de techo Amazon Basics", description: "Resistente y ligero.", link: "https://amzn.to/4mKX48k" },
];
