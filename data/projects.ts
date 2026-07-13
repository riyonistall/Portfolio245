import type { Project } from "@/types/resume";

export const projects: Project[] = [
  {
    slug: "khao",
    title: "Khao",
    url: "https://www.khao.sg/",
    summary:
      "Singapore-based eatery serving Asian-inspired rice bowls — modern brand, ordering, and catering flows.",
    description:
      "Khao is a modern Singapore-based eatery serving Asian-inspired rice bowls, including vegetarian options, with catering and delivery for team lunches and events. Built brand, web presence, and ordering surfaces with a clean, appetite-forward visual language.",
    stack: ["TypeScript", "Tailwind", "Sanity"],
    role: "Design + Development",
    year: 2024,
    accent: "#ff7a45",
    location: "Singapore",
    cover: { src: "/assets/covers/khao.svg", alt: "Khao", w: 1200, h: 1500 },
    scene: { id: "work", props: { hue: 18 } },
  },
  {
    slug: "jrm-global",
    title: "JRM Global",
    url: "https://www.jrmglobal.in/",
    summary:
      "Punjab-based rice milling firm exporting premium basmati and non-basmati rice worldwide.",
    description:
      "JRM Global, based in Fazilka, Punjab, is a rice milling firm established in 2021. It produces and exports high-quality basmati and non-basmati rice, known for its premium quality and trusted standards. Built corporate site, export catalogue, and trade-buyer flows.",
    stack: ["Tailwind", "WordPress"],
    role: "Web Lead",
    year: 2024,
    accent: "#d4a017",
    location: "Fazilka, Punjab",
    cover: { src: "/assets/covers/jrm.svg", alt: "JRM Global", w: 1200, h: 1500 },
    scene: { id: "work", props: { hue: 45 } },
  },
  {
    slug: "frozen-bottle",
    title: "Frozen Bottle",
    url: "https://frozenbottle.com/",
    summary:
      "Indian dessert chain — thick milkshakes, ice-cream jars, cakes — across 100+ outlets.",
    description:
      "Frozen Bottle is an Indian dessert chain known for its thick milkshakes, ice-cream jars, cakes, and creative vegetarian treats, with over 100 outlets across the country. Worked on storefront, brand systems, and franchise marketing surfaces.",
    stack: ["Shopify", "React", "Figma"],
    role: "Design + Frontend",
    year: 2023,
    accent: "#ff4d8d",
    location: "India",
    cover: {
      src: "/assets/covers/frozen-bottle.svg",
      alt: "Frozen Bottle",
      w: 1200,
      h: 1500,
    },
    scene: { id: "work", props: { hue: 330 } },
  },
  {
    slug: "idermify",
    title: "Idermify",
    url: "https://idermify.com/",
    summary:
      "Skincare brand blending science and nature — Omega Total, ROC+, Vegan Collagen.",
    description:
      "Idermify is an Indian skincare brand that blends science and nature to create safe, effective solutions for all skin types. Their products, like Omega Total, ROC+, and Vegan Collagen, focus on nourishing and repairing skin for a healthy, radiant look.",
    stack: ["Shopify", "Tailwind", "Figma"],
    role: "Brand + Storefront",
    year: 2024,
    accent: "#7cc6a8",
    location: "India",
    cover: {
      src: "/assets/covers/idermify.svg",
      alt: "Idermify",
      w: 1200,
      h: 1500,
    },
    scene: { id: "work", props: { hue: 150 } },
  },
  {
    slug: "magcore",
    title: "Magcore",
    url: "https://www.magcore.in/",
    summary:
      "Tumakuru manufacturer of electrical stampings, laminations, and die-cast rotors.",
    description:
      "Magcore manufactures high-performance electrical stampings, laminations, and die-cast rotors from its facility in Tumakuru, Karnataka, serving leading clients like BHEL, Siemens, ABB, and Crompton Greaves across the electrical machinery industry.",
    stack: ["Tailwind"],
    role: "Web + Brand",
    year: 2023,
    accent: "#5b8def",
    location: "Tumakuru, Karnataka",
    cover: {
      src: "/assets/covers/magcore.svg",
      alt: "Magcore",
      w: 1200,
      h: 1500,
    },
    scene: { id: "work", props: { hue: 220 } },
  },
  {
    slug: "drizzl",
    title: "Drizzl",
    url: "https://drinkdrizzl.com/",
    summary:
      "Healthy probiotic soda brand — bold flavours, gut health, in every can.",
    description:
      "Drizzl is an Indian healthy probiotic soda brand offering bold, refreshing flavours crafted with live probiotics that support gut health and overall wellness in every can. Built D2C storefront, brand site, and launch comms.",
    stack: ["Shopify", "React", "Figma"],
    role: "Design + Web",
    year: 2024,
    accent: "#ff5f56",
    location: "India",
    cover: { src: "/assets/covers/drizzl.svg", alt: "Drizzl", w: 1200, h: 1500 },
    scene: { id: "work", props: { hue: 0 } },
  },
  {
    slug: "sattva-group",
    title: "Sattva Group",
    url: "https://sattvagroup.com/",
    summary:
      "One of India's leading real estate developers — residential, commercial, co-living, IT parks.",
    description:
      "Sattva Group is one of India's leading real estate developers, headquartered in Bengaluru and founded in 1993, with a diverse portfolio of premium residential, commercial, co-living, and IT park projects across seven cities. Worked on digital surfaces and project microsites.",
    stack: ["TypeScript", "Tailwind"],
    role: "Frontend",
    year: 2023,
    accent: "#1f6f6f",
    location: "Bengaluru, India",
    cover: {
      src: "/assets/covers/sattva.svg",
      alt: "Sattva Group",
      w: 1200,
      h: 1500,
    },
    scene: { id: "work", props: { hue: 180 } },
  },
  {
    slug: "talent-grid",
    title: "Talent Grid",
    url: "https://talentgridnow.com/",
    summary:
      "Verified ad-film talent platform — 69,000+ creatives, 1,000+ production houses.",
    description:
      "Talent Grid is India's verified ad film talent platform connecting 69,000+ creative professionals such as directors, DoPs, and makeup artists with over 1,000 production houses, simplifying film production through trusted collaborations.",
    stack: ["TypeScript", "MongoDB", "Tailwind"],
    role: "Full-stack",
    year: 2024,
    accent: "#a06bff",
    location: "India",
    cover: {
      src: "/assets/covers/talent-grid.svg",
      alt: "Talent Grid",
      w: 1200,
      h: 1500,
    },
    scene: { id: "work", props: { hue: 270 } },
  },
  {
    slug: "the-coconut-people",
    title: "The Coconut People",
    url: "https://thecoconutpeople.in/",
    summary:
      "Organic, plastic-free lifestyle brand — coconut oil, sugar, and skincare.",
    description:
      "The Coconut People is an Indian organic, plastic-free lifestyle brand offering cold-pressed virgin coconut oil, coconut sugar, and coconut-based skincare essentials, blending pure coconut goodness with sustainable, toxin-free practices.",
    stack: ["Shopify", "Figma"],
    role: "Brand + Storefront",
    year: 2023,
    accent: "#9bbd6b",
    location: "India",
    cover: {
      src: "/assets/covers/coconut-people.svg",
      alt: "The Coconut People",
      w: 1200,
      h: 1500,
    },
    scene: { id: "work", props: { hue: 90 } },
  },
];
