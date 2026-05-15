const WHATSAPP_PHONE = "51999999999";

export function createWhatsAppLink(product) {
  const message = `Hola, estoy interesado en el modelo: ${product.nombre}. ¿Tienen tallas disponibles?`;

  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
}

export function createGeneralWhatsAppLink() {
  const message = "Hola, quiero consultar sobre los modelos de calzado disponibles.";

  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
}

export function createSizeGuideWhatsAppLink() {
  const message = "Hola, necesito ayuda para elegir mi talla de calzado.";

  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
}