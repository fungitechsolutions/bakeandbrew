export const ADMISSION_STEPS = ["Personal", "Guardian", "Course", "Review"] as const;

/** Each step's heading: `title`, then `accent` in italics. */
export const ADMISSION_STEP_META = [
  {
    title: "Tell us",
    accent: "about you.",
    description:
      "Your name, contact details, and a photo help us prepare your student record.",
  },
  {
    title: "Emergency",
    accent: "contact.",
    description:
      "Someone we can reach quickly if we need to get in touch about your application.",
  },
  {
    title: "Choose your",
    accent: "program.",
    description:
      "Pick the courses you want to join, your preferred shift, and how you found us.",
  },
  {
    title: "Ready to",
    accent: "submit?",
    description:
      "Take a moment to review everything. You can still go back and edit any step.",
  },
] as const;
