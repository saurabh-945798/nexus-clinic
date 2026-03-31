export const services = [
  {
    slug: 'botox',
    title: 'Botox',
    shortTitle: 'Botox in Kuala Lumpur',
    description:
      'Softens expression lines with precise, doctor-led dosing designed to preserve natural movement.',
    icon: 'botox',
    outcome: 'Smoother lines and a rested look without losing expression.',
    duration: '15-30 min',
    idealFor: "Forehead lines, crow's feet, jaw slimming",
    accent: 'from-amber-100 via-rose-50 to-white',
    seoTitle: 'Botox Clinic in Kuala Lumpur | Doctor-Led Botox at Nexus Clinic',
    metaDescription:
      'Explore doctor-led Botox in Kuala Lumpur at Nexus Clinic. Natural-looking anti-wrinkle treatment plans, consultation-led dosing, and personalised aesthetic care.',
    intro:
      'Nexus Clinic offers doctor-led Botox in Kuala Lumpur for patients seeking softer lines, balanced expression, and refined results that still look natural in person.',
    benefits: [
      'Doctor-led assessment before any anti-wrinkle treatment',
      'Natural-looking dosing designed around facial movement',
      'Clear consultation on suitability, maintenance, and expectations',
    ],
    faq: [
      {
        question: 'How long does Botox treatment take?',
        answer:
          'Most Botox appointments are completed within 15 to 30 minutes after consultation and facial assessment.',
      },
      {
        question: 'Will Botox make my face look frozen?',
        answer:
          'The goal is softer lines with preserved expression, not an overdone or frozen appearance.',
      },
    ],
  },
  {
    slug: 'weight-loss',
    title: 'Weight Loss',
    shortTitle: 'Medical Weight Loss in Kuala Lumpur',
    description:
      'Medical weight management plans built around your health profile, lifestyle, and long-term goals.',
    icon: 'weightLoss',
    outcome: 'Structured progress supported by medical monitoring and clear milestones.',
    duration: 'Program based',
    idealFor: 'Fat loss, body composition, sustainable routines',
    accent: 'from-lime-100 via-emerald-50 to-white',
    seoTitle: 'Weight Loss Clinic in Kuala Lumpur | Medical Weight Management',
    metaDescription:
      'Discover doctor-led medical weight loss in Kuala Lumpur at Nexus Clinic. Personalised programs, clinical assessment, and structured fat-loss support.',
    intro:
      'Our weight loss clinic in Kuala Lumpur focuses on medically guided programs tailored to your health profile, schedule, and realistic long-term outcomes.',
    benefits: [
      'Doctor-led medical weight assessment and goal setting',
      'Personalised programs built around your routine and health history',
      'Structured follow-up to support sustainable progress',
    ],
    faq: [
      {
        question: 'Who is suitable for medical weight loss?',
        answer:
          'Suitability depends on your health status, goals, and previous attempts. A proper consultation helps determine the safest and most realistic path.',
      },
      {
        question: 'Is a weight loss program personalised?',
        answer:
          'Yes. The plan should be tailored to your goals, health profile, and realistic pace of progress.',
      },
    ],
  },
  {
    slug: 'skin-treatment',
    title: 'Skin Treatment',
    shortTitle: 'Skin Treatment in Kuala Lumpur',
    description:
      'Laser and rejuvenation protocols tailored for acne marks, pigmentation, texture, and tone.',
    icon: 'skinTreatment',
    outcome: 'Brighter tone, smoother texture, and more refined skin clarity over time.',
    duration: '30-60 min',
    idealFor: 'Pigmentation, pores, acne scars, dullness',
    accent: 'from-sky-100 via-cyan-50 to-white',
    seoTitle: 'Skin Treatment Clinic in Kuala Lumpur | Laser & Rejuvenation',
    metaDescription:
      'Doctor-led skin treatment in Kuala Lumpur for pigmentation, texture, acne scars, and dullness. Explore laser and rejuvenation plans at Nexus Clinic.',
    intro:
      'Nexus Clinic provides personalised skin treatment in Kuala Lumpur for patients looking to improve pigmentation, acne scarring, texture, pore appearance, and overall radiance.',
    benefits: [
      'Treatment planning based on skin concern, tolerance, and downtime preferences',
      'Laser and rejuvenation options tailored to tone and texture goals',
      'Measured progress with realistic expectations from consultation onward',
    ],
    faq: [
      {
        question: 'What concerns can skin treatments target?',
        answer:
          'Patients often seek skin treatment for pigmentation, acne scars, uneven texture, dullness, and enlarged pores.',
      },
      {
        question: 'How many sessions are usually needed?',
        answer:
          'That depends on the concern and treatment plan. Many patients need a staged approach rather than a single session.',
      },
    ],
  },
  {
    slug: 'hair-restoration',
    title: 'Hair Restoration',
    shortTitle: 'Hair Restoration in Kuala Lumpur',
    description:
      'Targeted scalp and follicle treatments to improve density, retention, and confidence over time.',
    icon: 'hairRestoration',
    outcome: 'Support for stronger retention and visible density improvement.',
    duration: '45-60 min',
    idealFor: 'Thinning hair, shedding, early density loss',
    accent: 'from-stone-200 via-neutral-100 to-white',
    seoTitle: 'Hair Restoration Clinic in Kuala Lumpur | Doctor-Led Hair Loss Care',
    metaDescription:
      'Explore hair restoration in Kuala Lumpur at Nexus Clinic. Doctor-led scalp and follicle treatment plans for thinning hair, shedding, and density support.',
    intro:
      'Our hair restoration clinic approach in Kuala Lumpur focuses on early intervention, scalp assessment, and personalised treatment strategies for thinning hair and density support.',
    benefits: [
      'Doctor-led evaluation of shedding, thinning, and scalp condition',
      'Personalised plans for density support and retention',
      'Progress monitored over time with realistic outcome guidance',
    ],
    faq: [
      {
        question: 'When should I consider hair restoration treatment?',
        answer:
          'Early treatment is often beneficial when you notice thinning, increased shedding, or widening part lines.',
      },
      {
        question: 'How long does hair restoration take to show results?',
        answer:
          'Hair improvement is gradual. Patients typically need a structured treatment window and follow-up before judging progress.',
      },
    ],
  },
]

export const serviceMap = Object.fromEntries(services.map((service) => [service.slug, service]))
