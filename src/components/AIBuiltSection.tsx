import { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, BadgeCheck } from "lucide-react";
import { ProjectCard } from "./ProjectCard";
import { quietcrewOffers } from "@/data/quietcrewOffers";
import { AICarousel } from "./AICarousel";
import { GitHubActivity } from "./GitHubActivity";
import { TreeOfLife, VineTendril, LotusLeaves } from "@/assets/motifs/Motifs";
import { PanelLabel } from "./PanelLabel";

export type Project = {
  id: number;
  title: string;
  award?: string;
  platform: string;
  hook: string;
  links: { label: string; url: string; icon?: "external" | "github" }[];
};

const aiProducts: Project[] = [
  {
    id: 1,
    title: "Recipe2Reel",
    award: "Winner, ElevenLabs ElevenCreative Challenge",
    platform: "ElevenLabs",
    hook: "One-click AI reels for food creators: image, video, voiceover and music chained into a single template.",
    links: [
      {
        label: "Build story",
        url: "https://neelanjana.substack.com/p/i-entered-an-ai-challenge-on-a-whim",
      },
    ],
  },
  {
    id: 11,
    title: "AfterBell Collective",
    platform: "Lovable",
    hook: "An after-school booking demo that follows one place from parent enquiry to school dismissal: availability, timetable clashes, sibling pricing, and the register and payment record the provider is left with.",
    links: [
      {
        label: "Walkthrough",
        url: "https://contra.com/p/XB26PL3P-lessposting-this-for-the-second?r=neelanjana_basu_sr293gut",
      },
    ],
  },
  {
    id: 12,
    title: "STASH",
    platform: "Lovable",
    hook: "An AI research workspace for unfinished ideas: import old notes or a public repository, and KROWE checks them against live web sources, then shows quotations, links and a build now, watch or park call.",
    links: [
      {
        label: "Live",
        url: "https://buildyourstash.lovable.app/",
      },
    ],
  },
  {
    id: 13,
    title: "Kitty Gift Circle",
    platform: "Lovable",
    hook: "Group gifting built for the PayPal AI Hackathon: one link, a shared pot, card signatures and gift suggestions that fit the budget, with PayPal authorisations recalculating each share against the final price.",
    links: [
      {
        label: "Live",
        url: "https://kitty-gift-circle.lovable.app/",
      },
    ],
  },
  {
    id: 2,
    title: "Slack Agent for Invisible Work",
    award: "Winner, Slack × Supermums London Hackathon",
    platform: "Slack + Replit",
    hook: "A Slack agent that surfaces the invisible work across teams, built and won at the offline Slack × Supermums hackathon in London.",
    links: [
      {
        label: "Build story",
        url: "https://neelanjana.substack.com/p/i-cooked-up-a-slack-agent-that-makes",
      },
      {
        label: "GitHub",
        url: "https://github.com/neelanjanabasu13/receipts-app",
        icon: "github",
      },
    ],
  },
  {
    id: 7,
    title: "PM Sandbox",
    platform: "Bolt.new",
    hook: "A flight simulator for product-manager interviews. Practice 3,400+ real product sense/execution/strategy questions with guided, gamified drills and AI feedback.",
    links: [
      {
        label: "Live",
        url: "https://product-sense-sandbox.bolt.host/",
      },
      {
        label: "GitHub",
        url: "https://github.com/neelanjanabasu13/pm-sandbox",
        icon: "github",
      },
    ],
  },
  {
    id: 10,
    title: "It's Day 1",
    platform: "Lovable",
    hook: "Turn the thing you just shipped into real distribution picks, with links, specific actions, and honest guidance on where to show up first.",
    links: [
      {
        label: "Live",
        url: "https://it-is-day1.lovable.app/",
      },
      {
        label: "GitHub",
        url: "https://github.com/neelanjanabasu13/it-is-day1",
        icon: "github",
      },
    ],
  },
  {
    id: 6,
    title: "Email Agent",
    platform: "Codex",
    hook: "My first AI agent: automating email triage and drafting end to end, the build that started the Shipping Anyway series.",
    links: [
      {
        label: "Build story",
        url: "https://neelanjana.substack.com/p/shipping-anyway-series",
      },
      {
        label: "GitHub",
        url: "https://github.com/neelanjanabasu13/task-digest-agent",
        icon: "github",
      },
    ],
  },
  {
    id: 3,
    title: "Assembli",
    platform: "Omma",
    hook: "Interactive 3D assembly guides for furniture retailers. Flat-pack returns cost $20-30 per unit; one in five is a comprehension failure.",
    links: [
      {
        label: "Live",
        url: "https://omma.build/p/matte-black-sneaker-studio-shot-xn5evb",
      },
      {
        label: "Build story",
        url: "https://substack.com/home/post/p-207773480",
      },
    ],
  },
  {
    id: 4,
    title: "Decision Gym",
    platform: "Figma Make",
    hook: "Polymarket for life decisions: practice judgment, get scored, build calibration.",
    links: [
      {
        label: "Live",
        url: "https://flower-plugin-92759538.figma.site/",
      },
      {
        label: "GitHub",
        url: "https://github.com/neelanjanabasu13/DecisionGym",
        icon: "github",
      },
      {
        label: "Build story",
        url: "https://substack.com/home/post/p-207773480",
      },
    ],
  },
  {
    id: 5,
    title: "VenueScout",
    platform: "Codex",
    hook: "An AI agent that sourced and contacted venues for a toddler's birthday party, end to end.",
    links: [
      {
        label: "Build story",
        url: "https://neelanjana.substack.com/p/building-an-ai-agent-to-find-my-toddlers",
      },
      {
        label: "GitHub",
        url: "https://github.com/neelanjanabasu13/venuescout-automation",
        icon: "github",
      },
    ],
  },
  {
    id: 8,
    title: "Product Genome Studio",
    platform: "Lovable",
    hook: "A hands-on simulator for product judgment: pick customer journey patterns from companies that nailed them, see the trade-offs/conflicts, and synthesize the best of all worlds.",
    links: [
      {
        label: "Live",
        url: "https://productgenomestudio.lovable.app/",
      },
      {
        label: "GitHub",
        url: "https://github.com/neelanjanabasu13/productgenomestudio",
        icon: "github",
      },
      {
        label: "Build story",
        url: "https://devpost.com/software/product-genome-studio",
      },
    ],
  },
  {
    id: 9,
    title: "WhatNowKid Activity Finder",
    platform: "Lovable",
    hook: "An activity finder for parents scrambling to answer 'what now?'. It surfaces kid-friendly things to do based on the child's age, location, and mood.",
    links: [
      {
        label: "Live",
        url: "https://whatnowkid-activity-finder.lovable.app/",
      },
      {
        label: "GitHub",
        url: "https://github.com/neelanjanabasu13/whatnowkid-activity-finder",
        icon: "github",
      },
    ],
  },
];

const PERSONAL_IDS = new Set([7, 10, 6, 5, 9]);
type Frame = "business" | "hackathons" | "personal";
const FRAMES: { key: Frame; label: string }[] = [
  { key: "business", label: "My AI business" },
  { key: "hackathons", label: "Hackathons" },
  { key: "personal", label: "For myself" },
];

export const AIBuiltSection = () => {
  const [frame, setFrame] = useState<Frame>("business");
  const shown = aiProducts.filter((p) =>
    frame === "personal" ? PERSONAL_IDS.has(p.id) : !PERSONAL_IDS.has(p.id)
  );
  return (
    <section id="ai-products" className="py-12 bg-background relative">
      {/* Corner cluster */}
      <div className="absolute top-8 right-4 sm:right-10 opacity-80">
        <TreeOfLife size={48} />
      </div>
      {/* Margin punctuation */}
      <div className="absolute left-4 sm:left-10 top-1/2 opacity-60">
        <LotusLeaves size={28} />
      </div>

      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <PanelLabel panel="One" name="Now" />
          <h2 className="text-4xl sm:text-5xl font-medium text-foreground mb-4">
            WHAT I&apos;M BUILDING
          </h2>
          <p className="text-muted-foreground text-lg max-w-4xl mx-auto text-justify">
            After a decade at Amazon and the arrival of my second child, I took a career break. It turned out to be the most useful thing that could have happened to my curiosity. I spent it tinkering with every AI tool I could get my hands on! He is in nursery now and delighted about it, and the itch to build properly has come back. So has the appetite for a mission worth returning for.
          </p>
          <p className="text-muted-foreground text-lg max-w-4xl mx-auto text-justify mt-4">
            I founded Quietcrew Ltd, my own AI studio, where I take products from
            idea to paying customers on my own. Right now I have two off the
            shelf products live:{" "}
            <a
              href="https://quietcrew.ai/goldmine"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-foreground underline underline-offset-4 decoration-[#DC5A2E] hover:decoration-foreground"
            >
              Goldmine
            </a>{" "}
            finds London agencies their next client, and{" "}
            <a
              href="https://quietcrew.ai/outshine"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-foreground underline underline-offset-4 decoration-[#DC5A2E] hover:decoration-foreground"
            >
              Outshine
            </a>{" "}
            gives UK trades a free Google profile check. I also take on custom
            build projects for clients.
          </p>
          <p className="mt-3 text-center">
            <a
              href="https://lovable-partner-directory.lovable.app/partners/quietcrew"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-muted-foreground transition-colors hover:text-foreground"
            >
              <BadgeCheck className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
              Lovable Expert Partner, verified listing
            </a>
          </p>
          <div className="flex justify-center mt-6 opacity-80">
            <VineTendril size={18} />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div role="tablist" aria-label="Project frame" className="flex justify-center gap-2">
            {FRAMES.map((f) => (
              <button
                key={f.key}
                role="tab"
                aria-selected={frame === f.key}
                onClick={() => setFrame(f.key)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-colors ${
                  frame === f.key
                    ? "bg-foreground text-background border-foreground"
                    : "border-border text-foreground hover:border-foreground/40"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
          {frame === "business" ? (
            <BusinessOffers />
          ) : (
            <AICarousel key={frame} projects={shown} />
          )}
          <GitHubActivity />
        </motion.div>
      </div>
    </section>
  );
};

const BusinessOffers = () => (
  <div className="mt-8 grid gap-5 sm:grid-cols-2">
    {quietcrewOffers.map((offer, index) => (
      <motion.a
        key={offer.name}
        href={offer.url}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: index * 0.08 }}
        whileHover={{ y: -4 }}
        aria-label={`Visit ${offer.name}`}
        className="folk-card group flex flex-col p-6 bg-card"
        style={{ borderTop: `6px solid ${offer.accent}` }}
      >
        <div className="flex items-baseline justify-between gap-3 mb-2">
          <h4 className="text-lg font-medium text-foreground">{offer.name}</h4>
          <span className="text-sm font-medium text-foreground whitespace-nowrap">
            {offer.price}
          </span>
        </div>
        <span className="text-xs font-medium text-muted-foreground mb-3">
          {offer.audience}
        </span>
        <p className="text-muted-foreground text-sm flex-1 text-justify">
          {offer.hook}
        </p>
        <ExternalLink
          className="w-4 h-4 self-end text-foreground mt-4"
          aria-hidden="true"
        />
      </motion.a>
    ))}
  </div>
);
