export type ArticleCard = {
  id: string;
  category: string;
  title: string;
  excerpt: string;
  author: string;
  authorImage: string;
  date: string;
  dateISO: string;
  readTime: string;
  image: string;
  imageAlt: string;
  popularity: number;
};

export const latestArticles: ArticleCard[] = [
  {
    id: "evolution-of-nlp",
    category: "AI Strategy",
    title:
      "The Evolution of NLP: Moving from Word Cloud to Semantic Understanding",
    excerpt:
      "Why counting keywords is no longer enough for modern enterprise support teams, and what you should measure instead.",
    author: "Sarah Jenkins",
    authorImage: "/assets/images/auth/profile-1.jpg",
    date: "Oct 14, 2024",
    dateISO: "2024-10-14",
    readTime: "12 min read",
    image: "/assets/images/home_page/article-img1.png",
    imageAlt: "Abstract visualization of natural language processing",
    popularity: 98,
  },
  {
    id: "customer-retention",
    category: "UX Design",
    title: "Improving Customer Retention through Proactive Feedback",
    excerpt:
      "How early detection of sentiment shifts can prevent churn before it even happens.",
    author: "Marcus Thorne",
    authorImage: "/assets/images/auth/profile-2.jpg",
    date: "Oct 10, 2024",
    dateISO: "2024-10-10",
    readTime: "5 min read",
    image: "/assets/images/home_page/article-img2.png",
    imageAlt: "Team reviewing customer feedback together",
    popularity: 91,
  },
  {
    id: "sentiment-pipelines",
    category: "Data Engineering",
    title: "Scaling Real-time Sentiment Pipelines to 1M+ Reviews",
    excerpt:
      "The architecture behind TextSense's high-speed processing engine.",
    author: "David Chen",
    authorImage: "/assets/images/auth/profile-3.jpg",
    date: "Oct 08, 2024",
    dateISO: "2024-10-08",
    readTime: "15 min read",
    image: "/assets/images/home_page/article-img3.png",
    imageAlt: "Data pipeline visualization on a laptop",
    popularity: 88,
  },
  {
    id: "bias-in-sentiment",
    category: "Ethics",
    title: "Bias in Sentiment Analysis: Challenges and Solutions",
    excerpt:
      "Addressing the inherent biases in AI models to ensure fair and accurate representation.",
    author: "Anita Vance",
    authorImage: "/assets/images/auth/profile-1.jpg",
    date: "Oct 05, 2024",
    dateISO: "2024-10-05",
    readTime: "9 min read",
    image: "/assets/images/home_page/article-img2.png",
    imageAlt: "Researcher examining an AI model",
    popularity: 83,
  },
  {
    id: "feedback-first-culture",
    category: "Culture",
    title: "Building a Feedback-First Culture within Enterprise Teams",
    excerpt:
      "How to democratize customer insights across departments for better decision-making.",
    author: "Leo Gardner",
    authorImage: "/assets/images/auth/profile-2.jpg",
    date: "Oct 02, 2024",
    dateISO: "2024-10-02",
    readTime: "7 min read",
    image: "/assets/images/home_page/article-img1.png",
    imageAlt: "Enterprise team collaborating in a meeting",
    popularity: 79,
  },
];

export const mostReadArticles = [
  {
    id: "psychology-of-complaints",
    category: "Research",
    title:
      "The Psychology of Customer Complaints: Turning Anger into Loyalty",
    date: "Oct 01, 2024",
    readTime: "6 min read",
    image: "/assets/images/home_page/article-img3.png",
    imageAlt: "Customer support agent listening to feedback",
  },
  {
    id: "salesforce-integration",
    category: "Product",
    title: "Integrating TextSense with your existing Salesforce Stack",
    date: "Sep 28, 2024",
    readTime: "10 min read",
    image: "/assets/images/home_page/article-img1.png",
    imageAlt: "Dashboard integration on a computer screen",
  },
  {
    id: "sentiment-accuracy-benchmark",
    category: "Analytics",
    title: "Benchmarking Sentiment Accuracy: Humans vs. Machines",
    date: "Sep 25, 2024",
    readTime: "8 min read",
    image: "/assets/images/home_page/article-img2.png",
    imageAlt: "Analyst comparing sentiment results",
  },
];

export const articleCategories = [
  "All Categories",
  "AI Strategy",
  "UX Design",
  "Data Engineering",
  "Ethics",
  "Culture",
];
