import user_image from "./user-image.png";
import code_icon from "./code-icon.png";
import code_icon_dark from "./code-icon-dark.png";
import edu_icon from "./edu-icon.png";
import edu_icon_dark from "./edu-icon-dark.png";
import project_icon from "./project-icon.png";
import project_icon_dark from "./project-icon-dark.png";
import portfolio from "./portfolio.png";
import spotify from "./spotify.png";
import taskmanager from "./Taskmanager.png";
import weather from "./weather.png";
import worldatlas from "./Worldatlas.png";
import youtube from "./youtube.png";
import buyzaar from "./Buyzaar.png";
import calculator from "./calculator.png";
import eCart from "./ECart.png";
import form from "./Form.png";
import geminie from "./Geminie.png";
import greencart from "./Greencart.png";
import vscode from "./vscode.png";
import firebase from "./firebase.png";
import figma from "./figma.png";
import git from "./git.png";
import mongodb from "./mongodb.png";
import right_arrow_white from "./right-arrow-white.png";
import logo from "./logo.png";
// import logo_dark from './logo_dark.png';
import mail_icon from "./mail_icon.png";
import mail_icon_dark from "./mail_icon_dark.png";
import profile_img from "./profile-img.png";
import download_icon from "./download-icon.png";
import hand_icon from "./hand-icon.png";
import header_bg_color from "./header-bg-color.png";
import moon_icon from "./moon_icon.png";
import sun_icon from "./sun_icon.png";
import arrow_icon from "./arrow-icon.png";
import arrow_icon_dark from "./arrow-icon-dark.png";
import menu_black from "./menu-black.png";
import menu_white from "./menu-white.png";
import close_black from "./close-black.png";
import close_white from "./close-white.png";
import web_icon from "./web-icon.png";
import mobile_icon from "./mobile-icon.png";
import ui_icon from "./ui-icon.png";
import graphics_icon from "./graphics-icon.png";
import right_arrow from "./right-arrow.png";
import send_icon from "./send-icon.png";
import right_arrow_bold from "./right-arrow-bold.png";
import right_arrow_bold_dark from "./right-arrow-bold-dark.png";

export const assets = {
  user_image,
  code_icon,
  code_icon_dark,
  edu_icon,
  edu_icon_dark,
  project_icon,
  project_icon_dark,
  vscode,
  firebase,
  portfolio,
  spotify,
  taskmanager,
  weather,
  worldatlas,
  youtube,
  buyzaar,
  calculator,
  eCart,
  form,
  geminie,
  greencart,
  figma,
  git,
  mongodb,
  right_arrow_white,
  logo,
  // logo_dark,
  mail_icon,
  mail_icon_dark,
  profile_img,
  download_icon,
  hand_icon,
  header_bg_color,
  moon_icon,
  sun_icon,
  arrow_icon,
  arrow_icon_dark,
  menu_black,
  menu_white,
  close_black,
  close_white,
  web_icon,
  mobile_icon,
  ui_icon,
  graphics_icon,
  right_arrow,
  send_icon,
  right_arrow_bold,
  right_arrow_bold_dark,
};

export const workData = [
  {
    title: "Frontend project",
    description: "Web Design",
    bgImage: "/work-1.png",
  },
  {
    title: "Geo based app",
    description: "Mobile App",
    bgImage: "/work-2.png",
  },
  {
    title: "Photography site",
    description: "Web Design",
    bgImage: "/work-3.png",
  },
  {
    title: "UI/UX designing",
    description: "UI/UX Design",
    bgImage: "/work-4.png",
  },
];

export const serviceData = [
  {
    icon: assets.web_icon,
    title: "Web design",
    description: "Web development is the process of building, programming...",
    link: "",
  },
  {
    icon: assets.mobile_icon,
    title: "Mobile app",
    description:
      "Mobile app development involves creating software for mobile devices...",
    link: "",
  },
  {
    icon: assets.ui_icon,
    title: "UI/UX design",
    description:
      "UI/UX design focuses on creating a seamless user experience...",
    link: "",
  },
  {
    icon: assets.graphics_icon,
    title: "Graphics design",
    description: "Creative design solutions to enhance visual communication...",
    link: "",
  },
];

export const infoList = [
  {
    icon: assets.code_icon,
    iconDark: assets.code_icon_dark,
    title: "Languages",
    description: "HTML, CSS, JavaScript React Js, Next Js",
  },
  {
    icon: assets.edu_icon,
    iconDark: assets.edu_icon_dark,
    title: "Education",
    description: "B.Tech in Computer Science",
  },
  {
    icon: assets.project_icon,
    iconDark: assets.project_icon_dark,
    title: "Projects",
    description: "Built more than 50 projects",
  },
];

export const toolsData = [
  assets.vscode,
  assets.firebase,
  assets.mongodb,
  assets.figma,
  assets.git,
];


export const projects = [
  {
    id: 1,
    title: "YouTube Clone",
    description: "A functional YouTube clone built with React.js.",
    image: assets.youtube,
    liveLink: "https://youtube-clone-neon-eight.vercel.app/",
    techStack: ["React.js", "Tailwind CSS"],
    level: "Advanced",
  },
  {
    id: 2,
    title: "Gemini Clone",
    description: "A Gemini AI interface clone created using React.js.",
    image: assets.geminie,
    liveLink: "https://geminie-flax.vercel.app/",
    techStack: ["React.js", "Tailwind CSS"],
    level: "Advanced",
  },
  {
    id: 3,
    title: "Form Validation",
    description: "A sign-up form with real-time input validation.",
    image: assets.form,
    liveLink: "https://formvalidation-awaiszuls-projects.vercel.app/",
    techStack: ["HTML", "CSS", "JavaScript"],
    level: "Intermediate",
  },
  {
    id: 4,
    title: "Spotify Clone",
    description: "A clone of the Spotify web app created with React.js.",
    image: assets.spotify,
    liveLink: "https://spotify-one-green-58.vercel.app/",
    techStack: ["React.js", "Tailwind CSS"],
    level: "Advanced",
  },
  {
    id: 5,
    title: "E-Cart",
    description: "An e-commerce platform for online shopping.",
    image: assets.eCart,
    liveLink: "https://e-cart-ivory.vercel.app/",
    techStack: ["React.js", "Tailwind CSS"],
    level: "Advanced",
  },
  {
    id: 6,
    title: "Calculator App",
    description: "A functional calculator app for basic arithmetic operations.",
    image: assets.calculator,
    liveLink: "https://calculator-six-sage-91.vercel.app/",
    techStack: ["HTML", "CSS", "JavaScript"],
    level: "Intermediate",
  },
  {
    id: 7,
    title: "Weather App",
    description: "Check real-time weather updates for any city.",
    image: assets.weather,
    liveLink: "https://weather-app-one-wheat-61.vercel.app/",
    techStack: ["HTML", "CSS", "JavaScript"],
    level: "Intermediate",
  },
  {
    id: 8,
    title: "Portfolio Website",
    description: "A personal portfolio to showcase my work and skills.",
    image: assets.portfolio,
    liveLink: "https://my-portfolioi-cyan.vercel.app/",
    techStack: ["Next.js", "Tailwind CSS"],
    level: "Advanced",
  },
  {
    id: 9,
    title: "Task Manager",
    description: "Easily manage tasks with add, edit, and delete features.",
    image: assets.taskmanager,
    liveLink: "https://task-manager-kappa-steel.vercel.app/",
    techStack: ["React.js", "Tailwind CSS"],
    level: "Advanced",
  },
  {
    id: 10,
    title: "BuyZaar",
    description: "My first fully functional React.js e-commerce website.",
    image: assets.buyzaar,
    liveLink: "https://buy-zaar.vercel.app/",
    techStack: ["React.js", "Tailwind CSS"],
    level: "Advanced",
  },
  {
    id: 11,
    title: "GreenCart",
    description: "An e-commerce website for buying groceries online.",
    image: assets.greencart,
    liveLink: "https://green-cart-neon.vercel.app/",
    techStack: ["React.js", "Tailwind CSS"],
    level: "Advanced",
  },
  {
    id: 12,
    title: "WorldAtlas",
    description: "Explore hidden gems and famous landmarks from around the world.",
    image: assets.worldatlas,
    liveLink: "https://world-atlas-vzb6.vercel.app/",
    techStack: ["React.js", "Tailwind CSS"],
    level: "Advanced",
  },
];


// app/assets/assets.js

export const certificates = [
  {
    id: 1,
    title: "Intro to Front-End Development",
    issuer: "Simplilearn",
    platform: "SkillUp by Simplilearn",
    description:
      "An introductory course on front-end development covering HTML, CSS, and basic JavaScript.",
    pdfUrl: "/introduction-to-frontend-development.pdf",
    level: "Beginner",
  },
  {
    id: 2,
    title: "JavaScript for Beginners",
    issuer: "Simplilearn",
    platform: "SkillUp by Simplilearn",
    description: "Basic JavaScript concepts and programming for beginners.",
    pdfUrl: "/javascript-for-beginners.pdf",
    level: "Beginner",
  },
  {
    id: 3,
    title: "ReactJS Project for Beginners",
    issuer: "Simplilearn",
    platform: "SkillUp by Simplilearn",
    description: "Hands-on ReactJS project development for beginners.",
    pdfUrl: "/reactjs-project-for-beginners.pdf",
    level: "Beginner",
  },
];

