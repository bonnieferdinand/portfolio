import type { ImageMetadata } from "astro";

import pmo from "../assets/work/pmo.webp";
import simlog from "../assets/work/simlog.webp";
import ppdb from "../assets/work/ppdb.webp";
import digits from "../assets/work/digits.webp";
import websiteYpt from "../assets/work/website-ypt.webp";
import dashboardEducation from "../assets/work/dashboard-education.webp";
import simkug from "../assets/work/simkug.webp";
import billingCollection from "../assets/work/billing-collection.webp";
import digiup from "../assets/work/digiup.webp";
import beebit from "../assets/work/beebit.webp";
import dsMetronic from "../assets/work/ds-metronic.webp";
import dsCuba from "../assets/work/ds-cuba.webp";
import spocial from "../assets/work/spocial.webp";
import cetus from "../assets/work/cetus.webp";
import ceteer from "../assets/work/ceteer.webp";
import atoor from "../assets/work/atoor.webp";
import noto from "../assets/work/noto.webp";
import phili from "../assets/work/phili.webp";

export type Group = "featured" | "company" | "system" | "student";

export interface Project {
  slug: string;
  name: string;
  short?: string;
  tagline: string;
  description: string;
  client: string;
  group: Group;
  image: ImageMetadata;
  extraImages?: { src: ImageMetadata; alt: string }[];
  imageAlt: string;
  deliverables: string[];
  features: string[];
  aesthetics: string[];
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
    client: "Telkom Foundation",
    group: "featured",
    image: pmo,
    imageAlt: "PMO dashboard shown on a tilted laptop",
    deliverables: ["High-fidelity design", "Prototype", "Design system"],
    features: ["Auto layout", "Responsive"],
    aesthetics: ["3D clay illustrations", "Duotone icons"],
    status: ["Completed", "Confidential", "Internal app"],
    roles: ["UI/UX designer"],
  },
  {
    slug: "simlog",
    name: "SIMLOG",
    tagline: "Logistics management for the foundation's education operations.",
    description:
      "SIMLOG brings asset inventory, procurement, distribution monitoring and real-time reporting into one system, so every logistics process at Telkom Foundation is visible, accurate and accountable.",
    client: "Telkom Foundation",
    group: "featured",
    image: simlog,
    imageAlt: "SIMLOG dashboard with procurement charts on a tablet",
    deliverables: ["User flow", "High-fidelity design", "Prototype", "Design system"],
    features: ["Auto layout", "Responsive"],
    aesthetics: ["3D clay illustrations", "Duotone icons"],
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
    client: "Telkom Foundation",
    group: "featured",
    image: ppdb,
    imageAlt: "PPDB admissions home screen on a laptop",
    deliverables: ["User flow", "High-fidelity design", "Prototype", "Design system"],
    features: ["Auto layout", "Responsive"],
    aesthetics: ["3D clay illustrations", "Duotone icons"],
    status: ["Completed (version 1.0)", "Schools app"],
    roles: ["System analyst", "UI/UX designer"],
    link: "https://ppdb.telkomschools.sch.id/",
  },
  {
    slug: "digits",
    name: "DigiTS",
    tagline: "A suite of apps for Telkom Schools' business processes.",
    description:
      "DigiTS gathers Telkom Schools' business processes into one set of digital tools. The goal is to make everyday school operations more efficient and help the schools respond faster to changes in technology.",
    client: "Telkom Foundation",
    group: "company",
    image: digits,
    imageAlt: "DigiTS sign-in portal on a desktop monitor",
    deliverables: ["High-fidelity design", "Prototype", "Design system"],
    features: ["Auto layout", "Responsive"],
    aesthetics: ["3D clay illustrations", "Duotone icons"],
    status: ["Completed", "Schools app"],
    roles: ["UI/UX designer (team)"],
  },
  {
    slug: "website-ypt",
    name: "Website YPT",
    tagline: "The public website of Yayasan Pendidikan Telkom.",
    description:
      "The foundation's website for students, parents and the public. It brings together the foundation's programmes, news, initiatives and services, so visitors can find what YPT offers in one place.",
    client: "Telkom Foundation",
    group: "company",
    image: websiteYpt,
    imageAlt: "Website YPT landing page on a tablet",
    deliverables: ["User flow", "High-fidelity design", "Prototype", "Design system"],
    features: ["Auto layout", "Responsive"],
    aesthetics: ["3D clay illustrations", "Duotone icons"],
    status: ["Pending development", "Company project"],
    roles: ["System analyst", "UI/UX designer"],
  },
  {
    slug: "dashboard-education",
    name: "Dashboard Education",
    tagline: "Prospective students and revenue, tracked week by week.",
    description:
      "Dashboard Education reports prospective-student numbers and revenue for Telkom Schools in real time. Management can follow admissions and financial performance each week and make decisions from the same numbers.",
    client: "Telkom Foundation",
    group: "company",
    image: dashboardEducation,
    imageAlt: "Weekly admissions and revenue dashboard on a tilted tablet",
    deliverables: ["High-fidelity design", "Prototype"],
    features: ["Auto layout", "Responsive"],
    aesthetics: ["3D clay illustrations", "Duotone icons", "Data-driven charts"],
    status: ["Completed", "Confidential", "Internal app"],
    roles: ["UI/UX designer"],
  },
  {
    slug: "simkug-ts",
    name: "SIMKUG TS",
    tagline: "School finance, structured for decision makers.",
    description:
      "SIMKUG presents Telkom Schools' financial data in a structured way: budget management, income and spending tracking, and reports that help decision makers plan resources across the schools.",
    client: "Telkom Foundation",
    group: "company",
    image: simkug,
    imageAlt: "SIMKUG budget input form on a laptop",
    deliverables: ["Wireframe", "High-fidelity design", "Prototype"],
    features: ["Auto layout", "Responsive"],
    aesthetics: ["Duotone icons", "Fluent icons"],
    status: ["Completed", "Confidential", "Internal app"],
    roles: ["UI/UX designer"],
  },
  {
    slug: "billing-collection",
    name: "Billing Collection",
    tagline: "Tuition payments for Telkom Schools and Telkom Campus.",
    description:
      "Billing Collection lets students and parents pay school fees through one platform, with payment tracking, bill reminders and real-time financial reports for the administrators who manage them.",
    client: "Telkom Foundation",
    group: "company",
    image: billingCollection,
    imageAlt: "Billing Collection mobile app beside its web version",
    deliverables: ["Wireframe", "User flow"],
    features: ["Feature-first"],
    aesthetics: ["Vendor-designed"],
    status: ["Completed", "Confidential", "Internal app"],
    roles: ["System analyst"],
  },
  {
    slug: "digiup",
    name: "DigiUP",
    tagline: "Skill-certification training for students.",
    description:
      "DigiUP, owned by Telkom Indonesia, gives students access to skill-certification training that prepares them for work and further opportunities after high school.",
    client: "Telkom Foundation",
    group: "company",
    image: digiup,
    imageAlt: "DigiUP news feed on a desktop monitor",
    deliverables: ["User flow"],
    features: ["Feature-first"],
    aesthetics: ["Vendor-designed"],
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
    client: "Telkom University Surabaya",
    group: "company",
    image: beebit,
    imageAlt: "Three Beebit phone screens with cartoon illustrations",
    deliverables: ["User flow", "Wireframe", "High-fidelity design", "Prototype"],
    features: ["Responsive", "Cartoony"],
    aesthetics: ["Outline cartoon illustration", "Stroke icons"],
    status: ["Cancelled", "Public app"],
    roles: ["System analyst", "UI/UX designer"],
  },
  {
    slug: "design-systems",
    name: "Telkom Foundation design systems",
    tagline: "Two adapted design systems: Metronic for internal apps, Cuba for DigiTS.",
    description:
      "To keep the foundation's apps consistent, I adapted two existing UI kits into Telkom Foundation design systems: one based on Metronic for internal applications, and one based on Cuba for the DigiTS suite. Both define typography, colour and component standards for the teams building on them.",
    client: "Telkom Foundation",
    group: "system",
    image: dsMetronic,
    imageAlt: "Typography and colour pages of the Metronic-adapted design system",
    extraImages: [{ src: dsCuba, alt: "Typography and button pages of the Cuba-adapted design system" }],
    deliverables: ["Design system"],
    features: ["Typography", "Colour", "Components"],
    aesthetics: ["Metronic adapted", "Cuba adapted"],
    status: ["Internal apps", "DigiTS"],
    roles: ["UI/UX designer"],
  },
  {
    slug: "spocial",
    name: "Spocial",
    tagline: "Fitness tracking with chat and group workouts.",
    description:
      "Spocial combines fitness tracking with social features: detailed activity tracking, chat, and workouts you can do together. The idea is that a community keeps people moving when motivation alone does not.",
    client: "Competition",
    group: "student",
    image: spocial,
    imageAlt: "Five Spocial phone screens fanned out",
    deliverables: ["Wireframe", "High-fidelity design", "Prototype", "Business proposal"],
    features: ["Mobile-focused", "Auto layout", "Fully interactive"],
    aesthetics: ["3D illustration", "Filled icons", "Gradient colours"],
    status: ["Completed", "Competition app"],
    roles: ["System analyst", "UI/UX designer", "Product owner"],
    award: "1st winner, SRE 2019",
  },
  {
    slug: "cetus",
    name: "Cetus",
    tagline: "Point of sale for small businesses.",
    description:
      "Cetus is a point-of-sale concept for Indonesian SMEs. It covers sales, inventory, financial reports and customer management in one app, so small business owners can run operations from a single place.",
    client: "Competition",
    group: "student",
    image: cetus,
    imageAlt: "Cetus web dashboard screens on a dark background",
    deliverables: ["User flow", "Wireframe", "High-fidelity design", "Business proposal"],
    features: ["Design concept"],
    aesthetics: ["Flat design", "Conceptual"],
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
    client: "Competition",
    group: "student",
    image: ceteer,
    imageAlt: "Two Ceteer phone screens showing car controls",
    deliverables: ["High-fidelity design", "Business proposal"],
    features: ["Design concept"],
    aesthetics: ["Flat design", "Conceptual"],
    status: ["Concept", "Competition app"],
    roles: ["System analyst", "Product owner (team)", "UI/UX designer"],
    award: "3rd winner, Telkom University Science Paper Competition",
  },
  {
    slug: "atoor",
    name: "Atoor",
    tagline: "Class schedules and assignments, organised.",
    description:
      "Atoor helps university students set up, manage and get reminders for their class schedules and assignments, so they stay on top of their coursework.",
    client: "University",
    group: "student",
    image: atoor,
    imageAlt: "Atoor calendar and reminders on a laptop",
    deliverables: ["High-fidelity design", "University submission"],
    features: ["Design concept"],
    aesthetics: ["Flat design", "Conceptual", "3D illustration"],
    status: ["Completed", "College app"],
    roles: ["System analyst", "UI/UX designer"],
  },
  {
    slug: "noto",
    name: "Noto",
    tagline: "Helping Indonesian SMEs go digital.",
    description:
      "NOTO (Javanese for \"organise\") is a web and mobile platform concept that helps small and medium businesses digitalise: business management, financial reports, sales, consultation and promotional media.",
    client: "Competition",
    group: "student",
    image: noto,
    imageAlt: "Noto competition poster about SME digitalisation",
    deliverables: ["High-fidelity design", "Business proposal", "Poster"],
    features: ["Design concept"],
    aesthetics: ["Flat design", "Conceptual"],
    status: ["Concept", "Competition app"],
    roles: ["System analyst", "Product owner (team)", "UI/UX designer"],
  },
  {
    slug: "phili",
    name: "Phili",
    tagline: "A moral-choice card game designed for players with disabilities.",
    description:
      "In Phili, players swipe cards left or right to make decisions that change the story and its ending. The game was designed around accessibility and inclusion from the first screen.",
    client: "Competition",
    group: "student",
    image: phili,
    imageAlt: "Phili game screen with a story card on a phone",
    deliverables: ["High-fidelity design", "Prototype", "Business proposal"],
    features: ["Game design", "Inclusivity", "Accessibility"],
    aesthetics: ["Flat design", "Cartoony"],
    status: ["Completed", "Competition app"],
    roles: ["Product owner (team)", "UI/UX designer", "Game designer"],
  },
];

export const byGroup = (g: Group) => projects.filter((p) => p.group === g);
