import { siteImages } from "@/config/site-images";

export type HealthCategory =
  | "Digestive Health"
  | "Pain & Mobility"
  | "General Wellness"
  | "Nutrition"
  | "Mental Wellbeing"
  | "Lifestyle";

export const healthCategories: HealthCategory[] = [
  "Digestive Health",
  "Pain & Mobility",
  "General Wellness",
  "Nutrition",
  "Mental Wellbeing",
  "Lifestyle",
];

export interface HealthArticle {
  slug: string;
  title: string;
  category: HealthCategory;
  readTime: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  keyTakeaways: string[];
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
  relatedSlugs: string[];
  featuredOnHome: boolean;
}

export const articlesData: HealthArticle[] = [
  {
    slug: "understanding-ibs-and-digestive-rhythm",
    title: "Understanding IBS & Daily Digestive Rhythm",
    category: "Digestive Health",
    readTime: "5 min read",
    excerpt:
      "An educational overview of Irritable Bowel Syndrome (IBS), how stress and meal pacing influence gut sensitivity, and gentle lifestyle awareness.",
    image: siteImages.wellness.digestive,
    imageAlt: "Warm herbal tea infusion, ceramic bowl, and natural linen in serene morning light",
    keyTakeaways: [
      "IBS involves heightened gut-brain sensitivity rather than a single structural cause.",
      "Regular meal pacing, hydration, and stress calm often play supportive roles.",
      "Persistent digestive changes always warrant qualified clinical evaluation.",
    ],
    sections: [
      {
        heading: "The Gut-Brain Conversation",
        paragraphs: [
          "Irritable Bowel Syndrome (IBS) is widely recognized as a functional digestive pattern in which the communication between the nervous system and the intestinal tract becomes unusually reactive.",
          "Everyday factors such as rushed meals, irregular sleep, and emotional strain can influence digestive comfort just as noticeably as specific foods.",
        ],
      },
      {
        heading: "Mindful Daily Habits",
        paragraphs: [
          "Educational nutrition guides frequently highlight eating slowly, keeping simple food-and-comfort notes, and prioritizing calm mealtime environments before making dramatic dietary exclusions.",
          "If you experience ongoing pain, unexplained weight change, or severe symptoms, consulting an accredited physician alongside any holistic support remains essential.",
        ],
      },
    ],
    relatedSlugs: ["colitis-awareness-and-gut-calm", "mindful-nutrition-foundations"],
    featuredOnHome: true,
  },
  {
    slug: "colitis-awareness-and-gut-calm",
    title: "Colitis Awareness & Supporting Digestive Calm",
    category: "Digestive Health",
    readTime: "4 min read",
    excerpt:
      "Foundational educational notes on understanding colitis terminology, respecting medical monitoring, and gentle daily nutrition habits.",
    image: siteImages.wellness.nutrition,
    imageAlt: "Gentle whole-food nourishment ingredients arranged on natural stone",
    keyTakeaways: [
      "Colitis refers to inflammation of the colon lining and requires proper medical diagnosis.",
      "Gentle hydration and easily digestible foods support everyday comfort.",
      "Holistic care serves best as supportive lifestyle context, not a replacement for urgent medical care.",
    ],
    sections: [
      {
        heading: "Why Accurate Classification Matters",
        paragraphs: [
          "The term colitis covers a spectrum of inflammatory bowel presentations that require clear clinical evaluation and ongoing medical oversight.",
          "Understanding your confirmed diagnosis helps ensure any supportive nutrition or relaxation habits work safely alongside primary care.",
        ],
      },
      {
        heading: "Prioritizing Rest & Hydration",
        paragraphs: [
          "During sensitive digestive phases, calm rest, adequate fluid balance, and thoughtfully prepared, minimally irritating meals help ease daily strain.",
        ],
      },
    ],
    relatedSlugs: ["understanding-ibs-and-digestive-rhythm", "mindful-nutrition-foundations"],
    featuredOnHome: false,
  },
  {
    slug: "living-well-with-arthritis-mobility",
    title: "Living Well with Joint Comfort & Arthritis Awareness",
    category: "Pain & Mobility",
    readTime: "5 min read",
    excerpt:
      "Exploring everyday joint-friendly movement, warmth rituals, and balanced lifestyle pacing for people learning about arthritis.",
    image: siteImages.wellness.mobility,
    imageAlt: "Peaceful sunlight across a natural stone and timber wellness space",
    keyTakeaways: [
      "Gentle, consistent mobility often supports joint comfort better than prolonged stillness.",
      "Warmth, posture awareness, and restorative rest reduce daily physical strain.",
      "Always align physical activity with qualified practitioner guidance.",
    ],
    sections: [
      {
        heading: "Understanding Joint Stiffness",
        paragraphs: [
          "Arthritis encompasses multiple joint conditions characterized by stiffness, tenderness, and variable range of motion, often felt most keenly upon waking or in colder mountain seasons such as Abbottabad winters.",
        ],
      },
      {
        heading: "Gentle Warmth & Paced Movement",
        paragraphs: [
          "Low-impact mobility routines, warm compresses, and alternating activity with deliberate rest allow joints to stay lubricated without overexertion.",
        ],
      },
    ],
    relatedSlugs: ["sciatica-and-postural-awareness", "neuropathy-education-and-comfort"],
    featuredOnHome: true,
  },
  {
    slug: "sciatica-and-postural-awareness",
    title: "Sciatica & Everyday Postural Awareness",
    category: "Pain & Mobility",
    readTime: "4 min read",
    excerpt:
      "Educational insight into sciatic nerve pathways, seated ergonomics, and mindful movement habits.",
    image: siteImages.clinic.interior,
    imageAlt: "Calm therapy suite with ergonomic wooden seating and natural linen",
    keyTakeaways: [
      "Sciatica describes discomfort radiating along the sciatic nerve pathway rather than a standalone diagnosis.",
      "Supportive seating height and frequent gentle posture breaks reduce lower-back load.",
      "Sudden weakness or numbness requires prompt medical assessment.",
    ],
    sections: [
      {
        heading: "Mapping Nerve Pathway Sensitivity",
        paragraphs: [
          "Discomfort traveling from the lower back through the hip and leg often reflects mechanical compression or irritation along the sciatic nerve roots.",
        ],
      },
      {
        heading: "Supportive Daily Posture",
        paragraphs: [
          "Simple adjustments—such as avoiding prolonged slumped sitting, keeping both feet grounded, and taking brief walking pauses—help ease cumulative spinal pressure.",
        ],
      },
    ],
    relatedSlugs: ["living-well-with-arthritis-mobility", "neuropathy-education-and-comfort"],
    featuredOnHome: false,
  },
  {
    slug: "neuropathy-education-and-comfort",
    title: "Peripheral Neuropathy: Educational Overview & Daily Foot Care",
    category: "Pain & Mobility",
    readTime: "5 min read",
    excerpt:
      "Learning how peripheral nerves signal comfort, why gentle temperature care matters, and when to seek structured medical review.",
    image: siteImages.services.acupuncture,
    imageAlt: "Soft warm textiles and river stones prepared for gentle foot care",
    keyTakeaways: [
      "Peripheral neuropathy involves altered sensation in hands or feet and has diverse underlying factors.",
      "Daily foot inspection and protective footwear are simple, high-value habits.",
      "Identifying root metabolic or nutritional contributors requires clinical screening.",
    ],
    sections: [
      {
        heading: "Listening to Subtle Nerve Signals",
        paragraphs: [
          "Tingling, numbness, or heightened sensitivity in the extremities invites attentive evaluation so underlying nutritional, metabolic, or circulatory factors can be properly checked.",
        ],
      },
      {
        heading: "Protective Everyday Routines",
        paragraphs: [
          "Testing water temperature gently with a wrist or elbow before bathing and choosing breathable, non-restrictive footwear support daily safety and comfort.",
        ],
      },
    ],
    relatedSlugs: ["diabetes-management-lifestyle-awareness", "living-well-with-arthritis-mobility"],
    featuredOnHome: false,
  },
  {
    slug: "restorative-sleep-and-insomnia-education",
    title: "Restorative Sleep & Insomnia Education",
    category: "Mental Wellbeing",
    readTime: "5 min read",
    excerpt:
      "How evening light cues, breath awareness, and calming sensory rituals shape deeper sleep architecture.",
    image: siteImages.wellness.mental,
    imageAlt: "Quiet sunlit botanical nook designed for deep mental calm and evening rest",
    keyTakeaways: [
      "Consistent wake times anchor circadian rhythm more reliably than forcing early sleep.",
      "Dimming blue light and slowing breath cadence signal the nervous system to unwind.",
      "Chronic insomnia benefits from multidimensional assessment of stress, habits, and health.",
    ],
    sections: [
      {
        heading: "Respecting Circadian Rhythm",
        paragraphs: [
          "Sleep is an active restorative cycle guided by natural daylight exposure in the morning and gradual nervous-system quietening after sunset.",
        ],
      },
      {
        heading: "Crafting an Evening Sanctuary",
        paragraphs: [
          "Replacing late-evening screen stimulation with warm herbal infusions, quiet breath pacing, and cool, uncluttered bedding can gradually soften sleep onset resistance.",
        ],
      },
    ],
    relatedSlugs: ["stress-resilience-and-breathwork", "hormonal-balance-and-wellbeing"],
    featuredOnHome: true,
  },
  {
    slug: "diabetes-management-lifestyle-awareness",
    title: "Balanced Energy & Diabetes Management Education",
    category: "Nutrition",
    readTime: "6 min read",
    excerpt:
      "Educational principles behind steady blood-sugar pacing, balanced whole-food plates, and post-meal movement alongside medical care.",
    image: siteImages.services.nutrition,
    imageAlt: "Balanced plant-forward whole food bowl with greens, grains, and seeds",
    keyTakeaways: [
      "Pairing fiber-rich vegetables and proteins slows post-meal energy spikes.",
      "A calm 10–15 minute walk after meals naturally supports glucose utilization.",
      "Never alter prescribed diabetes medications without physician supervision.",
    ],
    sections: [
      {
        heading: "Whole-Food Plate Rhythm",
        paragraphs: [
          "Educational metabolic guidance emphasizes non-starchy vegetables, balanced protein portions, whole grains, and mindful hydration rather than sudden deprivation.",
        ],
      },
      {
        heading: "Working Safely Alongside Primary Care",
        paragraphs: [
          "Holistic lifestyle and nutrition education complements—never replaces—accredited blood-sugar monitoring and physician-guided management plans.",
        ],
      },
    ],
    relatedSlugs: ["mindful-nutrition-foundations", "neuropathy-education-and-comfort"],
    featuredOnHome: false,
  },
  {
    slug: "hormonal-balance-and-wellbeing",
    title: "Hormonal Rhythm & Whole-Person Wellbeing",
    category: "General Wellness",
    readTime: "5 min read",
    excerpt:
      "Understanding how rest, stress recovery, and steady nourishment interact with natural hormonal cycles.",
    image: siteImages.hero.secondary,
    imageAlt: "Botanical herbs, linen, and calm glass apothecary bottles in soft daylight",
    keyTakeaways: [
      "Endocrine balance responds closely to sleep sufficiency, nourishment, and chronic stress load.",
      "Tracking energy, mood, and cycle patterns provides clarity for consultations.",
      "Hormonal concerns benefit from individualized clinical assessment.",
    ],
    sections: [
      {
        heading: "Interconnected Endocrine Signals",
        paragraphs: [
          "Hormonal messengers govern energy, temperature comfort, mood, and restorative cycles across every life stage, responding sensitively to stress physiology and nutritional adequacy.",
        ],
      },
      {
        heading: "Gentle Lifestyle Foundations",
        paragraphs: [
          "Prioritizing consistent sleep windows, nutrient-dense meals, and restorative breathwork creates a steadier internal baseline.",
        ],
      },
    ],
    relatedSlugs: ["restorative-sleep-and-insomnia-education", "mindful-nutrition-foundations"],
    featuredOnHome: false,
  },
  {
    slug: "mindful-nutrition-foundations",
    title: "Mindful Nutrition: Whole Foods & Seasonal Vitality",
    category: "Nutrition",
    readTime: "4 min read",
    excerpt:
      "Practical reflections on eating with presence, seasonal ingredients, and nourishment without diet anxiety.",
    image: siteImages.services.homeopathy,
    imageAlt: "Fresh botanical herbs and whole ingredients arranged calmly on warm timber",
    keyTakeaways: [
      "How you eat—pace, calm, and attention—matters alongside what is on your plate.",
      "Seasonal local produce naturally aligns meals with climate needs.",
      "Small consistent habits outperform short-lived restrictive regimes.",
    ],
    sections: [
      {
        heading: "Beyond Calorie Counting",
        paragraphs: [
          "Traditional wellness systems have long recognized that warmth, freshness, and calm digestion shape how effectively nourishment restores vitality.",
        ],
      },
    ],
    relatedSlugs: ["understanding-ibs-and-digestive-rhythm", "diabetes-management-lifestyle-awareness"],
    featuredOnHome: false,
  },
  {
    slug: "stress-resilience-and-breathwork",
    title: "Slowing the Nervous System Through Daily Rituals",
    category: "Lifestyle",
    readTime: "4 min read",
    excerpt:
      "Simple morning light, unhurried breathing, and screen-boundary habits for sustainable emotional poise.",
    image: siteImages.clinic.reception,
    imageAlt: "Tranquil holistic clinic lounge bathed in dappled mountain sunlight",
    keyTakeaways: [
      "Even three minutes of slow diaphragmatic breathing eases acute tension.",
      "Morning natural light helps anchor mood and focus throughout the day.",
      "Sustainable wellness thrives on gentle consistency.",
    ],
    sections: [
      {
        heading: "Micro-Pauses in Modern Life",
        paragraphs: [
          "Building brief moments of stillness between commitments prevents stress accumulation before it manifests as physical fatigue or restless sleep.",
        ],
      },
    ],
    relatedSlugs: ["restorative-sleep-and-insomnia-education", "hormonal-balance-and-wellbeing"],
    featuredOnHome: false,
  },
];

export const featuredHomeArticles = articlesData.filter((a) => a.featuredOnHome);

