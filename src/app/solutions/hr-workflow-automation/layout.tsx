import type { Metadata } from "next";
import JsonLd from "@/components/SEO/JsonLd";
import { buildSolutionSchemaGraph } from "@/lib/seoSchema";

export const metadata: Metadata = {
  title: "HR Workflow Automation & AI Recruitment Platform | ScalePods",
  description:
    "Build your elite team with modern HR workflow automation. Automate candidate sourcing, AI resume screening, automated interview scheduling, and onboarding automation 24/7.",
  keywords: [
    "HR workflow automation",
    "recruitment automation",
    "HR onboarding automation",
    "talent acquisition",
    "AI HR",
    "automated resume screening",
    "AI and HR",
    "automated interview scheduling",
    "automated scheduling system",
    "HR automation tools",
    "automated hiring system",
    "recruitment process automation",
    "HR automation solutions",
    "autonomous HR workflows",
    "AI HR agent",
    "ScalePods hrpod",
  ],
  alternates: {
    canonical: "https://www.scalepods.co/solutions/hr-workflow-automation",
  },
  openGraph: {
    title: "HR Workflow Automation & AI Recruitment Platform | ScalePods",
    description:
      "Scale talent acquisition with next-generation recruitment automation, AI resume screening, automated interview scheduling, and onboarding compliance.",
    url: "https://www.scalepods.co/solutions/hr-workflow-automation",
    siteName: "ScalePods",
    type: "website",
  },
};

const hrSchema = buildSolutionSchemaGraph({
  url: "https://www.scalepods.co/solutions/hr-workflow-automation",
  pageName: "HR Workflow Automation & AI Recruitment Platform | ScalePods",
  description:
    "Build your elite team with modern HR workflow automation. Automate candidate sourcing, AI resume screening, automated interview scheduling, and onboarding automation 24/7.",
  breadcrumbLabel: "HR & Talent Workflow Automation",
  serviceName: "HR & Talent Workflow Automation Pod",
  serviceCategory: "HR and Recruitment Automation Software",
  faqs: [
    {
      q: "What is HR hiring automation?",
      a: "HR hiring automation uses AI-powered workflows to manage repetitive recruitment tasks. It can automate candidate intake, resume reviews, candidate scoring, interview scheduling, and follow-up messages. This type of hiring automation helps recruiters spend less time on administration and more time assessing candidates.",
    },
    {
      q: "What are the benefits of HR automation?",
      a: "HR automation can reduce administrative work, improve time-to-hire, and minimize calendar conflicts. It also helps teams apply consistent evaluation criteria and keep suitable candidates moving through the hiring process.",
    },
    {
      q: "How do you measure the ROI of HR automation?",
      a: "You can measure ROI by tracking the time spent on manual scheduling and follow-ups, the time between application and interview, candidate drop-off rates, and recruiter working hours. These measures help show where automated HR solutions are improving the hiring process.",
    },
    {
      q: "How does AI automated screening work?",
      a: "Our AI systems assess candidate resumes against predefined role scorecards. The automated resume screening system acts as a support tool for recruiters. It scores profiles against skills and criteria and creates structured candidate summaries. It does not make black-box hiring decisions.",
    },
    {
      q: "How quickly can AI automation be set up for a new role?",
      a: "HR Pod campaigns can be configured in a few minutes. Recruiter and manager availability can be mapped, allowing teams to launch campaigns, connect ATS data, and begin screening.",
    },
    {
      q: "How do AI and automation work together in HR?",
      a: "AI and automation in HR can support tasks such as candidate screening, interview scheduling, and employee support. The aim is to reduce repetitive work while keeping people involved in sensitive decisions.",
    },
    {
      q: "What is the role of AI in HR systems?",
      a: "HR in AI involves using AI capabilities within HR processes and systems. These can help teams review candidate information, identify patterns, and access recruitment insights.",
    },
    {
      q: "Can HR teams automate job interviews?",
      a: "Teams can use an automated interview system to manage interview invitations, calendar availability, and reminders. Some parts of automated job interviews can be supported by structured screening and interview workflows.",
    },
    {
      q: "Can AI help with job screening?",
      a: "Yes. Automated job screening can compare candidate profiles against role requirements. Recruiters can use the results to identify applicants for further review.",
    },
    {
      q: "What is the difference between HR automation and workforce management?",
      a: "HR automation focuses on repetitive HR tasks, such as recruitment, onboarding, and approvals. Automated workforce management focuses on organizing workforce activity and related processes.",
    },
    {
      q: "What are automation tools for recruitment?",
      a: "Recruitment automation tools help manage tasks such as candidate sourcing, resume screening, interview scheduling, and follow-ups. Automation tools for recruitment can connect these steps into one workflow.",
    },
    {
      q: "Which companies provide HR automation solutions?",
      a: "When comparing HR automation companies, look at their ability to understand your hiring process, connect existing systems, and support your team after deployment. The right HR automation solutions should fit your workflows rather than force your team to change everything.",
    },
  ],
});

export default function HRWorkflowAutomationLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <JsonLd id="hr-solution-jsonld" data={hrSchema} />
      {children}
    </>
  );
}
