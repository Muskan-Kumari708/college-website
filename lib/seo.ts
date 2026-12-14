import type { Metadata } from "next";

export const SITE_CONFIG = {
  name: "Maharani Punam Sahi B.Ed College",
  shortName: "MPS B.Ed College",
  url: "http://localhost:3000", 
  ogImage: "/hero-1.jpg",
  phone: "+91 9771438180",
  email: "mpsbed@gmail.com",
  address: {
    street: "Ratanchak, Hathwa",
    city: "Gopalganj",
    state: "Bihar",
    country: "IN",
  },
};

export const PAGE_SEO = {
  home: {
    title: "Maharani Punam Sahi B.Ed College | Hathwa, Gopalganj, Bihar",
    description:
      "Official website of Maharani Punam Sahi B.Ed College (MPS B.Ed College), Hathwa, Gopalganj, Bihar. Quality teacher training programmes established by DERF (CT).",
    path: "/",
  },
  about: {
    title: "About Us",
    description:
      "Learn about Maharani Punam Sahi B.Ed College, established by DERF (CT) under the guidance of the Hathwa Raj family in Gopalganj, Bihar.",
    path: "/about-us",
  },
  infrastructure: {
    title: "Infrastructure & Facilities",
    description:
      "Explore modern classrooms, library, laboratories, and campus infrastructure at MPS B.Ed College, Hathwa, Bihar.",
    path: "/infrastructure",
  },
  missionVision: {
    title: "Mission & Vision",
    description:
      "Discover the mission, vision, and educational objectives of Maharani Punam Sahi B.Ed College for holistic teacher development.",
    path: "/mission-vision",
  },
  principal: {
    title: "Principal's Message",
    description:
      "Read the message from the Principal of Maharani Punam Sahi B.Ed College regarding academic excellence and teacher education.",
    path: "/principal",
  },
  chairperson: {
    title: "Chairperson's Message",
    description:
      "Read the message from Chairperson Her Highness Maharani Sahiba Smt. Punam Sahi on shaping MPS B.Ed College as an ideal center for learning.",
    path: "/chairperson",
  },
  course: {
    title: "B.Ed Course & Curriculum",
    description:
      "Complete details about the B.Ed programme, intake, timings, attendance, dress code, and academic calendar at MPS B.Ed College.",
    path: "/course",
  },
  feeStructure: {
    title: "Fee Structure",
    description:
      "View the official B.Ed course fee structure and payment guidelines for Maharani Punam Sahi B.Ed College.",
    path: "/fee-structure",
  },
  staff: {
    title: "Staff & Faculty",
    description:
      "Meet the qualified academic, administrative, and technical faculty members of MPS B.Ed College, Hathwa, Gopalganj.",
    path: "/staff",
  },
  applyJob: {
    title: "Apply for Job / Faculty Recruitment",
    description:
      "Submit your online application for teaching and non-teaching positions at Maharani Punam Sahi B.Ed College.",
    path: "/apply-job",
  },
  gallery: {
    title: "Photo Gallery",
    description:
      "View campus events, academic programmes, and memorable moments at Maharani Punam Sahi B.Ed College.",
    path: "/gallery",
  },
  contact: {
    title: "Contact Us",
    description:
      "Get in touch with MPS B.Ed College, Ratanchak, Hathwa, Gopalganj, Bihar. Call +91 9771438180 or email mpsbed@gmail.com.",
    path: "/contact",
  },
} as const;

export type PageKey = keyof typeof PAGE_SEO;

export function generatePageMetadata(key: PageKey): Metadata {
  const page = PAGE_SEO[key];
  const url = `${SITE_CONFIG.url}${page.path}`;

  return {
    title: key === "home" ? { absolute: page.title } : page.title,
    description: page.description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title:
        key === "home" ? page.title : `${page.title} | ${SITE_CONFIG.shortName}`,
      description: page.description,
      url,
      siteName: SITE_CONFIG.name,
      type: "website",
      images: [
        {
          url: SITE_CONFIG.ogImage,
          width: 1200,
          height: 630,
          alt: SITE_CONFIG.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title:
        key === "home" ? page.title : `${page.title} | ${SITE_CONFIG.shortName}`,
      description: page.description,
      images: [SITE_CONFIG.ogImage],
    },
  };
}