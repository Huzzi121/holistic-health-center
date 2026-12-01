export const WHATSAPP_NUMBER: string = "REPLACE_WITH_CONFIRMED_NUMBER";

export const isWhatsAppNumberConfigured = (): boolean => {
  return (
    WHATSAPP_NUMBER !== "REPLACE_WITH_CONFIRMED_NUMBER" &&
    /^\d{8,15}$/.test(WHATSAPP_NUMBER.replace(/\D/g, ""))
  );
};

export const whatsappMessages = {
  homepage: "Hello, I would like to know more about Holistic Health Curative.",
  appointment:
    "Hello, I would like to request an appointment at Holistic Health Curative.",
  general:
    "Hello, I would like to enquire about your clinic and services.",
  service: (serviceName: string) =>
    `Hello, I am interested in learning more about your ${serviceName} service.`,
  practitioner: (practitionerLabel: string) =>
    `Hello, I would like to enquire about a consultation with ${practitionerLabel} at Holistic Health Curative.`,
  equipment: (equipmentName: string) =>
    `Hello, I would like to enquire about the availability of ${equipmentName} at Holistic Health Curative.`,
  article: (topicTitle: string) =>
    `Hello, I read your Health Library guide on "${topicTitle}" and would like to enquire about holistic support at Holistic Health Curative.`,
} as const;

export function getWhatsAppUrl(message: string): string {
  const digitsOnly = WHATSAPP_NUMBER.replace(/\D/g, "");
  const target =
    WHATSAPP_NUMBER === "REPLACE_WITH_CONFIRMED_NUMBER" || !digitsOnly
      ? WHATSAPP_NUMBER
      : digitsOnly;

  return `https://wa.me/${target}?text=${encodeURIComponent(message)}`;
}
