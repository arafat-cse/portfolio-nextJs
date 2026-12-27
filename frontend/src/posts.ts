// Blog posts. Add a new object here and it gets its own page and sitemap entry.
export type Post = {
  slug: string;
  title: string;
  category: string;
  date: string;
  image: string;
  imageAlt: string;
  excerpt: string;
  sections: { heading?: string; text: string }[];
};

export const posts: Post[] = [
  {
    slug: "facebook-page-marketing-small-business",
    title: "Facebook page marketing for a small business: where to start",
    category: "Social media",
    date: "2026-12-27",
    image: "/blog/facebook-page.svg",
    imageAlt: "A business page on a phone with a customer message",
    excerpt: "Before spending on ads, make sure a visitor can tell what you sell and how to buy it.",
    sections: [
      { text: "Many small businesses in Bangladesh sell through a Facebook page. Before paying to send people there, open the page as a stranger would." },
      { heading: "Fix the basics first", text: "Can you tell in a few seconds what is sold? Is there a phone number or a message button? Are prices or price ranges easy to find? If not, ads will bring people who leave with the same questions." },
      { heading: "Post what buyers ask about", text: "Read your inbox. The questions people send again and again are your next posts: size, delivery time, warranty, how to order. One post, one answer." },
      { heading: "Keep a pace you can hold", text: "Three useful posts every week are better than ten in one week and then silence. Plan a week ahead so busy days do not stop you." },
    ],
  },
  {
    slug: "product-video-first-three-seconds",
    title: "Product videos: what to do with the first three seconds",
    category: "Video",
    date: "2026-12-27",
    image: "/blog/product-video.svg",
    imageAlt: "A video frame with the first three seconds marked",
    excerpt: "People decide very quickly whether to keep watching. Show the product and the problem at once.",
    sections: [
      { text: "A product video usually plays in a feed, between other things, often with the sound off. The opening has to work under those conditions." },
      { heading: "Start with the product in use", text: "Skip the long logo animation. Show the machine running, the switch turning on a light, or the product in someone's hand." },
      { heading: "Add text on screen", text: "A short line of text tells a silent viewer what they are seeing. Keep it large enough to read on a phone." },
      { heading: "One video, one point", text: "Choose a single benefit. If there are three, make three short videos and see which one people watch to the end." },
    ],
  },
  {
    slug: "boost-post-or-ads-manager",
    title: "Boost post or Ads Manager: which should you use?",
    category: "Paid ads",
    date: "2026-12-27",
    image: "/blog/ads-manager.svg",
    imageAlt: "An ad creative next to a results chart",
    excerpt: "Boosting is quick. Ads Manager gives you control over the goal, the audience and the test.",
    sections: [
      { text: "Both spend money to show your content to more people. The difference is how much you can decide." },
      { heading: "When boosting is enough", text: "You have a post that already gets good response and you want more local people to see it. Boost it with a small budget and a clear location." },
      { heading: "When to use Ads Manager", text: "You want messages, website visits or sales, not only reactions. Ads Manager lets you choose that goal, compare two creatives and see which audience responded." },
      { heading: "Before you spend", text: "Decide what result counts as success and who will reply to the messages. A good ad with a slow reply still loses the customer." },
    ],
  },
];

export const readMinutes = (p: Post) =>
  Math.max(1, Math.ceil(p.sections.map((s) => s.text).join(" ").split(/\s+/).length / 200));

export const formatDate = (iso: string) =>
  new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(iso));
