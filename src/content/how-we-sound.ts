/** How We Sound copy. Source: Figma 40000535:2003 (hero :2006, sections :2038 :2058 :2073 :2123 :2177 :2310 :2330). */

import type { SubNavSection } from "@/components/layout/SubNav";

export const soundHero = {
  title: "How We",
  accent: "Sound",
  intro: [
    "Good design gets attention. Good words help it land.",
    "The way we talk should feel just as recognizably Deer Designer as the way we look. Clear, confident, human, and never more complicated than it needs to be.",
  ],
} as const;

export const soundSections: SubNavSection[] = [
  { id: "voice-tone", label: "Voice & Tone", theme: "dark" },
  { id: "writing-style", label: "Writing Style", theme: "light" },
  { id: "words-we-use", label: "Words & Phrases We Use", theme: "tint" },
  { id: "words-we-avoid", label: "Words & Phrases We Avoid", theme: "light" },
  { id: "messaging-principles", label: "Messaging Principles", theme: "dark" },
  { id: "key-brand-messages", label: "Key Brand Messages", theme: "light" },
  { id: "example-copy", label: "Example Copy", theme: "tint" },
];

/** Figma shows pagination 1–5 under the carousels, but only slide 1 exists in the design. */
export const SLIDE_COUNT = 5;

export const toneOfVoice = {
  title: "Tone of Voice",
  lead: "We’re clear, confident, and human. We know our stuff, but we don’t need to sound like we’re trying to prove it. We keep things straightforward, add personality where it helps, and never hide a simple idea behind complicated words.",
  inShortLabel: "In short:",
  inShort: " smart, approachable, direct, and a little playful. Never stiff, corporate, or trying too hard.",
  /** `at` = knob centre on the 787px Figma track. */
  sliders: [
    { from: "Formal", to: "Friendly", at: 594 },
    { from: "Careful", to: "Spontaneous", at: 518 },
    { from: "Traditional", to: "Progressive", at: 560 },
    { from: "Exclusive", to: "Accessible", at: 518 },
    { from: "Serious", to: "Playful/Humorous", at: 547 },
    { from: "Mainstream", to: "Edgy", at: 358 },
  ],
} as const;

export const writingStyle = {
  title: "Writing Style",
  leadBold: "Say it like a human. ",
  lead: "Keep things clear, conversational, and easy to understand. Shorter is usually better. Clever is great, but never at the expense of clarity.",
  image: {
    src: "/images/how-we-sound/writing-style-laptop.webp",
    alt: "Laptop showing a Deer Designer request thread where the designer asks a clear, friendly question about EPS files",
  },
} as const;

export const wordsWeUse = {
  title: "Words & Phrases We Use",
  leadBold: "Our words, our way. ",
  lead: "The phrases and language that naturally sound like us. Use them to keep our communication feeling consistent and distinctly Deer Designer.",
  cardTitle: "Words we use",
  items: ["“We’ll take care of it.”", "“Could you send us…”", "“We’ll make it better.”", "“Just a heads-up…”"],
} as const;

export const wordsWeAvoid = {
  title: "Words & Phrases We Avoid",
  leadBold: "Things we just don't say.",
  lead: " Skip the jargon, corporate speak, empty buzzwords, and anything that sounds like it came from a boardroom.",
  cardTitle: "Words we avoid",
  items: [
    "“Leverage our expertise.”",
    "“Streamline the workflow.”",
    "“At your earliest convenience.”",
    "“Per our previous correspondence.”",
  ],
} as const;

export const messaging = {
  title: "Messaging Principles",
  leadBold: "What every message should do. ",
  lead: "Be useful. Be clear. Be confident. Whether we're selling, explaining, presenting, or simply saying hello, our message should have a point.",
  chat: {
    url: "buckboard.ai",
    avatar: "DD",
    name: "Deer Designer",
    role: "your design team",
    status: "online",
    messages: [
      { from: "Client", text: "Hey! Can you give me an update on the homepage design?" },
      {
        from: "Deer Designer",
        text: "Absolutely! The homepage is ready for your review. We’ve updated the hero section, refined the typography, and applied the feedback from the last round.",
      },
      { from: "Client", text: "Can you make the headline stand out more?" },
      {
        from: "Deer Designer",
        text: "Absolutely. We’ll increase the contrast, adjust the spacing, and give it more visual weight. We’ll have the update ready for you shortly.",
      },
    ],
  },
  notes: { clear: "Be clear", confident: "Be confident" },
} as const;

const placeholder = {
  title: "This is just a placeholder.",
  body: "This is just placeholder text. Don’t be alarmed, this is just here to fill up space since your finalized copy isn’t ready yet. Once we have your content finalized, we’ll replace this placeholder text with your real content.",
  icon: "/images/icons/application-window.svg",
} as const;

export const keyMessages = {
  title: "Key Brand Messages",
  leadBold: "The big things we want people to know. ",
  lead: "The core ideas behind Deer Designer, from what we do and who we help to why we're different.",
  card: placeholder,
} as const;

export const exampleCopy = {
  title: "Example Copy",
  leadBold: "Put it into practice. ",
  lead: "Real examples of how our voice shows up across websites, social, presentations, emails, and everywhere else we put words to work.",
  card: placeholder,
} as const;
