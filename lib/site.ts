import type { LucideIcon } from "lucide-react";
import type { AnalysisMode } from "@/lib/analyzer/types";
import { hasDigitalProducts } from "@/lib/monetization";

export const SITE_NAME = "ApplyReadyCV";
export const SITE_HOST = "applyreadycv.com";
export const SITE_URL = `https://${SITE_HOST}`;
export const SITE_LAST_UPDATED = "2026-07-28";
export const SITE_TAGLINE =
  "Free, privacy-first resume and CV feedback before you apply.";
export const SITE_CONTACT_EMAIL = "hello@applyreadycv.com";
export const SUPPORT_WALLET_ADDRESS =
  "0x07DFCF64faB9C793Ea7d3Dd939A82cF6708d4F8E";

export const baseSeoKeywords = [
  "free resume checker",
  "free CV checker",
  "ATS resume checker",
  "ATS resume scanner",
  "resume keyword checker",
  "resume score checker",
  "free resume score checker",
  "CV score checker online",
  "resume checker score",
  "ATS resume score checker",
  "CV checker online",
  "CV readiness checker",
  "job application resume review",
  "job description keyword match",
  "resume summary examples",
  "resume skills section",
  "no experience CV",
  "entry level CV checker",
  "remote CV checker",
  "remote job resume checker",
  "remote resume keywords",
  "freelance CV checker",
  "freelance CV vs resume",
  "local job CV checker",
  "CV before and after",
  "resume checker Philippines",
  "private resume feedback",
  "resume checker no sign up",
  "free resume checker no sign up",
  "free CV checker no sign up",
  "ATS resume checker no sign up",
  "CV checker Philippines",
  "resume checker Philippines",
  "BPO resume keywords Philippines",
  "virtual assistant resume keywords",
  "customer service resume keywords Philippines",
  "fresh graduate CV Philippines",
  "call center resume sample Philippines",
  "resume keywords for BPO jobs",
  "resume keywords for virtual assistant jobs",
  "resume keywords for customer service jobs",
  "CV vs resume",
  "best resume file format for ATS",
  "resume contact information",
  "LinkedIn URL on resume",
  "resume and cover letter match",
];

export type NavItem = {
  href: string;
  label: string;
  description?: string;
};

export type FooterGroup = {
  title: string;
  links: NavItem[];
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type ContentCard = {
  title: string;
  body: string;
};

export type ContentTable = {
  title: string;
  description?: string;
  columns: string[];
  rows: string[][];
};

export type ContentScreenshot = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

export type ContentPage = {
  path: string;
  title: string;
  metadataTitle: string;
  metaDescription: string;
  seoKeywords: string[];
  analysisMode?: AnalysisMode;
  eyebrow: string;
  intro: string;
  summary: string[];
  screenshot?: ContentScreenshot;
  checklistTitle: string;
  checklist: ContentCard[];
  mistakesTitle: string;
  mistakes: ContentCard[];
  evaluationTitle: string;
  evaluation: ContentCard[];
  useCasesTitle?: string;
  useCases?: ContentCard[];
  examplesTitle?: string;
  examples?: ContentCard[];
  tables?: ContentTable[];
  afterAnalysis?: string[];
  privacyNote?: string;
  faq: FaqItem[];
};

export type LinkCard = NavItem & {
  icon?: LucideIcon;
};

export type SeoPage = {
  path: string;
  title: string;
  description: string;
  keywords: string[];
  breadcrumbName: string;
};

export const primaryNav: NavItem[] = [
  { href: "/#checker", label: "Checker" },
  { href: "/ats-resume-checker", label: "ATS" },
  { href: "/resume-keyword-checker", label: "Keywords" },
  { href: "/remote-cv-checker", label: "Remote" },
  { href: "/freelance-cv-checker", label: "Freelance" },
  { href: "/local-job-cv-checker", label: "Local" },
  { href: "/guides", label: "Guides" },
  ...(hasDigitalProducts ? [{ href: "/templates", label: "Templates" }] : []),
];

export const footerGroups: FooterGroup[] = [
  {
    title: "Checker tools",
    links: [
      { href: "/resume-checker", label: "Resume Checker" },
      { href: "/cv-checker", label: "CV Checker" },
      { href: "/ats-resume-checker", label: "ATS Resume Checker" },
      { href: "/resume-keyword-checker", label: "Keyword Checker" },
      { href: "/remote-cv-checker", label: "Remote CV Checker" },
      { href: "/freelance-cv-checker", label: "Freelance CV Checker" },
      { href: "/local-job-cv-checker", label: "Local Job CV Checker" },
      ...(hasDigitalProducts
        ? [{ href: "/templates", label: "Resume Templates" }]
        : []),
    ],
  },
  {
    title: "Guides",
    links: [
      { href: "/guides", label: "All Resume & CV Guides" },
      { href: "/guides/ats-resume-checker-guide", label: "ATS Checker Guide" },
      { href: "/guides/resume-keywords-guide", label: "Resume Keywords Guide" },
      { href: "/guides/cv-vs-resume-difference", label: "CV vs Resume" },
      { href: "/guides/best-resume-file-format-for-ats", label: "Resume File Format" },
      { href: "/guides/remote-resume-keywords", label: "Remote Resume Keywords" },
      { href: "/guides/freelance-cv-checklist", label: "Freelance CV Checklist" },
      { href: "/guides/local-job-cv-philippines", label: "Philippines CV Guide" },
    ],
  },
  {
    title: "About & policies",
    links: [
      { href: "/about", label: "About" },
      { href: "/editorial-policy", label: "Editorial Policy" },
      { href: "/contact", label: "Contact" },
      { href: "/privacy", label: "Privacy Policy" },
      { href: "/cookie-policy", label: "Cookie Policy" },
      { href: "/disclosure", label: "Disclosure" },
      { href: "/terms", label: "Terms & Disclaimer" },
      { href: "/support", label: "Support ApplyReadyCV" },
    ],
  },
];

export const footerNav = footerGroups.flatMap((group) => group.links);

export const sitemapRoutes = footerNav.map((item) => item.href);

export const homepageSeo: SeoPage = {
  path: "/",
  title: "Free Resume & CV Checker | ApplyReadyCV",
  description:
    "Use a free, privacy-first resume and CV checker for practical feedback on readability, keywords, achievements, completeness, and job fit.",
  keywords: baseSeoKeywords,
  breadcrumbName: "Home",
};

export function checkerHrefForMode(mode: AnalysisMode = "general") {
  return `/?mode=${mode}#checker`;
}

export function absoluteUrl(path = "/") {
  if (path === "/") {
    return SITE_URL;
  }

  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export const contentPages = {
  remote: {
    path: "/remote-cv-checker",
    title: "Remote CV Checker",
    metadataTitle: "Remote CV Checker | ApplyReadyCV",
    metaDescription:
      "Check whether your CV is ready for remote job applications. Review remote work signals, async communication, tools, keywords, and practical application fit.",
    seoKeywords: [
      "remote CV checker",
      "remote resume checker",
      "remote job CV",
      "remote job resume",
      "work from home resume",
      "remote work skills",
      "async communication resume",
      "distributed team CV",
      "remote job application",
    ],
    analysisMode: "remote",
    eyebrow: "Remote job applications",
    intro:
      "Remote hiring teams need to understand more than your job titles. Your CV should make it easy to see how you communicate, collaborate, document work, manage ownership, and use distributed team tools.",
    summary: [
      "Remote readiness is about clarity, trust, and evidence of independent follow-through.",
      "A strong remote CV shows how you work with people who are not in the same room or timezone.",
      "ApplyReadyCV checks for remote signals without claiming to predict hiring results.",
    ],
    checklistTitle: "Remote CV readiness checklist",
    checklist: [
      {
        title: "Show async communication",
        body: "Mention written updates, documentation, status reporting, handoffs, or ticket comments when they are part of your real work.",
      },
      {
        title: "Name collaboration tools",
        body: "Tools such as Slack, Zoom, Teams, Notion, Jira, Trello, Asana, GitHub, GitLab, or Google Workspace can help remote reviewers understand your workflow.",
      },
      {
        title: "Make ownership visible",
        body: "Use bullet points that show what you owned, how you managed priorities, and what changed because of your work.",
      },
      {
        title: "Include measurable outcomes",
        body: "Numbers, response times, project volume, customer outcomes, or delivery timelines make remote experience easier to evaluate.",
      },
    ],
    mistakesTitle: "Common remote CV mistakes",
    mistakes: [
      {
        title: "Only saying remote-friendly",
        body: "A phrase alone is weak. Add evidence such as distributed team projects, async documentation, or remote support routines.",
      },
      {
        title: "Listing tools without context",
        body: "Tool names help, but they work best when paired with how you used them to coordinate work or produce results.",
      },
      {
        title: "Hiding communication strengths",
        body: "Remote roles often depend on clear writing. If you create guides, reports, tickets, proposals, or handoff notes, say so.",
      },
    ],
    evaluationTitle: "How ApplyReadyCV checks remote fit",
    evaluation: [
      {
        title: "Mode-specific signals",
        body: "The checker looks for remote work, async communication, documentation, distributed team, collaboration tool, timezone, ownership, and self-management signals.",
      },
      {
        title: "Keyword comparison",
        body: "When you paste a job description, the tool compares meaningful role keywords against your resume text and shows matched and missing terms.",
      },
      {
        title: "Readable structure",
        body: "The score also considers contact details, skills, experience, education, action verbs, and measurable achievements.",
      },
    ],
    useCasesTitle: "Remote CV use cases",
    useCases: [
      {
        title: "Remote customer support",
        body: "Show chat, email, help desk, CRM, ticketing, escalation, QA, and written handoff experience when it is real.",
      },
      {
        title: "Distributed operations or admin",
        body: "Mention documentation, async status updates, scheduling across time zones, reporting, and shared workspaces.",
      },
      {
        title: "Remote technical or creative work",
        body: "Connect tools such as GitHub, Jira, Figma, Notion, Slack, or Loom to shipped work and collaboration habits.",
      },
    ],
    examplesTitle: "Remote resume examples",
    examples: [
      {
        title: "Async communication bullet",
        body: "Documented daily support handoffs in Notion and Slack so the next shift could resolve pending customer issues without repeat questions.",
      },
      {
        title: "Distributed tool example",
        body: "Coordinated design revisions in Figma and Trello with a three-person remote team across two time zones.",
      },
      {
        title: "Remote keyword placement",
        body: "Use terms like async updates, documentation, Slack, Jira, timezone coordination, and remote support only where the CV proves them.",
      },
    ],
    afterAnalysis: [
      "You will see remote fit signals, keyword match, readability warnings, top fixes, and missing proof for the target role.",
      "Use the report to add supported remote evidence, not generic remote-friendly claims.",
    ],
    privacyNote:
      "Resume and job description text are reviewed in the browser session. ApplyReadyCV does not provide a resume database or server-side resume storage.",
    faq: [
      {
        question: "Can this prove I am ready for a remote job?",
        answer:
          "No. It can help surface common gaps and remote work signals, but it cannot guarantee interviews or hiring outcomes.",
      },
      {
        question: "Should I add remote tools if I only used them briefly?",
        answer:
          "Only add tools you can honestly discuss. Strong CVs connect tools to real workflows, responsibilities, or outcomes.",
      },
      {
        question: "Can I use this for hybrid roles?",
        answer:
          "Yes. The remote mode can still help when a hybrid job values async communication, documentation, and distributed collaboration.",
      },
    ],
  },
  freelance: {
    path: "/freelance-cv-checker",
    title: "Freelance CV Checker",
    metadataTitle: "Freelance CV Checker | ApplyReadyCV",
    metaDescription:
      "Check whether your CV or freelance profile is ready for gig applications. Review portfolio proof, project outcomes, client-ready positioning, and missing keywords.",
    seoKeywords: [
      "freelance CV checker",
      "freelance resume checker",
      "freelancer profile review",
      "gig application CV",
      "freelance portfolio CV",
      "client-ready resume",
      "freelance job application",
      "freelance profile checker",
    ],
    analysisMode: "freelance",
    eyebrow: "Freelance and gig applications",
    intro:
      "Freelance applications need proof that you can understand a client problem, deliver a clear result, and communicate scope. A profile-style CV should show selected projects, outcomes, tools, and service focus.",
    summary: [
      "Freelance readiness depends on clear positioning and project evidence.",
      "A strong freelance CV connects deliverables to client outcomes, not only tasks.",
      "ApplyReadyCV checks for portfolio and project signals while keeping feedback practical.",
    ],
    checklistTitle: "Freelance CV and profile checklist",
    checklist: [
      {
        title: "Lead with a clear service focus",
        body: "Make your niche, service, or target client obvious near the top so a buyer quickly understands what you do.",
      },
      {
        title: "Add selected projects",
        body: "Use project bullets that explain the client problem, your deliverable, the tools used, and the result.",
      },
      {
        title: "Show portfolio paths",
        body: "Include a portfolio, LinkedIn, marketplace profile, case study, or relevant project link when it supports the application.",
      },
      {
        title: "Use outcome language",
        body: "Mention turnaround time, conversions, shipped assets, support volume, process improvements, or other truthful results.",
      },
    ],
    mistakesTitle: "Common freelance CV mistakes",
    mistakes: [
      {
        title: "Sounding like an employee resume only",
        body: "Freelance clients often want project proof. Add selected projects, services, outcomes, or deliverables where relevant.",
      },
      {
        title: "No portfolio or examples",
        body: "If your field depends on work samples, make the path to examples visible and easy to inspect.",
      },
      {
        title: "Vague client results",
        body: "Generic claims like reliable or creative are weaker than specific deliverables, client context, or measurable changes.",
      },
    ],
    evaluationTitle: "How ApplyReadyCV checks freelance fit",
    evaluation: [
      {
        title: "Project and portfolio signals",
        body: "The checker looks for portfolio, selected projects, case studies, deliverables, testimonials, proposals, client results, and freelance marketplace signals.",
      },
      {
        title: "Outcome clarity",
        body: "It reviews action verbs, measurable achievements, and generic phrasing so your work sounds concrete rather than vague.",
      },
      {
        title: "Role keyword match",
        body: "If a gig post is pasted, the tool highlights missing and matched terms so you can tailor honestly without keyword stuffing.",
      },
    ],
    useCasesTitle: "Freelance CV use cases",
    useCases: [
      {
        title: "Virtual assistant profiles",
        body: "Review inbox, calendar, research, CRM, reporting, documentation, and client communication proof.",
      },
      {
        title: "Creative or marketing freelancers",
        body: "Show selected projects, deliverables, portfolio links, campaign context, tools, and client outcomes.",
      },
      {
        title: "Technical freelancers",
        body: "Connect services to shipped features, support tickets, platforms, QA, integrations, and project scope.",
      },
    ],
    examplesTitle: "Freelance CV examples",
    examples: [
      {
        title: "Service positioning",
        body: "Weak: General freelancer. Stronger: Virtual assistant for inbox cleanup, calendar coordination, lead research, and weekly client reporting.",
      },
      {
        title: "Project proof",
        body: "Built a five-page WordPress site, configured contact forms, and trained the client to update service pages.",
      },
      {
        title: "Client outcome bullet",
        body: "Reduced missed follow-ups by organizing a client CRM pipeline and adding weekly status reminders.",
      },
    ],
    afterAnalysis: [
      "You will see service-positioning gaps, portfolio signals, project proof, matched keywords, missing terms, and top edits.",
      "Use the report to make client value visible while keeping every claim truthful and supported.",
    ],
    privacyNote:
      "You can paste CV text, profile copy, or project summaries without creating an account. Avoid pasting confidential client details.",
    faq: [
      {
        question: "Is this only for traditional resumes?",
        answer:
          "No. Freelancers can paste CV text, profile copy, project summaries, or proposal-ready background notes.",
      },
      {
        question: "Should I list every client?",
        answer:
          "Usually no. Selected projects with clear outcomes are often stronger than a long list with no context.",
      },
      {
        question: "Does the tool judge portfolio quality?",
        answer:
          "No. It checks whether portfolio and project signals are present in the text. It does not review external portfolio content.",
      },
    ],
  },
  local: {
    path: "/local-job-cv-checker",
    title: "Local Job CV Checker",
    metadataTitle: "Local Job CV Checker | ApplyReadyCV",
    metaDescription:
      "Check whether your CV is ready for local job applications. Review contact details, location, availability, education, work history, and local role keywords.",
    seoKeywords: [
      "local job CV checker",
      "local job resume checker",
      "entry level CV checker",
      "job application CV",
      "resume checker for local jobs",
      "customer service resume",
      "admin resume",
      "retail CV",
      "local job application",
    ],
    analysisMode: "local",
    eyebrow: "Local job applications",
    intro:
      "Local job applications often need straightforward hiring details: how to contact you, where you are based, when you are available, your qualifications, and whether your work history is easy to scan.",
    summary: [
      "Local readiness is about clarity, completeness, and role-specific proof.",
      "A strong local CV makes contact, availability, education, certifications, and employment history easy to find.",
      "ApplyReadyCV checks common local application gaps without making employment promises.",
    ],
    checklistTitle: "Local job CV readiness checklist",
    checklist: [
      {
        title: "Make contact details visible",
        body: "Include a reliable email, phone number, and relevant professional links. Add location when it supports the application.",
      },
      {
        title: "Clarify availability",
        body: "If relevant, mention shift preference, immediate availability, full-time or part-time preference, or on-site readiness.",
      },
      {
        title: "Keep work history scannable",
        body: "Use clear job titles, employers, dates, and concise bullets that show responsibilities and outcomes.",
      },
      {
        title: "Highlight qualifications",
        body: "Place education, certifications, licenses, or training where hiring teams can find them quickly.",
      },
    ],
    mistakesTitle: "Common local CV mistakes",
    mistakes: [
      {
        title: "Missing practical hiring details",
        body: "For many local roles, missing phone, location, availability, or work authorization details can slow down review.",
      },
      {
        title: "Unclear employment history",
        body: "Avoid blocks of text that make it hard to understand dates, employers, roles, or responsibilities.",
      },
      {
        title: "Ignoring local industry language",
        body: "Customer support, admin, retail, healthcare, BPO, and IT support applications often benefit from role-specific keywords from the posting.",
      },
    ],
    evaluationTitle: "How ApplyReadyCV checks local fit",
    evaluation: [
      {
        title: "Completeness signals",
        body: "The checker reviews contact details, experience, skills, education, certifications, and resume length for basic local application readiness.",
      },
      {
        title: "Local role fit",
        body: "It looks for location, availability, shift, certification, work authorization, admin, retail, healthcare, support, BPO, and IT support signals.",
      },
      {
        title: "Readable evidence",
        body: "It flags missing measurable achievements, generic phrasing, and possible formatting extraction issues.",
      },
    ],
    useCasesTitle: "Local and Philippine job use cases",
    useCases: [
      {
        title: "BPO and customer support",
        body: "Review phone, chat, email, CRM, ticketing, escalation, QA, and customer-handling keywords.",
      },
      {
        title: "Admin, retail, and healthcare",
        body: "Check scheduling, data entry, POS, inventory, patient support, records, certificates, and availability details.",
      },
      {
        title: "Fresh graduate or entry-level roles",
        body: "Use internships, school projects, volunteer work, certifications, and part-time work as truthful evidence.",
      },
    ],
    examplesTitle: "Local CV examples",
    examples: [
      {
        title: "Availability guidance",
        body: "Mention immediate availability, shift flexibility, or preferred work location only when it helps the job post and is accurate.",
      },
      {
        title: "BPO keyword example",
        body: "Use email support, chat support, call handling, CRM, ticketing, QA score, escalation, and first response time where proven.",
      },
      {
        title: "Fresh graduate proof",
        body: "Include capstone projects, internship tasks, tool training, volunteer roles, and certifications that match the target role.",
      },
    ],
    afterAnalysis: [
      "Local mode shows practical hiring gaps, role keywords, completeness issues, readability warnings, and top fixes.",
      "Review whether the CV shares enough contact and qualification detail without oversharing unnecessary private information.",
    ],
    privacyNote:
      "ApplyReadyCV is designed for local browser-based review and does not store uploaded files or resume text in a resume database.",
    faq: [
      {
        question: "Should I include my full address?",
        answer:
          "Usually a city or general location is enough unless the employer specifically asks for a full address.",
      },
      {
        question: "Can this help with entry-level applications?",
        answer:
          "Yes. It checks structure, contact details, education, certifications, skills, and role keywords that matter even when work history is limited.",
      },
      {
        question: "Does this replace a career adviser?",
        answer:
          "No. It gives informational feedback on common CV issues. You remain responsible for final application decisions.",
      },
    ],
  },
  ats: {
    path: "/ats-resume-checker",
    title: "Interactive ATS Resume Checker",
    metadataTitle: "Interactive ATS Resume Checker | ApplyReadyCV",
    metaDescription:
      "Use an interactive ATS resume checker to review readable structure, extracted text, achievements, completeness, and job-description keywords privately.",
    seoKeywords: [
      "ATS resume checker",
      "ATS CV checker",
      "ATS friendly resume",
      "resume readability checker",
      "resume formatting checker",
      "applicant tracking system resume",
      "ATS resume keywords",
      "resume parser readability",
    ],
    analysisMode: "general",
    eyebrow: "Interactive ATS resume check",
    intro:
      "Paste your resume, add a job description when available, and get a practical ATS-style report in your browser. The tool checks common readability and relevance signals without claiming to predict an employer's decision.",
    summary: [
      "Run the check without creating an account or storing your resume.",
      "Review readable structure, keyword alignment, achievements, and completeness in one report.",
      "Use the score to prioritize edits, not as a guaranteed ATS outcome.",
    ],
    screenshot: {
      src: "/screenshots/general-resume-checker.png",
      alt: "ApplyReadyCV General resume checker with private text inputs and analysis controls",
      caption:
        "The current General checker reviews resume text and an optional job description locally in the browser.",
      width: 720,
      height: 1238,
    },
    checklistTitle: "What our free ATS resume checker reviews",
    checklist: [
      {
        title: "Use clear section labels",
        body: "Labels like Experience, Skills, Education, Projects, and Certifications help both systems and people understand the document.",
      },
      {
        title: "Keep formatting simple",
        body: "Avoid layouts that depend on images, text boxes, unusual columns, or complex graphics when you need reliable parsing.",
      },
      {
        title: "Use supported file types",
        body: "TXT, PDF, and DOCX files can be parsed locally in the browser. If extraction looks weak, paste the resume text directly.",
      },
      {
        title: "Mirror truthful role language",
        body: "Use wording from the job description when it accurately reflects your experience, tools, or responsibilities.",
      },
      {
        title: "Balance systems and humans",
        body: "A resume still needs to persuade a person. Keep bullets concise, specific, and outcome-focused.",
      },
    ],
    mistakesTitle: "Common ATS parsing mistakes",
    mistakes: [
      {
        title: "Treating any score as final proof",
        body: "Different systems parse resumes differently. A score can point to issues, but it cannot guarantee approval.",
      },
      {
        title: "Keyword stuffing",
        body: "Repeating terms without evidence can reduce clarity. Add keywords where they fit real skills, tools, or achievements.",
      },
      {
        title: "Weak extraction text",
        body: "If copied text appears scrambled or missing, a system may also struggle with the file. Paste text review can reveal formatting problems.",
      },
      {
        title: "Hiding important details in design elements",
        body: "Icons, sidebars, headers, footers, images, and text boxes can look polished but may hide names, dates, skills, or job titles from parsers.",
      },
    ],
    evaluationTitle: "ATS score categories explained",
    evaluation: [
      {
        title: "ATS readability",
        body: "Reviews extractable text, contact details, standard headings, action language, and basic formatting signals.",
      },
      {
        title: "Job keyword match",
        body: "Compares meaningful job-description terms against the resume so missing terms become review prompts, not stuffing instructions.",
      },
      {
        title: "Clarity, fit, and completeness",
        body: "Checks action verbs, measurable achievements, role-fit signals, contact details, experience, skills, education, and enough detail to review.",
      },
    ],
    useCasesTitle: "ATS checker use cases",
    useCases: [
      {
        title: "Before online applications",
        body: "Use the checker before uploading a resume into an employer portal or applicant tracking system.",
      },
      {
        title: "After changing formatting",
        body: "Review whether a new template still keeps important text extractable and easy to scan.",
      },
      {
        title: "Before keyword edits",
        body: "Compare the resume with the target job post before adding terms that need supporting evidence.",
      },
    ],
    examplesTitle: "Bad vs good ATS resume examples",
    examples: [
      {
        title: "Bad formatting pattern",
        body: "A resume with the name in an image, skills in icons, and dates in a sidebar may look clean but can produce incomplete extracted text.",
      },
      {
        title: "Better ATS pattern",
        body: "Use text-based contact details, standard headings, concise bullets, and a focused skills section that matches real experience.",
      },
      {
        title: "What missing keywords mean",
        body: "A missing keyword is a review prompt. Add it only where it accurately describes your skills, tools, projects, education, or experience.",
      },
    ],
    tables: [
      {
        title: "ATS formatting checklist",
        description:
          "Use this quick check before uploading a resume into an online application portal.",
        columns: ["Check", "Better approach", "Why it matters"],
        rows: [
          [
            "Contact details",
            "Use selectable text for name, email, phone, and links.",
            "Parsers and recruiters need the same core details.",
          ],
          [
            "Section headings",
            "Use Experience, Skills, Education, Projects, and Certifications.",
            "Standard labels make the resume easier to scan.",
          ],
          [
            "Layout",
            "Prefer clean single-column text for ATS-heavy submissions.",
            "Complex columns and text boxes can scramble reading order.",
          ],
          [
            "Keywords",
            "Place truthful terms in summary, skills, and experience bullets.",
            "Keywords work best when backed by evidence.",
          ],
        ],
      },
      {
        title: "Bad vs good ATS example",
        columns: ["Weak resume text", "Improved resume text"],
        rows: [
          [
            "Used CRM and helped customers.",
            "Resolved 30+ daily customer inquiries in Zendesk, documented account notes, and escalated billing issues to the support lead.",
          ],
          [
            "Responsible for reports.",
            "Prepared weekly Excel reports for inventory updates and shared action items with the branch supervisor.",
          ],
        ],
      },
    ],
    afterAnalysis: [
      "You will see an overall score, ATS readability signals, formatting warnings, matched keywords, missing terms, and top fixes.",
      "Use the result to improve structure and evidence, then check the employer's instructions before submitting.",
    ],
    privacyNote:
      "Resume text is analyzed in the current browser session. ApplyReadyCV does not guarantee ATS approval and does not store a resume database.",
    faq: [
      {
        question: "Can ApplyReadyCV guarantee ATS approval?",
        answer:
          "No. No simple checker can guarantee ATS approval. The tool reviews common readability and relevance issues only.",
      },
      {
        question: "Is a plain resume always best?",
        answer:
          "Not always, but clean section labels and extractable text are useful when a resume must pass through automated parsing.",
      },
      {
        question: "Should I remove all design?",
        answer:
          "Not necessarily. Focus on readable text, clear hierarchy, and formats that do not hide important information.",
      },
      {
        question: "Do I need to sign up to use the ATS checker?",
        answer:
          "No. The current checker does not require an account or email field, and resume text is reviewed in the browser session.",
      },
    ],
  },
  keywords: {
    path: "/resume-keyword-checker",
    title: "Resume Keyword Checker",
    metadataTitle: "Resume Keyword Checker | ApplyReadyCV",
    metaDescription:
      "Compare resume text to a job description, review missing keywords, understand hard and soft skills, and avoid keyword stuffing.",
    seoKeywords: [
      "resume keyword checker",
      "CV keyword checker",
      "job description keyword match",
      "missing resume keywords",
      "resume job match checker",
      "ATS keyword checker",
      "skills keyword checker",
      "resume keyword scanner",
    ],
    analysisMode: "general",
    eyebrow: "Resume keyword matching",
    intro:
      "A resume keyword check helps you compare the language in a job description with the language in your resume. The goal is not to stuff terms everywhere, but to make sure your relevant skills and experience are visible.",
    summary: [
      "Keyword matching is most useful when paired with truthful examples.",
      "Hard skills, tools, certifications, and role-specific terms are often easier to match than broad soft skills.",
      "ApplyReadyCV shows matched and missing keywords with a simple, transparent method.",
    ],
    checklistTitle: "Keyword review checklist",
    checklist: [
      {
        title: "Start with the job description",
        body: "Paste the posting so the checker can compare meaningful terms against your resume text.",
      },
      {
        title: "Prioritize hard skills and tools",
        body: "Software, certifications, methods, technical skills, and role-specific processes are often strong candidates for honest alignment.",
      },
      {
        title: "Support soft skills with evidence",
        body: "Words like communication or leadership are stronger when paired with examples, scope, and outcomes.",
      },
      {
        title: "Avoid stuffing",
        body: "Only add missing terms where they accurately describe work you have done or skills you can support.",
      },
    ],
    mistakesTitle: "Common keyword matching mistakes",
    mistakes: [
      {
        title: "Copying the entire job post",
        body: "A resume should reflect your experience, not duplicate the posting. Use role language carefully and honestly.",
      },
      {
        title: "Ignoring synonyms",
        body: "Some roles use similar terms differently. Match important language where it is truthful, but keep your bullets natural.",
      },
      {
        title: "Forgetting human readers",
        body: "A keyword-rich resume still needs concise bullets, clear sections, and evidence of impact.",
      },
    ],
    evaluationTitle: "How ApplyReadyCV checks keywords",
    evaluation: [
      {
        title: "Simple extraction",
        body: "The checker removes common stop words, keeps meaningful terms and common role phrases, then compares them against your resume text.",
      },
      {
        title: "Matched and missing lists",
        body: "Results show terms already represented and terms that may deserve review before applying.",
      },
      {
        title: "Context from full scoring",
        body: "Keyword matching is one category. The total score also includes readability, clarity, mode fit, and completeness.",
      },
    ],
    useCasesTitle: "Resume keyword use cases",
    useCases: [
      {
        title: "BPO and customer support",
        body: "Review customer inquiries, chat support, email support, call handling, CRM, ticketing, escalation, and QA terms.",
      },
      {
        title: "Virtual assistant roles",
        body: "Check calendar management, inbox management, lead research, data entry, CRM updates, reporting, and documentation.",
      },
      {
        title: "Admin, IT, marketing, and accounting",
        body: "Look for tools, certifications, methods, systems, and responsibilities from the job post that your resume can truthfully support.",
      },
    ],
    examplesTitle: "Example job description and keyword placement",
    examples: [
      {
        title: "Example job description",
        body: "Customer support role requiring chat support, Zendesk, escalation handling, account updates, QA targets, and clear written communication.",
      },
      {
        title: "Example extracted keywords",
        body: "chat support, Zendesk, escalation, account updates, QA, written communication, customer inquiries, documentation.",
      },
      {
        title: "Weak vs improved bullet",
        body: "Weak: Helped customers. Improved: Resolved 30+ daily chat and email inquiries using Zendesk and escalated billing issues to the support lead.",
      },
      {
        title: "Where to place keywords",
        body: "Use the summary for role direction, skills for tools, experience for proof, and projects or training for entry-level evidence.",
      },
    ],
    tables: [
      {
        title: "Hard skills vs soft skills",
        description:
          "Prioritize hard skills and tools, then prove soft skills with concrete work examples.",
        columns: ["Keyword type", "Examples", "How to use it"],
        rows: [
          [
            "Hard skills",
            "Excel, Zendesk, Salesforce, Figma, JavaScript, bookkeeping",
            "Place in skills and prove in bullets, projects, or certifications.",
          ],
          [
            "Soft skills",
            "communication, leadership, ownership, collaboration",
            "Connect to written updates, training, client work, or team outcomes.",
          ],
          [
            "Credentials",
            "certifications, licenses, degrees, training programs",
            "Use exact names only when completed or clearly in progress.",
          ],
        ],
      },
      {
        title: "Industry keyword examples",
        columns: ["Role area", "Keyword examples"],
        rows: [
          [
            "BPO",
            "voice support, chat support, email support, CRM, ticketing, escalation, QA score",
          ],
          [
            "Customer service",
            "customer inquiries, refunds, order tracking, Zendesk, CSAT, documentation",
          ],
          [
            "Virtual assistant",
            "inbox management, calendar coordination, lead research, CRM updates, reporting",
          ],
          [
            "Software developer",
            "JavaScript, React, API integration, GitHub, testing, debugging, deployment",
          ],
          [
            "Admin assistant",
            "data entry, scheduling, records management, Excel reports, document control",
          ],
          [
            "Nurse",
            "patient care, charting, medication administration, vital signs, care coordination",
          ],
          [
            "Accountant",
            "bookkeeping, reconciliations, accounts payable, accounts receivable, QuickBooks",
          ],
        ],
      },
    ],
    afterAnalysis: [
      "The checker shows matched terms, missing terms to review, category scores, and warnings about clarity or completeness.",
      "Use missing keywords as a judgment list, not a mandate. Every added keyword should be true and defensible.",
    ],
    privacyNote:
      "Job descriptions and resume text are checked in the browser session. Do not paste confidential employer information unless you are comfortable using it for self-review.",
    faq: [
      {
        question: "Should every missing keyword be added?",
        answer:
          "No. Add only relevant terms you can support with real experience, education, tools, or projects.",
      },
      {
        question: "Are soft skills useful keywords?",
        answer:
          "They can be, but they are stronger when connected to examples such as documentation, client communication, training, or team coordination.",
      },
      {
        question: "Can keyword matching replace tailoring?",
        answer:
          "No. It helps you notice gaps, but thoughtful tailoring still requires judgment about the role and your real background.",
      },
      {
        question: "Do I need an account to check resume keywords?",
        answer:
          "No. The current checker does not require sign-up. Resume and job description text are reviewed in the browser session.",
      },
    ],
  },
} satisfies Record<string, ContentPage>;

export const supportPages = {
  about: {
    path: "/about",
    title: "About ApplyReadyCV",
    description:
      "Learn what ApplyReadyCV is, why it exists, and how its privacy-first, honest feedback philosophy guides the free CV checker.",
    keywords: [
      "about ApplyReadyCV",
      "free CV checker",
      "resume checker philosophy",
      "privacy-first resume checker",
      "honest resume feedback",
    ],
    breadcrumbName: "About",
  },
  contact: {
    path: "/contact",
    title: "Contact ApplyReadyCV",
    description:
      "Contact ApplyReadyCV for product questions, privacy notes, content corrections, bug reports, or feedback about the free CV checker.",
    keywords: [
      "contact ApplyReadyCV",
      "CV checker feedback",
      "resume checker support",
      "ApplyReadyCV contact",
      "resume tool questions",
    ],
    breadcrumbName: "Contact",
  },
  support: {
    path: "/support",
    title: "Support ApplyReadyCV",
    description:
      "Support ApplyReadyCV with an optional crypto donation to help improve the free resume and CV checker.",
    keywords: [
      "support ApplyReadyCV",
      "donate to ApplyReadyCV",
      "support free CV checker",
      "crypto donation resume checker",
      "MetaMask donation",
    ],
    breadcrumbName: "Support",
  },
  privacy: {
    path: "/privacy",
    title: "Privacy | ApplyReadyCV",
    description:
      "Learn how ApplyReadyCV handles resume text, file uploads, pasted job descriptions, local processing, Vercel Analytics, and privacy-first limitations.",
    keywords: [
      "ApplyReadyCV privacy",
      "private resume checker",
      "local resume analysis",
      "resume data privacy",
      "CV checker privacy policy",
    ],
    breadcrumbName: "Privacy",
  },
  terms: {
    path: "/terms",
    title: "Terms and Disclaimer | ApplyReadyCV",
    description:
      "Read the ApplyReadyCV informational-use terms, no-guarantee disclaimer, approximate scoring limitations, and user responsibility notes.",
    keywords: [
      "ApplyReadyCV terms",
      "resume checker disclaimer",
      "ATS checker disclaimer",
      "CV checker limitations",
      "job application tool terms",
    ],
    breadcrumbName: "Terms",
  },
  editorial: {
    path: "/editorial-policy",
    title: "Editorial Policy | ApplyReadyCV",
    description:
      "Read how ApplyReadyCV researches, reviews, updates, and corrects resume guidance and explains checker methodology and limitations.",
    keywords: [
      "ApplyReadyCV editorial policy",
      "resume advice methodology",
      "resume checker methodology",
      "content correction policy",
      "ApplyReadyCV sources",
    ],
    breadcrumbName: "Editorial Policy",
  },
  cookies: {
    path: "/cookie-policy",
    title: "Cookie Policy | ApplyReadyCV",
    description:
      "Learn how ApplyReadyCV uses essential technologies, Vercel Analytics, and advertising cookies when Google AdSense is enabled.",
    keywords: [
      "ApplyReadyCV cookie policy",
      "Google AdSense cookies",
      "Vercel Analytics privacy",
      "advertising cookie choices",
    ],
    breadcrumbName: "Cookie Policy",
  },
} satisfies Record<string, SeoPage>;
