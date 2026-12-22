import type { ImageMetadata } from "astro";

import pmo from "../assets/devices/pmo.webp";
import simlog from "../assets/devices/simlog.webp";
import ppdb from "../assets/devices/ppdb-telkom-schools.webp";
import digits from "../assets/devices/digits.webp";
import websiteYpt from "../assets/devices/website-ypt.webp";
import dashboardEducation from "../assets/devices/dashboard-education.webp";
import simkug from "../assets/devices/simkug-ts.webp";
import billingCollection from "../assets/devices/billing-collection.webp";
import digiup from "../assets/devices/digiup.webp";
import beebit from "../assets/devices/beebit.webp";
import metronicColours from "../assets/sheets/metronic-colours.webp";
import metronicType from "../assets/sheets/metronic-type.webp";
import metronicButtons from "../assets/sheets/metronic-buttons.webp";
import metronicInputs from "../assets/sheets/metronic-inputs.webp";
import cubaType from "../assets/sheets/cuba-type.webp";
import cubaButtons from "../assets/sheets/cuba-buttons.webp";
import cubaAlerts from "../assets/sheets/cuba-alerts.webp";
import spocial from "../assets/devices/spocial.webp";
import cetus from "../assets/devices/cetus.webp";
import ceteer from "../assets/devices/ceteer.webp";
import atoor from "../assets/devices/atoor.webp";
import noto from "../assets/devices/noto.webp";
import phili from "../assets/devices/phili.webp";
import ppdbFlow from "../assets/work/ppdb-flow.webp";

export type Group = "featured" | "company" | "system" | "student";

export interface Project {
  slug: string;
  name: string;
  short?: string;
  tagline: string;
  description: string;
  /** What the product does, as short list items. */
  covers: string[];
  part: string;
  /** The real steps a user goes through, when they are public. */
  steps?: { title: string; items: string[]; image: ImageMetadata; alt: string };
  client: string;
  group: Group;
  image: ImageMetadata;
  /** Design system pages, grouped by the kit they adapt. */
  sheets?: { title: string; items: { src: ImageMetadata; alt: string }[] }[];
  imageAlt: string;
  deliverables: string[];
  status: string[];
  roles: string[];
  award?: string;
  link?: string;
}

export const projects: Project[] = [
  {
    slug: "pmo",
    name: "Project Management Office",
    short: "PMO",
    tagline: "One place to run and track Telkom Foundation's education projects.",
    description:
      "PMO helps Telkom Foundation manage its education projects with less friction. It covers KPI management, real-time progress reports for each performance indicator, and weights and attributes per indicator, so the foundation can see how every project is tracking against its goals.",
    covers: ["KPI management", "Progress on each indicator, shared between directorates", "Real-time reporting", "Weights and attributes for every indicator"],
    part: "I designed the interface, from high-fidelity screens to a working prototype, and the design system behind it.",
    client: "Telkom Foundation",
    group: "featured",
    image: pmo,
    imageAlt: "PMO dashboard shown on a tilted laptop",
    deliverables: ["High-fidelity design", "Prototype", "Design system"],
    status: ["Completed", "Confidential", "Internal app"],
    roles: ["UI/UX designer"],
  },
  {
    slug: "simlog",
    name: "SIMLOG",
    tagline: "Logistics management for the foundation's education operations.",
    description:
      "SIMLOG brings asset inventory, procurement, distribution monitoring and real-time reporting into one system, so every logistics process at Telkom Foundation is visible, accurate and accountable.",
    covers: ["Asset inventory", "Procurement", "Distribution monitoring", "Real-time reporting"],
    part: "I was both the system analyst and the UI/UX designer. I mapped the user flow, then designed the screens, the prototype and the design system.",
    client: "Telkom Foundation",
    group: "featured",
    image: simlog,
    imageAlt: "SIMLOG dashboard with procurement charts on a tablet",
    deliverables: ["User flow", "High-fidelity design", "Prototype", "Design system"],
    status: ["Completed", "Confidential", "Internal app"],
    roles: ["System analyst", "UI/UX designer"],
  },
  {
    slug: "ppdb-telkom-schools",
    name: "PPDB Telkom Schools",
    short: "PPDB",
    tagline: "Online admissions for Telkom Schools.",
    description:
      "PPDB moves new-student admissions at Telkom Schools online: registration, applicant data management and real-time reporting at each step. Parents and prospective students get a clear, structured process, and schools get a transparent view of every application.",
    covers: ["Online registration and payment", "Applicant data management", "Document upload", "Real-time reporting for schools"],
    part: "I was both the system analyst and the UI/UX designer. I mapped the user flow, then designed the screens, the prototype and the design system.",
    client: "Telkom Foundation",
    group: "featured",
    image: ppdb,
    imageAlt: "PPDB admissions home screen on a laptop",
    deliverables: ["User flow", "High-fidelity design", "Prototype", "Design system"],
    status: ["Completed (version 1.0)", "Schools app"],
    roles: ["System analyst", "UI/UX designer"],
    link: "https://ppdb.telkomschools.sch.id/",
    steps: {
      title: "Six steps from application to result",
      items: [
        "Choose an admission track",
        "Pay",
        "Fill in personal details",
        "Upload documents",
        "Answer the questionnaire",
        "See the announcement",
      ],
      image: ppdbFlow,
      alt: "The PPDB registration flow, with its six steps shown in a row on the applicant's home page",
    },
  },
  {
    slug: "digits",
    name: "DigiTS",
    tagline: "A suite of apps for Telkom Schools' business processes.",
    description:
      "DigiTS gathers Telkom Schools' business processes into one set of digital tools. The goal is to make everyday school operations more efficient and help the schools respond faster to changes in technology.",
    covers: ["One portal with single sign-on", "New-student registration", "Student account activation", "Helpdesk contact"],
    part: "I was one of the UI/UX designers on the team, working on the high-fidelity screens, the prototype and the design system.",
    client: "Telkom Foundation",
    group: "company",
    image: digits,
    imageAlt: "DigiTS sign-in portal on a desktop monitor",
    deliverables: ["High-fidelity design", "Prototype", "Design system"],
    status: ["Completed", "Schools app"],
    roles: ["UI/UX designer (team)"],
  },
  {
    slug: "website-ypt",
    name: "Website YPT",
    tagline: "The public website of Yayasan Pendidikan Telkom.",
    description:
      "The foundation's website for students, parents and the public. It brings together the foundation's programmes, news, initiatives and services, so visitors can find what YPT offers in one place.",
    covers: ["Education programmes", "News", "Foundation initiatives", "Services for students, parents and educators"],
    part: "I was both the system analyst and the UI/UX designer, from the user flow to the finished prototype. Development has not started yet.",
    client: "Telkom Foundation",
    group: "company",
    image: websiteYpt,
    imageAlt: "Website YPT landing page on a tablet",
    deliverables: ["User flow", "High-fidelity design", "Prototype", "Design system"],
    status: ["Pending development", "Company project"],
    roles: ["System analyst", "UI/UX designer"],
  },
  {
    slug: "dashboard-education",
    name: "Dashboard Education",
    tagline: "Prospective students and revenue, tracked week by week.",
    description:
      "Dashboard Education reports prospective-student numbers and revenue for Telkom Schools in real time. Management can follow admissions and financial performance each week and make decisions from the same numbers.",
    covers: ["Prospective-student numbers", "Revenue", "Weekly reports", "Charts for spotting trends"],
    part: "I designed the high-fidelity screens and the prototype.",
    client: "Telkom Foundation",
    group: "company",
    image: dashboardEducation,
    imageAlt: "Weekly admissions and revenue dashboard on a tilted tablet",
    deliverables: ["High-fidelity design", "Prototype"],
    status: ["Completed", "Confidential", "Internal app"],
    roles: ["UI/UX designer"],
  },
  {
    slug: "simkug-ts",
    name: "SIMKUG TS",
    tagline: "School finance, structured for decision makers.",
    description:
      "SIMKUG presents Telkom Schools' financial data in a structured way: budget management, income and spending tracking, and reports that help decision makers plan resources across the schools.",
    covers: ["Budget management", "Income tracking", "Spending tracking", "Reports for decision makers"],
    part: "I designed the wireframes, the high-fidelity screens and the prototype.",
    client: "Telkom Foundation",
    group: "company",
    image: simkug,
    imageAlt: "SIMKUG budget input form on a laptop",
    deliverables: ["Wireframe", "High-fidelity design", "Prototype"],
    status: ["Completed", "Confidential", "Internal app"],
    roles: ["UI/UX designer"],
  },
  {
    slug: "billing-collection",
    name: "Billing Collection",
    tagline: "Tuition payments for Telkom Schools and Telkom Campus.",
    description:
      "Billing Collection lets students and parents pay school fees through one platform, with payment tracking, bill reminders and real-time financial reports for the administrators who manage them.",
    covers: ["School fee payments", "Payment tracking", "Bill reminders", "Real-time financial reports"],
    part: "I was the system analyst, responsible for the wireframes and the user flow. A vendor designed the final interface.",
    client: "Telkom Foundation",
    group: "company",
    image: billingCollection,
    imageAlt: "Billing Collection mobile app beside its web version",
    deliverables: ["Wireframe", "User flow"],
    status: ["Completed", "Confidential", "Internal app"],
    roles: ["System analyst"],
  },
  {
    slug: "digiup",
    name: "DigiUP",
    tagline: "Skill-certification training for students.",
    description:
      "DigiUP, owned by Telkom Indonesia, gives students access to skill-certification training that prepares them for work and further opportunities after high school.",
    covers: ["Skill-certification training", "Programme news and announcements"],
    part: "I was the system analyst, responsible for the user flow. A vendor designed the final interface.",
    client: "Telkom Foundation",
    group: "company",
    image: digiup,
    imageAlt: "DigiUP news feed on a desktop monitor",
    deliverables: ["User flow"],
    status: ["Completed", "Public app"],
    roles: ["System analyst"],
    link: "https://telkom-digiup.id/",
  },
  {
    slug: "beebit",
    name: "Beebit",
    tagline: "Campus news and roadshow rewards for prospective students.",
    description:
      "Beebit gives prospective students news about Telkom University, plus a coin system that earns discount vouchers at campus roadshows. I researched the applicant journey, mapped its pain points, and took the app from sketches to a high-fidelity prototype.",
    covers: ["Campus news", "Coins earned at roadshows", "Vouchers for a discount on admission fees"],
    part: "I was both the system analyst and the UI/UX designer, from user research to the high-fidelity prototype. The project was cancelled before development.",
    client: "Telkom University Surabaya",
    group: "company",
    image: beebit,
    imageAlt: "Three Beebit phone screens with cartoon illustrations",
    deliverables: ["User flow", "Wireframe", "High-fidelity design", "Prototype"],
    status: ["Cancelled", "Public app"],
    roles: ["System analyst", "UI/UX designer"],
  },
  {
    slug: "design-systems",
    name: "Telkom Foundation design systems",
    tagline: "Two adapted design systems: Metronic for internal apps, Cuba for DigiTS.",
    description:
      "To keep the foundation's apps consistent, I adapted two existing UI kits into Telkom Foundation design systems: one based on Metronic for internal applications, and one based on Cuba for the DigiTS suite. Both define typography, colour and component standards for the teams building on them.",
    covers: ["Typography", "Colour", "Buttons and inputs", "Alerts"],
    part: "I adapted both UI kits to the foundation's brand and to the apps that use them.",
    client: "Telkom Foundation",
    group: "system",
    image: metronicColours,
    imageAlt: "Colour, typography and button pages of the Metronic-adapted design system",
    sheets: [
      {
        title: "Metronic, for internal apps",
        items: [
          { src: metronicColours, alt: "Colour palette with primary, success, danger, info and warning shades" },
          { src: metronicType, alt: "Typography scale, from the largest heading down" },
          { src: metronicButtons, alt: "Button styles in every colour and size" },
          { src: metronicInputs, alt: "Text inputs in each state" },
        ],
      },
      {
        title: "Cuba, for DigiTS",
        items: [
          { src: cubaType, alt: "Heading and display text styles" },
          { src: cubaButtons, alt: "Button styles by colour and size" },
          { src: cubaAlerts, alt: "Alert messages in each colour" },
        ],
      },
    ],
    deliverables: ["Design system"],
    status: ["Internal apps", "DigiTS"],
    roles: ["UI/UX designer"],
  },
  {
    slug: "spocial",
    name: "Spocial",
    tagline: "Fitness tracking with chat and group workouts.",
    description:
      "Spocial combines fitness tracking with social features: detailed activity tracking, chat, and workouts you can do together. The idea is that a community keeps people moving when motivation alone does not.",
    covers: ["Activity tracking", "Chat", "Group workouts"],
    part: "I was the product owner, system analyst and UI/UX designer, and I worked on the business proposal.",
    client: "Competition",
    group: "student",
    image: spocial,
    imageAlt: "Five Spocial phone screens fanned out",
    deliverables: ["Wireframe", "High-fidelity design", "Prototype", "Business proposal"],
    status: ["Completed", "Competition app"],
    roles: ["System analyst", "UI/UX designer", "Product owner"],
    award: "1st winner, Sagasitas Research Exhibition 2018",
  },
  {
    slug: "cetus",
    name: "Cetus",
    tagline: "Point of sale for small businesses.",
    description:
      "Cetus is a point-of-sale concept for Indonesian SMEs. It covers sales, inventory, financial reports and customer management in one app, so small business owners can run operations from a single place.",
    covers: ["Sales", "Inventory", "Real-time financial reports", "Customer management"],
    part: "I worked on the system analysis and the UI/UX design, and shared the product owner role with my team.",
    client: "Competition",
    group: "student",
    image: cetus,
    imageAlt: "Cetus web dashboard screens on a dark background",
    deliverables: ["User flow", "Wireframe", "High-fidelity design", "Business proposal"],
    status: ["Concept", "Competition app"],
    roles: ["System analyst", "Product owner (team)", "UI/UX designer"],
    award: "Finalist, IDEAS 2020",
  },
  {
    slug: "ceteer",
    name: "Ceteer",
    tagline: "A smart-car app concept with autonomous driving controls.",
    description:
      "Ceteer is an app that controls a car's functions and integrates autonomous driving. It is designed so drivers can reach advanced features through a simple, friendly interface.",
    covers: ["Car function controls", "Autonomous driving", "Fingerprint and PIN unlock"],
    part: "I worked on the system analysis and the UI/UX design, and shared the product owner role with my team.",
    client: "Competition",
    group: "student",
    image: ceteer,
    imageAlt: "Two Ceteer phone screens showing car controls",
    deliverables: ["High-fidelity design", "Business proposal"],
    status: ["Concept", "Competition app"],
    roles: ["System analyst", "Product owner (team)", "UI/UX designer"],
    award: "3rd winner, Institut Teknologi Telkom Surabaya Science Paper Competition",
  },
  {
    slug: "atoor",
    name: "Atoor",
    tagline: "Class schedules and assignments, organised.",
    description:
      "Atoor helps university students set up, manage and get reminders for their class schedules and assignments, so they stay on top of their coursework.",
    covers: ["Class schedules", "Assignments", "Reminders and notifications"],
    part: "I was both the system analyst and the UI/UX designer for this university submission.",
    client: "University",
    group: "student",
    image: atoor,
    imageAlt: "Atoor calendar and reminders on a laptop",
    deliverables: ["High-fidelity design", "University submission"],
    status: ["Completed", "College app"],
    roles: ["System analyst", "UI/UX designer"],
  },
  {
    slug: "noto",
    name: "Noto",
    tagline: "Helping Indonesian SMEs go digital.",
    description:
      "NOTO (Javanese for \"organise\") is a web and mobile platform concept that helps small and medium businesses digitalise: business management, financial reports, sales, consultation and promotional media.",
    covers: ["Business finances", "Sales reports", "Consultation", "A link between business owners and investors"],
    part: "I worked on the system analysis, the UI/UX design and the poster, and shared the product owner role with my team.",
    client: "Competition",
    group: "student",
    image: noto,
    imageAlt: "Noto competition poster about SME digitalisation",
    deliverables: ["High-fidelity design", "Business proposal", "Poster"],
    status: ["Concept", "Competition app"],
    roles: ["System analyst", "Product owner (team)", "UI/UX designer"],
  },
  {
    slug: "phili",
    name: "Phili",
    tagline: "A moral-choice card game designed for players with disabilities.",
    description:
      "In Phili, players swipe cards left or right to make decisions that change the story and its ending. The game was designed around accessibility and inclusion from the first screen.",
    covers: ["Decisions made by swiping cards", "A story that changes with each choice", "Play designed around accessibility"],
    part: "I designed the game and its interface, and shared the product owner role with my team.",
    client: "Competition",
    group: "student",
    image: phili,
    imageAlt: "Phili game screen with a story card on a phone",
    deliverables: ["High-fidelity design", "Prototype", "Business proposal"],
    status: ["Completed", "Competition app"],
    roles: ["Product owner (team)", "UI/UX designer", "Game designer"],
  },
];

export const byGroup = (g: Group) => projects.filter((p) => p.group === g);
