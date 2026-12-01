import { siteImages } from "@/config/site-images";

export interface PractitionerProfile {
  id: string;
  slug: string;
  roleLabel: string;
  fullName: string;
  confirmedTitle: string;
  qualifications: string;
  education: string;
  experience: string;
  specializations: string[];
  awards: string;
  biography: string;
  philosophyQuote: string;
  servicesProvided: string[];
  image: string;
  imageAlt: string;
  verificationStatus: string;
}

export const practitioners: PractitionerProfile[] = [
  {
    id: "partner-one",
    slug: "partner-one",
    roleLabel: "Clinic Partner I",
    fullName: "Clinic Partner One — Name Pending Confirmation",
    confirmedTitle: "Verified Clinical Title & Registration Pending Client Confirmation",
    qualifications:
      "Verified qualifications and registrations will be published following client confirmation.",
    education:
      "Academic background & accredited clinical training details pending client submission.",
    experience:
      "Years of practice and clinical tenure pending client verification.",
    specializations: [
      "Homeopathy (Scope Pending Confirmation)",
      "Holistic Constitutional Care",
      "Integrative Patient Consultations",
    ],
    awards: "Verified recognitions or professional memberships (if applicable) pending confirmation.",
    biography:
      "This dedicated editorial profile represents the first co-founding partner of Holistic Health Curative in Abbottabad. In accordance with our clinical accuracy standards, personal credentials, academic history, professional registrations, and biography are held in structured placeholder form until directly confirmed by the partner.",
    philosophyQuote:
      "True care begins by listening attentively to the whole person — body, mind, spirit, and emotional rhythm.",
    servicesProvided: ["homeopathy", "herbal-remedies", "holistic-care", "nutrition"],
    image: siteImages.doctors.partnerOne,
    imageAlt:
      "Temporary neutral studio placeholder frame for Clinic Partner One at Holistic Health Curative",
    verificationStatus: "Profile details pending client confirmation",
  },
  {
    id: "partner-two",
    slug: "partner-two",
    roleLabel: "Clinic Partner II",
    fullName: "Clinic Partner Two — Name Pending Confirmation",
    confirmedTitle: "Verified Clinical Title & Registration Pending Client Confirmation",
    qualifications:
      "Verified qualifications and registrations will be published following client confirmation.",
    education:
      "Academic background & accredited clinical training details pending client submission.",
    experience:
      "Years of practice and clinical tenure pending client verification.",
    specializations: [
      "Traditional Chinese Medicine & Acupuncture (Scope Pending Confirmation)",
      "Nutrition & Restorative Therapies",
      "Beauty & Non-Invasive Wellness Support",
    ],
    awards: "Verified recognitions or professional memberships (if applicable) pending confirmation.",
    biography:
      "This dedicated editorial profile represents the second co-founding partner of Holistic Health Curative in Abbottabad, presented with equal prominence. Personal credentials, professional registrations, educational background, and clinical biography will be published immediately upon client verification.",
    philosophyQuote:
      "Restoring natural balance requires patience, thoughtful assessment, and respect for each individual's constitution.",
    servicesProvided: [
      "traditional-chinese-medicine",
      "acupuncture",
      "nutrition",
      "beauty-and-therapy",
    ],
    image: siteImages.doctors.partnerTwo,
    imageAlt:
      "Temporary neutral studio placeholder frame for Clinic Partner Two at Holistic Health Curative",
    verificationStatus: "Profile details pending client confirmation",
  },
];

