// Migrated from the WordPress site. Keyword stuffing and leftover drafting text were removed.
export type Post = {
  slug: string;
  title: string;
  date: string;
  topic: string;
  paragraphs: string[];
  listTitle?: string;
  list?: string[];
  closing?: string;
};

export const posts: Post[] = [
  {
    slug: "how-custom-software-development-is-transforming-healthcare-in-2025",
    title: "How custom software is transforming healthcare",
    date: "2025-01-15",
    topic: "Healthcare",
    paragraphs: [
      "The healthcare industry continues to evolve rapidly, with custom software playing a pivotal role in improving patient care and operational efficiency. At Yaa Creations, we've seen firsthand how tailored software is changing healthcare delivery and management.",
      "Providers are increasingly moving away from one-size-fits-all products toward systems that address their specific needs. From electronic health records that integrate with existing workflows to AI-powered diagnostic tools, custom software helps professionals provide better care while reducing administrative burden.",
    ],
    listTitle: "Key benefits we've observed",
    list: ["Better patient data management and access", "Improved communication between providers", "Streamlined billing and insurance", "Stronger patient engagement through personalized portals"],
    closing: "As we continue to partner with healthcare organizations, we're committed to solutions that put both efficiency and patient care first.",
  },
  {
    slug: "the-rise-of-mobile-first-banking-trends-and-innovations",
    title: "Mobile-first banking: trends and innovations",
    date: "2025-01-10",
    topic: "Finance",
    paragraphs: [
      "Mobile banking has evolved from a convenience to a necessity. Our experience developing fintech solutions shows that financial institutions must take a mobile-first approach to stay competitive and meet customer expectations.",
      "Recent trends indicate that users spend 85% of their banking interaction time on mobile devices. This shift has pushed institutions to rethink their digital presence around intuitive, secure and feature-rich mobile experiences.",
    ],
    listTitle: "Critical success factors",
    list: ["Strong security without compromising usability", "Real-time transaction processing and notifications", "Personalized financial insights", "Integration with other financial services"],
  },
  {
    slug: "maximizing-roi-through-strategic-ux-ui-design",
    title: "Maximizing ROI through strategic UX/UI design",
    date: "2025-01-05",
    topic: "Design",
    paragraphs: [
      "UX and UI design are no longer just about aesthetics. They are investments that directly affect your bottom line. Thoughtful design can increase conversion, reduce support costs and improve retention.",
      "Understanding user behavior and preferences is essential for interfaces that both look good and perform well. Our data shows that companies investing in user-centered design see an average 30% increase in customer satisfaction and a 25% reduction in development costs.",
    ],
  },
  {
    slug: "the-future-of-retail-omnichannel-integration-strategies",
    title: "The future of retail: omnichannel integration",
    date: "2024-12-28",
    topic: "Retail",
    paragraphs: [
      "Modern retail depends on connecting physical and digital shopping. Our work with retail clients shows that effective omnichannel integration can increase revenue by up to 40% while improving customer satisfaction.",
    ],
    listTitle: "What a strong implementation includes",
    list: ["Real-time inventory sync across channels", "Unified customer data", "A consistent brand experience", "Integrated loyalty programs"],
  },
  {
    slug: "scaling-your-development-team-a-guide-to-effective-staff-augmentation",
    title: "A guide to effective staff augmentation",
    date: "2024-12-20",
    topic: "Teams",
    paragraphs: [
      "Keeping the right development capacity is hard. Staff augmentation is a flexible way to scale your team without the overhead of full-time hiring.",
    ],
    listTitle: "Practices for successful integration",
    list: ["Clear communication channels and expectations", "Cultural alignment", "Knowledge transfer protocols", "Regular performance feedback"],
  },
  {
    slug: "essential-considerations-for-application-maintenance-and-support",
    title: "Essentials of application maintenance and support",
    date: "2024-12-15",
    topic: "Operations",
    paragraphs: [
      "Maintaining and supporting applications is crucial for long-term success and user satisfaction. Our team uses a comprehensive approach that keeps applications running smoothly while enabling continuous improvement.",
    ],
    listTitle: "Key aspects of effective maintenance",
    list: ["Proactive monitoring and issue prevention", "Regular security updates and patching", "Performance optimization", "Acting on user feedback"],
  },
];

export const formatDate = (iso: string) =>
  new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeZone: "UTC" }).format(new Date(iso));
