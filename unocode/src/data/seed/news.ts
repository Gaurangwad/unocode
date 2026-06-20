import type { NewsArticle } from "../types";

/**
 * Bengaluru newsroom — strictly city politics + the four UNOCODE domains
 * (tech, sports, clubs, hiring). No national/world wire. Bodies are short
 * editorial summaries; a live adapter would fill these from press RSS feeds
 * (The Hindu / TOI / Deccan Herald Bengaluru desks) keeping the same shape.
 */
export const newsArticles: NewsArticle[] = [
  {
    id: "news-politics-bbmp-wards",
    headline: "BBMP Ward Delimitation Cleared, Civic Polls Loom",
    dek: "243 wards finalised; the city braces for its first council election in years.",
    body:
      "The state government notified the long-delayed ward delimitation for the Bruhat Bengaluru Mahanagara Palike, setting the stage for civic elections. Residents' welfare associations across Indiranagar, HSR and Malleshwaram have welcomed the clarity but pressed for a firm poll date and a published voter roll before the monsoon session ends.",
    category: "politics",
    area: "mg-road",
    byline: "City Bureau",
    publication: "The Hindu — Bengaluru",
    sourceUrl: "https://www.thehindu.com/news/cities/bangalore/",
    publishedAt: "2026-06-19T07:30:00+05:30",
    placement: "lead",
  },
  {
    id: "news-tech-gcc-surge",
    headline: "Global Capability Centres Add 40,000 Roles in the City",
    dek: "Whitefield and ORR corridors lead a fresh wave of engineering hiring.",
    body:
      "A new industry report pegs Bengaluru as the country's runaway leader in Global Capability Centre expansion, with the bulk of new roles in platform engineering, data and applied AI. Outer Ring Road and Whitefield account for most of the absorption, tightening commercial vacancy and reviving demand along the Blue Line metro corridor.",
    category: "tech",
    area: "whitefield",
    byline: "Tech Desk",
    publication: "YourStory",
    sourceUrl: "https://yourstory.com/",
    publishedAt: "2026-06-18T18:10:00+05:30",
    placement: "secondary",
  },
  {
    id: "news-sports-chinnaswamy",
    headline: "Chinnaswamy to Host Three Internationals This Season",
    dek: "KSCA confirms India fixtures; phased ticketing to curb black-market sales.",
    body:
      "The Karnataka State Cricket Association confirmed that the M. Chinnaswamy Stadium will host three international fixtures this season, including a high-demand T20I against Australia in October. Tickets will release in phases through the official partner, with ID-linked entry to deter touts after last season's gate crush.",
    category: "sports",
    area: "mg-road",
    byline: "Sports Desk",
    publication: "Deccan Herald",
    sourceUrl: "https://www.deccanherald.com/",
    publishedAt: "2026-06-18T12:40:00+05:30",
    placement: "secondary",
  },
  {
    id: "news-hiring-jobfair",
    headline: "State-Backed Mega Job Fair Returns to Palace Grounds",
    dek: "Forty employers, free entry; skilling body targets 10,000 placements.",
    body:
      "The Karnataka Skill Development Corporation will anchor a two-day job fair at Palace Grounds next month, bringing together IT, retail and logistics employers. Organisers say roles span freshers to mid-career, with on-the-spot shortlisting and a dedicated counter for candidates with disabilities.",
    category: "hiring",
    area: "yeshwanthpur",
    byline: "Careers Desk",
    publication: "Times of India — Bengaluru",
    sourceUrl: "https://timesofindia.indiatimes.com/city/bangalore",
    publishedAt: "2026-06-17T16:00:00+05:30",
    placement: "brief",
  },
  {
    id: "news-clubs-cubbon",
    headline: "Cubbon Park's Sunday Clubs Get a Civic Code of Conduct",
    dek: "Run crews, pet meets and readers agree on shared timings and litter rules.",
    body:
      "After a season of crowding, the volunteer collectives that fill Cubbon Park each Sunday — runners, dog-parents, readers and chess players — have agreed an informal code with the horticulture department covering timings, noise and clean-up. Organisers call it a model for self-governed public-space use across the city's parks.",
    category: "clubs",
    area: "mg-road",
    byline: "City Bureau",
    publication: "Deccan Herald",
    sourceUrl: "https://www.deccanherald.com/",
    publishedAt: "2026-06-17T09:20:00+05:30",
    placement: "brief",
  },
  {
    id: "news-politics-metro",
    headline: "Metro Phase-3 Alignment Through ORR Gets Nod",
    dek: "Tech corridor commuters to gain a direct line by the next financial year.",
    body:
      "The Namma Metro Phase-3 alignment along the Outer Ring Road cleared a key approval, promising relief to the tech corridor's notorious peak-hour gridlock. Civic groups in Bellandur and Marathahalli want assured last-mile feeder buses bundled into the rollout rather than added as an afterthought.",
    category: "politics",
    area: "bellandur",
    byline: "City Bureau",
    publication: "The Hindu — Bengaluru",
    sourceUrl: "https://www.thehindu.com/news/cities/bangalore/",
    publishedAt: "2026-06-16T20:05:00+05:30",
    placement: "brief",
  },
  {
    id: "news-tech-foss",
    headline: "City to Host India's Largest Open-Source Summit",
    dek: "Maintainers and hardware tinkerers converge in September.",
    body:
      "Bengaluru will again host the country's largest free-and-open-source gathering this September, with a maintainer track, a hardware village and community-run halls. Organisers expect record student turnout and have added a scholarship pool for first-time speakers from outside the metros.",
    category: "tech",
    area: "yeshwanthpur",
    byline: "Tech Desk",
    publication: "YourStory",
    sourceUrl: "https://yourstory.com/",
    publishedAt: "2026-06-15T11:00:00+05:30",
    placement: "brief",
  },
];
