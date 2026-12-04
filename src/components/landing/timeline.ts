export const chapters = [
  {
    id: "origin",
    topic: "Our story",
    title: "Every harvest",
    accent: "has a story.",
    text: "Across Bangladesh, food begins with the people who work the soil, tend the water and raise the animals that feed us.",
    from: 0,
    to: 4.2,
    space: 0.95,
  },
  {
    id: "seeds",
    topic: "What it takes to grow",
    title: "Every harvest begins",
    accent: "with something smaller.",
    text: "A seed, a chick, a fish fingerling or a bag of feed is where a producer’s work begins. The right inputs make a harvest possible.",
    from: 4.2,
    to: 9.93,
    space: 1.06,
  },
  {
    id: "producers",
    topic: "The people behind our food",
    title: "They grow what",
    accent: "sustains us.",
    text: "Crop farmers, fishers, poultry keepers, dairy farmers and livestock producers feed our families and sustain rural livelihoods.",
    from: 9.93,
    to: 15.6,
    space: 1,
  },
  {
    id: "pricing",
    topic: "How food reaches us",
    title: "The journey",
    accent: "is not always fair.",
    text: "When a harvest changes hands through unnecessary resale layers, families can pay more while the people who grew it take home less.",
    from: 15.6,
    to: 18.7,
    space: 0.9,
  },
  {
    id: "closer",
    topic: "The marketplace",
    title: "What if we brought",
    accent: "them closer?",
    text: "Khamar bhAi is a nationwide marketplace prototype that connects producers directly with the families buying their food.",
    from: 18.7,
    to: 20.2,
    space: 0.87,
  },
  {
    id: "innovation",
    topic: "Intelligent group buying",
    title: "A smarter way",
    accent: "to trade.",
    text: "Nearby buyers can combine demand into one order. Producers see a larger buying opportunity, and families can share the journey’s cost.",
    from: 20.2,
    to: 22.84,
    space: 0.92,
  },
  {
    id: "quality",
    topic: "Quality and fraud checks",
    title: "Know what",
    accent: "you’re buying.",
    text: "Illustrative checks flag visible quality issues and suspicious listings for review, helping buyers make a more informed decision.",
    from: 22.84,
    to: 23.94,
    space: 0.79,
  },
  {
    id: "price",
    topic: "Delivery-aware price recommendations",
    title: "See the price",
    accent: "of the whole trip.",
    text: "Suggested prices account for delivery. Buyers can see what goes to the producer and what covers getting the harvest to their door.",
    from: 23.94,
    to: 25.12,
    space: 0.86,
  },
  {
    id: "voice",
    topic: "Bangla voice listing",
    title: "List it in",
    accent: "your own words.",
    text: "The prototype shows how a producer could describe their harvest aloud in Bangla and review the draft before listing it.",
    from: 25.12,
    to: 26.7,
    space: 0.81,
  },
  {
    id: "delivery",
    topic: "District-wise delivery",
    title: "Bringing Bangladesh",
    accent: "closer.",
    text: "District mediators bring individual orders and collective purchases to each doorstep. Buyers can also collect directly from the producer without a delivery fee.",
    from: 26.7,
    to: 32.28,
    space: 1.2,
  },
  {
    id: "inputs",
    topic: "A future input marketplace",
    title: "Beyond",
    accent: "the harvest.",
    text: "We envision a place where producers can find seeds, chicks, fingerlings, feed and other materials for the next growing season.",
    from: 32.28,
    to: 32.89,
    space: 0.93,
  },
  {
    id: "family",
    topic: "Our vision",
    title: "From the first seed",
    accent: "to the family table.",
    text: "Fairer trade can give producers more room to grow and bring families closer to the people who feed them.",
    from: 32.89,
    to: 38,
    space: 1.18,
  },
] as const;

export const scrollLength = chapters.reduce(
  (total, chapter) => total + chapter.space,
  0,
);
export const chapterStarts = chapters.map((_, index) =>
  chapters.slice(0, index).reduce((total, chapter) => total + chapter.space, 0),
);

const clamp = (n: number) => Math.min(1, Math.max(0, n));
function smooth(n: number) {
  const x = clamp(n);
  return x * x * (3 - 2 * x);
}

export function sampleStory(progress: number) {
  const position = clamp(progress) * scrollLength;
  let index = chapterStarts.findLastIndex((start) => position >= start);
  index = Math.max(0, index);
  const chapter = chapters[index];
  const local = clamp((position - chapterStarts[index]) / chapter.space);
  const inView = index === 0 ? 1 : smooth(local / 0.17);
  const outView =
    index === chapters.length - 1 ? 1 : smooth((1 - local) / 0.16);

  return {
    index,
    time: chapter.from + (chapter.to - chapter.from) * local,
    opacity: Math.min(inView, outView),
    offset: (1 - inView) * 17 - (1 - outView) * 15,
    inputs:
      chapter.id === "inputs"
        ? smooth(local / 0.24) * smooth((1 - local) / 0.32)
        : 0,
  };
}
