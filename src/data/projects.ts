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
      "One of our most significant achievements at VW was developing a graphic editor for Stable Diffusion. I was responsible for the front-end development, while my colleague handled the design and back-end. Despite being a small team, we managed to secure funding over two years. It was a fantastic project, and I learned a lot about the complexity of modern editor tools.",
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
    description:
      "Development of a simple checkout flow, users log in with a magic email link, then pay via Stripe Checkout using Apple Pay or card—no subscriptions, no long forms, smooth and quick experience.",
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
      "Stimme editor is built with React and follows modern principles of modular UI architecture. Its core is an enhanced text editor, purpose-built for generating voice outputs. Users can write and edit text while selecting from a list of available Azure voices and voice styles. Each voice offers distinct tones and accents, making the editor ideal for prototyping voice content, audiobooks, or interactive applications.",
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
      "SEM is a concept of an intelligent travel companion designed to interact naturally with the driver. As a prototype developer, I was part of a cross-functional team responsible for integrating an AI assistant into a concept car, showcased at Future Mobility Days. The project explored how conversational AI can enhance the in-car experience, enabling intuitive voice interactions. We leveraged multiple AI models—including speech recognition, natural language understanding, and voice synthesis—to build a functional, real-time speech assistant prototype tailored for automotive use.",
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
      "As a student, I had the opportunity to work on an internal application for the Czech Financial Police. The project focused on developing software for monitoring and controlling financial transactions. I was responsible for designing and prototyping the user interface, with a focus on transaction mapping, data clarity, and usability for investigative workflows. The tool aimed to support analysts in identifying suspicious patterns and improving the efficiency of financial oversight.",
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
    description:
      "As a freelance designer and developer, I created a digital portfolio for the architecture studio MP arch. The website highlights the studio’s work through a clean, minimalist layout that emphasizes high-quality photography and thoughtful visual hierarchy. My role included both UI/UX design and front-end development, ensuring the portfolio effectively communicated the studio’s aesthetic and project approach.",
    tags: ["React", "Next.js", "Tina.io"],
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
    description:
      "M&P Architects used Tina.io CMS, enabling the team to easily update projects and maintain the portfolio without technical support",
    tags: ["Web Development", "React", "Next.js", "Tina.io"],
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
    description:
      "Creating generative art with code is always enjoyable—and it's also a great way to practice clean coding habits and creative problem-solving.",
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
    description:
      "Creating generative art with code is always enjoyable—and it's also a great way to practice clean coding habits and creative problem-solving.",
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
    description:
      "Creating generative art with code is always enjoyable—and it's also a great way to practice clean coding habits and creative problem-solving.",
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
    description:
      "During my studies, I won a competition that led to my role as the identity and web designer for the Czech Prosecutor's Institute. I continued to collaborate with the institute throughout my academic years.",
    tags: ["System Design", "Web Development"],
    aspectRatio: "16/9",
    image:
      "https://res.cloudinary.com/dhxmg9p4i/image/upload/v1580811706/loners/Screenshot_2019-12-04_12.03.20_m2t8zs.jpg",
    year: 2018,
  },
  // {
  //   id: "jakub-ra-photography",
  //   slug: "jakub-ra-photography",
  //   title: "Jakub Ra Photography",
  //   description: "Description of Project 1",
  //   tags: ["Tag1", "Tag2", "Tag3"],
  //   aspectRatio: "16/9",
  //   image:
  //     "https://res.cloudinary.com/dhxmg9p4i/image/upload/v1575835865/loners/jakub-thumb_ilh5m6.jpg",
  //   year: 2017,
  // },
];

export const allProjects: Project[] = [...heroProjects, ...projects];
