export type Block = { type: "p"; text: string } | { type: "h2"; text: string } | { type: "ul"; items: string[] } | { type: "quote"; text: string };

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string; // ISO
  readingTime: string;
  tone: "deep" | "brand" | "soft" | "lavender" | "violet" | "neutral";
  cover?: { src: string; alt: string };
  body: Block[];
};

export const posts: Post[] = [
  {
    slug: "good-marketing-starts-before-the-first-campaign",
    cover: { src: "/images/blog-strategy.webp", alt: "Marketing strategy notes and books on a desk" },
    title: "Why good marketing starts before the first campaign",
    excerpt: "The most expensive marketing mistakes happen before anything is published. Here's what to get right first.",
    category: "Strategy",
    date: "2026-11-18",
    readingTime: "5 min read",
    tone: "brand",
    body: [
      { type: "p", text: "Most businesses come to marketing with a deliverable in mind: more posts, a new website, an ad campaign. That's understandable, because those are the things you can see. But the decisions that decide whether any of it works are made earlier, and they're usually invisible." },
      { type: "h2", text: "Know who you're really talking to" },
      { type: "p", text: "\"Everyone\" is not an audience. The clearer you are about who your best customers are, what they worry about and how they decide, the easier every later choice becomes, from the words on your homepage to the platforms you spend money on." },
      { type: "h2", text: "Decide what makes you different" },
      { type: "p", text: "If you can't explain in a sentence why someone should choose you over the business down the road, your marketing can't either. Positioning isn't a slogan. It's the reason behind every message you put out." },
      { type: "h2", text: "Agree on what success looks like" },
      { type: "p", text: "Followers, clicks and impressions are easy to count, but they're rarely the goal. Before a campaign goes live, agree on the business outcome you're after, whether that's enquiries, bookings or store visits, and make sure you can track it." },
      { type: "ul", items: ["Who is this for, specifically?", "What should they think, feel or do after seeing it?", "How will we know it worked?", "What will we change if it doesn't?"] },
      { type: "quote", text: "A campaign is only as good as the thinking that comes before it." },
      { type: "p", text: "None of this is glamorous, but it's the difference between marketing that looks busy and marketing that moves a business forward." },
    ],
  },
  {
    slug: "what-makes-a-business-stand-out-online",
    cover: { src: "/images/blog-brand.webp", alt: "Colour swatches and brand design samples" },
    title: "What makes a business stand out online?",
    excerpt: "Standing out rarely means being the loudest. It usually means being the clearest, most consistent and most human.",
    category: "Brand",
    date: "2026-10-28",
    readingTime: "4 min read",
    tone: "lavender",
    body: [
      { type: "p", text: "Scroll through any category online and you'll notice how similar most businesses sound. The same stock photos, the same promises, the same \"quality service at the best price\". Standing out starts with avoiding that sameness." },
      { type: "h2", text: "Clarity beats cleverness" },
      { type: "p", text: "People give you a few seconds. If your website or profile makes them work to understand what you do, they leave. Say what you do, who it's for and what to do next, in plain words." },
      { type: "h2", text: "Consistency builds recognition" },
      { type: "p", text: "When your colours, tone of voice and visual style are the same on your website, social media and signage, people start recognising you before they read your name. That familiarity turns into trust." },
      { type: "h2", text: "Show the people behind the business" },
      { type: "p", text: "Real photos of your team, your space and your work will always beat generic imagery. People buy from people, and showing who they'll be dealing with removes a lot of doubt." },
      { type: "ul", items: ["A clear one-line description of what you do", "A recognisable, consistent visual identity", "Real photography and video", "Proof: work, reviews and stories, used honestly"] },
    ],
  },
  {
    slug: "turn-social-media-attention-into-enquiries",
    cover: { src: "/images/blog-social.webp", alt: "Instagram app icon on a pink background" },
    title: "How to turn social media attention into meaningful enquiries",
    excerpt: "Likes are nice. Enquiries pay the bills. A few practical changes help bridge the gap between the two.",
    category: "Social",
    date: "2026-10-07",
    readingTime: "6 min read",
    tone: "soft",
    body: [
      { type: "p", text: "Plenty of businesses have engaged followers and an empty inbox. The attention is there; the path from attention to conversation isn't. Here's how to build it." },
      { type: "h2", text: "Make the next step obvious" },
      { type: "p", text: "Every profile and most posts should make it clear how to get in touch: a WhatsApp link, a booking page or a simple form. If people have to search for how to contact you, many won't." },
      { type: "h2", text: "Create content that answers real questions" },
      { type: "p", text: "Your customers ask the same questions before they buy. Turn those into reels, carousels and stories. Content that answers questions attracts people who are already close to a decision." },
      { type: "h2", text: "Respond quickly and like a human" },
      { type: "p", text: "A fast, friendly reply to a comment or DM often matters more than the post itself. Set up saved replies for common questions, but always sound like a person." },
      { type: "h2", text: "Use paid campaigns to reach warm audiences" },
      { type: "p", text: "Retargeting people who have already watched your videos or visited your website is often the most efficient spend. They know you; the ad just reminds them to act." },
      { type: "quote", text: "Attention is the start of the conversation, not the end of it." },
    ],
  },
];

export function formatDate(iso: string) {
  return new Date(iso + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
}
