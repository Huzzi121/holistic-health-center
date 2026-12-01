import { siteImages } from "@/config/site-images";

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceItem {
  slug: string;
  name: string;
  shortTitle: string;
  category: "Core Pillar" | "Therapeutic Discipline" | "Beauty & Mindful Care";
  isHomepageCore: boolean;
  availabilityStatus: "Subject to clinic confirmation";
  tagline: string;
  shortDescription: string;
  introduction: string;
  description: string[];
  approachHighlights: string[];
  image: string;
  imageAlt: string;
  practitionerIds: string[];
  equipmentSlugs: string[];
  relatedSlugs: string[];
  faqs: ServiceFAQ[];
}

export const servicesData: ServiceItem[] = [
  {
    slug: "homeopathy",
    name: "Homeopathy",
    shortTitle: "Homeopathy",
    category: "Core Pillar",
    isHomepageCore: true,
    availabilityStatus: "Subject to clinic confirmation",
    tagline: "Gentle, individualized constitutional care",
    shortDescription:
      "Personalized homeopathic consultations exploring your overall constitution, lifestyle, and wellness goals in a calm, unhurried setting.",
    introduction:
      "Classical homeopathic philosophy centers on observing the individual as an interconnected whole rather than viewing isolated concerns in fragments.",
    description: [
      "At Holistic Health Curative, homeopathic consultations are structured around unhurried dialogue, reviewing daily routines, sensitivities, sleep quality, stress patterns, and long-term wellbeing goals.",
      "Every consultation pathway and active remedy plan is individually assessed by the clinic's practitioner during a confirmed appointment, without standardized promises or unsupported claims.",
    ],
    approachHighlights: [
      "Detailed individual intake considering mind, body, and emotional patterns",
      "Gentle, natural-origin philosophy tailored to each visitor",
      "Coordinated alongside nutritional and lifestyle guidance where appropriate",
    ],
    image: siteImages.services.homeopathy,
    imageAlt:
      "Apothecary botanical glass vials and dried natural herbs in warm morning sunlight",
    practitionerIds: ["partner-one"],
    equipmentSlugs: [],
    relatedSlugs: ["herbal-remedies", "nutrition", "holistic-care"],
    faqs: [
      {
        question: "What happens during an initial homeopathy consultation?",
        answer:
          "Your practitioner takes time to understand your personal history, daily rhythm, stressors, and wellbeing priorities before discussing next steps. Exact consultation structure and duration can be confirmed via WhatsApp.",
      },
      {
        question: "How do I check current appointment availability?",
        answer:
          "Simply use the WhatsApp enquiry button on this page to message the clinic team directly regarding scheduling and practitioner availability.",
      },
    ],
  },
  {
    slug: "nutrition",
    name: "Nutrition",
    shortTitle: "Nutrition",
    category: "Core Pillar",
    isHomepageCore: true,
    availabilityStatus: "Subject to clinic confirmation",
    tagline: "Nourishment shaped around your daily life",
    shortDescription:
      "Thoughtful dietary guidance and practical nourishment strategies designed around your body's natural rhythms, culture, and daily routines.",
    introduction:
      "Sustainable nutrition is never rigid or detached from real life; it honours traditional whole foods, mindful eating habits, and personal vitality.",
    description: [
      "Nutritional consultations at HHC explore dietary patterns, hydration, digestive comfort, energy balance, and realistic daily meal structure tailored to households in Abbottabad and beyond.",
      "Rather than prescriptive crash regimes, the focus remains on sustainable, supportive habits developed in dialogue with your practitioner.",
    ],
    approachHighlights: [
      "Culturally grounded whole-food nourishment perspectives",
      "Supportive focus on daily energy, digestion, and mindful habits",
      "Integrated naturally with broader holistic therapies at the centre",
    ],
    image: siteImages.services.nutrition,
    imageAlt:
      "Artisanal ceramic bowls with fresh botanical greens, seeds, citrus, and herbal infusions on linen",
    practitionerIds: ["partner-one", "partner-two"],
    equipmentSlugs: ["quantum-resonance-magnetic-body-analyzer"],
    relatedSlugs: ["homeopathy", "holistic-care", "colon-hydrotherapy"],
    faqs: [
      {
        question: "Do I need prior test reports before a nutrition enquiry?",
        answer:
          "If you already have recent wellness reports, you may mention them when messaging on WhatsApp; our team will advise what is helpful to bring along.",
      },
    ],
  },
  {
    slug: "traditional-chinese-medicine",
    name: "Traditional Chinese Medicine",
    shortTitle: "TCM",
    category: "Core Pillar",
    isHomepageCore: true,
    availabilityStatus: "Subject to clinic confirmation",
    tagline: "Time-honoured harmony of qi & meridian balance",
    shortDescription:
      "Rooted in classical Eastern wellness traditions focusing on internal equilibrium, meridian flow, and seasonal vitality.",
    introduction:
      "Traditional Chinese Medicine (TCM) views human wellbeing as an interplay of internal balance, circulation, rest, and adaptation to the seasons.",
    description: [
      "Within HHC's integrative framework, TCM principles inform gentle observational consultations that look at fatigue, tension patterns, circulation, and systemic equilibrium.",
      "Active modalities within this discipline are scheduled following direct consultation and clinic verification.",
    ],
    approachHighlights: [
      "Classical meridian and constitutional perspective",
      "Calm, restorative therapeutic atmosphere",
      "Harmonized with acupuncture, massage, and botanical care",
    ],
    image: siteImages.services.tcm,
    imageAlt:
      "Traditional wooden drawers, dried botanical roots, ceramic vessels, and warm herbal preparation",
    practitionerIds: ["partner-two"],
    equipmentSlugs: ["energy-probe", "jade-stone-massage-bed"],
    relatedSlugs: ["acupuncture", "herbal-remedies", "foot-reflexology"],
    faqs: [
      {
        question: "Are TCM sessions combined with acupuncture or bodywork?",
        answer:
          "Depending on practitioner assessment and confirmed service availability, TCM insights may complement acupuncture or soothing therapy sessions.",
      },
    ],
  },
  {
    slug: "acupuncture",
    name: "Acupuncture",
    shortTitle: "Acupuncture",
    category: "Core Pillar",
    isHomepageCore: true,
    availabilityStatus: "Subject to clinic confirmation",
    tagline: "Precision meridian stimulation in serene calm",
    shortDescription:
      "Delicate point-based sessions rooted in traditional meridian principles to encourage deep relaxation and physical ease.",
    introduction:
      "Acupuncture draws upon centuries of East Asian meridian mapping, offering quiet, restorative sessions tailored to individual comfort.",
    description: [
      "Sessions take place in quiet, hygienic treatment rooms designed to encourage nervous-system calm and unhurried rest.",
      "Because active protocol details vary by individual assessment, visitors are encouraged to enquire directly via WhatsApp for confirmed session guidelines.",
    ],
    approachHighlights: [
      "Tranquil treatment suites with warm natural textures",
      "Individualized session pacing focused on visitor comfort",
      "Guided consultation prior to any active session",
    ],
    image: siteImages.services.acupuncture,
    imageAlt:
      "Tranquil treatment table with warm linen, smooth river stones, and botanical tea",
    practitionerIds: ["partner-two"],
    equipmentSlugs: ["energy-probe"],
    relatedSlugs: ["traditional-chinese-medicine", "massage-therapy", "foot-reflexology"],
    faqs: [
      {
        question: "Is acupuncture availability confirmed for first-time visitors?",
        answer:
          "Please reach out via WhatsApp before visiting so the clinic can confirm active scheduling, practitioner availability, and pre-visit notes.",
      },
    ],
  },
  {
    slug: "beauty-and-therapy",
    name: "Beauty & Therapy",
    shortTitle: "Beauty & Therapy",
    category: "Core Pillar",
    isHomepageCore: true,
    availabilityStatus: "Subject to clinic confirmation",
    tagline: "Radiant skin rituals & restorative body therapies",
    shortDescription:
      "Curated non-invasive aesthetic rituals and soothing physical therapies combining natural calm with modern clinic care.",
    introduction:
      "True radiance reflects inner serenity, thoughtful skin care, and physical release from everyday tension.",
    description: [
      "Our Beauty & Therapy pillar brings together gentle facial rituals, cooling and RF aesthetic probes (subject to equipment availability), and restorative bodywork.",
      "Every treatment room emphasizes cleanliness, gentle lighting, and unhurried comfort.",
    ],
    approachHighlights: [
      "Non-invasive aesthetic rituals rooted in holistic calm",
      "Dedicated skincare and soothing therapy suites",
      "Tailored guidance before every session",
    ],
    image: siteImages.services.beauty,
    imageAlt:
      "Luxury natural skincare treatment tray with amber glass oils, warm towels, and botanical leaves",
    practitionerIds: ["partner-two"],
    equipmentSlugs: ["facial-rf-probe", "cooling-freeze-probe", "massage-chair"],
    relatedSlugs: ["facials", "massage-therapy", "holistic-care"],
    faqs: [
      {
        question: "Which aesthetic and facial options are currently active?",
        answer:
          "Active facial rituals and equipment-assisted sessions can be verified quickly by messaging HHC on WhatsApp.",
      },
    ],
  },
  {
    slug: "holistic-care",
    name: "Holistic Care",
    shortTitle: "Holistic Care",
    category: "Core Pillar",
    isHomepageCore: true,
    availabilityStatus: "Subject to clinic confirmation",
    tagline: "Body, mind, spirit & emotion in harmony",
    shortDescription:
      "An integrated whole-person framework uniting physical comfort, mindful breathing, lifestyle rhythm, and gentle natural modalities.",
    introduction:
      "Holistic Health Curative was founded on the principle that physical vitality cannot be separated from emotional calm, mental clarity, and daily nourishment.",
    description: [
      "Holistic Care serves as our umbrella philosophy—connecting consultations, restorative therapies, guided mindfulness, and ongoing wellness education.",
      "Visitors seeking an integrated starting point can speak directly with our team via WhatsApp to explore the most suitable disciplines.",
    ],
    approachHighlights: [
      "Whole-person perspective spanning body, mind, spirit, and emotions",
      "Multi-disciplinary coordination under one roof in Abbottabad",
      "Calm, respectful guidance free from rushed hospital workflows",
    ],
    image: siteImages.services.therapy,
    imageAlt:
      "Serene holistic wellness sanctuary interior with natural stone, linen drapery, and soft sunlight",
    practitionerIds: ["partner-one", "partner-two"],
    equipmentSlugs: ["jade-stone-massage-bed", "quantum-resonance-magnetic-body-analyzer"],
    relatedSlugs: ["homeopathy", "nutrition", "guided-meditation"],
    faqs: [
      {
        question: "Not sure which service to start with?",
        answer:
          "Send us a short message via WhatsApp sharing your general wellness goals, and the clinic team will guide you toward the right initial consultation.",
      },
    ],
  },
  {
    slug: "chiropractic",
    name: "Chiropractic",
    shortTitle: "Chiropractic",
    category: "Therapeutic Discipline",
    isHomepageCore: false,
    availabilityStatus: "Subject to clinic confirmation",
    tagline: "Structural alignment & postural ease",
    shortDescription:
      "Alignment-focused manual care concepts supporting comfortable posture, mobility, and everyday movement balance.",
    introduction:
      "Listed within HHC's broader wellness catalogue, chiropractic principles focus on structural balance and comfortable joint movement.",
    description: [
      "Active availability and practitioner scheduling for chiropractic assessments are confirmed directly upon WhatsApp enquiry.",
    ],
    approachHighlights: [
      "Posture and movement awareness",
      "Comfort-oriented assessment prior to bodywork",
      "Availability confirmed via clinic desk",
    ],
    image: siteImages.services.chiropractic,
    imageAlt: "Minimalist therapy suite designed for postural alignment and restorative care",
    practitionerIds: ["partner-one", "partner-two"],
    equipmentSlugs: ["jade-stone-massage-bed"],
    relatedSlugs: ["massage-therapy", "acupuncture", "personal-training"],
    faqs: [
      {
        question: "Is chiropractic care currently open for bookings?",
        answer:
          "This discipline appears in clinic reference materials; please confirm active availability via WhatsApp before visiting.",
      },
    ],
  },
  {
    slug: "herbal-remedies",
    name: "Herbal Remedies",
    shortTitle: "Herbal Remedies",
    category: "Therapeutic Discipline",
    isHomepageCore: false,
    availabilityStatus: "Subject to clinic confirmation",
    tagline: "Botanical traditions & natural wellness support",
    shortDescription:
      "Traditional plant-based preparations informed by classical botanical knowledge and individualized assessment.",
    introduction:
      "Botanical wisdom forms a natural bridge between nutrition, homeopathy, and traditional Eastern wellness disciplines.",
    description: [
      "Herbal support is always discussed in the context of individual consultation rather than generalized self-prescription. Active formulations and availability are verified directly with our practitioners.",
    ],
    approachHighlights: [
      "Respectful, consultation-led botanical guidance",
      "Emphasis on quality and individual suitability",
      "No generalized claims or unverified prescriptions",
    ],
    image: siteImages.services.herbalRemedies,
    imageAlt: "Botanical apothecary glass jars with dried flowers and herbal infusions",
    practitionerIds: ["partner-one"],
    equipmentSlugs: [],
    relatedSlugs: ["homeopathy", "traditional-chinese-medicine", "nutrition"],
    faqs: [
      {
        question: "Can herbal guidance be combined with nutrition support?",
        answer:
          "Practitioners review your full daily routine during consultation and confirm what is appropriate and currently offered.",
      },
    ],
  },
  {
    slug: "massage-therapy",
    name: "Massage Therapy",
    shortTitle: "Massage Therapy",
    category: "Therapeutic Discipline",
    isHomepageCore: false,
    availabilityStatus: "Subject to clinic confirmation",
    tagline: "Unhurried physical relaxation & muscular release",
    shortDescription:
      "Restorative bodywork sessions designed to ease everyday tension, encourage calm circulation, and support deep physical rest.",
    introduction:
      "Dedicated therapeutic touch and warm-stone relaxation rooms offer sanctuary from physical fatigue and daily stress.",
    description: [
      "Massage therapy sessions may be complemented by clinic equipment such as jade stone thermal beds or massage chairs depending on confirmed availability.",
    ],
    approachHighlights: [
      "Warm, serene treatment suites",
      "Focus on tension release and restful relaxation",
      "Available therapeutic options confirmed on WhatsApp",
    ],
    image: siteImages.services.massageTherapy,
    imageAlt: "Peaceful massage sanctuary with warm linen, soft cedar shadows, and natural oils",
    practitionerIds: ["partner-two"],
    equipmentSlugs: ["jade-stone-massage-bed", "massage-chair", "epm-massager"],
    relatedSlugs: ["foot-reflexology", "beauty-and-therapy", "acupuncture"],
    faqs: [
      {
        question: "How can I confirm massage therapy session timings?",
        answer:
          "Message us via WhatsApp to confirm active therapy schedules, practitioner availability, and gender-appropriate arrangements.",
      },
    ],
  },
  {
    slug: "foot-reflexology",
    name: "Foot Reflexology",
    shortTitle: "Foot Reflexology",
    category: "Therapeutic Discipline",
    isHomepageCore: false,
    availabilityStatus: "Subject to clinic confirmation",
    tagline: "Grounding pressure-point relaxation",
    shortDescription:
      "Soothing pressure-point rituals along the feet aimed at grounding the nervous system and easing lower-limb fatigue.",
    introduction:
      "Inspired by traditional reflexology maps, foot-focused sessions encourage quiet stillness and grounding comfort.",
    description: [
      "Sessions may utilize manual pressure techniques alongside pulse-assisted foot care equipment when confirmed active at the centre.",
    ],
    approachHighlights: [
      "Gentle grounding relaxation",
      "Complementary to TCM and massage traditions",
      "Session scheduling confirmed via WhatsApp",
    ],
    image: siteImages.services.footReflexology,
    imageAlt: "Calm spa setting with smooth basalt stones and soft warm towels",
    practitionerIds: ["partner-two"],
    equipmentSlugs: ["foot-pulse-massager"],
    relatedSlugs: ["acupuncture", "massage-therapy", "traditional-chinese-medicine"],
    faqs: [
      {
        question: "Is foot reflexology offered as a standalone session?",
        answer:
          "Please enquire via WhatsApp to confirm current session formats and availability.",
      },
    ],
  },
  {
    slug: "colon-hydrotherapy",
    name: "Colon Hydrotherapy",
    shortTitle: "Colon Hydrotherapy",
    category: "Therapeutic Discipline",
    isHomepageCore: false,
    availabilityStatus: "Subject to clinic confirmation",
    tagline: "Clinical digestive wellness support (availability pending verification)",
    shortDescription:
      "Mentioned in clinic reference materials; active status, suitability criteria, and hygiene protocols are strictly confirmed directly with the clinic.",
    introduction:
      "Digestive comfort sits at the heart of whole-body vitality. Any specialized wellness procedure requires transparent pre-visit consultation and active confirmation.",
    description: [
      "Because this service requires confirmation of active clinical status and individual suitability screening, please contact Holistic Health Curative directly via WhatsApp prior to booking.",
    ],
    approachHighlights: [
      "Strict consultation-first suitability screening",
      "Active service availability confirmed directly by clinic staff",
      "Educational digestive guidance available in our Health Library",
    ],
    image: siteImages.services.colonHydrotherapy,
    imageAlt: "Clean clinical wellness preparation space with warm natural light and botanicals",
    practitionerIds: ["partner-one"],
    equipmentSlugs: [],
    relatedSlugs: ["nutrition", "holistic-care", "homeopathy"],
    faqs: [
      {
        question: "Is Colon Hydrotherapy currently active at HHC?",
        answer:
          "This service appears in historical clinic documentation and is pending final active confirmation. Please message our clinic team on WhatsApp for current availability.",
      },
    ],
  },
  {
    slug: "reiki",
    name: "Reiki",
    shortTitle: "Reiki",
    category: "Beauty & Mindful Care",
    isHomepageCore: false,
    availabilityStatus: "Subject to clinic confirmation",
    tagline: "Quiet energetic stillness & emotional ease",
    shortDescription:
      "A peaceful, restorative relaxation modality supporting emotional calm, mindful breathing, and gentle energetic balance.",
    introduction:
      "Reiki sessions emphasize calm presence, mental stillness, and gentle respite from everyday overstimulation.",
    description: [
      "Offered within HHC's mind-body philosophy, sessions focus purely on subjective relaxation, mindfulness, and restorative calm.",
    ],
    approachHighlights: [
      "Deeply restful, silent session environment",
      "Aligned with HHC's body-mind-spirit perspective",
      "Confirmed by enquiry via WhatsApp",
    ],
    image: siteImages.services.reiki,
    imageAlt: "Quiet sunlit wellness room with soft botanical shadows and linen cushions",
    practitionerIds: ["partner-one", "partner-two"],
    equipmentSlugs: ["energy-probe"],
    relatedSlugs: ["guided-meditation", "holistic-care", "massage-therapy"],
    faqs: [
      {
        question: "How should I prepare for a mindfulness or Reiki session?",
        answer:
          "Comfortable clothing and an unhurried mindset are ideal; confirm active session availability directly via WhatsApp.",
      },
    ],
  },
  {
    slug: "guided-meditation",
    name: "Guided Meditation",
    shortTitle: "Guided Meditation",
    category: "Beauty & Mindful Care",
    isHomepageCore: false,
    availabilityStatus: "Subject to clinic confirmation",
    tagline: "Breath awareness & restorative mental clarity",
    shortDescription:
      "Structured breathwork and mindful relaxation practices crafted to cultivate emotional poise and deeper rest.",
    introduction:
      "Mental calmness supports every dimension of physical wellbeing. Guided meditation introduces simple, repeatable breathing and mindfulness rhythms.",
    description: [
      "Whether practiced as part of a broader wellness visit or individual stress-relief focus, availability and session formats are coordinated directly through the clinic.",
    ],
    approachHighlights: [
      "Accessible breathing and relaxation guidance",
      "Calm sanctuary atmosphere free from clinical rush",
      "Complementary to holistic and sleep-focused education",
    ],
    image: siteImages.services.guidedMeditation,
    imageAlt: "Sunlit quiet meditation nook with organic ceramic tea vessel and cedar foliage",
    practitionerIds: ["partner-one", "partner-two"],
    equipmentSlugs: [],
    relatedSlugs: ["reiki", "holistic-care", "nutrition"],
    faqs: [
      {
        question: "Are guided meditation sessions individual or group-based?",
        answer:
          "Please reach out on WhatsApp to confirm current session formats and schedule availability.",
      },
    ],
  },
  {
    slug: "facials",
    name: "Facials",
    shortTitle: "Facials",
    category: "Beauty & Mindful Care",
    isHomepageCore: false,
    availabilityStatus: "Subject to clinic confirmation",
    tagline: "Botanical skin rituals & gentle radiance",
    shortDescription:
      "Restorative facial care combining soothing cleansing rituals with gentle aesthetic technology where confirmed available.",
    introduction:
      "Facial rituals at HHC treat skin health as a blend of calm barrier care, hydration, and relaxation.",
    description: [
      "Where active aesthetic instruments such as Facial RF or Cooling Freeze probes are confirmed in clinic use, they are integrated thoughtfully after assessing skin comfort.",
    ],
    approachHighlights: [
      "Gentle skin-barrier respecting rituals",
      "Serene, private treatment environment",
      "Equipment-assisted options verified prior to visit",
    ],
    image: siteImages.services.facials,
    imageAlt: "Luxury facial treatment room with warm linen, botanical essences, and stone tray",
    practitionerIds: ["partner-two"],
    equipmentSlugs: ["facial-rf-probe", "cooling-freeze-probe"],
    relatedSlugs: ["beauty-and-therapy", "massage-therapy", "nutrition"],
    faqs: [
      {
        question: "Do facials include probe-assisted treatments?",
        answer:
          "Active facial options and probe availability are confirmed when you message the clinic via WhatsApp.",
      },
    ],
  },
  {
    slug: "personal-training",
    name: "Personal Training",
    shortTitle: "Personal Training",
    category: "Beauty & Mindful Care",
    isHomepageCore: false,
    availabilityStatus: "Subject to clinic confirmation",
    tagline: "Mindful movement & guided physical vitality",
    shortDescription:
      "Guided functional movement concepts supporting mobility, gentle strength, and long-term postural confidence.",
    introduction:
      "Thoughtful physical movement complements nutritional nourishment and hands-on restorative therapies.",
    description: [
      "Listed within HHC's extended wellness references; active program availability and one-on-one coaching formats are subject to clinic confirmation.",
    ],
    approachHighlights: [
      "Sustainable, joint-respecting movement awareness",
      "Tailored to individual pace and comfort",
      "Active program details verified via WhatsApp",
    ],
    image: siteImages.services.personalTraining,
    imageAlt: "Calm movement and posture wellness setting bathed in morning botanical light",
    practitionerIds: ["partner-two"],
    equipmentSlugs: [],
    relatedSlugs: ["chiropractic", "nutrition", "holistic-care"],
    faqs: [
      {
        question: "How do I enquire about personal training availability?",
        answer:
          "Use the WhatsApp enquiry button to check whether guided movement sessions are currently active at the centre.",
      },
    ],
  },
];

export const coreHomepageServices = servicesData.filter((s) => s.isHomepageCore);
