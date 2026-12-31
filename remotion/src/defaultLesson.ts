import type {Lesson} from "./types";

export const DEMO_LESSON: Lesson = {
  schema_version: "1.0",
  question: "How do vaccines train the immune system?",
  title: "How Vaccines Train Your Immune System",
  subject: "Biology",
  theme: "midnight",
  summary:
    "A practice drill for your body's defense squad: how vaccines teach immune cells to recognize and defeat germs.",
  language: "en",
  fps: 30,
  width: 1920,
  height: 1080,
  scenes: [
    {
      id: "s1",
      heading: "Your Body's Defense Squad",
      narration:
        "Your immune system is like a superhero defense squad inside you. When a brand new germ sneaks in, figuring out how to fight it takes time, which can make you feel sick.",
      keywords: ["immune system", "germs", "body defense"],
      visual: {
        type: "title",
        elements: ["How Vaccines Train Your Body", "Your Immune Defense Squad"],
        props: {
          headline: "How Vaccines Train Your Body",
          subheadline: "Your Immune Defense Squad",
        },
      },
      duration_sec: 6,
    },
    {
      id: "s2",
      heading: "A Safe Practice Drill",
      narration:
        "A vaccine acts like a safe practice drill. It shows your defense team a harmless, weakened piece of a germ, just like giving your cells a wanted poster to inspect.",
      keywords: ["vaccine", "practice drill", "wanted poster"],
      visual: {
        type: "diagram",
        elements: [
          "Harmless Germ Piece",
          "Wanted Poster Clue",
          "Defense Cells Inspect",
        ],
        props: {
          nodes: [
            "Harmless Germ Piece",
            "Wanted Poster Clue",
            "Defense Cells Inspect",
          ],
          flow: "left_to_right",
        },
      },
      duration_sec: 7,
    },
    {
      id: "s3",
      heading: "Building Tools and Memory",
      narration:
        "Your cells study this clue and build special tools called antibodies to disarm it. Then, smart memory cells save the exact recipe so your body never forgets the shape.",
      keywords: ["antibodies", "memory cells", "immunity"],
      visual: {
        type: "diagram",
        elements: [
          "Antibodies: Custom Germ Catchers",
          "Memory Cells: Saved Battle Blueprint",
        ],
        props: {
          nodes: [
            "Antibodies: Custom Germ Catchers",
            "Memory Cells: Saved Battle Blueprint",
          ],
          flow: "left_to_right",
        },
      },
      duration_sec: 7,
    },
    {
      id: "s4",
      heading: "Instant Protection",
      narration:
        "If the real, dangerous germ ever tries to invade later, your squad recognizes it instantly. They unleash antibodies and knock it out before you even feel a sniffle.",
      keywords: ["protection", "quick response", "stay healthy"],
      visual: {
        type: "bullets",
        bullets: [
          "Recognize real germ instantly",
          "Release wave of antibodies",
          "Stay healthy and protected",
        ],
        props: {
          items: [
            "Recognize real germ instantly",
            "Release wave of antibodies",
            "Stay healthy and protected",
          ],
        },
      },
      duration_sec: 7,
    },
  ],
};
