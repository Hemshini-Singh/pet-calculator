/**
 * Tool registry — single source of truth for all calculators on petconditionscore.com.
 *
 * `live: true` tools appear in navigation, homepage, /calculators/, and sitemap.
 */

export type Tier = 1 | 2 | 3;
export type ToolCategory = 'condition' | 'pregnancy' | 'nutrition' | 'growth-age';

export interface Tool {
  slug: string;
  /** Visible H1 heading on the calculator page. */
  title: string;
  /** Exact <title> / og:title tag when different from H1. */
  seoTitle?: string;
  shortTitle: string;
  category: ToolCategory;
  species: Array<'dog' | 'cat' | 'human'>;
  /** Meta description, 140–160 characters. */
  description: string;
  /** Primary target keyword. */
  keyword: string;
  tier: Tier;
  live: boolean;
  /** Short line shown on cards. */
  blurb: string;
  /** Primary scientific reference. */
  sourceLabel: string;
  /** Optional custom OG image path (1200x630). */
  image?: string;
  /** Optional OG image alt text. */
  imageAlt?: string;
  /** ISO date for schema.org dateModified. */
  dateModified?: string;
  /** Human-readable update label. */
  updatedLabel?: string;
}

export const TOOLS: Tool[] = [
  {
    slug: 'dog-bcs',
    title: 'Dog Body Condition Score & BMI Calculator',
    shortTitle: 'Dog BCS & BMI',
    category: 'condition',
    species: ['dog'],
    description:
      'Calculate your dog’s Body Condition Score (1–9 WSAVA scale), ideal weight range, body fat estimate, and safe daily calories by breed.',
    keyword: 'dog body condition score calculator',
    tier: 1,
    live: true,
    blurb: 'Guided 1–9 WSAVA condition assessment, ideal weight target, and breed-aware calorie plan.',
    sourceLabel: 'WSAVA & Laflamme (1997)',
  },
  {
    slug: 'cat-bmi',
    title: 'Cat BMI Calculator (FBMI)',
    seoTitle: 'Cat BMI Calculator (FBMI) | Pet Condition Score',
    shortTitle: 'Cat BMI Calculator',
    category: 'condition',
    species: ['cat'],
    description:
      "Free cat BMI calculator: enter rib and leg measurements to estimate body fat, see your cat's 1–9 condition score and a safe target weight.",
    keyword: 'cat bmi calculator',
    tier: 1,
    live: true,
    blurb: 'Feline Body Mass Index from rib & leg measurements with visual guide and instant status.',
    sourceLabel: 'Hawthorne & Butterwick / WSAVA',
    imageAlt: 'Cat BMI Calculator (FBMI) — Feline Body Mass Index and 1–9 Body Condition Score',
    dateModified: '2026-12-07',
    updatedLabel: 'Updated Dec 2026',
  },
  {
    slug: 'dog-pregnancy',
    title: 'Dog Pregnancy Calculator: Due Date & Timeline',
    seoTitle: 'Dog Pregnancy Calculator: Due Date & Timeline',
    shortTitle: 'Dog Pregnancy',
    category: 'pregnancy',
    species: ['dog'],
    description:
      'Get an estimated due date, the 58–68 day window, and ultrasound and X-ray dates.',
    keyword: 'dog pregnancy calculator',
    tier: 1,
    live: true,
    blurb: '63-day due date, 58–68 day safe window, ultrasound & X-ray dates, and nutrition milestones.',
    sourceLabel: 'Canine Gestation Consensus (63d)',
    dateModified: '2026-12-07',
  },
  {
    slug: 'cat-pregnancy',
    title: 'Cat Pregnancy Calculator: Due Date & Timeline',
    seoTitle: 'Cat Pregnancy Calculator: Due Date & Timeline',
    shortTitle: 'Cat Pregnancy',
    category: 'pregnancy',
    species: ['cat'],
    description:
      "Estimate your cat's due date, delivery range and queening checklist.",
    keyword: 'cat pregnancy calculator',
    tier: 1,
    live: true,
    blurb: '64-day due date, 58–71 day delivery range, pinking-up milestone, and queening checklist.',
    sourceLabel: 'Feline Gestation Consensus (63–65d)',
    dateModified: '2026-12-07',
  },
  {
    slug: 'gestational-week',
    title: 'Gestational Week Calculator (LMP & Due Date)',
    shortTitle: 'Gestational Week',
    category: 'pregnancy',
    species: ['human'],
    description:
      'Free gestational week calculator. Enter your Last Menstrual Period (LMP) or due date to calculate exact gestational age in weeks and days.',
    keyword: 'gestational week calculator',
    tier: 1,
    live: true,
    blurb: 'Calculate exact gestational age in weeks and days by LMP or EDD with trimester milestones.',
    sourceLabel: "Naegele's Rule / ACOG",
  },
  {
    slug: 'dog-food-calculator',
    title: 'Dog Food Calculator: How Much to Feed Per Day',
    seoTitle: 'Dog Food Calculator: How Much to Feed Per Day',
    shortTitle: 'Dog Food Calculator',
    category: 'nutrition',
    species: ['dog'],
    description:
      'Calculate daily dog food amounts by weight, age, activity and neutered status in grams or cups.',
    keyword: 'dog food calculator',
    tier: 1,
    live: true,
    blurb: 'NRC 2006 daily dog calories converted directly to kcal/cup, grams, wet cans, and meal splits.',
    sourceLabel: 'NRC (2006)',
    dateModified: '2026-12-07',
    updatedLabel: 'Updated Dec 2026',
  },
  {
    slug: 'raw-feeding',
    title: 'Raw Feeding Calculator for Dogs: Daily Amounts',
    seoTitle: 'Raw Feeding Calculator for Dogs: Daily Amounts',
    shortTitle: 'Raw Feeding',
    category: 'nutrition',
    species: ['dog'],
    description:
      "Work out your dog's daily raw diet amounts and meat, bone and organ split.",
    keyword: 'raw feeding calculator for dogs',
    tier: 1,
    live: true,
    blurb: 'Exact daily & weekly grams/oz for muscle meat, raw meaty bone, liver, organs, and veggies.',
    sourceLabel: 'BARF / PMR & NRC (2006)',
    dateModified: '2026-12-07',
  },
  {
    slug: 'puppy-growth-calculator',
    title: 'Puppy Growth Calculator: Predict Adult Weight',
    seoTitle: 'Puppy Growth Calculator: Predict Adult Weight',
    shortTitle: 'Puppy Growth',
    category: 'growth-age',
    species: ['dog'],
    description:
      'Free puppy weight calculator: enter age and weight to see a projected adult weight and growth curve.',
    keyword: 'puppy growth calculator',
    tier: 2,
    live: true,
    blurb: 'Predict adult weight and month-by-month growth from breed size class, age, and weight.',
    sourceLabel: 'WALTHAM Growth Standards (Salt et al., 2017; Hawthorne et al., 2004)',
    dateModified: '2026-12-08',
  },
  {
    slug: 'cat-age-calculator',
    title: 'Cat Years to Human Years Calculator & Age Chart',
    seoTitle: 'Cat Years to Human Years Calculator & Age Chart',
    shortTitle: 'Cat Age Calculator',
    category: 'growth-age',
    species: ['cat'],
    description:
      "Find your cat's age in human years instantly, with a cat years vs human years chart by life stage.",
    keyword: 'cat years to human years',
    tier: 1,
    live: true,
    blurb: 'Convert cat years to human years (or reverse) with AAHA/AAFP feline life stages.',
    sourceLabel: 'Veterinary Feline Aging Rule & 2021 AAHA/AAFP Life Stages',
    dateModified: '2026-12-08',
    updatedLabel: 'Updated Dec 2026',
  },
  {
    slug: 'dog-age-calculator',
    title: 'Dog Years to Human Years Calculator: How Old Is My Dog?',
    seoTitle: 'Dog Years to Human Years Calculator: How Old Is My Dog?',
    shortTitle: 'Dog Age Calculator',
    category: 'growth-age',
    species: ['dog'],
    description:
      'See how old your dog is in human years with a research-based formula, not the old 7× rule.',
    keyword: 'dog years to human years',
    tier: 1,
    live: true,
    blurb: 'Size-stratified dog-to-human age converter (and reverse solver) plus age-estimation guide.',
    sourceLabel: 'Veterinary Size-Stratified Aging Rule & 2019 AAHA Life Stages',
    dateModified: '2026-12-08',
    updatedLabel: 'Updated Dec 2026',
  },
];

export const CATEGORY_LABELS: Record<ToolCategory, string> = {
  condition: 'Body Condition & BMI',
  pregnancy: 'Pregnancy & Gestation',
  nutrition: 'Calories & Feeding',
  'growth-age': 'Growth & Age',
};

export function liveTools(): Tool[] {
  return TOOLS.filter((t) => t.live);
}

export function getTool(slug: string): Tool | undefined {
  return TOOLS.find((t) => t.slug === slug);
}

export function getToolsByCategory(category: ToolCategory): Tool[] {
  return liveTools().filter((t) => t.category === category);
}
