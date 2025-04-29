type Project = {
  id: string;
  slug: string;
  title: string;
  description: string;
  tags: string[];
  image: string;
  aspectRatio: string;
  link?: {
    text: string;
    url: string;
  };
  year: number;
};

export const heroProjects: Project[] = [
  {
    title: "Graphic Editor UI",
    slug: "graphic-editor-ui",
    id: "graphic-editor-ui",
    description:
      "One of the most notable achievements of our team at VW was the development of a graphic editor for Stable Diffusion. I took ownership of the front-end development, while my colleague took care of the design and back-end development. In this small team we were able to secure foundng over two year, it was a great project and I have learn a lot about a complexity of modern editor tools",
    tags: ["Stable Diffusion", "Svelte", "AWS"],
    aspectRatio: "16/9",
    image:
      "https://res.cloudinary.com/dhxmg9p4i/image/upload/v1737638130/loners/editor.jpg",
    year: 2024,
  },
  {
    id: "stimme-studio",
    slug: "stimme-studio",
    title: "Stimme.studio",
    description:
      "This project originated as my bachelor's thesis at the Technical University in Brno — a text editor for the Azure Voice model. My thesis focused on product development and the integration of multiple tools, such as Microsoft Azure and Stripe. It was my first step toward real-world product development.",
    tags: ["Microsoft Azure", "Svelte", "Stripe", "Next.js"],
    aspectRatio: "16/9",
    image:
      "https://res.cloudinary.com/dhxmg9p4i/image/upload/v1741167305/loners/y1fkpslirsrqcentzayx.jpg",
    link: {
      text: "View landing page",
      url: "https://stimme.studio",
    },
    year: 2024,
  },
  {
    id: "navigation-assistant",
    slug: "navigation-assistant",
    title: "Navigation Assistant",
    description:
      "At FCE, I was part of a team specializing in voice assistants. We developed numerous prototypes that combined new AI capabilities with the car interface. Our prototypes helped implement new technologies in the production of Volkswagen cars.",
    tags: ["Mapbox", "LLMs", "Llama", "Svelte"],
    aspectRatio: "16/9",
    image:
      "https://res.cloudinary.com/dhxmg9p4i/image/upload/v1737638130/loners/mapbox-2.jpg",
    year: 2024,
  },
];

export const projects: Project[] = [
  {
    id: "stripe-pay-gate",
    slug: "stripe-pay-gate",
    title: "Stripe Pay Gate",
    description: "Description of Project 1",
    tags: ["Ethereum", "NFT"],
    aspectRatio: "16/19",
    image:
      "https://res.cloudinary.com/ddxkqgemr/image/upload/v1744883870/stripe-a_wtk64r.png",
    year: 2023,
  },
  {
    id: "stimme-editor",
    slug: "stimme-editor",
    title: "Stimme Editor",
    description:
      "This project originated as my bachelor's thesis at the Technical University in Brno — a text editor for the Azure Voice model. My thesis focused on product development and the integration of multiple tools, such as Microsoft Azure and Stripe. It was my first step toward real-world product development.",
    tags: ["Microsoft Azure", "Svelte", "Stripe", "Next.js"],
    aspectRatio: "16/9",
    image:
      "https://res.cloudinary.com/ddxkqgemr/image/upload/v1744976234/editor_ntci9s.png",
    link: {
      text: "View landing page",
      url: "https://stimme.studio",
    },
    year: 2024,
  },
  {
    id: "voice-assistant-ui",
    slug: "voice-assistant-ui",
    title: "Voice Assistant",
    description:
      "This project originated as my bachelor's thesis at the Technical University in Brno — a text editor for the Azure Voice model. My thesis focused on product development and the integration of multiple tools, such as Microsoft Azure and Stripe. It was my first step toward real-world product development.",
    tags: ["Microsoft Azure", "Svelte", "Stripe", "Next.js"],
    aspectRatio: "16/9",
    image:
      "https://res.cloudinary.com/ddxkqgemr/image/upload/v1744980283/screenshot-b_c4wniv.png",
    link: {
      text: "View landing page",
      url: "https://stimme.studio",
    },
    year: 2024,
  },
  {
    id: "financial-control-system",
    slug: "financial-control-system",
    title: "Financial Control System",
    description:
      "I implemented a clean and user-friendly two-step checkout process powered by Stripe. The flow consists of email verification followed by Stripe's secure checkout page, creating a seamless payment experience without unnecessary complexity.",
    tags: ["Stripe", "Next.js", "Authentication"],
    aspectRatio: "16/9",
    image:
      "https://res.cloudinary.com/ddxkqgemr/image/upload/v1744974450/transakce_gu7ytu.jpg",
    link: {
      text: "Read case study",
      url: "/blog/stripe",
    },
    year: 2022,
  },
  {
    id: "portfolio-for-m-p-architects",
    slug: "portfolio-for-m-p-architects",
    title: "M&P Architects",
    description: "Description of Project 1",
    tags: ["Tag1", "Tag2", "Tag3"],
    aspectRatio: "16/9",
    image:
      "https://res.cloudinary.com/ddxkqgemr/image/upload/v1744983783/architects-a_i00uxx.png",
    link: {
      text: "View project",
      url: "https://example.com/project1",
    },
    year: 2020,
  },
  {
    id: "cms-for-m-p-architects",
    slug: "cms-for-m-p-architects",
    title: "CMS for M&P Architects",
    description: "Description of Project 1",
    tags: ["Tag1", "Tag2", "Tag3"],
    aspectRatio: "16/9",
    image:
      "https://res.cloudinary.com/ddxkqgemr/image/upload/v1744983581/architectscms_vd9gpf.png",
    link: {
      text: "View project",
      url: "https://example.com/project1",
    },
    year: 2020,
  },
  {
    id: "generative-art",
    slug: "generative-art",
    title: "Generative Art A",
    description: "Description of Project 1",
    tags: ["Ethereum", "NFT"],
    aspectRatio: "1/1",
    image:
      "https://res.cloudinary.com/dhxmg9p4i/image/upload/v1744796596/loners/FLghjQPWUAYuq8t.jpg",
    year: 2022,
  },
  {
    id: "generative-art-b",
    slug: "generative-art-b",
    title: "Generative Art B",
    description: "Description of Project 1",
    tags: ["Ethereum", "NFT"],
    aspectRatio: "1/1",
    image:
      "https://res.cloudinary.com/dhxmg9p4i/image/upload/v1744796595/loners/FKwyluZXEAMVEZo.jpg",
    year: 2022,
  },
  {
    id: "generative-art-d",
    slug: "generative-art-d",
    title: "Generative Art C",
    description: "Description of Project 1",
    tags: ["Ethereum", "NFT"],
    aspectRatio: "1/1",
    image:
      "https://res.cloudinary.com/dhxmg9p4i/image/upload/v1744877190/loners/Screenshot_2025-04-16_at_11.47.13.png",
    year: 2022,
  },
  {
    id: "work-for-czech-prosecutor-institute",
    slug: "work-for-czech-prosecutor-institute",
    title: "Work for Czech Prosecutor institute",
    description: "Description of Project 1",
    tags: ["Tag1", "Tag2", "Tag3"],
    aspectRatio: "16/9",
    image:
      "https://res.cloudinary.com/dhxmg9p4i/image/upload/v1580811706/loners/Screenshot_2019-12-04_12.03.20_m2t8zs.jpg",
    year: 2018,
  },
  {
    id: "jakub-ra-photography",
    slug: "jakub-ra-photography",
    title: "Jakub Ra Photography",
    description: "Description of Project 1",
    tags: ["Tag1", "Tag2", "Tag3"],
    aspectRatio: "16/9",
    image:
      "https://res.cloudinary.com/dhxmg9p4i/image/upload/v1575835865/loners/jakub-thumb_ilh5m6.jpg",
    year: 2017,
  },
];

export const allProjects: Project[] = [...heroProjects, ...projects];
