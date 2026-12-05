import type { Metadata } from "next";
import JsonLd from "@/components/SEO/JsonLd";
import { buildSolutionSchemaGraph } from "@/lib/seoSchema";

export const metadata: Metadata = {
  title: "Marketing Workflow Automation Software & AI Engine | ScalePods",
  description:
    "Scale growth engines with enterprise marketing workflow automation. Deploy AI workflow automation to unify multichannel messaging, accelerate demand capture, and automate lifecycle email and CRM operations.",
  keywords: [
    "enterprise marketing workflow automation",
    "marketing workflow automation",
    "AI workflow automation",
    "lead generation automation",
    "email marketing automation software",
    "AI marketing automation",
    "workflow automation tools",
    "social media marketing automation",
    "social media automation platforms",
    "email marketing automation",
    "email automation workflow",
    "CRM automation",
    "enterprise marketing automation platform",
    "marketing automation software",
    "ScalePods marketing pod",
  ],
  alternates: {
    canonical: "https://www.scalepods.co/solutions/marketing-workflow-automation",
  },
  openGraph: {
    title: "Marketing Workflow Automation Software & AI Engine | ScalePods",
    description:
      "Scale growth engines with enterprise marketing workflow automation. Deploy AI workflow automation to unify multichannel messaging, accelerate demand capture, and automate lifecycle email and CRM operations.",
    url: "https://www.scalepods.co/solutions/marketing-workflow-automation",
    siteName: "ScalePods",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Marketing Workflow Automation Software & AI Engine | ScalePods",
    description:
      "Scale growth engines with enterprise marketing workflow automation. Deploy AI workflow automation to unify multichannel messaging, accelerate demand capture, and automate lifecycle email and CRM operations.",
  },
};

const marketingSchema = buildSolutionSchemaGraph({
  url: "https://www.scalepods.co/solutions/marketing-workflow-automation",
  pageName: "Marketing Workflow Automation Software & AI Engine | ScalePods",
  description:
    "Scale growth engines with enterprise marketing workflow automation. Deploy AI workflow automation to unify multichannel messaging, accelerate demand capture, and automate lifecycle email and CRM operations.",
  breadcrumbLabel: "Enterprise Marketing Workflow Automation",
  serviceName: "Enterprise Marketing Workflow Automation Pod",
  serviceCategory: "Marketing Automation Software",
  faqs: [
    {
      q: "What is marketing automation?",
      a: "Marketing automation is the use of software and cloud-based technology to manage repetitive marketing tasks across digital channels. It helps businesses: Manage email campaigns; Schedule social media posts; Capture and nurture leads; Track customer activity; Measure campaign performance. Marketing automation is a way to make marketing work more organized and efficient—replacing repeated manual tasks with connected workflows so teams can manage more activity without increasing manual workload.",
    },
    {
      q: "How does marketing automation work?",
      a: "A marketing system uses customer activity to trigger actions. For example: A customer visits your website; The system records the activity; It identifies the customer's interest; It sends relevant content or a follow-up; The team tracks the response. This is how marketing automation using AI can support timely and relevant communication.",
    },
    {
      q: "What are the benefits of marketing automation?",
      a: "Marketing automation helps businesses improve speed, scale, and accuracy. Key benefits include: Less manual work and better lead management; Faster campaign delivery and connected marketing data; More consistent customer communication and better campaign visibility. Business marketing automation also helps teams manage more campaigns without increasing administrative work.",
    },
    {
      q: "What is the difference between email marketing and marketing automation?",
      a: "Email marketing focuses on sending emails to customers and prospects, whereas email marketing automation uses customer activity to trigger messages automatically—such as welcome emails, follow-up messages, re-engagement campaigns, and renewal reminders. Businesses can use email marketing automation tools and email marketing automation platforms (alongside dedicated email automation platforms) to manage these customer communications.",
    },
    {
      q: "What is the difference between marketing automation and a CRM?",
      a: "Marketing automation helps businesses attract, capture, and nurture leads, while a CRM stores customer information and helps sales teams manage relationships. When connected, marketing automation and CRM work together to connect marketing activity with sales information across the full customer journey.",
    },
    {
      q: "What is an email marketing automation platform?",
      a: "An email marketing automation platform helps businesses create and manage automated email workflows—supporting welcome sequences, follow-up emails, customer updates, re-engagement campaigns, and transactional messages—paired with a clear email marketing automation strategy to plan when and how messages reach customers.",
    },
    {
      q: "What are automated email campaigns?",
      a: "Automated email campaigns send messages based on customer activity or predefined conditions—for example, sending a welcome email to a new subscriber or a follow-up to an inactive customer. Teams can use automated email marketing platforms to build and run automated email marketing campaigns through an integrated automated email marketing system.",
    },
    {
      q: "What is an email automation funnel?",
      a: "An email automation funnel guides subscribers through a series of messages—including welcome emails, educational content, product information, follow-up messages, and conversion-focused emails—managed cleanly through an email marketing automation workflow.",
    },
    {
      q: "What is content marketing automation?",
      a: "Content marketing automation platform solutions help teams plan, organize, and manage content activities—covering planning, creation, approval workflows, publishing, and performance tracking—supported by content marketing automation tools and content automation platforms to reduce manual work.",
    },
    {
      q: "What is automated publishing?",
      a: "Automated publishing allows teams to schedule and publish approved content across selected channels. It helps reduce manual posting and keeps campaigns organized.",
    },
    {
      q: "What is advertising automation?",
      a: "Advertising automation uses software and workflows to manage advertising tasks, including campaign setup, audience management, and performance tracking. Using an advertising automation platform and automation in advertising helps teams organize campaigns and reduce repetitive manual work.",
    },
    {
      q: "What is the difference between marketing automation and digital marketing automation?",
      a: "Digital marketing automation focuses specifically on automating activities across digital channels such as email, social media, websites, and online campaigns. A digital marketing automation platform helps teams manage all of these channels inside one connected system.",
    },
    {
      q: "What is a marketing automation company?",
      a: "A marketing automation company helps businesses design and implement marketing workflows. When comparing providers, look at their understanding of your marketing process, ability to connect existing tools, campaign and reporting capabilities, implementation support, and ability to scale—and compare available marketing automation products and marketing automation software platforms before choosing a solution.",
    },
    {
      q: "What is the difference between marketing automation software and marketing automation tools?",
      a: "Marketing automation software usually refers to a comprehensive platform that manages multiple marketing activities, whereas automation tools for marketing often focus on specific tasks such as email, social media, or lead capture—such as automation tools for email marketing—or guide a team's marketing automation software evaluation.",
    },
    {
      q: "How can businesses automate social media?",
      a: "Businesses can use social media tools to plan, schedule, and publish posts, monitor brand mentions, track engagement, repurpose existing content, and review post performance. These activities support social media automation platforms and make it easier to automate social media posts.",
    },
    {
      q: "What is the difference between marketing automation and sales automation?",
      a: "Marketing automation helps attract and nurture potential customers, while sales automation helps sales teams manage leads and move them through the sales pipeline. Together, sales and marketing automation tools and a unified sales and marketing automation platform connect both teams for a smoother customer journey.",
    },
    {
      q: "How do businesses implement marketing automation?",
      a: "A successful marketing automation implementation starts with a clear plan: Review current marketing processes and identify repetitive tasks; Choose the right workflows to automate and connect required systems; Set clear performance measures, review results, and refine workflows. This structured rollout helps teams build a practical approach to marketing and automation.",
    },
  ],
});

export default function MarketingWorkflowLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd id="marketing-solution-jsonld" data={marketingSchema} />
      {children}
    </>
  );
}
