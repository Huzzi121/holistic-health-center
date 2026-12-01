export type FAQCategory =
  | "General Questions"
  | "Services"
  | "Appointments"
  | "Clinic Information"
  | "Therapies & Equipment";

export const faqCategories: FAQCategory[] = [
  "General Questions",
  "Services",
  "Appointments",
  "Clinic Information",
  "Therapies & Equipment",
];

export interface FAQItem {
  id: string;
  category: FAQCategory;
  question: string;
  answer: string;
}

export const faqsData: FAQItem[] = [
  {
    id: "gen-1",
    category: "General Questions",
    question: "What is Holistic Health Curative (HHC)?",
    answer:
      "Holistic Health Curative is a wellness and natural therapy centre in Abbottabad, Pakistan, bringing together perspectives from Homeopathy, Nutrition, Traditional Chinese Medicine (TCM), Acupuncture, Beauty & Therapy, and whole-person holistic care.",
  },
  {
    id: "gen-2",
    category: "General Questions",
    question: "What does a holistic approach mean at HHC?",
    answer:
      "Rather than focusing only on isolated symptoms, a holistic perspective seeks to understand how physical comfort, daily nourishment, emotional balance, rest, and lifestyle rhythms interact as one connected whole.",
  },
  {
    id: "gen-3",
    category: "General Questions",
    question: "Is the Health Library meant as medical advice or diagnosis?",
    answer:
      "No. All Health Library articles are strictly educational resources intended to support general wellness literacy. They do not provide medical diagnoses, prescriptions, dosages, or guarantees of clinical outcomes.",
  },
  {
    id: "srv-1",
    category: "Services",
    question: "Which services are currently active for consultation?",
    answer:
      "Our Services pages outline both our core pillars (Homeopathy, Nutrition, TCM, Acupuncture, Beauty & Therapy, Holistic Care) and additional modalities referenced in clinic materials. Because active service schedules are subject to ongoing clinic confirmation, please enquire via WhatsApp to confirm the exact modalities available for your visit.",
  },
  {
    id: "srv-2",
    category: "Services",
    question: "How do I know which discipline or practitioner fits my needs?",
    answer:
      "You can message our team directly via WhatsApp sharing a brief overview of what you are hoping to explore. Our clinic desk will guide you toward the appropriate partner consultation.",
  },
  {
    id: "apt-1",
    category: "Appointments",
    question: "How do I request or schedule an appointment?",
    answer:
      "All appointment requests, consultation enquiries, and scheduling confirmations are handled directly via WhatsApp. We intentionally avoid automated online booking forms so you receive responsive, personal coordination.",
  },
  {
    id: "apt-2",
    category: "Appointments",
    question: "Do you offer walk-in consultations without prior notice?",
    answer:
      "We strongly recommend reaching out via WhatsApp beforehand so we can confirm practitioner availability, clinic hours, and quiet suite preparation before you travel to the centre.",
  },
  {
    id: "cli-1",
    category: "Clinic Information",
    question: "Where is Holistic Health Curative located?",
    answer:
      "Supplied clinic materials list our location as PMA Kakul Road, Lane No. 1, House No. 17, Abbottabad, Pakistan (final published details subject to client confirmation).",
  },
  {
    id: "cli-2",
    category: "Clinic Information",
    question: "What are the clinic's opening hours?",
    answer:
      "Confirmed opening hours are pending client verification and will be published once finalized. Until then, please send a quick WhatsApp message to confirm current daily hours.",
  },
  {
    id: "cli-3",
    category: "Clinic Information",
    question: "Are the landline and mobile numbers listed on the Contact page active for WhatsApp?",
    answer:
      "Supplied contact records list landline 0992-635606 and mobile numbers 0321-9986707 / 0313-9986707 (pending confirmation). We do not assume either mobile number is the clinic's dedicated WhatsApp number until confirmed; WhatsApp buttons use a central verified number configuration.",
  },
  {
    id: "eqp-1",
    category: "Therapies & Equipment",
    question: "Are all listed equipment items currently available at the centre?",
    answer:
      "Equipment shown in our Equipment & Facilities showcase—such as the Jade Stone Massage Bed, Massage Chair, Aesthetic Probes, and Observational Analyzer—reflects supplied clinic references. Exact operational availability is confirmed directly upon WhatsApp enquiry.",
  },
  {
    id: "eqp-2",
    category: "Therapies & Equipment",
    question: "Can I request a specific piece of equipment without a consultation?",
    answer:
      "Session suitability and equipment usage are discussed with clinic staff or practitioners prior to scheduling to ensure comfort and appropriateness.",
  },
];

