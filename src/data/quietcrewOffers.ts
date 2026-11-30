export type QuietcrewOffer = {
  name: string;
  audience: string;
  price: string;
  hook: string;
  url: string;
  accent: string;
};

export const quietcrewOffers: QuietcrewOffer[] = [
  {
    name: "Goldmine",
    audience: "For agencies",
    price: "£49 per full scan",
    hook: "Finds local businesses in a London area and category you choose, checks their reputation against what Gemini, OpenAI and Claude actually say about them, and prepares the evidence and outreach drafts.",
    url: "https://quietcrew.ai/goldmine",
    accent: "#E8A33D",
  },
  {
    name: "Outshine",
    audience: "For UK trade businesses",
    price: "£19.99 Fix Pack",
    hook: "Compares a Google Business Profile against nearby rivals, then sells a Fix Pack with tailored instructions and ready-to-use wording so owners can apply the changes themselves.",
    url: "https://quietcrew.ai/outshine",
    accent: "#1B6E86",
  },
];
