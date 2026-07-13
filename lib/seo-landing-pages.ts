import type { AnalysisMode } from "@/lib/analyzer/types";
import type { ContentCard, FaqItem } from "@/lib/site";
import {
  breadcrumbSchema,
  faqSchema,
  itemListSchema,
  webPageSchema,
} from "@/lib/seo/schema";

export type LandingPageLink = {
  label: string;
  href: string;
  description: string;
};

export type SeoLandingPage = {
  key: string;
  path: string;
  canonicalPath?: string;
  title: string;
  metadataTitle: string;
  metaDescription: string;
  seoKeywords: string[];
  eyebrow: string;
  intro: string;
  analysisMode?: AnalysisMode;
  primaryCta: string;
  secondaryCta: LandingPageLink;
  trustBullets: string[];
  reviewTitle: string;
  reviewItems: ContentCard[];
  whyTitle: string;
  whyItems: ContentCard[];
  steps: ContentCard[];
  useCasesTitle: string;
  useCases: ContentCard[];
  examplesTitle: string;
  examples: ContentCard[];
  afterAnalysis: string[];
  disclaimer: string;
  relatedLinks: LandingPageLink[];
  faq: FaqItem[];
};

export const seoLandingPages: Record<string, SeoLandingPage> = {
  resumeChecker: {
    key: "resumeChecker",
    path: "/resume-checker",
    title: "Free Resume Checker",
    metadataTitle: "Free Resume Checker | ApplyReadyCV",
    metaDescription:
      "Use a free resume checker to review ATS readability, resume keywords, achievements, completeness, and job fit without creating an account.",
    seoKeywords: [
      "free resume checker",
      "resume checker",
      "resume review checker",
      "resume quality checker",
      "resume feedback tool",
      "ATS resume checker",
      "resume keyword checker",
    ],
    eyebrow: "Free resume checker",
    intro:
      "ApplyReadyCV helps you review a resume before applying by checking structure, ATS readability, job-description keywords, achievements, completeness, and role fit in your browser.",
    analysisMode: "general",
    primaryCta: "Check my resume free",
    secondaryCta: {
      label: "Read the resume score guide",
      href: "/guides/resume-score-checker-guide",
      description:
        "Understand what the score means and how to decide what to fix first.",
    },
    trustBullets: [
      "No account required",
      "Resume text stays in your browser session",
      "No resume database or server-side resume storage",
    ],
    reviewTitle: "What the free resume checker reviews",
    reviewItems: [
      {
        title: "ATS readability",
        body: "Checks whether core resume sections, readable text, contact details, and simple formatting signals are present.",
      },
      {
        title: "Resume keywords",
        body: "Compares your resume with a pasted job description and highlights matched and missing role terms to review.",
      },
      {
        title: "Achievements and clarity",
        body: "Looks for action verbs, measurable details, vague phrasing, and evidence that makes your work easier to understand.",
      },
      {
        title: "Completeness and fit",
        body: "Reviews contact, experience, skills, education, resume length, and optional remote, freelance, or local application signals.",
      },
    ],
    whyTitle: "Why a resume checker helps before applying",
    whyItems: [
      {
        title: "It turns uncertainty into an edit list",
        body: "Instead of guessing why a resume feels weak, you get practical areas to review before sending another application.",
      },
      {
        title: "It catches missing role language",
        body: "A job post may emphasize tools, responsibilities, or certifications that your resume supports but does not clearly name.",
      },
      {
        title: "It keeps the final decision with you",
        body: "The report is guidance. You decide which suggestions are accurate, truthful, and relevant for the target job.",
      },
    ],
    steps: [
      {
        title: "Paste or upload your resume",
        body: "Use text directly or upload a supported TXT, PDF, or DOCX file. If extraction is weak, paste the text manually.",
      },
      {
        title: "Add the job description when available",
        body: "A real posting makes keyword and job-fit feedback more useful than a generic resume review.",
      },
      {
        title: "Review the top fixes",
        body: "Start with missing sections, weak keywords, unclear achievements, and formatting warnings before polishing minor wording.",
      },
    ],
    useCasesTitle: "Who this resume checker is for",
    useCases: [
      {
        title: "Active job seekers",
        body: "Review a resume before sending applications and decide which fixes are worth doing first.",
      },
      {
        title: "Career shifters",
        body: "Check whether projects, tools, transferable skills, and summary language make the role direction clear.",
      },
      {
        title: "Entry-level applicants",
        body: "Use school projects, internships, volunteer work, certifications, and part-time roles as truthful evidence.",
      },
    ],
    examplesTitle: "Examples of issues it can surface",
    examples: [
      {
        title: "Weak bullet",
        body: "Handled customers. Stronger: Assisted 40+ customers per shift, answered product questions, and escalated refund issues.",
      },
      {
        title: "Missing keyword",
        body: "A job post mentions Excel reporting, but the resume only says reports. Add Excel only if you used it.",
      },
      {
        title: "Formatting risk",
        body: "If extracted text appears missing or scrambled, review whether the original file hides content in graphics or text boxes.",
      },
    ],
    afterAnalysis: [
      "You will see an overall score, category breakdown, top fixes, matched keywords, missing keywords, strengths, and warnings.",
      "Use the output to revise the resume, then run another check. Do not chase a perfect score or add unsupported claims.",
    ],
    disclaimer:
      "ApplyReadyCV cannot guarantee interviews, job offers, recruiter decisions, rankings, or ATS approval.",
    relatedLinks: [
      {
        label: "ATS Resume Checker",
        href: "/ats-resume-checker",
        description: "Review resume structure, formatting risks, and ATS readability.",
      },
      {
        label: "Resume Keyword Checker",
        href: "/resume-keyword-checker",
        description: "Compare a resume with the exact job description language.",
      },
      {
        label: "Resume Summary Examples",
        href: "/guides/resume-summary-examples",
        description: "Write a focused opening summary before checking your resume.",
      },
    ],
    faq: [
      {
        question: "Is ApplyReadyCV really free?",
        answer:
          "Yes. The checker does not require payment or an account. Pages may include clearly separated advertising to support the site, but ads do not affect the score or recommendations.",
      },
      {
        question: "Does the resume checker store my resume?",
        answer:
          "No. Resume text is analyzed in the browser session. ApplyReadyCV does not provide a resume database or server-side resume storage.",
      },
      {
        question: "Can a resume checker guarantee interviews?",
        answer:
          "No. It can help you find common readability, keyword, clarity, and completeness issues, but it cannot guarantee employer outcomes.",
      },
    ],
  },
  cvChecker: {
    key: "cvChecker",
    path: "/cv-checker",
    title: "Free CV Checker",
    metadataTitle: "Free CV Checker | ApplyReadyCV",
    metaDescription:
      "Check your CV for ATS readability, keywords, achievements, completeness, and application fit with a free privacy-first CV checker.",
    seoKeywords: [
      "free CV checker",
      "CV checker",
      "CV checker online",
      "CV readiness checker",
      "CV feedback tool",
      "resume and CV checker",
      "CV score checker",
    ],
    eyebrow: "Free CV checker",
    intro:
      "Use ApplyReadyCV to check whether your CV is clear, complete, readable, and aligned with the job you want. The report is practical editing guidance, not a hiring prediction.",
    analysisMode: "general",
    primaryCta: "Check my CV free",
    secondaryCta: {
      label: "Browse CV guides",
      href: "/guides",
      description: "Find practical CV guides for ATS, keywords, local jobs, and examples.",
    },
    trustBullets: [
      "No sign-up required",
      "Local browser-based text analysis",
      "No server-side resume or CV storage",
    ],
    reviewTitle: "What the CV checker reviews",
    reviewItems: [
      {
        title: "CV structure",
        body: "Reviews whether contact, experience, skills, education, and supporting details are easy to find.",
      },
      {
        title: "Job-description match",
        body: "When you paste a job post, the checker compares meaningful role terms against your CV text.",
      },
      {
        title: "Application mode fit",
        body: "Select remote, freelance, or local mode when the application type needs different evidence.",
      },
      {
        title: "Clear evidence",
        body: "Flags vague wording and missing achievements so your CV reads as proof, not only a task list.",
      },
    ],
    whyTitle: "Why CV review matters",
    whyItems: [
      {
        title: "CVs often carry more context",
        body: "A CV may include projects, certifications, training, and local application details that need clear organization.",
      },
      {
        title: "Recruiters scan quickly",
        body: "Readable headings, concise bullets, and role-specific terms help reviewers understand fit faster.",
      },
      {
        title: "A private check reduces friction",
        body: "You can review sensitive CV text without creating an account or uploading it to a resume database.",
      },
    ],
    steps: [
      {
        title: "Paste your CV text",
        body: "You can paste text directly or use a supported local file. Keep sensitive details out if you do not need them for review.",
      },
      {
        title: "Choose the right mode",
        body: "Use General for broad review, Remote for distributed work, Freelance for client-ready proof, or Local for practical hiring details.",
      },
      {
        title: "Apply the most relevant fixes",
        body: "Focus on truthful keywords, clearer bullets, missing sections, and formatting that affects readability.",
      },
    ],
    useCasesTitle: "Common CV checker use cases",
    useCases: [
      {
        title: "Local job applications",
        body: "Check contact details, availability, qualifications, work history, and role keywords before applying.",
      },
      {
        title: "Remote applications",
        body: "Review async communication, documentation, tools, ownership, and distributed-team evidence.",
      },
      {
        title: "Freelance profiles",
        body: "Check whether service positioning, selected projects, portfolio links, and client outcomes are visible.",
      },
    ],
    examplesTitle: "CV improvements to look for",
    examples: [
      {
        title: "Unclear target role",
        body: "Add a short summary that names the role direction and two or three supported strengths.",
      },
      {
        title: "Hidden tools",
        body: "If Excel, CRM, ticketing, bookkeeping, or design tools matter to the role, make them visible with proof.",
      },
      {
        title: "Unsupported soft skills",
        body: "Replace broad claims like team player with examples of coordination, reporting, training, or customer work.",
      },
    ],
    afterAnalysis: [
      "The checker shows category scores, top fixes, matched and missing terms, strengths, and warnings.",
      "Review recommendations against the real job post and keep only accurate, defensible changes.",
    ],
    disclaimer:
      "ApplyReadyCV provides informational CV feedback only and cannot guarantee interviews, job offers, recruiter decisions, or ATS approval.",
    relatedLinks: [
      {
        label: "Local Job CV Checker",
        href: "/local-job-cv-checker",
        description: "Check local application completeness and practical hiring details.",
      },
      {
        label: "Common CV Mistakes",
        href: "/guides/common-cv-mistakes",
        description: "Fix issues that make CVs harder for recruiters to review.",
      },
      {
        label: "CV Case Study",
        href: "/guides/cv-case-study-fix-weak-resume",
        description: "See before-and-after edits using a fictional CV example.",
      },
    ],
    faq: [
      {
        question: "Is this a resume checker or a CV checker?",
        answer:
          "Both. You can paste resume or CV text. The feedback focuses on readability, keywords, completeness, achievements, and application fit.",
      },
      {
        question: "Can I check a CV for remote or freelance work?",
        answer:
          "Yes. Choose the remote or freelance mode to review signals that matter more for those application types.",
      },
      {
        question: "Does the CV checker replace a professional review?",
        answer:
          "No. It is a self-review tool for common issues. Use your own judgment or professional advice for final decisions.",
      },
    ],
  },
  freeResumeChecker: {
    key: "freeResumeChecker",
    path: "/free-resume-checker",
    title: "Free Resume Checker With No Sign-Up",
    metadataTitle: "Free Resume Checker No Sign-Up | ApplyReadyCV",
    metaDescription:
      "Use a free resume checker with no sign-up to review ATS readability, keywords, achievements, and completeness without an account or resume database.",
    seoKeywords: [
      "free resume checker no sign up",
      "free resume checker",
      "resume checker no sign up",
      "resume checker no account",
      "resume checker no email",
      "private resume checker",
    ],
    eyebrow: "Free resume checker no sign-up",
    intro:
      "Use ApplyReadyCV when you want a quick resume review without creating an account, entering an email, or saving resume text to a resume database.",
    analysisMode: "general",
    primaryCta: "Check my resume without sign-up",
    secondaryCta: {
      label: "Read the privacy page",
      href: "/privacy",
      description: "See how local checking, analytics, and no-storage limits work.",
    },
    trustBullets: [
      "No account or email required",
      "No resume database",
      "Resume text is checked in your browser session",
    ],
    reviewTitle: "What the free no-sign-up checker reviews",
    reviewItems: [
      {
        title: "ATS readability",
        body: "Reviews section labels, extractable text, contact details, and formatting signals that can affect online applications.",
      },
      {
        title: "Job-description keywords",
        body: "Compares your resume with a pasted job post so missing terms become a focused review list.",
      },
      {
        title: "Achievements and action verbs",
        body: "Finds vague bullets and missing evidence so your experience is easier for a recruiter to understand.",
      },
      {
        title: "Completeness",
        body: "Checks whether contact details, experience, skills, education, and enough supporting detail are present.",
      },
    ],
    whyTitle: "Why no sign-up matters for resume feedback",
    whyItems: [
      {
        title: "A resume is a sensitive document",
        body: "It can include contact details, work history, education, and private career plans. A first pass should minimize data friction.",
      },
      {
        title: "Quick edits should stay quick",
        body: "You can paste the resume, review the score, and decide what to change without account setup or email capture.",
      },
      {
        title: "Privacy claims should be specific",
        body: "ApplyReadyCV explains that the current checker is free, has no resume database, and cannot guarantee hiring outcomes.",
      },
    ],
    steps: [
      {
        title: "Paste or upload",
        body: "Use resume text directly or a supported TXT, PDF, or DOCX file. If extraction looks incomplete, paste the text manually.",
      },
      {
        title: "Add the job post",
        body: "A target posting makes keyword and role-fit feedback more useful than a generic review.",
      },
      {
        title: "Use the top fixes",
        body: "Start with unreadable formatting, missing sections, unsupported keywords, and vague achievements.",
      },
    ],
    useCasesTitle: "Who should use this no-sign-up page",
    useCases: [
      {
        title: "Private first-pass review",
        body: "Check a resume before sending it to an employer, job board, coach, or friend.",
      },
      {
        title: "Fast job-post tailoring",
        body: "Paste a job description and review only the keywords that truthfully match your background.",
      },
      {
        title: "Application deadline edits",
        body: "Get a short edit list when you need practical feedback without creating another account.",
      },
    ],
    examplesTitle: "No-sign-up resume review examples",
    examples: [
      {
        title: "Privacy-aware paste",
        body: "You can remove street address details before checking if the review does not need them.",
      },
      {
        title: "Keyword review",
        body: "If a job post mentions Excel reporting, add Excel only where your resume can show real work, training, or projects.",
      },
      {
        title: "Formatting review",
        body: "If extracted text is missing, use a cleaner text-based resume version for ATS-heavy online applications.",
      },
    ],
    afterAnalysis: [
      "The report shows a score, category breakdown, top fixes, matched keywords, missing keywords, strengths, and warnings.",
      "Use the report as self-review guidance. Keep the final wording truthful and aligned with the real job post.",
    ],
    disclaimer:
      "ApplyReadyCV is currently free to use. Features, scoring rules, and guidance may improve over time, and the checker cannot guarantee interviews, job offers, recruiter decisions, or ATS approval.",
    relatedLinks: [
      {
        label: "Free Resume Checker",
        href: "/resume-checker",
        description: "Use the broader resume checker page for general review.",
      },
      {
        label: "Resume Keyword Checker",
        href: "/resume-keyword-checker",
        description: "Compare your resume with a specific job description.",
      },
      {
        label: "How to Check ATS Friendliness",
        href: "/guides/how-to-check-if-resume-is-ats-friendly",
        description: "Use a step-by-step check for extraction, headings, and keywords.",
      },
      {
        label: "Privacy",
        href: "/privacy",
        description: "Review privacy, local processing, and analytics notes.",
      },
    ],
    faq: [
      {
        question: "Is this resume checker free with no sign-up?",
        answer:
          "Yes. The checker does not require an account, email field, payment, or affiliate offer to show feedback. Advertising may appear separately from the checker and does not affect feedback.",
      },
      {
        question: "Does ApplyReadyCV store my resume in a database?",
        answer:
          "No. ApplyReadyCV does not provide a resume database or server-side resume storage.",
      },
      {
        question: "Can the free resume checker guarantee interviews?",
        answer:
          "No. It can help find common readability, keyword, and completeness gaps, but it cannot guarantee employer outcomes.",
      },
    ],
  },
  freeCvChecker: {
    key: "freeCvChecker",
    path: "/free-cv-checker",
    title: "Free CV Checker With No Sign-Up",
    metadataTitle: "Free CV Checker No Sign-Up | ApplyReadyCV",
    metaDescription:
      "Use a free CV checker with no sign-up to review structure, keywords, achievements, and application fit without creating an account.",
    seoKeywords: [
      "free CV checker no sign up",
      "free CV checker",
      "CV checker no sign up",
      "CV checker no account",
      "private CV checker",
      "CV checker no email",
    ],
    eyebrow: "Free CV checker no sign-up",
    intro:
      "Check a CV privately before applying. ApplyReadyCV reviews structure, keyword match, achievements, and application fit without asking for an account or email.",
    analysisMode: "general",
    primaryCta: "Check my CV without sign-up",
    secondaryCta: {
      label: "Use the full CV checker",
      href: "/cv-checker",
      description: "Review the broader CV checker page and related use cases.",
    },
    trustBullets: [
      "No sign-up required",
      "No server-side resume or CV storage",
      "No interview or job-offer guarantees",
    ],
    reviewTitle: "What you can check without creating an account",
    reviewItems: [
      {
        title: "CV structure",
        body: "Checks contact details, summary direction, work history, education, skills, projects, and certifications.",
      },
      {
        title: "Role keywords",
        body: "Compares a pasted job post with your CV so you can add only accurate, relevant terms.",
      },
      {
        title: "Remote, freelance, and local fit",
        body: "Use modes when the application needs async proof, client-ready projects, or practical local hiring details.",
      },
      {
        title: "Readable evidence",
        body: "Flags vague bullets, missing achievements, and unsupported soft skills that need clearer proof.",
      },
    ],
    whyTitle: "Why a no-sign-up CV check helps",
    whyItems: [
      {
        title: "CV review should be low-friction",
        body: "You can get a private first pass before deciding whether to share the CV with anyone else.",
      },
      {
        title: "Different CV use cases need different proof",
        body: "Remote, freelance, local, and fresh graduate applications often need different examples and keywords.",
      },
      {
        title: "Honest limits build trust",
        body: "The checker gives editing guidance only. It does not claim to predict recruiter decisions or ATS approval.",
      },
    ],
    steps: [
      {
        title: "Paste your CV",
        body: "Paste text directly or use a supported local file. Remove any private details you do not need for review.",
      },
      {
        title: "Choose a mode",
        body: "Use General, Remote, Freelance, or Local mode depending on the role you are applying for.",
      },
      {
        title: "Review and edit",
        body: "Start with missing sections, unsupported keywords, unclear bullets, and formatting warnings.",
      },
    ],
    useCasesTitle: "Best use cases for a free CV check",
    useCases: [
      {
        title: "Remote job applications",
        body: "Review async communication, documentation, tools, and ownership signals.",
      },
      {
        title: "Freelance or gig profiles",
        body: "Check service focus, selected projects, portfolio proof, and client outcomes.",
      },
      {
        title: "Local or Philippine applications",
        body: "Review contact clarity, availability, education, BPO/admin/support keywords, and fresh graduate proof.",
      },
    ],
    examplesTitle: "No-sign-up CV review examples",
    examples: [
      {
        title: "CV vs resume wording",
        body: "Use either term. ApplyReadyCV focuses on readable structure, truthful keywords, achievements, and application fit.",
      },
      {
        title: "Fresh graduate proof",
        body: "School projects, internships, certifications, volunteer work, and part-time jobs can support entry-level keywords.",
      },
      {
        title: "Freelance proof",
        body: "Selected projects, deliverables, tools, turnaround time, and portfolio links help clients understand fit.",
      },
    ],
    afterAnalysis: [
      "The report shows scores, top fixes, strengths, warnings, matched keywords, and missing terms.",
      "Use the output to improve clarity and evidence while keeping every claim accurate.",
    ],
    disclaimer:
      "ApplyReadyCV provides informational CV feedback only and cannot guarantee interviews, job offers, recruiter decisions, or ATS approval.",
    relatedLinks: [
      {
        label: "Free CV Checker",
        href: "/cv-checker",
        description: "Use the broader CV checker page.",
      },
      {
        label: "Remote CV Checker",
        href: "/remote-cv-checker",
        description: "Review remote application signals.",
      },
      {
        label: "Freelance CV Checker",
        href: "/freelance-cv-checker",
        description: "Review service focus and client-ready proof.",
      },
      {
        label: "CV Checker Philippines",
        href: "/cv-checker-philippines",
        description: "Review local CV details for Philippine applications.",
      },
    ],
    faq: [
      {
        question: "Can I check a CV without signing up?",
        answer:
          "Yes. The current checker does not require account creation or email capture.",
      },
      {
        question: "Does ApplyReadyCV save my CV?",
        answer:
          "No. ApplyReadyCV does not provide server-side CV storage or a resume database.",
      },
      {
        question: "Can I use this for remote or freelance applications?",
        answer:
          "Yes. Choose the remote or freelance mode when those application types need more specific proof.",
      },
    ],
  },
  resumeScoreChecker: {
    key: "resumeScoreChecker",
    path: "/resume-score-checker",
    title: "Resume Score Checker",
    metadataTitle: "Resume Score Checker | ApplyReadyCV",
    metaDescription:
      "Use a resume score checker to see ATS readability, keywords, clarity, completeness, and job-fit feedback before applying.",
    seoKeywords: [
      "resume score checker",
      "free resume score checker",
      "resume checker score",
      "CV score checker",
      "resume review score",
      "resume score online",
      "resume feedback score",
    ],
    eyebrow: "Resume score checker",
    intro:
      "A resume score is useful when it helps you decide what to fix first. ApplyReadyCV breaks the score into practical categories so you can improve the resume without treating the number as a hiring promise.",
    analysisMode: "general",
    primaryCta: "Check my resume score",
    secondaryCta: {
      label: "Learn what the score means",
      href: "/guides/resume-score-checker-guide",
      description: "Read the guide before interpreting your score.",
    },
    trustBullets: [
      "Free score guidance",
      "No account or email required",
      "Scoring is approximate and transparent",
    ],
    reviewTitle: "What shapes the resume score",
    reviewItems: [
      {
        title: "ATS readability",
        body: "Readable sections, extractable text, contact details, and simple formatting signals affect the score.",
      },
      {
        title: "Keyword match",
        body: "A pasted job description lets the checker compare meaningful role terms with your resume.",
      },
      {
        title: "Clarity and achievements",
        body: "Action verbs, measurable details, useful scope, and less generic wording can improve the score.",
      },
      {
        title: "Completeness",
        body: "Missing contact, experience, skills, education, or enough supporting detail can lower the score.",
      },
    ],
    whyTitle: "What a resume score can and cannot do",
    whyItems: [
      {
        title: "It can prioritize edits",
        body: "A score helps you find the largest visible gaps before polishing smaller wording choices.",
      },
      {
        title: "It cannot certify a resume",
        body: "Employer systems, recruiter judgment, timing, competition, and role requirements sit outside the checker.",
      },
      {
        title: "It works best with a job post",
        body: "A resume score tied to a real posting is more useful than a generic resume score with no target.",
      },
    ],
    steps: [
      {
        title: "Run the first score",
        body: "Paste the current version to establish a baseline and find the weakest categories.",
      },
      {
        title: "Edit the biggest issues",
        body: "Fix missing sections, role keywords, weak achievements, and unreadable formatting first.",
      },
      {
        title: "Run a second check",
        body: "Compare the result after meaningful edits. Stop when the resume is clear, truthful, and role-aligned.",
      },
    ],
    useCasesTitle: "Best uses for a resume score",
    useCases: [
      {
        title: "Before a high-priority application",
        body: "Check whether the resume aligns with the job post before sending it.",
      },
      {
        title: "After rewriting a resume",
        body: "See whether new bullets and sections made the document clearer.",
      },
      {
        title: "When applications feel stuck",
        body: "Find obvious friction such as missing keywords, vague bullets, or incomplete sections.",
      },
    ],
    examplesTitle: "How to interpret score changes",
    examples: [
      {
        title: "Keyword score improves",
        body: "A relevant tool or certification from the job post appears in your skills and experience sections.",
      },
      {
        title: "Clarity score improves",
        body: "A vague duty becomes a bullet with action, scope, tool, and outcome.",
      },
      {
        title: "ATS score improves",
        body: "You add standard headings and remove formatting that caused extracted text to look broken.",
      },
    ],
    afterAnalysis: [
      "The score appears with category progress bars, top fixes, warnings, matched keywords, and missing keywords.",
      "Treat the score as a triage tool. A higher number still does not guarantee a hiring result.",
    ],
    disclaimer:
      "The resume score is approximate editing guidance and does not guarantee ATS approval, interviews, job offers, or employer responses.",
    relatedLinks: [
      {
        label: "Free Resume Score Checker Guide",
        href: "/guides/resume-score-checker-guide",
        description: "Learn how to read score categories and avoid overreacting.",
      },
      {
        label: "ATS Score Checker",
        href: "/ats-score-checker",
        description: "Focus on ATS readability and formatting signals.",
      },
      {
        label: "ATS vs Human Resume Review",
        href: "/guides/ats-vs-human-resume-review",
        description: "Understand why a score is not the same as recruiter judgment.",
      },
    ],
    faq: [
      {
        question: "What is a good resume score?",
        answer:
          "A useful score shows the resume is complete, readable, relevant, and supported by evidence. The exact number matters less than the fixes behind it.",
      },
      {
        question: "Should I keep editing until I get 100?",
        answer:
          "No. Chasing a perfect score can lead to keyword stuffing or unnatural writing. Stop when the resume is truthful, readable, and aligned with the job.",
      },
      {
        question: "Does a resume score predict interviews?",
        answer:
          "No. It can help improve common resume issues, but interviews depend on employer needs, competition, timing, and many other factors.",
      },
    ],
  },
  atsScoreChecker: {
    key: "atsScoreChecker",
    path: "/ats-score-checker",
    title: "ATS Score Checker",
    metadataTitle: "ATS Score Checker | ApplyReadyCV",
    metaDescription:
      "Check ATS readability, resume formatting, keyword alignment, and score guidance without treating the ATS score as a guaranteed pass.",
    seoKeywords: [
      "ATS score checker",
      "ATS resume score checker",
      "resume ATS score",
      "ATS friendly resume checker",
      "ATS readability checker",
      "ATS resume scanner",
      "applicant tracking system resume score",
    ],
    eyebrow: "ATS score checker",
    intro:
      "ApplyReadyCV gives an ATS-style score for visible resume risks such as readable sections, extractable text, formatting warnings, job-description keywords, and completeness.",
    analysisMode: "general",
    primaryCta: "Check ATS readability",
    secondaryCta: {
      label: "Read ATS formatting tips",
      href: "/guides/ats-resume-formatting-tips",
      description: "Reduce common parsing and formatting issues before applying.",
    },
    trustBullets: [
      "Checks common ATS readability signals",
      "No ATS approval guarantee",
      "No resume storage",
    ],
    reviewTitle: "What the ATS score reviews",
    reviewItems: [
      {
        title: "Section clarity",
        body: "Looks for recognizable headings such as Experience, Skills, Education, Projects, and Certifications.",
      },
      {
        title: "Text extraction risks",
        body: "Flags very short extracted text, unusual characters, or formatting signs that may deserve review.",
      },
      {
        title: "Keyword alignment",
        body: "Compares meaningful job-posting terms against resume text when a job description is provided.",
      },
      {
        title: "Readable proof",
        body: "Checks whether bullets use action language and concrete evidence instead of unsupported claims.",
      },
    ],
    whyTitle: "Why an ATS score is only one signal",
    whyItems: [
      {
        title: "ATS systems vary",
        body: "Employers configure different parsing, knockout questions, workflows, and human review steps.",
      },
      {
        title: "Human review still matters",
        body: "A resume can be machine-readable but weak if the bullets are vague or unsupported.",
      },
      {
        title: "Clean structure helps both",
        body: "Standard headings, truthful keywords, and evidence-rich bullets make the resume easier for software and people.",
      },
    ],
    steps: [
      {
        title: "Check the resume text",
        body: "Paste the resume or upload a supported file and verify that the extracted text looks complete.",
      },
      {
        title: "Paste the target job post",
        body: "Add the job description so keyword feedback reflects the actual role.",
      },
      {
        title: "Fix readability before polish",
        body: "Resolve missing sections, broken extraction, weak keywords, and unclear bullets before design tweaks.",
      },
    ],
    useCasesTitle: "When to use the ATS score checker",
    useCases: [
      {
        title: "Online applications",
        body: "Use it when the employer asks you to submit a resume through an applicant portal.",
      },
      {
        title: "Resume formatting changes",
        body: "Check whether a redesigned resume still makes sense as extracted text.",
      },
      {
        title: "Job-description tailoring",
        body: "Review whether relevant keywords from the posting are visible and supported.",
      },
    ],
    examplesTitle: "Common ATS issues to fix",
    examples: [
      {
        title: "Missing skills section",
        body: "Add a focused skills section with tools and abilities you can also support in experience bullets.",
      },
      {
        title: "Unsupported keyword",
        body: "Do not add Salesforce, Excel, or bookkeeping unless you have real experience, training, or projects to back it up.",
      },
      {
        title: "Design hiding content",
        body: "If important details disappear when copied as plain text, create a cleaner version for ATS submissions.",
      },
    ],
    afterAnalysis: [
      "The report shows score categories, ATS readability warnings, keyword gaps, and practical top fixes.",
      "Use the output to improve readability and relevance. Do not describe the score as an ATS pass certificate.",
    ],
    disclaimer:
      "No ATS score checker can guarantee that an employer's system will accept, rank, or advance a resume.",
    relatedLinks: [
      {
        label: "ATS Resume Checker",
        href: "/ats-resume-checker",
        description: "Use the full ATS readability page with checker guidance.",
      },
      {
        label: "ATS Resume Checker Guide",
        href: "/guides/ats-resume-checker-guide",
        description: "Learn the methodology and limitations behind the score.",
      },
      {
        label: "Resume Keyword Checker",
        href: "/resume-keyword-checker",
        description: "Focus on job-description keyword alignment.",
      },
    ],
    faq: [
      {
        question: "Is an ATS score the same as passing an ATS?",
        answer:
          "No. It is a readability and relevance check based on common signals. It cannot reproduce every employer's applicant tracking system.",
      },
      {
        question: "What file types can I use?",
        answer:
          "ApplyReadyCV supports local text extraction for TXT, PDF, and DOCX files. If extraction is weak, paste the resume text manually.",
      },
      {
        question: "Should I remove all design from my resume?",
        answer:
          "Not always. Make sure important text, headings, dates, skills, and bullets remain easy to extract and scan.",
      },
    ],
  },
  resumeCheckerNoSignUp: {
    key: "resumeCheckerNoSignUp",
    path: "/resume-checker-no-sign-up",
    canonicalPath: "/free-resume-checker",
    title: "Resume Checker With No Sign-Up",
    metadataTitle: "Resume Checker With No Sign-Up | ApplyReadyCV",
    metaDescription:
      "Check your resume for free with no sign-up, no account, no resume database, and practical privacy-first feedback in your browser.",
    seoKeywords: [
      "resume checker no sign up",
      "free resume checker no sign up",
      "resume checker no account",
      "resume checker no email",
      "private resume checker",
      "resume feedback no sign up",
    ],
    eyebrow: "No sign-up resume checker",
    intro:
      "ApplyReadyCV lets you check a resume without creating an account or giving an email. Paste the resume, add a job post if you have one, and review practical feedback in your browser.",
    analysisMode: "general",
    primaryCta: "Check resume without sign-up",
    secondaryCta: {
      label: "Read the privacy page",
      href: "/privacy",
      description: "Understand how local checking and analytics work.",
    },
    trustBullets: [
      "No registration wall",
      "No email required",
      "No resume database",
    ],
    reviewTitle: "What you can check without an account",
    reviewItems: [
      {
        title: "Resume structure",
        body: "Check contact, experience, skills, education, and readable section labels.",
      },
      {
        title: "Job keyword gaps",
        body: "Paste a job description to compare meaningful role terms with your resume.",
      },
      {
        title: "Achievements",
        body: "Find vague bullets and missing evidence before applying.",
      },
      {
        title: "Application fit",
        body: "Choose a remote, freelance, or local mode when those signals matter for the job.",
      },
    ],
    whyTitle: "Why no sign-up matters",
    whyItems: [
      {
        title: "Resume text is sensitive",
        body: "A resume can include work history, contact information, education, and private career details.",
      },
      {
        title: "Fast feedback should not require a funnel",
        body: "You can get practical self-review guidance without joining an email list or creating an account.",
      },
      {
        title: "Privacy builds trust",
        body: "Clear limitations and local checking are more trustworthy than inflated claims or hidden data practices.",
      },
    ],
    steps: [
      {
        title: "Open the checker",
        body: "Start the check from this page. No account setup or email field is required.",
      },
      {
        title: "Paste resume text",
        body: "You can remove any private details you do not need for the review.",
      },
      {
        title: "Use the edit list",
        body: "Review the score, warnings, and top fixes, then decide what to change.",
      },
    ],
    useCasesTitle: "Best fit for privacy-aware applicants",
    useCases: [
      {
        title: "First-pass resume review",
        body: "Get a practical score before sharing a resume with anyone else.",
      },
      {
        title: "Sensitive job searches",
        body: "Check a resume without creating an account tied to your identity.",
      },
      {
        title: "Quick edits before applying",
        body: "Review missing keywords or sections when you do not need a full paid service.",
      },
    ],
    examplesTitle: "What no sign-up does not mean",
    examples: [
      {
        title: "Not anonymous to every internet system",
        body: "The site still uses standard web hosting and privacy-friendly analytics. Do not paste details you are uncomfortable handling online.",
      },
      {
        title: "Not a saved resume workspace",
        body: "Because there is no account, the tool does not store your resume history for later.",
      },
      {
        title: "Not a hiring guarantee",
        body: "No sign-up removes friction. It does not change the limits of checker-based feedback.",
      },
    ],
    afterAnalysis: [
      "The report appears in the same browser session with score categories, top fixes, matched keywords, missing keywords, strengths, and warnings.",
      "You can edit your own resume outside the tool and run another check without creating an account.",
    ],
    disclaimer:
      "ApplyReadyCV is a no-sign-up editing aid. It cannot guarantee interviews, job offers, recruiter decisions, rankings, or ATS approval.",
    relatedLinks: [
      {
        label: "Privacy",
        href: "/privacy",
        description: "Review what is and is not stored by ApplyReadyCV.",
      },
      {
        label: "Free Resume Checker",
        href: "/resume-checker",
        description: "Use the broader resume checker page.",
      },
      {
        label: "Editorial Policy",
        href: "/editorial-policy",
        description: "Review checker methodology, sourcing, and correction standards.",
      },
    ],
    faq: [
      {
        question: "Do I need to create an account?",
        answer:
          "No. ApplyReadyCV does not require an account to run the checker.",
      },
      {
        question: "Do I need to enter my email?",
        answer:
          "No. The current checker does not require email capture to show the report.",
      },
      {
        question: "Will my resume be saved for later?",
        answer:
          "No. There is no resume database or saved resume workspace. Keep your own copy of any edits outside the tool.",
      },
    ],
  },
  atsResumeCheckerNoSignUp: {
    key: "atsResumeCheckerNoSignUp",
    path: "/ats-resume-checker-no-sign-up",
    title: "ATS Resume Checker With No Sign-Up",
    metadataTitle: "ATS Resume Checker With No Sign-Up | ApplyReadyCV",
    metaDescription:
      "Use an ATS resume checker with no sign-up to review structure, formatting, keywords, and readability without creating an account.",
    seoKeywords: [
      "ATS resume checker no sign up",
      "free ATS resume checker no sign up",
      "ATS checker no account",
      "ATS resume checker no email",
      "private ATS resume checker",
      "ATS readability checker no sign up",
    ],
    eyebrow: "No sign-up ATS checker",
    intro:
      "Check ATS readability without a registration wall. ApplyReadyCV reviews common ATS risks, job-description keyword alignment, and score categories while keeping the feedback realistic.",
    analysisMode: "general",
    primaryCta: "Check ATS without sign-up",
    secondaryCta: {
      label: "Read ATS checker limits",
      href: "/guides/ats-resume-checker-guide",
      description: "Understand what an ATS-style check can and cannot know.",
    },
    trustBullets: [
      "No account required",
      "No ATS pass guarantee",
      "Resume text checked in your browser session",
    ],
    reviewTitle: "What the no-sign-up ATS checker reviews",
    reviewItems: [
      {
        title: "Readable sections",
        body: "Checks for standard section labels and content that remains understandable as text.",
      },
      {
        title: "Formatting warnings",
        body: "Flags possible extraction risks such as very short text, unusual characters, or broken pasted output.",
      },
      {
        title: "Role keywords",
        body: "Compares your resume with the job description when you paste one.",
      },
      {
        title: "Score context",
        body: "Shows category-level feedback so the ATS score does not become a vague number.",
      },
    ],
    whyTitle: "Why ATS review without registration is useful",
    whyItems: [
      {
        title: "You can test a resume before sharing it",
        body: "Run a quick readability check before uploading the file to an employer portal.",
      },
      {
        title: "It supports fast iteration",
        body: "Make edits and check again without account setup or email capture.",
      },
      {
        title: "It keeps expectations honest",
        body: "The page explains that ATS systems differ and no simple checker can guarantee approval.",
      },
    ],
    steps: [
      {
        title: "Paste or upload",
        body: "Use TXT, PDF, or DOCX where local extraction works, or paste the resume text directly.",
      },
      {
        title: "Add the job description",
        body: "Keyword and fit feedback is more useful when the checker can compare against a real posting.",
      },
      {
        title: "Fix the biggest ATS risks",
        body: "Start with unreadable structure, missing sections, unsupported keywords, and weak achievements.",
      },
    ],
    useCasesTitle: "Good situations for this page",
    useCases: [
      {
        title: "Before submitting through a portal",
        body: "Check whether the resume text and role keywords are easy to review.",
      },
      {
        title: "Before redesigning a resume",
        body: "Compare a clean version and a designed version for extraction risks.",
      },
      {
        title: "Before adding keywords",
        body: "Find missing terms, then add only terms that match your real background.",
      },
    ],
    examplesTitle: "ATS-specific examples",
    examples: [
      {
        title: "Supported file types",
        body: "TXT, PDF, and DOCX files can be parsed locally. For older DOC files or Google Docs, export first.",
      },
      {
        title: "Score meaning",
        body: "A higher score means fewer common visible issues, not guaranteed acceptance by an employer system.",
      },
      {
        title: "Keyword matching",
        body: "A missing keyword is a prompt to review, not an instruction to stuff the resume.",
      },
    ],
    afterAnalysis: [
      "You will see ATS readability, keyword match, clarity, mode fit, completeness, warnings, and top fixes.",
      "Use the result to improve the document, then review the employer's application instructions before submitting.",
    ],
    disclaimer:
      "ApplyReadyCV cannot guarantee ATS approval or predict how a specific employer configures its applicant tracking system.",
    relatedLinks: [
      {
        label: "ATS Resume Checker",
        href: "/ats-resume-checker",
        description: "Review the full ATS checker page with formatting guidance.",
      },
      {
        label: "ATS Score Checker",
        href: "/ats-score-checker",
        description: "Focus on ATS score interpretation and readability signals.",
      },
      {
        label: "Free Resume Checker No Sign-Up",
        href: "/free-resume-checker",
        description: "Use the broader no-account resume checker page.",
      },
    ],
    faq: [
      {
        question: "Can I use the ATS checker without signing up?",
        answer:
          "Yes. The current checker shows results without an account or email field.",
      },
      {
        question: "Does no sign-up mean my resume is stored?",
        answer:
          "No. ApplyReadyCV does not provide server-side resume storage or a resume database.",
      },
      {
        question: "Can it tell me exactly how an employer's ATS will score me?",
        answer:
          "No. It checks common readability and keyword signals, but employer systems and workflows vary.",
      },
    ],
  },
  cvCheckerPhilippines: {
    key: "cvCheckerPhilippines",
    path: "/cv-checker-philippines",
    title: "CV Checker for Philippine Job Applications",
    metadataTitle: "CV Checker Philippines | ApplyReadyCV",
    metaDescription:
      "Use a CV checker for Philippine job applications to review local contact details, BPO/admin/support keywords, fresh graduate proof, and ATS readability.",
    seoKeywords: [
      "CV checker Philippines",
      "Philippines CV checker",
      "CV checker for Philippine applicants",
      "local job CV Philippines",
      "fresh graduate CV Philippines",
      "BPO CV checker Philippines",
      "resume checker Philippines",
    ],
    eyebrow: "Philippines CV checker",
    intro:
      "ApplyReadyCV helps Philippine applicants review practical CV details such as contact clarity, availability, education, work history, BPO/admin/support keywords, and local job fit.",
    analysisMode: "local",
    primaryCta: "Check my CV for local jobs",
    secondaryCta: {
      label: "Read the Philippine CV guide",
      href: "/guides/local-job-cv-philippines",
      description:
        "Review contact details, local keywords, and fresh graduate evidence.",
    },
    trustBullets: [
      "Free local-job CV review",
      "No account required",
      "No guarantee of employer response",
    ],
    reviewTitle: "What the Philippines CV checker reviews",
    reviewItems: [
      {
        title: "Contact and location clarity",
        body: "Checks whether practical hiring details such as email, phone, location, and availability are easy to find when relevant.",
      },
      {
        title: "Local role keywords",
        body: "Looks for job-posting terms for BPO, admin, retail, healthcare, support, IT support, and service roles.",
      },
      {
        title: "Fresh graduate proof",
        body: "Encourages internships, school projects, certifications, volunteer work, and part-time work as truthful evidence.",
      },
      {
        title: "ATS and human readability",
        body: "Reviews clear sections, concise bullets, job match, achievements, and completeness.",
      },
    ],
    whyTitle: "Why Philippine applicants need practical CV signals",
    whyItems: [
      {
        title: "Recruiters need quick contact paths",
        body: "For many local roles, unclear contact, location, or availability details can slow review.",
      },
      {
        title: "Role language is often direct",
        body: "Job posts may ask for customer service, data entry, chat support, Excel, POS, or ticketing experience.",
      },
      {
        title: "Limited experience can still show evidence",
        body: "Fresh graduates can use coursework, internships, certifications, student leadership, and volunteer work.",
      },
    ],
    steps: [
      {
        title: "Choose local mode",
        body: "Local mode checks practical hiring signals such as contact details, availability, qualifications, and role keywords.",
      },
      {
        title: "Paste the Philippine job post",
        body: "Keyword feedback improves when the checker can compare against a real BPO, admin, support, retail, healthcare, or IT support posting.",
      },
      {
        title: "Review truth and privacy",
        body: "Add only accurate claims and avoid unnecessary private information the employer did not request.",
      },
    ],
    useCasesTitle: "Philippines CV use cases",
    useCases: [
      {
        title: "BPO and customer support",
        body: "Review phone, chat, email, CRM, ticketing, escalation, quality, and customer-handling terms.",
      },
      {
        title: "Admin and office roles",
        body: "Check scheduling, records, reports, Excel, document handling, and coordination proof.",
      },
      {
        title: "Fresh graduate applications",
        body: "Make education, internships, thesis work, projects, certifications, and volunteer work easier to evaluate.",
      },
    ],
    examplesTitle: "Local CV examples",
    examples: [
      {
        title: "BPO keyword",
        body: "Use chat support, email support, CRM, escalation, QA score, or call handling only when the experience is real.",
      },
      {
        title: "Admin bullet",
        body: "Prepared weekly Excel trackers for inventory updates and shared summaries with the branch supervisor.",
      },
      {
        title: "Fresh graduate proof",
        body: "Completed a capstone project using Google Sheets and presented findings to a panel of instructors.",
      },
    ],
    afterAnalysis: [
      "The local-mode report surfaces contact, availability, qualifications, local keywords, readability, and top fixes.",
      "Review recommendations against the job post and remove any private details that are not necessary.",
    ],
    disclaimer:
      "ApplyReadyCV cannot guarantee interviews, job offers, recruiter decisions, or employer responses in the Philippines or elsewhere.",
    relatedLinks: [
      {
        label: "Local Job CV Checker",
        href: "/local-job-cv-checker",
        description: "Use the broader local job CV checker page.",
      },
      {
        label: "Local Job CV Philippines Guide",
        href: "/guides/local-job-cv-philippines",
        description: "Learn practical CV details for Philippine local applications.",
      },
      {
        label: "No-Experience CV Guide",
        href: "/guides/no-experience-cv-guide",
        description: "Turn projects, training, and volunteer work into evidence.",
      },
    ],
    faq: [
      {
        question: "Should Philippine applicants include a full address?",
        answer:
          "Usually a city, province, or preferred work location is enough unless the employer specifically asks for a full address.",
      },
      {
        question: "Can fresh graduates use this CV checker?",
        answer:
          "Yes. Fresh graduates can review education, internships, projects, certifications, volunteer work, and role keywords.",
      },
      {
        question: "Does the checker guarantee a BPO interview?",
        answer:
          "No. It can help review common CV gaps, but it cannot guarantee interviews, hiring, or recruiter decisions.",
      },
    ],
  },
  resumeCheckerPhilippines: {
    key: "resumeCheckerPhilippines",
    path: "/resume-checker-philippines",
    title: "Resume Checker for Philippine Job Seekers",
    metadataTitle: "Resume Checker Philippines | ApplyReadyCV",
    metaDescription:
      "Use a resume checker for Philippine job seekers to review ATS readability, local job keywords, fresh graduate proof, and practical application fit.",
    seoKeywords: [
      "resume checker Philippines",
      "Philippines resume checker",
      "free resume checker Philippines",
      "BPO resume checker",
      "customer service resume Philippines",
      "fresh graduate resume checker Philippines",
      "local job resume Philippines",
    ],
    eyebrow: "Philippines resume checker",
    intro:
      "ApplyReadyCV helps Philippine job seekers review a resume for ATS readability, job-description keywords, achievements, local hiring details, and truthful proof before applying.",
    analysisMode: "local",
    primaryCta: "Check my resume for local jobs",
    secondaryCta: {
      label: "Read local job CV guidance",
      href: "/guides/local-job-cv-philippines",
      description: "Use Philippine local-job examples and checklists.",
    },
    trustBullets: [
      "Free browser-based resume check",
      "No sign-up required",
      "Honest no-guarantee guidance",
    ],
    reviewTitle: "What the Philippines resume checker reviews",
    reviewItems: [
      {
        title: "ATS-readable structure",
        body: "Checks clear sections, readable text, contact details, skills, education, and experience.",
      },
      {
        title: "Local job keywords",
        body: "Reviews role language for customer service, BPO, admin, retail, healthcare, IT support, and service jobs.",
      },
      {
        title: "Work and training proof",
        body: "Looks for outcomes, tools, certifications, internships, projects, and other evidence that supports the target role.",
      },
      {
        title: "Completeness",
        body: "Highlights missing practical details that can matter for local applications, such as availability or qualifications when relevant.",
      },
    ],
    whyTitle: "Why local resume checking helps",
    whyItems: [
      {
        title: "Local job posts use specific wording",
        body: "Matching truthful terms from the posting can help recruiters understand your fit faster.",
      },
      {
        title: "Entry-level proof needs structure",
        body: "Projects, internships, training, and volunteer work are stronger when placed in clear sections.",
      },
      {
        title: "A private first pass lowers friction",
        body: "You can check the resume before sending it to job boards, agencies, or employer portals.",
      },
    ],
    steps: [
      {
        title: "Paste your resume",
        body: "Use local mode when applying to Philippine local, BPO, admin, support, retail, healthcare, or IT support roles.",
      },
      {
        title: "Paste the job description",
        body: "The checker can then compare your resume with the actual words in the job post.",
      },
      {
        title: "Fix one issue at a time",
        body: "Start with missing contact details, unclear role direction, unsupported keywords, or weak bullets.",
      },
    ],
    useCasesTitle: "Philippine job seeker use cases",
    useCases: [
      {
        title: "BPO applications",
        body: "Check customer support, chat, email, call handling, CRM, ticketing, and escalation evidence.",
      },
      {
        title: "Admin and office jobs",
        body: "Review Excel, scheduling, reports, records, coordination, and document handling proof.",
      },
      {
        title: "Fresh graduate resumes",
        body: "Use school projects, internships, training, and certifications as honest role evidence.",
      },
    ],
    examplesTitle: "Resume keyword examples",
    examples: [
      {
        title: "Customer service",
        body: "customer inquiries, email support, chat support, escalation, CRM, quality score, first response time.",
      },
      {
        title: "Admin",
        body: "data entry, scheduling, records management, Excel reports, document control, coordination.",
      },
      {
        title: "IT support",
        body: "help desk, troubleshooting, ticketing system, hardware setup, user support, documentation.",
      },
    ],
    afterAnalysis: [
      "The local-mode report shows score categories, local fit signals, matched and missing keywords, top fixes, strengths, and warnings.",
      "Use the recommendations to make your true experience easier to find, not to inflate credentials.",
    ],
    disclaimer:
      "ApplyReadyCV gives informational resume feedback only. It cannot guarantee interviews, job offers, recruiter decisions, or ATS approval.",
    relatedLinks: [
      {
        label: "CV Checker Philippines",
        href: "/cv-checker-philippines",
        description: "Use the CV-focused Philippines landing page.",
      },
      {
        label: "BPO Resume Keywords Philippines",
        href: "/guides/bpo-resume-keywords-philippines",
        description: "Find BPO keywords for Philippine voice, non-voice, and support roles.",
      },
      {
        label: "Fresh Graduate CV Philippines",
        href: "/guides/fresh-graduate-cv-philippines",
        description: "Review evidence options for fresh graduates and entry-level applicants.",
      },
    ],
    faq: [
      {
        question: "Is this only for Philippine resumes?",
        answer:
          "No. The checker can be used by any job seeker, but this page focuses on Philippine local job, BPO, admin, support, and fresh graduate examples.",
      },
      {
        question: "Can I use it for BPO jobs?",
        answer:
          "Yes. Paste the BPO job post so the checker can review relevant customer support, chat, email, CRM, ticketing, and escalation terms.",
      },
      {
        question: "Should I add every missing keyword?",
        answer:
          "No. Add only keywords that truthfully match your skills, tools, experience, education, projects, or training.",
      },
    ],
  },
};

export const seoLandingPageList = Object.values(seoLandingPages);
export const canonicalSeoLandingPageList = seoLandingPageList.filter(
  (page) => !page.canonicalPath,
);

export function seoLandingPageSchemas(page: SeoLandingPage) {
  return [
    webPageSchema({
      title: page.title,
      description: page.metaDescription,
      path: page.path,
      keywords: page.seoKeywords,
    }),
    itemListSchema({
      name: `${page.title} related resources`,
      description: `Internal resources related to ${page.title}.`,
      path: page.path,
      items: page.relatedLinks.map((link) => ({
        name: link.label,
        path: link.href,
        description: link.description,
      })),
    }),
    faqSchema(page.faq, page.path),
    breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: page.title, path: page.path },
    ]),
  ];
}
