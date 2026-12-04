import type { StaticImageData } from "next/image";

import bahjatFeedback from "@/assets/images/bahjat.png";
import aahhmFeedback from "@/assets/images/aahhm.png";
import sbFeedback from "@/assets/images/sb.jpg";
import crtFeedback from "@/assets/images/crt.png";
import eramFeedback from "@/assets/images/eram.png";
import chahdFeedback from "@/assets/images/chahd.png";

import labdis from "@/assets/images/projects/labdis-1.png";
import marjooram from "@/assets/images/projects/marjooram-01.png";
import coahcoussema from "@/assets/images/projects/coachoussema-1.png";
import bint from "@/assets/images/projects/bint-aleiz-1.png";
import restauApp from "@/assets/images/projects/restauapp-1.png";
import bahjat from "@/assets/images/projects/bahjat-1.png";
import fsa from "@/assets/images/projects/fsa-1.png";
import eramtecno from "@/assets/images/projects/eramtecno-1.png";
import royal from "@/assets/images/projects/royal-flame-1.png";
import airtech from "@/assets/images/projects/airtech-2.png";
import coding from "@/assets/images/projects/codingart-1.png";

import adidas from "@/assets/images/designs/Adidas.jpg";
import femalePortrait from "@/assets/images/designs/female-portrait.png";
import airJordan1 from "@/assets/images/designs/Air Jordan 1.jpg";
import action from "@/assets/images/designs/action.gif";
import media from "@/assets/images/designs/media.gif";
import sb from "@/assets/images/designs/sb.gif";
import formation from "@/assets/images/designs/formation.gif";
import airJordan4 from "@/assets/images/designs/Air Jordan 4.jpg";
import astronaut from "@/assets/images/designs/Astronaut.jpg";
import batman from "@/assets/images/designs/Batman.jpg";
import burger from "@/assets/images/designs/Burger.jpg";
import captainAmerica from "@/assets/images/designs/Captain America.jpg";
import cavelle from "@/assets/images/designs/cavelle.gif";
import chahdAbaya from "@/assets/images/designs/abaya3.gif";
import chahd from "@/assets/images/designs/Chahd.jpg";
import cocaCola from "@/assets/images/designs/Coca Cola.jpg";
import converse2 from "@/assets/images/designs/Converse 2.jpg";
import converse from "@/assets/images/designs/Converse.jpg";
import curlyHeadBoy from "@/assets/images/designs/Curly head boy.jpg";
import cuteCar from "@/assets/images/designs/Cute car.jpg";
import dodgeChallenger from "@/assets/images/designs/Dodge Challenger.jpg";
import flowers from "@/assets/images/designs/Flowers.jpg";
import lambo from "@/assets/images/designs/Lambo.jpg";
import libronJames from "@/assets/images/designs/Libron James.jpg";
import lilRobot from "@/assets/images/designs/LilRobot.jpg";
import lowDunk from "@/assets/images/designs/Low Dunk.jpg";
import meltnIce from "@/assets/images/designs/melt.png";
import mercedesGClass from "@/assets/images/designs/Mercedes G Class.jpg";
import moonKnight from "@/assets/images/designs/MoonKnight.jpg";
import motorcycle from "@/assets/images/designs/Motorcycle.jpg";
import mustang from "@/assets/images/designs/Mustang.jpg";
import newBalance from "@/assets/images/designs/New Balance.jpg";
import nikeBlazer from "@/assets/images/designs/Nike Blazer.jpg";
import panda from "@/assets/images/designs/Panda.jpg";
import papillon from "@/assets/images/designs/Papillon.jpg";
import porsche from "@/assets/images/designs/Porsche.jpg";
import ps4Controller from "@/assets/images/designs/PS4 Controller.jpg";
import ps5Controller from "@/assets/images/designs/PS5 Controller.jpg";
import royaleFlame from "@/assets/images/designs/flame.gif";
import spiderMan from "@/assets/images/designs/Spider Man.jpg";
import stanSmith from "@/assets/images/designs/Stan Smith.jpg";
import superman from "@/assets/images/designs/Super Man.jpg";
import poster from "@/assets/images/designs/blood.png";
import thor from "@/assets/images/designs/Thor.jpg";
import toyotaSupra from "@/assets/images/designs/Toyota Supra.jpg";
import xboxController from "@/assets/images/designs/Xbox Controller.jpg";
import toilette from "@/assets/images/designs/toilette.png";
import workshop from "@/assets/images/designs/workshop.png";
import rules from "@/assets/images/designs/rules.png";
import kitchen from "@/assets/images/designs/kitchen.png";
import bag from "@/assets/images/designs/bag.png";
import amen2 from "@/assets/images/designs/amen.gif";

type DesignTag = {
  name: string;
  color: string;
};

export type Feedback = {
  id: number;
  image: StaticImageData;
  title: string;
  subtitle: string;
  comment: string;
};

export type Design = {
  name: string;
  type: string;
  image: StaticImageData;
  tags: DesignTag[];
  source_code_link: string;
  description: string;
};

type ProjectTag = {
  name: string;
  color: string;
};

export type Project = {
  name: string;
  description: string;
  tags: ProjectTag[];
  image: StaticImageData;
  type?: string;
  githubLink?: string;
  liveLink?: string;
};

export type TimelineItem = {
  id: number;
  category: "education" | "experience";
  year: string;
  title: string;
  desc: string[];
};

export const timelineData: TimelineItem[] = [
  {
    id: 1,
    category: "education",
    year: "2021 - 2024",
    title: "Bachelor's Degree in Computer Technology",
    desc: [
      "Specialized in multimedia and web development with a focus on modern web technologies, gaining hands-on experience in designing and developing dynamic web solutions.",
    ],
  },
  {
    id: 2,
    category: "education",
    year: "2017 - 2021",
    title: "High School Diploma in Technical Sciences",
    desc: [
      "Built a solid foundation in computer science and technical disciplines, fostering analytical and problem-solving skills.",
    ],
  },
  {
    id: 4,
    category: "experience",
    year: "Sep 2024 - Present",
    title: "Freelancer",
    desc: [
      "Designed visually appealing and impactful posters for the A.A.H.H.M Center Workshop Event.",
      "Designed the logo and visual identity for SansBac, a high-end fragrance brand.",
      "Developed a modern, user-friendly website for Bahjat Al Khawir United, an Omani construction company.",
      "Developed a website for Air Tech Services, an Omani central air conditioning services company.",
    ],
  },
  {
    id: 5,
    category: "experience",
    year: "Feb 2024 - May 2024",
    title: "Intern - All Tech Company",
    desc: [
      "Designed and developed an order-taking application for restaurants using Ionic, Angular, Microsoft SQL Server and .NET.",
    ],
  },
  {
    id: 6,
    category: "experience",
    year: "Jan 2024 - Feb 2024",
    title: "Intern - Khomsa Media",
    desc: [
      "Created an e-commerce website for Eram Tecno, an Omani company specializing in home appliances and air conditioning, using WordPress.",
    ],
  },
  {
    id: 7,
    category: "experience",
    year: "Jan 2023 - Feb 2023",
    title: "Intern - Poulina Group Holding",
    desc: [
      "Developed a web application for managing employee training within the company.",
    ],
  },
  {
    id: 8,
    category: "experience",
    year: "Jan 2023 - Feb 2023",
    title: "Intern - Visteon Bir Elbey",
    desc: [
      "Configured access points and switches.",
      "Participated in server configuration under supervision.",
    ],
  },
];

export const feedbacks: Feedback[] = [
  {
    id: 1,
    image: bahjatFeedback,
    title: "Abdullah Al Malki",
    subtitle: "CEO of Bahjat Al Khawir United",
    comment:
      "Overall, very pleased with Amen and his friendliness with us. He did everything we asked in a timely manner and maintained a professional yet approachable attitude throughout. I will definitely be recommending him to other companies. Thanks for such good work and dedication to excellence.",
  },
  {
    id: 2,
    image: aahhmFeedback,
    title: "Youssef Hamou",
    subtitle: "A.A.H.H.M Center Manager",
    comment:
      "Amen's creativity and attention to detail truly stood out during the design of our workshop posters and badges. The designs were not only visually stunning but also effectively conveyed the theme of our event. We appreciate his professionalism and dedication!",
  },
  {
    id: 3,
    image: sbFeedback,
    title: "Oussama Boufaied",
    subtitle: "SB Brand Founder",
    comment:
      "Amen is a highly creative designer with strong visual storytelling skills. Their innovative approach demonstrates a clear passion for design and an ability to think outside the box. With a focus on aligning designs to project goals, their talent will undoubtedly shine in future endeavors.",
  },
  {
    id: 4,
    image: crtFeedback,
    title: "Wissal Chammakhi",
    subtitle: "President of the Red Crescent Club, ISSTE",
    comment:
      "Amen’s designs for our logos and posters were outstanding. His work beautifully reflected our mission and values while maintaining a professional and creative touch. We are grateful for their hard work and dedication to our cause. Highly recommended!",
  },
  {
    id: 5,
    image: eramFeedback,
    title: "Mahmoud Al Maawali",
    subtitle: "Chief Executive Officer at Eram Tecno",
    comment:
      "Amen developed an e-commerce website for us that was both functional and visually appealing. His expertise in development brought our vision to life, and the website has been a great success. We couldn't be happier with the results and we highly recommend his services.",
  },
  {
    id: 6,
    image: chahdFeedback,
    title: "Chahd Soussi",
    subtitle: "Founder of Chahd Abaya",
    comment:
      "Working with Amen on our logo design was an absolute pleasure. He captured the essence of our brand with a clean, elegant, and modern logo that perfectly represents Chahd Abaya. The process was smooth, and his creativity exceeded our expectations.",
  },
];

export const mProjects: Project[] = [
  {
    name: "Bint Alaiz website",
    description:
      "A modern e-commerce website for Bint Alaeiz, an Omani cosmetics brand specializing in beauty, skincare, and cosmetic products. Designed to deliver a seamless shopping experience through an elegant, responsive interface and intuitive product navigation.",
    tags: [
      {
        name: "wordpress",
        color: "#AC2B61",
      },
      {
        name: "woocommerce",
        color: "#1D9275",
      },
      {
        name: "php",
        color: "#43A7EC",
      },
    ],
    image: bint,
    liveLink: "https://antiquewhite-crane-629327.hostingersite.com/",
  },
  {
    name: "Marjooram Website",
    description:
      "An e-commerce website for a Qatari FMCG retailer offering groceries, beverages, personal care, household essentials, and pet supplies through a convenient online shopping experience.",
    tags: [
      {
        name: "wordpress",
        color: "#AC2B61",
      },
      {
        name: "wooommerce",
        color: "#1D9275",
      },
      {
        name: "elementor",
        color: "#43A7EC",
      },
    ],
    image: marjooram,
    liveLink: "https://Marjooram.com/",
  },
  {
    name: "Oussama Haddaji Portfolio",
    description:
      "A professional portfolio website for football coach Oussama Haddaji, showcasing his experience, qualifications, youth development work, physical preparation, and coaching approach.",
    tags: [
      {
        name: "reactjs",
        color: "#AC2B61",
      },
      {
        name: "tailwindcss",
        color: "#1D9275",
      },
      {
        name: "portfolio",
        color: "#43A7EC",
      },
    ],
    image: coahcoussema,
    liveLink: "https://osamacoach.site/",
  },
  {
    name: "LABDIS Website",
    description:
      "A corporate website for a French wholesale and import-export company supplying authentic international food products to professionals, wholesalers, distributors, and retailers.",
    tags: [
      {
        name: "wordpress",
        color: "#AC2B61",
      },
      {
        name: "elementor",
        color: "#1D9275",
      },
      {
        name: "corporate",
        color: "#43A7EC",
      },
    ],
    image: labdis,
    liveLink: "https://labdis.fr/",
  },
  {
    name: "Future Skills Academy Website",
    description:
      "A website showcases the profile of Future Skills Academy, a training institute focused on future-ready skills, highlighting their programs.",
    tags: [
      {
        name: "wordpress",
        color: "#AC2B61",
      },
      {
        name: "elementor",
        color: "#1D9275",
      },
      {
        name: "academy",
        color: "#43A7EC",
      },
    ],
    image: fsa,
    liveLink: "https://wordpress-724434-5912148.cloudwaysapps.com/",
  },
  {
    name: "AirTech Oman Website",
    description:
      "A website showcases the portfolio of Air Tech Oman, an Omani central air conditioning services company, highlighting their completed projects and services.",
    tags: [
      {
        name: "wordpress",
        color: "#AC2B61",
      },
      {
        name: "elementor",
        color: "#1D9275",
      },
      {
        name: "air conditioning",
        color: "#43A7EC",
      },
    ],
    image: airtech,
    liveLink: "https://airtech-oman.com/",
  },
  {
    name: "Bahjat Al Khawir Website",
    description:
      "A WordPress-based website showcases the portfolio of Bahjat Al Khawir, an Omani construction company, featuring their range of completed projects and services.",
    tags: [
      {
        name: "wordpress",
        color: "#AC2B61",
      },
      {
        name: "elementor",
        color: "#1D9275",
      },
      {
        name: "construction",
        color: "#43A7EC",
      },
    ],
    image: bahjat,
    liveLink: "https://bahjatalkhawir.com/",
  },
  {
    name: "Royal Flame Landing Page",
    type: "Personal Project",
    description:
      "A restaurant landing page that features an elegant design for browsing menus & booking tables. It incorporates 3D models to enhance the user experience.",
    tags: [
      {
        name: "reactjs",
        color: "#AC2B61",
      },
      {
        name: "three.js",
        color: "#1D9275",
      },
      {
        name: "tailwindcss",
        color: "#43A7EC",
      },
    ],
    image: royal,
    liveLink: "https://royal-flame.vercel.app/",
    githubLink: "https://github.com/AmenZemzem68/royal-flame-restaurant",
  },
  {
    name: "Restaurant Application",
    description:
      "A cross-platform app for booking tables and placing orders, providing a convenient and efficient solution for effectively managing restaurant operations.",
    tags: [
      {
        name: "ionic",
        color: "#AC2B61",
      },
      {
        name: "sql",
        color: "#1D9275",
      },
      {
        name: ".net",
        color: "#43A7EC",
      },
    ],
    image: restauApp,
    githubLink: "https://github.com/AmenZemzem68/zemzem-amen-l3mdw-2024",
  },
  {
    name: "Eram Tecno Website",
    description:
      "A WordPress-based website showcasing a wide range of home appliances for easy browsing and purchase, along with the company's services and completed projects.",
    tags: [
      {
        name: "wordpress",
        color: "#AC2B61",
      },
      {
        name: "e-commerce",
        color: "#1D9275",
      },
      {
        name: "elementor",
        color: "#43A7EC",
      },
    ],
    image: eramtecno,
    liveLink: "https://eramtecno.com/",
  },
  {
    name: "Training Management App",
    type: "Personal Project",
    description:
      "A comprehensive & simple web application developed to manage training programs for company personnel, streamlining scheduling & reporting.",
    tags: [
      {
        name: "php",
        color: "#AC2B61",
      },
      {
        name: "bootstrap",
        color: "#1D9275",
      },
      {
        name: "html",
        color: "#43A7EC",
      },
    ],
    image: coding,
    githubLink: "https://github.com/AmenZemzem68/training-management-app",
  },
];
export const mDesigns = [
  {
    name: "Adidas",
    type: "Product Designs",
    image: adidas,
    tags: [
      {
        name: "sport",
        color: "#AC2B61",
      },
      {
        name: "casual",
        color: "#1D9275",
      },
      {
        name: "vector",
        color: "#43A7EC",
      },
    ],
    source_code_link:
      "https://www.behance.net/gallery/214750759/Adidas-Shoe-Flat-Vector-Illustration",
    description:
      "A vector design inspired by Adidas sportswear and casual fashion.",
  },
  {
    name: "Air Jordan 1",
    type: "Product Designs",
    image: airJordan1,
    tags: [
      {
        name: "sport",
        color: "#AC2B61",
      },
      {
        name: "basketball",
        color: "#1D9275",
      },
      {
        name: "vector",
        color: "#43A7EC",
      },
    ],
    source_code_link:
      "https://www.behance.net/gallery/214749959/Air-Jordan-1-Vector-Illustration",
    description:
      "A vector illustration featuring the iconic Air Jordan 1 sneaker.",
  },
  {
    name: "Air Jordan 4",
    type: "Product Designs",
    image: airJordan4,
    tags: [
      {
        name: "sport",
        color: "#AC2B61",
      },
      {
        name: "basketball",
        color: "#1D9275",
      },
      {
        name: "vector",
        color: "#43A7EC",
      },
    ],
    source_code_link:
      "https://www.behance.net/gallery/214788659/Air-Jordan-4-Flat-Vector-Illustration",
    description: "A vector design of the popular Air Jordan 4 basketball shoe.",
  },
  {
    name: "Astronaut",
    type: "Creative Illustrations",
    image: astronaut,
    tags: [
      {
        name: "space",
        color: "#AC2B61",
      },
      {
        name: "adventure",
        color: "#1D9275",
      },
      {
        name: "vector",
        color: "#43A7EC",
      },
    ],
    source_code_link:
      "https://www.behance.net/gallery/214788795/Astronaut-Flat-Vector-Illustration",
    description:
      "A flat vector illustration of a cute astronaut, floating among stars, with clean lines and a whimsical touch.",
  },
  {
    name: "Batman",
    type: "Character Designs",
    image: batman,
    tags: [
      {
        name: "super heroes",
        color: "#AC2B61",
      },
      {
        name: "dc comics",
        color: "#1D9275",
      },
      {
        name: "vector",
        color: "#43A7EC",
      },
    ],
    source_code_link:
      "https://www.behance.net/gallery/214788481/Batman-Flat-Vector-Illustration",
    description:
      "A flat vector illustration of the iconic DC Comics superhero, Batman, featuring a dark aesthetic.",
  },
  {
    name: "Burger",
    type: "Product Designs",
    image: burger,
    tags: [
      {
        name: "fast food",
        color: "#AC2B61",
      },
      {
        name: "delicious",
        color: "#1D9275",
      },
      {
        name: "vector",
        color: "#43A7EC",
      },
    ],
    source_code_link:
      "https://www.behance.net/gallery/214788991/Burger-Flat-Vector-Illustration",
    description: "A vector design showcasing a delicious burger.",
  },
  {
    name: "Blood Donation poster",
    type: "Posters",
    image: poster,
    tags: [
      {
        name: "red crescent",
        color: "#AC2B61",
      },
      {
        name: "poster",
        color: "#1D9275",
      },
      {
        name: "volunteer",
        color: "#43A7EC",
      },
    ],
    source_code_link:
      "https://www.behance.net/gallery/214751491/Red-Crescent-Club-ISSTE-Project",
    description:
      "A poster design promoting blood donation , made for red cresent club ISSTE.",
  },
  {
    name: "Captain America",
    type: "Character Designs",
    image: captainAmerica,
    tags: [
      {
        name: "super hero",
        color: "#AC2B61",
      },
      {
        name: "marvel",
        color: "#1D9275",
      },
      {
        name: "vector",
        color: "#43A7EC",
      },
    ],
    source_code_link:
      "https://www.behance.net/gallery/214788943/Captain-America-Flat-Vector-Illustration",
    description:
      "A flat vector illustration of Marvel's superhero, Captain America, featuring iconic shield elements.",
  },
  {
    name: "Cavelle Branding",
    type: "Branding",
    image: cavelle,
    tags: [
      {
        name: "interior",
        color: "#AC2B61",
      },
      {
        name: "design",
        color: "#1D9275",
      },
      {
        name: "vector",
        color: "#43A7EC",
      },
    ],
    source_code_link:
      "https://www.behance.net/gallery/215837569/Cavelle-Branding",
    description:
      "Branding design for Cavelle, a company specializing in interior design.",
  },
  {
    name: "Chahd Abaya Branding",
    type: "Branding",
    image: chahdAbaya,
    tags: [
      {
        name: "fashion",
        color: "#AC2B61",
      },
      {
        name: "abaya",
        color: "#1D9275",
      },
      {
        name: "vector",
        color: "#43A7EC",
      },
    ],
    source_code_link:
      "https://www.behance.net/gallery/214750987/Chahd-Abaya-Branding",
    description:
      "Branding design for Chahd Abaya, showcasing elegance in crafting and selling premium abayas.",
  },
  {
    name: "SB Branding",
    type: "Branding",
    image: sb,
    tags: [
      {
        name: "perfumes",
        color: "#AC2B61",
      },
      {
        name: "branding",
        color: "#1D9275",
      },
      {
        name: "logo",
        color: "#43A7EC",
      },
    ],
    source_code_link: "https://www.behance.net/gallery/216439031/SB-Branding",
    description:
      "Branding design for SB, a brand specializing in high-end perfumes & watches.",
  },
  {
    name: "Royale Flame",
    type: "Branding",
    image: royaleFlame,
    tags: [
      {
        name: "restaurant",
        color: "#AC2B61",
      },
      {
        name: "branding",
        color: "#1D9275",
      },
      {
        name: "vector",
        color: "#43A7EC",
      },
    ],
    description:
      "A bold and modern branding design for Royale Flame restaurant, capturing the essence of fine dining.",
    source_code_link:
      "https://www.behance.net/gallery/214751125/Royal-Flame-Branding",
  },
  {
    name: "Action Department Logo",
    type: "Branding",
    image: action,
    tags: [
      {
        name: "red cresent",
        color: "#AC2B61",
      },
      {
        name: "logo",
        color: "#1D9275",
      },
      {
        name: "valunteer",
        color: "#43A7EC",
      },
    ],
    source_code_link:
      "https://www.behance.net/gallery/214751491/Red-Crescent-Club-ISSTE-Project",
    description:
      "A clean logo design, created for the Action Department of the Red Crescent Club at ISSTE.",
  },
  {
    name: "My Personal Logo",
    type: "Branding",
    image: amen2,
    tags: [
      {
        name: "tech",
        color: "#AC2B61",
      },
      {
        name: "dev",
        color: "#1D9275",
      },
      {
        name: "vector",
        color: "#43A7EC",
      },
    ],
    source_code_link:
      "https://www.behance.net/gallery/215909889/My-Personal-Logo",
    description:
      "Branding design for me, highlighting creativity in web development and design.",
  },
  {
    name: "Hijab Girl Portrait",
    type: "Portrait Illustrations",
    image: chahd,
    tags: [
      {
        name: "character",
        color: "#AC2B61",
      },
      {
        name: "portrait",
        color: "#1D9275",
      },
      {
        name: "vector",
        color: "#43A7EC",
      },
    ],
    source_code_link:
      "https://www.behance.net/gallery/214788873/Chahd-Portrait",
    description:
      "A stylized character illustration, showcasing a unique portrait in vector form.",
  },
  {
    name: "Coca Cola",
    type: "Product Designs",
    image: cocaCola,
    tags: [
      {
        name: "beverage",
        color: "#AC2B61",
      },
      {
        name: "branding",
        color: "#1D9275",
      },
      {
        name: "vector",
        color: "#43A7EC",
      },
    ],
    source_code_link:
      "https://www.behance.net/gallery/214854135/Coca-Cola-Flat-Vector-Illustration",
    description: "A classic product design for the beverage brand.",
  },
  {
    name: "Converse 2",
    type: "Product Designs",
    image: converse2,
    tags: [
      {
        name: "casual",
        color: "#AC2B61",
      },
      {
        name: "sneakers",
        color: "#1D9275",
      },
      {
        name: "vector",
        color: "#43A7EC",
      },
    ],
    source_code_link:
      "https://www.behance.net/gallery/214788347/Converse-Motion-CX-Flat-Vector-Illustration",
    description: "A sleek sneaker design focusing on casual wear.",
  },
  {
    name: "Media Department Logo",
    type: "Branding",
    image: media,
    tags: [
      {
        name: "red cresent",
        color: "#AC2B61",
      },
      {
        name: "logo",
        color: "#1D9275",
      },
      {
        name: "valunteer",
        color: "#43A7EC",
      },
    ],
    source_code_link:
      "https://www.behance.net/gallery/214751491/Red-Crescent-Club-ISSTE-Project",
    description:
      "A clean logo design, created for the Media Department of the Red Crescent Club at ISSTE.",
  },
  {
    name: "Converse",
    type: "Product Designs",
    image: converse,
    tags: [
      {
        name: "classic",
        color: "#AC2B61",
      },
      {
        name: "sneakers",
        color: "#1D9275",
      },
      {
        name: "vector",
        color: "#43A7EC",
      },
    ],
    source_code_link:
      "https://www.behance.net/gallery/214853565/Converse-Flat-Vector-Illustration",
    description:
      "A timeless sneaker design highlighting a classic style that’s synonymous with casual fashion.",
  },
  {
    name: "Curly Head Boy",
    type: "Character Designs",
    image: curlyHeadBoy,
    tags: [
      {
        name: "character",
        color: "#AC2B61",
      },
      {
        name: "portrait",
        color: "#1D9275",
      },
      {
        name: "vector",
        color: "#43A7EC",
      },
    ],
    source_code_link:
      "https://www.behance.net/gallery/214852157/Cute-Boy-Flat-Vector-Illustration",
    description:
      "A charming character design featuring a portrait of a boy with curly hair, done in vector style.",
  },
  {
    name: "Formation Department Logo",
    type: "Branding",
    image: formation,
    tags: [
      {
        name: "red cresent",
        color: "#AC2B61",
      },
      {
        name: "logo",
        color: "#1D9275",
      },
      {
        name: "valunteer",
        color: "#43A7EC",
      },
    ],
    source_code_link:
      "https://www.behance.net/gallery/214751491/Red-Crescent-Club-ISSTE-Project",
    description:
      "A clean logo design, created for the Formation Department of the Red Crescent Club at ISSTE.",
  },
  {
    name: "Cute Car",
    type: "Automotive",
    image: cuteCar,
    tags: [
      {
        name: "vehicles",
        color: "#AC2B61",
      },
      {
        name: "cute",
        color: "#1D9275",
      },
      {
        name: "vector",
        color: "#43A7EC",
      },
    ],
    source_code_link:
      "https://www.behance.net/gallery/214852827/Cute-Car-Flat-Vector-Illustration",
    description:
      "A flat vector illustration of a car, featuring a cute design, enhanced with gentle shadows and highlights.",
  },
  {
    name: "Stylized Female Portrait",
    type: "Portrait Illustrations",
    image: femalePortrait,
    tags: [
      {
        name: "portrait",
        color: "#AC2B61",
      },
      {
        name: "character design",
        color: "#1D9275",
      },
      {
        name: "vector",
        color: "#43A7EC",
      },
    ],
    source_code_link:
      "https://www.behance.net/gallery/259485269/Stylized-Female-Portrait",
    description:
      "A stylized vector portrait featuring expressive facial details, bold outlines, elegant glasses, and carefully crafted shadows.",
  },
  {
    name: "Dodge Challenger",
    type: "Automotive",
    image: dodgeChallenger,
    tags: [
      {
        name: "muscle car",
        color: "#AC2B61",
      },
      {
        name: "speed",
        color: "#1D9275",
      },
      {
        name: "vector",
        color: "#43A7EC",
      },
    ],
    source_code_link:
      "https://www.behance.net/gallery/224018913/Dodge-Challenger-Flat-Vector-Illustration",
    description:
      "A flat vector illustration of the Dodge Challnger car, featuring shadows and highlights for depth.",
  },
  {
    name: "Flowers",
    type: "Creative Illustrations",
    image: flowers,
    tags: [
      {
        name: "nature",
        color: "#AC2B61",
      },
      {
        name: "beautiful",
        color: "#1D9275",
      },
      {
        name: "vector",
        color: "#43A7EC",
      },
    ],
    source_code_link:
      "https://www.behance.net/gallery/214854377/Flowers-Flat-Vector-Illustration",
    description:
      "A vibrant vector illustration of flowers, capturing the beauty of nature in vector style.",
  },
  {
    name: "Lamborghini",
    type: "Automotive",
    image: lambo,
    tags: [
      {
        name: "luxury",
        color: "#AC2B61",
      },
      {
        name: "speed",
        color: "#1D9275",
      },
      {
        name: "vector",
        color: "#43A7EC",
      },
    ],
    source_code_link:
      "https://www.behance.net/gallery/214749873/Lamborghini-Flat-Vector-Illustration",
    description:
      "A flat vector illustration of the Lamborghini car, featuring clean lines and minimalist details.",
  },
  {
    name: "LeBron James",
    type: "Character Designs",
    image: libronJames,
    tags: [
      {
        name: "basketball",
        color: "#AC2B61",
      },
      {
        name: "portrait",
        color: "#1D9275",
      },
      {
        name: "vector",
        color: "#43A7EC",
      },
    ],
    source_code_link:
      "https://www.behance.net/gallery/214788243/LeBron-James-Flat-Vector-Illustration",
    description:
      "A dynamic portrait of the basketball star, LeBron James, made in vector style.",
  },
  {
    name: "LilRobot",
    type: "Character Designs",
    image: lilRobot,
    tags: [
      {
        name: "robot",
        color: "#AC2B61",
      },
      {
        name: "futuristic",
        color: "#1D9275",
      },
      {
        name: "vector",
        color: "#43A7EC",
      },
    ],
    source_code_link:
      "https://www.behance.net/gallery/214852595/LilRobot-Flat-Vector-Illustration",
    description:
      "A futuristic robot design in vector style, showcasing innovation and technology.",
  },
  {
    name: "Low Dunk",
    type: "Product Designs",
    image: lowDunk,
    tags: [
      {
        name: "sport",
        color: "#AC2B61",
      },
      {
        name: "sneakers",
        color: "#1D9275",
      },
      {
        name: "vector",
        color: "#43A7EC",
      },
    ],
    source_code_link: "https://example.com/lowdunk",
    description:
      "A sporty sneaker design, ideal for performance and streetwear fashion.",
  },
  {
    name: "Melt'n'Ice Branding",
    type: "Branding",
    image: meltnIce,
    tags: [
      {
        name: "ice cream",
        color: "#AC2B61",
      },
      {
        name: "branding",
        color: "#1D9275",
      },
      {
        name: "vector",
        color: "#43A7EC",
      },
    ],
    source_code_link:
      "https://www.behance.net/gallery/214787753/MeltnIce-Branding",
    description:
      "A cool and refreshing branding design for an ice cream brand, combining fun and elegance.",
  },
  {
    name: "Mercedes G Class",
    type: "Automotive",
    image: mercedesGClass,
    tags: [
      {
        name: "luxury",
        color: "#AC2B61",
      },
      {
        name: "off-road",
        color: "#1D9275",
      },
      {
        name: "vector",
        color: "#43A7EC",
      },
    ],
    source_code_link:
      "https://www.behance.net/gallery/214788547/Mercedes-G-Class-Flat-Vector-Illustration",
    description:
      "A flat vector illustration of the Mercedes G-Class, complemented by shadows and highlights.",
  },
  {
    name: "MoonKnight",
    type: "Character Designs",
    image: moonKnight,
    tags: [
      {
        name: "superhero",
        color: "#AC2B61",
      },
      {
        name: "marvel",
        color: "#1D9275",
      },
      {
        name: "vector",
        color: "#43A7EC",
      },
    ],
    source_code_link:
      "https://www.behance.net/gallery/214788597/Moon-Knight-Flat-Vector-Illustration",
    description:
      "A dynamic vector illustartion of the heroic Marvel superhero, Moon Knight.",
  },
  {
    name: "Motorcycle",
    type: "Automotive",
    image: motorcycle,
    tags: [
      {
        name: "speed",
        color: "#AC2B61",
      },
      {
        name: "adventure",
        color: "#1D9275",
      },
      {
        name: "vector",
        color: "#43A7EC",
      },
    ],
    source_code_link:
      "https://www.behance.net/gallery/214788177/Motorcycle-Flat-Vector-Illustration",
    description:
      "A flat vector illustration of a motorcycle, featuring minimal details, with shadows and highlights.",
  },
  {
    name: "Mustang",
    type: "Automotive",
    image: mustang,
    tags: [
      {
        name: "muscle car",
        color: "#AC2B61",
      },
      {
        name: "speed",
        color: "#1D9275",
      },
      {
        name: "vector",
        color: "#43A7EC",
      },
    ],
    source_code_link:
      "https://www.behance.net/gallery/214851983/Mustang-Flat-Vector-Illustration",
    description:
      "A flat vector illustration of the Mustang car, reflecting the classic American style.",
  },
  {
    name: "New Balance",
    type: "Product Designs",
    image: newBalance,
    tags: [
      {
        name: "casual",
        color: "#AC2B61",
      },
      {
        name: "sport",
        color: "#1D9275",
      },
      {
        name: "vector",
        color: "#43A7EC",
      },
    ],
    description:
      "A clean and modern design for New Balance shoes, combining both casual and sporty elements.",
    source_code_link: "https://example.com/newbalance",
  },
  {
    name: "Nike Blazer",
    type: "Product Designs",
    image: nikeBlazer,
    tags: [
      {
        name: "classic",
        color: "#AC2B61",
      },
      {
        name: "sneakers",
        color: "#1D9275",
      },
      {
        name: "vector",
        color: "#43A7EC",
      },
    ],
    description:
      "A reimagined classic sneaker design for the Nike Blazer, focusing on simplicity and elegance.",
    source_code_link:
      "https://www.behance.net/gallery/214788425/Nike-Blazer-Flat-Vector-Illustration",
  },
  {
    name: "Panda",
    type: "Creative Illustrations",
    image: panda,
    tags: [
      {
        name: "cute",
        color: "#AC2B61",
      },
      {
        name: "wildlife",
        color: "#1D9275",
      },
      {
        name: "vector",
        color: "#43A7EC",
      },
    ],
    description:
      "A playful and cute vector illustration of a sleeping panda, capturing the charm and tranquility of wildlife.",
    source_code_link:
      "https://www.behance.net/gallery/214853949/Sleeping-Panda-Vector-Illustration",
  },
  {
    name: "Butterfly",
    type: "Creative Illustrations",
    image: papillon,
    tags: [
      {
        name: "butterfly",
        color: "#AC2B61",
      },
      {
        name: "beautiful",
        color: "#1D9275",
      },
      {
        name: "vector",
        color: "#43A7EC",
      },
    ],
    description:
      "A graceful and detailed vector design of a butterfly, capturing its delicate beauty.",
    source_code_link:
      "https://www.behance.net/gallery/216082335/Butterfly-Flat-Vector-Illustration",
  },
  {
    name: "Porsche",
    type: "Automotive",
    image: porsche,
    tags: [
      {
        name: "luxury",
        color: "#AC2B61",
      },
      {
        name: "speed",
        color: "#1D9275",
      },
      {
        name: "vector",
        color: "#43A7EC",
      },
    ],
    description:
      "A flat vector illustration of the Porsche car, highlighting sleek lines and minimalist details.",
    source_code_link:
      "https://www.behance.net/gallery/214854033/Porsche-Flat-Vector-Illustrator",
  },
  {
    name: "PS4 Controller",
    type: "Product Designs",
    image: ps4Controller,
    tags: [
      {
        name: "gaming",
        color: "#AC2B61",
      },
      {
        name: "PlayStation4",
        color: "#1D9275",
      },
      {
        name: "vector",
        color: "#43A7EC",
      },
    ],
    description:
      "A modern design of the PlayStation 4 controller, combining functionality and style for gamers.",
    source_code_link:
      "https://www.behance.net/gallery/214852305/PS4-Flat-Vector-Illustration",
  },
  {
    name: "PS5 Controller",
    type: "Product Designs",
    image: ps5Controller,
    tags: [
      {
        name: "gaming",
        color: "#AC2B61",
      },
      {
        name: "PlayStation5",
        color: "#1D9275",
      },
      {
        name: "vector",
        color: "#43A7EC",
      },
    ],
    description:
      "A futuristic design for the PlayStation 5 controller, with ergonomic and sleek features for optimal gaming.",
    source_code_link:
      "https://www.behance.net/gallery/214854251/PS5-Controller-Flat-Vector-Illustration",
  },

  {
    name: "Spider Man",
    type: "Character Designs",
    image: spiderMan,
    tags: [
      {
        name: "superhero",
        color: "#AC2B61",
      },
      {
        name: "marvel",
        color: "#1D9275",
      },
      {
        name: "vector",
        color: "#43A7EC",
      },
    ],
    description:
      "A dynamic Spider Man illustration, drawn in vector style, embodying the Marvel superhero.",
    source_code_link:
      "https://www.behance.net/gallery/214853847/Spider-Man-Flat-Vector-Illustration",
  },
  {
    name: "Stan Smith",
    type: "Product Designs",
    image: stanSmith,
    tags: [
      {
        name: "classic",
        color: "#AC2B61",
      },
      {
        name: "sneakers",
        color: "#1D9275",
      },
      {
        name: "vector",
        color: "#43A7EC",
      },
    ],
    description:
      "A timeless design for Stan Smith sneakers, capturing the simplicity and elegance of the classic style.",
    source_code_link:
      "https://www.behance.net/gallery/214853343/Stan-Smith-Shoe-Flat-Vector-Illustration",
  },
  {
    name: "Superman",
    type: "Character Designs",
    image: superman,
    tags: [
      {
        name: "superhero",
        color: "#AC2B61",
      },
      {
        name: "dc comics",
        color: "#1D9275",
      },
      {
        name: "vector",
        color: "#43A7EC",
      },
    ],
    description:
      "A powerful vector illustration of Superman, showcasing the iconic superhero from DC Comics.",
    source_code_link:
      "https://www.behance.net/gallery/214853137/Superman-Flat-Vector-Illustration",
  },
  {
    name: "Thor",
    type: "Character Designs",
    image: thor,
    tags: [
      {
        name: "superhero",
        color: "#AC2B61",
      },
      {
        name: "marvel",
        color: "#1D9275",
      },
      {
        name: "vector",
        color: "#43A7EC",
      },
    ],
    description:
      "A dynamic vector design of Thor, the mighty Norse god and superhero from Marvel Comics.",
    source_code_link:
      "https://www.behance.net/gallery/214852971/Thor-Flat-Vector-Illustration",
  },
  {
    name: "Toyota Supra",
    type: "Automotive",
    image: toyotaSupra,
    tags: [
      {
        name: "speed",
        color: "#AC2B61",
      },
      {
        name: "performance",
        color: "#1D9275",
      },
      {
        name: "vector",
        color: "#43A7EC",
      },
    ],
    description:
      "A flat vector illustration of the Toyota Supra car, enhanced with shadows and highlights",
    source_code_link: "https://example.com/toyotasupra",
  },
  {
    name: "Xbox Controller",
    type: "Product Designs",
    image: xboxController,
    tags: [
      {
        name: "gaming",
        color: "#AC2B61",
      },
      {
        name: "xbox",
        color: "#1D9275",
      },
      {
        name: "vector",
        color: "#43A7EC",
      },
    ],
    description:
      "A stylish and functional design for the Xbox controller, perfect for the gaming experience.",
    source_code_link:
      "https://www.behance.net/gallery/214788739/Xbox-Controller-Flat-Vector-Illustration",
  },
  {
    name: "Health Workshop Poster",
    type: "Posters",
    image: workshop,
    tags: [
      {
        name: "workshop",
        color: "#AC2B61",
      },
      {
        name: "valunteer",
        color: "#1D9275",
      },
      {
        name: "aahhm",
        color: "#43A7EC",
      },
    ],
    description:
      "An informative poster outlining essential health care tips, designed for the A.A.H.H.M Center workshop.",
    source_code_link: "https://www.behance.net/gallery/215671203/AAHHM-Project",
  },
  {
    name: "Toilet Rules Poster",
    type: "Posters",
    image: toilette,
    tags: [
      {
        name: "rules",
        color: "#AC2B61",
      },
      {
        name: "valunteer",
        color: "#1D9275",
      },
      {
        name: "aahhm",
        color: "#43A7EC",
      },
    ],
    description:
      "A fun and informative poster outlining the essential toilet rules, made for A.A.H.H.M Center.",
    source_code_link: "https://www.behance.net/gallery/215671203/AAHHM-Project",
  },
  {
    name: "General Rules Poster",
    type: "Posters",
    image: rules,
    tags: [
      {
        name: "rules",
        color: "#AC2B61",
      },
      {
        name: "valunteer",
        color: "#1D9275",
      },
      {
        name: "aahhm",
        color: "#43A7EC",
      },
    ],
    description:
      "A visually appealing poster with general rules, made for A.A.H.H.M Center.",
    source_code_link: "https://www.behance.net/gallery/215671203/AAHHM-Project",
  },
  {
    name: "Kitchen Rules Poster",
    type: "Posters",
    image: kitchen,
    tags: [
      {
        name: "rules",
        color: "#AC2B61",
      },
      {
        name: "valunteer",
        color: "#1D9275",
      },
      {
        name: "aahhmm",
        color: "#43A7EC",
      },
    ],
    description:
      "A poster with clear and easy-to-follow kitchen rules, made for A.A.H.H.M Center.",
    source_code_link: "https://www.behance.net/gallery/215671203/AAHHM-Project",
  },
  {
    name: "Bag Design",
    type: "Posters",
    image: bag,
    tags: [
      {
        name: "packaging",
        color: "#AC2B61",
      },
      {
        name: "valunteer",
        color: "#1D9275",
      },
      {
        name: "aahhmm",
        color: "#43A7EC",
      },
    ],
    description:
      "A creative bag design, specifically created for the health workshop organized by the A.A.H.H.M Center.",
    source_code_link: "https://www.behance.net/gallery/215671203/AAHHM-Project",
  },
];
