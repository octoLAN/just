import { Skill, SynergyItem, ProcessStep } from './types';

// pc sachen die ich kann
export const KRASSE_PC_SKILLS: Skill[] = [
  { name: 'WordPress', level: 4, fullMark: 5 },
  { name: 'Elementor', level: 3, fullMark: 5 },
  { name: 'HTML', level: 2, fullMark: 5 },
  { name: 'CSS', level: 1, fullMark: 5 },
];

// hacker zeug
export const CODE_ZEUG: Skill[] = [
  { name: 'C', level: 3, fullMark: 5 },
  { name: 'Python', level: 2, fullMark: 5 },
  { name: 'Java', level: 2, fullMark: 5 },
];

// warum das zusammen passt
export const COMBO_LISTE: SynergyItem[] = [
  {
    area: 'Content-Management',
    function: 'Erstellung von Blogbeiträgen oder Social-Media-Texten aus vorhandenen Daten.'
  },
  {
    area: 'Kundenfeedback',
    function: 'Automatische Analyse und Zusammenfassung von Rezensionen in einem wöchentlichen Report.'
  },
  {
    area: 'Anfragen-Management',
    function: 'Vorab-Klassifizierung von Kontaktformularen nach Dringlichkeit und Erstellung von Antwortentwürfen.'
  },
  {
    area: 'Datenverarbeitung',
    function: 'Extraktion von Informationen aus hochgeladenen Dokumenten und Strukturierung in Tabellen.'
  }
];

// so läuft das ab
export const ABLAUF_PLAN: ProcessStep[] = [
  {
    stepNumber: 1,
    title: 'Analyse',
    description: 'Wir prüfen Ihren aktuellen Bedarf im Webdesign oder in der Prozessautomatisierung.'
  },
  {
    stepNumber: 2,
    title: 'Umsetzung',
    description: 'Ich erstelle Ihre Webseite mit WordPress/Elementor und entwickle bei Bedarf die passende KI-Logik mit Google Opal.'
  },
  {
    stepNumber: 3,
    title: 'Bereitstellung',
    description: 'Sie erhalten eine schlüsselfertige Lösung, die sowohl Ihre Außenwirkung stärkt als auch Ihre internen Abläufe effizienter gestaltet.'
  }
];