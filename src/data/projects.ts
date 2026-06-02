/**
 * projects.ts — Single source of truth for all portfolio projects.
 *
 * Adding a new project:
 *   1. Add a thumbnail to /public/img_projects/
 *   2. Append a new object to the `projects` array below.
 *
 * The homepage grid, navbar dropdown, static routes, and prev/next navigation
 * are all derived automatically from this array — no other file needs updating.
 */

/* ── Types ─────────────────────────────────────────────────────────────────── */

/** A coloured badge displayed on the project detail page */
export type ProjectRole = {
  label: string; // visible text on the badge (e.g. "Direction")
  color: string; // Tailwind bg-* class (e.g. "bg-orange-500")
};

/** Full data shape for a single portfolio project */
export type ProjectItem = {
  /** URL segment — becomes /projects/<slug> */
  slug: string;
  /** Small text rendered above the title (currently always "Projects") */
  eyebrow: string;
  /** Full project title shown in the page heading and navigation */
  title: string;
  /** Ordered list of creative roles fulfilled on this project */
  roles: ProjectRole[];
  /** One or more paragraphs of descriptive text (rendered as separate <p> tags) */
  description: string[];
  /** Platform that hosts the video embed */
  videoType: "youtube" | "vimeo";
  /** Full iframe src URL for the video embed */
  videoEmbedUrl: string;
  /** Path relative to /public used for the homepage grid thumbnail card */
  thumbnailImage: string;
};

/* ── Role colour map ────────────────────────────────────────────────────────
   Maps each role name to a Tailwind background colour class.
   To add a new role: add a key here and TypeScript will enforce it
   everywhere the `role()` helper is used. */
const ROLE_COLORS = {
  Marketing:                 "bg-amber-500",
  Film:                      "bg-blue-500",
  Editing:                   "bg-cyan-500",
  "Color Grading":           "bg-rose-500",
  Direction:                 "bg-orange-500",
  Filming:                   "bg-sky-500",
  Edition:                   "bg-teal-500",
  Concept:                   "bg-violet-500",
  "Creative Direction":      "bg-fuchsia-500",
  "Talent Direction":        "bg-indigo-500",
  Interview:                 "bg-emerald-500",
  Production:                "bg-lime-600",
  Sound:                     "bg-purple-500",
  "Motion Graphics":         "bg-pink-500",
  Rebranding:                "bg-purple-600",
  Event:                     "bg-blue-600",
  "Music Design":            "bg-red-500",
  "Color Grading(End-to-end)": "bg-rose-600",
} as const;

/** Union type of all valid role names — derived automatically from ROLE_COLORS */
type RoleLabel = keyof typeof ROLE_COLORS;

/**
 * Helper that creates a ProjectRole object from a label string.
 * TypeScript will error at build time if an unknown role name is used.
 */
const role = (label: RoleLabel): ProjectRole => ({
  label,
  color: ROLE_COLORS[label],
});

/* ── Projects ───────────────────────────────────────────────────────────────
   Order here controls the order in the homepage grid and the prev/next
   navigation sequence on each project detail page. */
export const projects: ProjectItem[] = [
  {
    slug: "psg",
    thumbnailImage: "/img_projects/psg.png",
    eyebrow: "Projects",
    title: "PSG x Fabricks Campaign Video",
    roles: [role("Marketing"), role("Film"), role("Editing"), role("Color Grading")],
    description: [
      "In a recent project, I worked on a campaign connecting Paris Saint-Germain and Fabricks, a sister company of MatchWornShirt specialized in chip technology for authenticated and auctioned jerseys. This collaboration aimed to highlight Fabricks' innovative approach to ensuring authenticity in the world of football memorabilia.",
      "As part of the campaign, we produced a video featuring PSG player Barcola, capturing his involvement and emphasizing the seamless integration of technology and sports. This project showcased my ability to manage creative campaigns, deliver high-quality content, and collaborate with renowned brands and athletes to bring impactful stories to life.",
    ],
    videoType: "youtube",
    videoEmbedUrl: "https://www.youtube.com/embed/qVy26vTEM5E",
  },
  {
    slug: "romanista",
    thumbnailImage: "/img_projects/romanista.png",
    eyebrow: "Projects",
    title: "MatchWornShirt – What It Means To Be A Romanista",
    roles: [role("Direction"), role("Marketing"), role("Filming"), role("Edition"), role("Color Grading")],
    description: [
      "Experience the emotion of an 80-year-old Romanista returning to the stadium after 20 years, driven by his love for his granddaughter. A story of passion, legacy, and the eternal devotion to the club that transcends generations.",
    ],
    videoType: "youtube",
    videoEmbedUrl: "https://www.youtube.com/embed/iRO-Z5C3ABE",
  },
  {
    slug: "poppy",
    thumbnailImage: "/img_projects/poppy.png",
    eyebrow: "Projects",
    title: "MatchWornShirt & Premier League - Poppy's Appeal",
    roles: [role("Marketing"), role("Edition"), role("Color Grading")],
    description: [
      "Experience the unity as English football teams proudly sport the Poppy on their jerseys in collaboration with Matchwornshirt. Join us in honoring their legacy.",
    ],
    videoType: "youtube",
    videoEmbedUrl: "https://www.youtube.com/embed/X2cBywAaDec",
  },
  {
    slug: "pink-october",
    thumbnailImage: "/img_projects/pink_october.png",
    eyebrow: "Projects",
    title: "MatchWornShirt & Sporting CP - Pink October Campaign",
    roles: [role("Concept"), role("Direction"), role("Filming"), role("Edition"), role("Color Grading")],
    description: [
      "I recently worked on a meaningful project for Sporting CP's Pink October campaign in collaboration with Matchwornshirt. My role encompassed conceptualizing, filming, and editing a video that aimed to raise awareness for breast cancer.",
      "This campaign required a thoughtful and creative approach to convey its message effectively, balancing Sporting CP's identity with the campaign's emotional impact. The final video not only captured the spirit of solidarity but also showcased my ability to manage end-to-end content production for a cause-driven initiative.",
    ],
    videoType: "youtube",
    videoEmbedUrl: "https://www.youtube.com/embed/h7cau1DnOtQ",
  },
  {
    slug: "navas",
    thumbnailImage: "/img_projects/navas.png",
    eyebrow: "Projects",
    title: "Frame The Game - Jesús Navas",
    roles: [
      role("Concept"), role("Creative Direction"), role("Talent Direction"),
      role("Interview"), role("Filming"), role("Production"),
      role("Edition"), role("Color Grading"),
    ],
    description: [
      "Collaboration with Frame The Game marking the closing chapter of Jesús Navas' career. Interview-led story celebrating his legacy—primarily with Sevilla FC—paired with the sale of his framed match-worn shirt collection (including select Spain NT pieces).",
    ],
    videoType: "youtube",
    videoEmbedUrl: "https://www.youtube.com/embed/qDD1sRCmvcw",
  },
  {
    slug: "damo",
    thumbnailImage: "/img_projects/damo.png",
    eyebrow: "Projects",
    title: "DAMÒ - Campaign Video",
    roles: [role("Direction"), role("Edition"), role("Color Grading"), role("Marketing"), role("Filming")],
    description: [
      "I recently collaborated with DAMÒ, an innovative brand focused on the integration of AI in fashion and lifestyle products. The video aimed to introduce DAMÒ's cutting-edge approach to intelligent design and showcase how AI is shaping new consumer experiences.",
      "Through creative storytelling and dynamic visuals, the video highlights DAMÒ's unique identity and its vision for the future. This project involved concept development, production, and post-production, and strengthened my experience in producing brand content that bridges technology and creativity.",
    ],
    videoType: "youtube",
    videoEmbedUrl: "https://www.youtube.com/embed/rhxB8GWpEmI",
  },
  {
    slug: "collector",
    thumbnailImage: "/img_projects/collector.jpg",
    eyebrow: "Projects",
    title: "MatchWornShirt – The Story of Mauro Patrizi",
    roles: [role("Direction"), role("Edition"), role("Color Grading"), role("Marketing"), role("Filming"), role("Production")],
    description: [
      "In this project, I explored the vital, often unseen role of Mauro Patrizi, Lazio's Kitman. Filmed at the Formello training ground with support from matchwornshirt and S.S. Lazio, we captured Mauro's stories and memories, highlighting the dedication behind every victory. This project brought to light the human element and passion that fuel football.",
    ],
    videoType: "youtube",
    videoEmbedUrl: "https://www.youtube.com/embed/RzxfMCt_JEo",
  },
  {
    slug: "event",
    thumbnailImage: "/img_projects/romero.png",
    eyebrow: "Projects",
    title: "Nana Fofie Kwaku Festival",
    roles: [role("Filming"), role("Editing"), role("Color Grading")],
    description: [
      "Live concert coverage of Nana Fofie at Kwaku Festival (Amsterdam). A music portrait centered on on-stage energy and audience connection, weaving intimate backstage beats with the power of the performance.",
    ],
    videoType: "youtube",
    videoEmbedUrl: "https://www.youtube.com/embed/5ZJ79dH0Jvs",
  },
  {
    slug: "sarah",
    thumbnailImage: "/img_projects/sarah.png",
    eyebrow: "Projects",
    title: "Sarah Eggar — Come On In Show",
    roles: [
      role("Direction"), role("Sound"), role("Motion Graphics"),
      role("Interview"), role("Filming"), role("Production"),
      role("Edition"), role("Color Grading(End-to-end)"),
    ],
    description: [
      "YouTube lifestyle series in the spirit of House Hunters International, hosted by Sarah Eggar. House tours, interviews, and conversations with people living abroad, exploring European homes and expat life.",
    ],
    videoType: "youtube",
    videoEmbedUrl: "https://www.youtube.com/embed/RaVa7NwNDfg",
  },
  {
    slug: "tardeo-1",
    thumbnailImage: "/img_projects/tardeo_1.png",
    eyebrow: "Projects",
    title: "Tardeo — 1st Episode: Lake Soul",
    roles: [
      role("Concept"), role("Creative Direction"), role("Rebranding"),
      role("Direction"), role("Filming"), role("Production"),
      role("Edition"), role("Color Grading"), role("Motion Graphics"),
    ],
    description: [
      "Rebrand launch episode for Tardeo. A visual manifesto of authenticity, freedom, and friends coming together in a natural, safe space—captured in a location that embodies the brand's living, organic energy.",
    ],
    videoType: "youtube",
    videoEmbedUrl: "https://www.youtube.com/embed/gTQLJkPxX0Y",
  },
  {
    slug: "tardeo-2",
    thumbnailImage: "/img_projects/tardeo_2.png",
    eyebrow: "Projects",
    title: "Tardeo — 2nd Episode: No One's Watching",
    roles: [
      role("Concept"), role("Creative Direction"), role("Rebranding"),
      role("Direction"), role("Filming"), role("Production"),
      role("Edition"), role("Color Grading"), role("Motion Graphics"),
    ],
    description: [
      "Who we are when no one's looking—alive, free, and fully ourselves through music. Captures Tardeo's sonic identity and the community the brand invites to its parties.",
    ],
    videoType: "youtube",
    videoEmbedUrl: "https://www.youtube.com/embed/d54KeyLw3iU",
  },
  {
    slug: "working",
    thumbnailImage: "/img_projects/working.jpg",
    eyebrow: "Projects",
    title: "FIFPRO Event - Working Session",
    roles: [role("Edition"), role("Color Grading"), role("Direction"), role("Filming")],
    description: [
      "In a recent project, I worked on a recap video for a major FIFPRO event, showcasing the organization's global efforts in advancing players' rights and well-being. The event gathered football professionals, union representatives, and key stakeholders to discuss the future of the sport.",
      "The goal of this video was to capture the energy of the event, key moments from the discussions, and highlight FIFPRO's impact through engaging storytelling. This project allowed me to manage on-site video production, conduct interviews, and deliver a polished piece that was used across FIFPRO's communication channels.",
    ],
    videoType: "youtube",
    videoEmbedUrl: "https://www.youtube.com/embed/tHtVmIpaS_E",
  },
  {
    slug: "collector-history",
    thumbnailImage: "/img_projects/collector.jpg",
    eyebrow: "Projects",
    title: "MatchWornShirt - Collector's History",
    roles: [role("Direction"), role("Edition"), role("Color Grading"), role("Marketing"), role("Filming"), role("Production")],
    description: [
      "Crafted a captivating series of episodes to embody the essence of MatchWornShirt, showcasing the stories of fans, coaching staff, collectors, and the collective memories that define football club culture. Produced compelling audiovisual content to illuminate the deep connection between clubs and their passionate fanbase, capturing the heart and soul of football fandom.",
    ],
    videoType: "youtube",
    videoEmbedUrl: "https://www.youtube.com/embed/gsU34ZPqrv4",
  },
  {
    slug: "vintage",
    thumbnailImage: "/img_projects/vintage.jpg",
    eyebrow: "Projects",
    title: "Wanna Vintage - Vintage Fashion Campaign",
    roles: [role("Direction"), role("Edition"), role("Marketing"), role("Music Design"), role("Filming"), role("Production"), role("Color Grading")],
    description: [
      "Conceptualized and produced a compelling series of episodes to showcase the essence of Wanna Vintage, an independent vintage fashion brand. Utilized Instagram as a platform to spotlight the diverse narratives behind second-hand clothing, emphasizing accessibility and the unique stories woven into each garment. Crafted engaging audiovisual content to celebrate the universal appeal and individuality of vintage fashion, resonating with a broad audience.",
    ],
    videoType: "youtube",
    videoEmbedUrl: "https://www.youtube.com/embed/UmtIvoXeQVQ",
  },
  {
    slug: "modric",
    thumbnailImage: "/img_projects/lazio.png",
    eyebrow: "Projects",
    title: "Frame The Game - Luka Modrić",
    roles: [role("Edition"), role("Color Grading"), role("Marketing")],
    description: [
      "In this project, I collaborated with Frame the Game to create a promotional video featuring Luka Modric. The campaign showcased 100 framed jerseys of Modric, blending sports and art in a unique way. This video highlighted the craftsmanship and passion behind each framed piece, capturing Modric's involvement and the excitement of the fans.",
    ],
    videoType: "youtube",
    videoEmbedUrl: "https://www.youtube.com/embed/DyzSUSL_pm0",
  },
  {
    slug: "silva",
    thumbnailImage: "/img_projects/silva.png",
    eyebrow: "Projects",
    title: "Frame The Game - David Silva",
    roles: [
      role("Concept"), role("Creative Direction"), role("Talent Direction"),
      role("Interview"), role("Filming"), role("Production"),
      role("Edition"), role("Color Grading"),
    ],
    description: [
      "Post-retirement portrait of David Silva reflecting on his Manchester City and Spain NT years. Intimate interview and narrative supporting the sale of framed shirts from his career.",
    ],
    videoType: "youtube",
    videoEmbedUrl: "https://www.youtube.com/embed/rwmXKFk2zYw",
  },
  {
    slug: "party",
    thumbnailImage: "/img_projects/event.jpg",
    eyebrow: "Projects",
    title: "MatchWornShirt – Partnership & Kitman Event",
    roles: [role("Event"), role("Editing")],
    description: [
      "In this project, I documented an exclusive event organized by Matchwornshirt, featuring partnerships with various teams and presented by the legendary Ruud Gullit.",
      "The event showcased the collaborative efforts between Matchwornshirt and the teams, highlighting the contributions of Kitmen and other key figures. Through compelling visuals and engaging storytelling, we brought to life the dedication and passion behind these partnerships, emphasizing their importance in the world of football.",
    ],
    videoType: "youtube",
    videoEmbedUrl: "https://www.youtube.com/embed/vj2HKva4Meo",
  },
  {
    slug: "blurred-party",
    thumbnailImage: "/img_projects/party.jpg",
    eyebrow: "Projects",
    title: "Blurred Party Videoclip",
    roles: [role("Direction"), role("Edition"), role("Color Grading"), role("Marketing"), role("Filming"), role("Production")],
    description: [
      "Crafted engaging clips from Backpack, a thrilling film exploring the repercussions of simple decisions leading to unexpected and perilous situations. Highlighted the movie's suspenseful and humorous moments, inviting viewers to experience the rollercoaster of twists and turns in this gripping narrative.",
    ],
    videoType: "youtube",
    videoEmbedUrl: "https://www.youtube.com/embed/0WnGp8wL980",
  },
  {
    slug: "cd_acero",
    // This project is displayed as the autoplaying hero reel on the homepage,
    // so it is intentionally excluded from the project grid (filtered in index.astro).
    // Replace thumbnailImage with /public/img_projects/cd_acero.jpg when available.
    thumbnailImage: "/img_projects/working.jpg",
    eyebrow: "Projects",
    title: "CD Acero Documental",
    roles: [role("Direction"), role("Filming"), role("Edition"), role("Color Grading")],
    description: [
      "Experience the near fall and rebirth of a historic football club: Club Deportivo Acero. A 360º process I directed, filmed, and edited, capturing the struggle, the uncertainty, and the collective effort to save an institution deeply rooted in regional football. A story of passion, resilience, and legacy, where a club on the edge of disappearance finds in its people the strength to rise again.",
    ],
    videoType: "youtube",
    videoEmbedUrl: "https://www.youtube.com/embed/neDyYedNo3M",
  },
];
