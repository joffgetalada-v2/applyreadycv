import type { AnalysisMode } from "@/lib/analyzer/types";
import type { FaqItem } from "@/lib/site";
import { extraGuidePages } from "./guides-extra";
import { applicationGuides } from "./application-guides";

export type GuideLink = {
  label: string;
  href: string;
  description: string;
};

export type GuideSection = {
  title: string;
  body: string[];
  bullets?: string[];
  tables?: GuideTable[];
  image?: GuideImage;
};

export type GuideTable = {
  title: string;
  description?: string;
  columns: string[];
  rows: string[][];
};

export type GuideImage = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

export type GuideSource = {
  label: string;
  publisher: string;
  href: string;
};

export type GuidePage = {
  slug: string;
  path: string;
  title: string;
  metadataTitle: string;
  metaDescription: string;
  seoKeywords: string[];
  publishedAt?: string;
  updatedAt?: string;
  eyebrow: string;
  intro: string;
  /** Optional 40-55 word direct answer for featured-snippet capture. */
  answer?: string;
  summary: string[];
  image?: GuideImage;
  sections: GuideSection[];
  cta: {
    label: string;
    href: string;
    mode?: AnalysisMode;
  };
  relatedLinks: GuideLink[];
  faq: FaqItem[];
  sources?: GuideSource[];
};

export const guidesIndex = {
  path: "/guides",
  title: "Resume & CV Guides",
  metadataTitle: "Resume & CV Guides | ApplyReadyCV",
  metaDescription:
    "Read practical resume and CV guides for checker basics, ATS file formats, keywords, LinkedIn URLs, cover letters, remote jobs, freelance profiles, and local applications.",
  seoKeywords: [
    "resume guides",
    "CV guides",
    "resume score checker guide",
    "free resume score checker",
    "CV score checker",
    "ATS resume guide",
    "ATS resume formatting tips",
    "resume keyword guide",
    "resume summary examples",
    "resume skills section",
    "no experience CV",
    "remote resume keywords",
    "freelance CV vs resume",
    "CV case study",
    "Philippines CV guide",
    "local job CV Philippines",
    "ATS vs human resume review",
    "freelance CV checklist",
    "common CV mistakes",
    "remote job CV guide",
    "job application guide",
    "resume keywords for BPO jobs",
    "BPO resume keywords Philippines",
    "virtual assistant resume keywords",
    "customer service resume keywords",
    "customer service resume keywords Philippines",
    "fresh graduate CV checker",
    "fresh graduate CV Philippines",
    "call center resume sample Philippines",
    "free resume checker no email",
    "resume accomplishment examples",
    "resume achievement examples",
    "career change resume guide",
    "employment gap on resume",
    "one page vs two page resume",
    "CV vs resume",
    "best resume file format for ATS",
    "resume contact information",
    "LinkedIn URL on resume",
    "resume and cover letter match",
  ],
};

const allGuidePages: GuidePage[] = [
  {
    slug: "ats-resume-checker-guide",
    path: "/guides/ats-resume-checker-guide",
    title: "How ATS Resume Checkers Work: Methodology and Limits",
    metadataTitle: "How ATS Resume Checkers Work | ApplyReadyCV",
    metaDescription:
      "Learn how ATS resume checkers work, how ApplyReadyCV calculates its score, what the report cannot predict, and how to interpret a sample result.",
    seoKeywords: [
      "ATS resume checker",
      "resume ATS checker",
      "ATS friendly resume",
      "resume checker ATS",
      "ATS resume score",
      "applicant tracking system resume",
    ],
    publishedAt: "2026-06-02",
    updatedAt: "2026-06-29",
    eyebrow: "ATS checker methodology",
    intro:
      "An ATS resume checker is an editing aid. This guide explains what ApplyReadyCV measures, how its deterministic score is assembled, what the report cannot know, and how to turn one sample result into practical resume edits.",
    summary: [
      "ApplyReadyCV scores five visible categories with transparent, browser-based rules.",
      "The report can find common readability and relevance gaps, but it cannot reproduce every employer's system.",
      "The useful outcome is a prioritized editing plan, not a perfect score.",
    ],
    sections: [
      {
        title: "What an ATS resume checker does",
        body: [
          "Applicant tracking systems help employers collect, parse, search, and manage applications. A resume checker reviews related risk areas before you apply: whether text can be extracted, whether key sections are easy to find, and whether the resume language matches the role.",
          "ApplyReadyCV checks practical signals such as contact details, sections, skills, action verbs, measurable achievements, keyword overlap, and possible formatting extraction issues.",
        ],
        bullets: [
          "Readable contact information",
          "Clear Experience, Skills, and Education sections",
          "Relevant job-description keywords",
          "Action verbs and measurable achievements",
          "Warnings for very short or oddly extracted text",
        ],
      },
      {
        title: "ApplyReadyCV scoring methodology",
        body: [
          "The score is deterministic. The same resume text, job description, and selected mode produce the same result. The analysis runs locally in the browser and does not send resume content to a model or resume database.",
          "Each category has a fixed maximum. The report combines the category values into a score out of 100, then shows the evidence and warnings behind that number.",
        ],
        bullets: [
          "ATS readability: 25 points for extractable text, contact details, clear sections, action language, and basic formatting signals.",
          "Job match: 25 points based on meaningful overlap with the pasted job description.",
          "Clarity and achievements: 20 points for measurable evidence, action verbs, readable bullets, useful detail, and limited generic phrasing.",
          "Application or mode fit: 20 points for neutral evidence in General mode or specialized signals in Remote, Freelance, and Local modes.",
          "Completeness: 10 points for contact details, experience, skills, education, and enough supporting detail.",
        ],
      },
      {
        title: "How to use ApplyReadyCV's ATS checker",
        body: [
          "Start by pasting your resume text or uploading a supported file. If you have a target role, paste the job description too. The job description gives the checker a better basis for keyword matching.",
          "After the report appears, review the top fixes first. A missing keyword list is useful, but only add terms that truthfully reflect your experience, tools, projects, education, or certifications.",
        ],
        bullets: [
          "Open the ATS Resume Checker.",
          "Paste or upload your resume.",
          "Paste the job description when available.",
          "Review missing keywords, warnings, and top fixes.",
          "Edit your resume, then run another check.",
        ],
      },
      {
        title: "Formatting rules that reduce parsing problems",
        body: [
          "ATS-friendly formatting is mostly about making text easy to extract. Use standard section labels, simple bullets, and consistent spacing. Avoid hiding important content inside images, text boxes, headers that may not extract, or complex design elements.",
          "This does not mean every resume must look plain. It means the important information should still make sense if copied into a text editor.",
        ],
        bullets: [
          "Use common headings such as Experience, Skills, Education, Projects, and Certifications.",
          "Keep job titles, employer names, dates, and locations easy to scan.",
          "Use bullets that show actions and outcomes, not only tasks.",
          "Save a clean version for roles that require ATS submission.",
        ],
      },
      {
        title: "What this methodology cannot determine",
        body: [
          "Employers configure different application systems, knockout questions, workflows, and human review steps. ApplyReadyCV cannot see those settings, reproduce a recruiter's judgment, or guarantee that a document will be accepted.",
          "Text extraction can reveal missing or scrambled content, but it cannot fully judge every visual layout choice. Review the original file, the extracted text, and the employer's instructions before submitting.",
        ],
      },
      {
        title: "Sample report walkthrough",
        body: [
          "The sample uses a fictional project coordinator named Alex Morgan and a fictional job description. No real applicant data appears in the screenshot.",
          "Read the report from the largest decision to the smallest detail. Start with the overall score, then use the category breakdown and top fixes to decide what to edit first.",
        ],
        bullets: [
          "Check the total score as a starting point, not a hiring prediction.",
          "Find the lowest category and inspect the related warnings.",
          "Complete the top fixes before polishing minor wording.",
          "Review matched and missing keywords, then add only terms supported by real evidence.",
          "Edit the resume and rerun the check instead of chasing a perfect score.",
        ],
        image: {
          src: "/screenshots/sample-general-report.png",
          alt: "Fictional ApplyReadyCV General report showing an 80 readiness score and category breakdown",
          caption:
            "Fictional sample report generated with the current General checker using Alex Morgan's resume and a fictional job description. No real applicant data is shown.",
          width: 720,
          height: 1761,
        },
      },
      {
        title: "What to do after the checker finds issues",
        body: [
          "Do not chase a perfect score. Use the result to fix the most important gaps: missing core skills, unclear sections, weak achievements, or formatting that appears difficult to extract.",
          "A strong resume still needs to work for a human reader. Keep the document concise, truthful, and tailored to the role.",
        ],
      },
    ],
    cta: {
      label: "Check ATS readiness",
      href: "/?mode=general#checker",
      mode: "general",
    },
    relatedLinks: [
      {
        label: "ATS Resume Checker",
        href: "/ats-resume-checker",
        description: "Run the free ATS readiness check on your resume.",
      },
      {
        label: "Resume Keyword Checker",
        href: "/resume-keyword-checker",
        description: "Compare your resume language against a job description.",
      },
      {
        label: "Free Resume Score Checker Guide",
        href: "/guides/resume-score-checker-guide",
        description: "Understand score categories and what to fix first.",
      },
    ],
    faq: [
      {
        question: "Can an ATS checker guarantee my resume will pass?",
        answer:
          "No. Different employers use different systems and settings. A checker can help find common risks, but it cannot guarantee ATS approval, interviews, or job offers.",
      },
      {
        question: "Should I add every missing keyword?",
        answer:
          "No. Add only keywords that accurately describe your real skills, tools, experience, education, or projects.",
      },
      {
        question: "Is simple formatting always better?",
        answer:
          "Simple, readable formatting is usually safer for online applications. You can still keep a polished design as long as the important text remains easy to extract and scan.",
      },
    ],
    sources: [
      {
        label: "What is an Applicant Tracking System?",
        publisher: "Workday",
        href: "https://www.workday.com/en-us/topics/hr/applicant-tracking-system.html",
      },
      {
        label: "Resume Formatting and Common Errors",
        publisher: "Yale Office of Career Strategy",
        href: "https://ocs.yale.edu/resources/resume-formatting/",
      },
    ],
  },
  {
    slug: "resume-score-checker-guide",
    path: "/guides/resume-score-checker-guide",
    title: "Free Resume Score Checker: What Your Score Means",
    metadataTitle: "Free Resume Score Checker Guide | ApplyReadyCV",
    metaDescription:
      "Learn what a resume score checker reviews, how ATS, keywords, clarity, completeness, and job-fit scores work, and what to fix first before applying.",
    seoKeywords: [
      "free resume score checker",
      "resume score checker",
      "CV score checker",
      "CV score checker online",
      "resume checker score",
      "ATS resume score",
      "resume review score",
      "CV readiness score",
    ],
    publishedAt: "2026-06-02",
    updatedAt: "2026-06-25",
    eyebrow: "Resume score guidance",
    intro:
      "A resume score is useful when it turns into clear editing priorities. The number should help you decide what to fix first: missing sections, weak keywords, unclear achievements, formatting risks, or role-fit gaps.",
    summary: [
      "A resume score is editing guidance, not a promise of ATS approval or interviews.",
      "The strongest improvements usually come from fixing clarity, evidence, keywords, and application fit together.",
      "ApplyReadyCV explains the score so you can improve the resume instead of chasing a perfect number.",
    ],
    sections: [
      {
        title: "What a resume score checker reviews",
        body: [
          "A useful resume score checker looks at practical signals that affect how easy the document is to review. ApplyReadyCV checks whether important sections are present, whether the text is readable, whether achievements are specific, and whether the resume matches the type of application you are sending.",
          "If you paste a job description, the checker also compares meaningful role keywords against your resume text. That makes the score more useful because it is connected to a real posting, not only a generic template.",
        ],
        bullets: [
          "Contact, experience, education, skills, and resume length",
          "ATS readability and possible text extraction issues",
          "Role keywords from the job description",
          "Action verbs, measurable achievements, and clarity",
          "Remote, freelance, or local job application fit",
        ],
      },
      {
        title: "How to read the score without overreacting",
        body: [
          "A low score usually means the resume has avoidable friction. It may be missing important sections, using vague bullets, or failing to show enough role-specific evidence. A higher score means the resume is easier to review, but it still does not guarantee an employer response.",
          "Use the score as a triage tool. Fix the biggest issue first, then run another check. One strong edit to missing keywords or achievements can be more valuable than small cosmetic changes.",
        ],
        bullets: [
          "Fix missing contact, skills, experience, or education sections first.",
          "Add job-description keywords only when they are truthful.",
          "Turn generic duties into specific outcomes or scope.",
          "Review formatting if pasted text looks broken or too short.",
        ],
      },
      {
        title: "What to fix first for better results",
        body: [
          "Start with completeness and readability because those issues affect every application. Then compare the resume to the job description and add relevant hard skills, tools, certifications, methods, or responsibilities where they match your background.",
          "After that, improve the bullets. Strong bullets show action, context, and result. Even when you cannot use exact numbers, you can add useful context such as tools used, team size, project type, frequency, customer volume, or turnaround time.",
        ],
        bullets: [
          "Clear target role or summary",
          "Relevant skills and tools near the top",
          "Experience bullets with action and evidence",
          "Clean section headings and scannable dates",
          "Mode-specific proof for remote, freelance, or local jobs",
        ],
      },
      {
        title: "Why a perfect score is not the goal",
        body: [
          "A perfect-looking score can still hide a weak application if the resume is generic, inflated, or not aligned with the real role. Employers care about truth, relevance, proof, and timing. Applicant tracking systems also vary by employer and configuration.",
          "The best use of ApplyReadyCV is to make your real experience easier to find and understand. The final resume should still sound like you and be something you can support in an interview.",
        ],
        bullets: [
          "Do not add skills you cannot explain.",
          "Do not repeat keywords just to raise a number.",
          "Keep the resume useful for human readers.",
          "Use the checker again after meaningful edits.",
        ],
      },
    ],
    cta: {
      label: "Check your resume score",
      href: "/#checker",
    },
    relatedLinks: [
      {
        label: "ATS Resume Checker",
        href: "/ats-resume-checker",
        description: "Review ATS readability, structure, and formatting risks.",
      },
      {
        label: "Resume Keyword Checker",
        href: "/resume-keyword-checker",
        description: "Compare your resume with a target job description.",
      },
      {
        label: "ATS vs Human Resume Review",
        href: "/guides/ats-vs-human-resume-review",
        description: "Understand what software and recruiters judge differently.",
      },
    ],
    faq: [
      {
        question: "What is a good resume score?",
        answer:
          "A good score is one that shows the resume is complete, readable, relevant, and supported by evidence. The exact number is less important than fixing the highest-priority gaps before applying.",
      },
      {
        question: "Can a resume score guarantee ATS approval?",
        answer:
          "No. A score can help you find common ATS, keyword, clarity, and completeness issues, but it cannot guarantee ATS approval, interviews, rankings, or job offers.",
      },
      {
        question: "How can I improve my resume score quickly?",
        answer:
          "Paste the job description, fix missing sections, add truthful role keywords, improve weak bullets with evidence, and make sure the text is easy to scan.",
      },
    ],
  },
  {
    slug: "resume-keywords-guide",
    path: "/guides/resume-keywords-guide",
    title: "Resume Keywords: How to Find and Use Them Without Stuffing",
    metadataTitle: "Resume Keywords Guide | ApplyReadyCV",
    metaDescription:
      "Learn how to find resume keywords from job descriptions, place them naturally, and avoid keyword stuffing while improving ATS readability.",
    seoKeywords: [
      "resume keywords",
      "CV keywords",
      "ATS keywords",
      "resume keyword checker",
      "job description keywords",
      "missing resume keywords",
    ],
    publishedAt: "2026-06-02",
    updatedAt: "2026-06-25",
    eyebrow: "Keyword matching",
    intro:
      "Resume keywords are the role-specific skills, tools, qualifications, and responsibilities that connect your experience to a job posting. Used well, they help both ATS software and recruiters understand your fit faster.",
    summary: [
      "The best keywords come from the job description and your real experience.",
      "Hard skills, tools, certifications, and role-specific processes are usually high-value terms.",
      "Keyword stuffing can make a resume weaker, even when the terms are relevant.",
    ],
    sections: [
      {
        title: "What counts as a resume keyword",
        body: [
          "A keyword is any important term a recruiter or screening system may use to identify qualified candidates. This includes job titles, technical skills, software, certifications, methods, industries, and responsibilities.",
          "Soft skills can matter too, but they are stronger when connected to evidence. For example, communication is stronger when your bullets mention documentation, client updates, training, reports, or stakeholder coordination.",
        ],
        bullets: [
          "Tools: Excel, Salesforce, Figma, GitHub, Jira",
          "Skills: data analysis, bookkeeping, copywriting, customer support",
          "Certifications: CPA, NC II, PMP, Google Analytics",
          "Processes: onboarding, invoicing, QA testing, inventory control",
        ],
      },
      {
        title: "How to find keywords from a job description",
        body: [
          "Read the job description twice. First, identify repeated skills and tools. Second, identify responsibilities that match work you have actually done. The strongest keywords are usually specific rather than generic.",
          "If several postings for the same role repeat the same terms, those terms probably belong in your resume when they match your background.",
        ],
        bullets: [
          "Highlight required skills and tools.",
          "Separate must-have terms from nice-to-have terms.",
          "Look for certifications, software, industries, and methods.",
          "Compare the posting against your resume with a keyword checker.",
        ],
      },
      {
        title: "Where to put keywords naturally",
        body: [
          "Do not create a random keyword dump. Place terms where they help explain your work: summary, skills, experience bullets, projects, certifications, and education.",
          "A keyword becomes stronger when it appears with context. Instead of listing customer support only in a skills section, add a bullet showing support volume, channels, response time, quality score, or customer outcome when true.",
        ],
        bullets: [
          "Summary: mention the role focus and strongest relevant skills.",
          "Skills: list tools and capabilities you can defend.",
          "Experience: use keywords inside achievement bullets.",
          "Projects: add tools, methods, and outcomes.",
        ],
      },
      {
        title: "How to avoid keyword stuffing",
        body: [
          "Keyword stuffing happens when a resume repeats terms without evidence. It can make the document harder to read and can damage trust when a recruiter reviews it.",
          "Use the job description as a guide, not a script. Your resume should sound like your experience, written in language the employer recognizes.",
        ],
      },
    ],
    cta: {
      label: "Check resume keywords",
      href: "/resume-keyword-checker",
    },
    relatedLinks: [
      {
        label: "Resume Keyword Checker",
        href: "/resume-keyword-checker",
        description: "Find matched and missing terms from a job description.",
      },
      {
        label: "ATS Resume Checker",
        href: "/ats-resume-checker",
        description: "Check how keywords fit into overall ATS readiness.",
      },
      {
        label: "Resume Skills Section Guide",
        href: "/guides/resume-skills-section-guide",
        description: "Turn job-description terms into a focused skills section.",
      },
      {
        label: "Remote CV Checker",
        href: "/remote-cv-checker",
        description: "Review remote-specific keyword and collaboration signals.",
      },
    ],
    faq: [
      {
        question: "How many keywords should I add to my resume?",
        answer:
          "There is no fixed number. Focus on the important terms from the job description that truthfully match your skills, work history, education, or projects.",
      },
      {
        question: "Are soft skills good resume keywords?",
        answer:
          "They can be useful, but they are stronger when paired with examples. Show communication, leadership, or organization through specific work, scope, and outcomes.",
      },
      {
        question: "Can I use the same keywords for every application?",
        answer:
          "You can keep core skills consistent, but each application should be reviewed against the specific job description.",
      },
    ],
  },
  {
    slug: "resume-summary-examples",
    path: "/guides/resume-summary-examples",
    title: "Resume Summary Examples: Write a Strong Opening",
    metadataTitle: "Resume Summary Examples | ApplyReadyCV",
    metaDescription:
      "Learn how to write a resume summary with practical examples for entry-level, remote, freelance, local, and career-shift applications.",
    seoKeywords: [
      "resume summary examples",
      "CV summary examples",
      "resume profile examples",
      "professional summary for resume",
      "entry level resume summary",
      "remote resume summary",
      "freelance CV summary",
    ],
    publishedAt: "2026-06-24",
    updatedAt: "2026-06-24",
    eyebrow: "Resume summary writing",
    intro:
      "A resume summary is not a place for empty personality claims. It should help a recruiter understand what role you fit, what evidence supports that fit, and why the rest of the CV is worth reading.",
    summary: [
      "A strong summary names the target role or work direction quickly.",
      "The best summaries connect keywords to proof, not buzzwords.",
      "Short, specific summaries are usually stronger than broad claims.",
    ],
    image: {
      src: "/guide-images/resume-summary-examples.svg",
      alt: "Diagram showing a weak resume summary rewritten into a targeted summary with role, proof, and keywords.",
      caption:
        "A resume summary should turn role direction, proof, and truthful keywords into a quick first impression.",
      width: 1200,
      height: 630,
    },
    sections: [
      {
        title: "What a resume summary should do",
        body: [
          "The first lines of a CV should reduce confusion. A reviewer should not have to guess whether you are applying for admin work, customer support, remote operations, freelance design, or entry-level IT support.",
          "A useful summary combines role direction, relevant strengths, and evidence. It does not need to explain your whole career. Two or three focused lines are enough for most applications.",
        ],
        bullets: [
          "Name the role direction or field.",
          "Mention tools, experience, training, or project proof.",
          "Use words from the job post only when they are true.",
          "Avoid vague claims such as hardworking, passionate, or flexible unless evidence follows.",
        ],
      },
      {
        title: "Before and after examples",
        body: [
          "Weak: 'Hardworking person looking for a challenging position where I can grow.' Stronger: 'Entry-level admin applicant with Excel report preparation, customer service experience, and school project coordination background.'",
          "Weak: 'Experienced freelancer who can do many tasks.' Stronger: 'Freelance virtual assistant focused on inbox cleanup, calendar coordination, research, and weekly client reporting for small teams.'",
        ],
        bullets: [
          "Entry-level: connect education, projects, and tools.",
          "Remote: mention async communication, documentation, and collaboration tools when true.",
          "Freelance: lead with service, client type, deliverables, and proof.",
          "Local jobs: show contact readiness, role fit, and practical skills.",
        ],
      },
      {
        title: "How to tailor a summary to a job post",
        body: [
          "Read the job description and identify the most important skills, tools, and responsibilities. Then choose two or three that you can support elsewhere in the CV.",
          "Do not write a summary that says everything. A summary for customer support should not look the same as a summary for bookkeeping, social media, or IT support. The closer the opening is to the job, the easier the rest of the CV is to review.",
        ],
        bullets: [
          "Pull role terms from the posting.",
          "Choose only terms backed by your experience or training.",
          "Keep the sentence readable for humans.",
          "Check that the same proof appears later in the CV.",
        ],
      },
      {
        title: "Check the summary before applying",
        body: [
          "After writing your summary, paste your resume and the job description into ApplyReadyCV. If the checker flags missing keywords or unclear fit, review whether the summary is too broad.",
          "The summary is not the only section that matters, but it can make the rest of the application easier to understand.",
        ],
        bullets: [
          "Does the opening name the target role?",
          "Does it include proof instead of generic claims?",
          "Does it match the job without copying it?",
          "Would you be comfortable explaining every claim in an interview?",
        ],
      },
    ],
    cta: {
      label: "Check your resume summary",
      href: "/#checker",
    },
    relatedLinks: [
      {
        label: "Resume Keyword Checker",
        href: "/resume-keyword-checker",
        description: "Compare your summary and CV against a job description.",
      },
      {
        label: "Common CV Mistakes",
        href: "/guides/common-cv-mistakes",
        description: "Avoid vague openings, weak proof, and unclear role signals.",
      },
      {
        label: "No-Experience CV Guide",
        href: "/guides/no-experience-cv-guide",
        description: "Use school, projects, and training as honest evidence.",
      },
    ],
    faq: [
      {
        question: "How long should a resume summary be?",
        answer:
          "For most applications, two or three focused lines are enough. The summary should help the reviewer understand your role fit quickly.",
      },
      {
        question: "Should fresh graduates use a resume summary?",
        answer:
          "Yes, when it adds clarity. A fresh graduate summary can mention target role, education, tools, internships, projects, or training that support the application.",
      },
      {
        question: "Should I use the same summary for every job?",
        answer:
          "No. Keep your core background honest, but adjust the summary so it matches the role, tools, and responsibilities in the job description.",
      },
    ],
  },
  {
    slug: "resume-skills-section-guide",
    path: "/guides/resume-skills-section-guide",
    title: "Resume Skills Section: What to Include and What to Remove",
    metadataTitle: "Resume Skills Section Guide | ApplyReadyCV",
    metaDescription:
      "Build a stronger resume skills section with hard skills, tools, soft skills, job description keywords, and proof-backed examples.",
    seoKeywords: [
      "resume skills section",
      "CV skills section",
      "skills to put on resume",
      "hard skills for resume",
      "soft skills on resume",
      "resume skills examples",
      "ATS resume skills",
    ],
    publishedAt: "2026-06-24",
    updatedAt: "2026-06-24",
    eyebrow: "Skills section strategy",
    intro:
      "A skills section should make your strongest role-fit signals easy to scan. It should not become a long list of words that are never proven anywhere else in the resume.",
    summary: [
      "Group skills so recruiters can scan tools, hard skills, and soft skills quickly.",
      "Use job description keywords only when they match your real background.",
      "Every important skill should be supported by experience, projects, training, or certifications.",
    ],
    image: {
      src: "/guide-images/resume-skills-section.svg",
      alt: "Diagram showing hard skills, tools, soft skills, and proof in a resume skills section.",
      caption:
        "A strong skills section is organized for scanning and supported by proof in the rest of the CV.",
      width: 1200,
      height: 630,
    },
    sections: [
      {
        title: "Separate skills by type",
        body: [
          "A mixed list can become hard to read. Grouping makes the section more useful, especially when a job description contains many tools and responsibilities.",
          "For example, an admin applicant might separate office tools, reporting, customer support, and communication. A developer might separate languages, frameworks, databases, testing, and collaboration tools.",
        ],
        bullets: [
          "Hard skills: bookkeeping, data entry, QA testing, copywriting.",
          "Tools: Excel, Google Workspace, Salesforce, Figma, GitHub.",
          "Soft skills: communication, organization, follow-up, documentation.",
          "Certifications or methods: NC II, Scrum, Google Analytics, basic first aid.",
        ],
      },
      {
        title: "Use the job post as a filter",
        body: [
          "The best skills section is not the longest one. It is the one that helps the reader connect your background to the job. Start with the posting, then select skills you can honestly support.",
          "If a job asks for Excel, reports, customer service, scheduling, and email communication, those terms should be visible when they match your experience. Skills unrelated to the role can be removed or moved lower.",
        ],
        bullets: [
          "Highlight required tools and hard skills.",
          "Remove outdated or irrelevant skills.",
          "Keep only soft skills that can be shown through examples.",
          "Avoid adding skills you cannot discuss confidently.",
        ],
      },
      {
        title: "Support skills with proof",
        body: [
          "A skill listed only once is weaker than a skill connected to an achievement. If Excel is important, show where you used Excel. If communication matters, show reports, client updates, ticket comments, training notes, or documentation.",
          "This is also safer for ATS and human review. Keywords help matching, but proof helps trust.",
        ],
        bullets: [
          "Skills section: Excel, reports, customer support.",
          "Experience bullet: Prepared weekly Excel sales summaries for a branch supervisor.",
          "Project bullet: Created a Google Sheets tracker for volunteer event signups.",
          "Training line: Completed customer service or tool-specific certification.",
        ],
      },
      {
        title: "Check for overload before applying",
        body: [
          "A bloated skills section can look less credible. If a resume lists 40 skills but only proves five of them, the reviewer may distrust the list.",
          "Before sending, use ApplyReadyCV with the job description. Review missing keywords, then add only the ones that are both relevant and true.",
        ],
        bullets: [
          "Can each skill be backed by a bullet, project, or training?",
          "Are the strongest job-specific skills near the top?",
          "Are old or unrelated tools removed?",
          "Does the skills section match the target role?",
        ],
      },
    ],
    cta: {
      label: "Check resume skills",
      href: "/resume-keyword-checker",
    },
    relatedLinks: [
      {
        label: "Resume Keywords Guide",
        href: "/guides/resume-keywords-guide",
        description: "Find and use job description terms without stuffing.",
      },
      {
        label: "Resume Keyword Checker",
        href: "/resume-keyword-checker",
        description: "Compare skills and role terms against a job description.",
      },
      {
        label: "ATS Resume Formatting Tips",
        href: "/guides/ats-resume-formatting-tips",
        description: "Keep skills, sections, and bullets readable for online applications.",
      },
    ],
    faq: [
      {
        question: "How many skills should I list on a resume?",
        answer:
          "There is no fixed number. A focused list of relevant, provable skills is stronger than a long list of unsupported terms.",
      },
      {
        question: "Should soft skills be in the skills section?",
        answer:
          "Yes, but only the ones that matter for the role and are supported by examples elsewhere in the CV.",
      },
      {
        question: "Are tools more important than soft skills?",
        answer:
          "It depends on the job. Tools and hard skills are often easier to match, but soft skills become valuable when your bullets show evidence.",
      },
    ],
  },
  {
    slug: "no-experience-cv-guide",
    path: "/guides/no-experience-cv-guide",
    title: "No-Experience CV Guide: What to Put on Your Resume",
    metadataTitle: "No-Experience CV Guide | ApplyReadyCV",
    metaDescription:
      "Learn what to put on a CV with no work experience, including school projects, internships, volunteer work, certifications, skills, and entry-level examples.",
    seoKeywords: [
      "no experience CV",
      "resume with no experience",
      "entry level CV",
      "fresh graduate resume",
      "first job resume",
      "student CV examples",
      "CV for fresh graduate Philippines",
    ],
    publishedAt: "2026-06-24",
    updatedAt: "2026-06-24",
    eyebrow: "Entry-level applications",
    intro:
      "No experience does not mean no evidence. If you are applying for your first job, your CV should organize school work, training, projects, volunteer experience, part-time work, and practical skills so a reviewer can see role fit quickly.",
    summary: [
      "Entry-level CVs should lead with role direction and practical proof.",
      "School projects, internships, volunteer work, and certifications can show real evidence.",
      "A no-experience CV still needs keywords, clear sections, and honest examples.",
    ],
    image: {
      src: "/guide-images/no-experience-cv.svg",
      alt: "Diagram showing school projects, internships, volunteer work, certifications, and part-time work as proof for a no-experience CV.",
      caption:
        "A first-job CV should make honest proof easy to find, even without formal work history.",
      width: 1200,
      height: 630,
    },
    sections: [
      {
        title: "Start with a clear target role",
        body: [
          "A no-experience CV becomes stronger when it has direction. If you are applying for admin assistant roles, customer service roles, IT support, retail, BPO, or design internships, make that direction obvious.",
          "Your summary can mention your course, strongest tools, relevant projects, and the type of role you want. Keep it practical and avoid pretending to have experience you do not have.",
        ],
        bullets: [
          "Target role or field.",
          "Education or training that supports the role.",
          "Relevant tools such as Excel, Google Workspace, Canva, POS, or basic coding tools.",
          "One or two projects, internships, or volunteer examples.",
        ],
      },
      {
        title: "Use projects as evidence",
        body: [
          "Projects can prove skills when work history is limited. A school report, capstone, event plan, small website, design sample, data tracker, or volunteer process can become useful CV evidence.",
          "Write project bullets like work bullets: what was the goal, what did you do, what tools did you use, and what was produced?",
        ],
        bullets: [
          "Built a Google Sheets tracker for class inventory records.",
          "Designed social media posts for a student organization event.",
          "Prepared research summaries and presented findings to a group.",
          "Created a basic website or portfolio sample for coursework.",
        ],
      },
      {
        title: "Include training, certifications, and volunteer work",
        body: [
          "Training and volunteer work help when they are relevant. Include certifications, online courses, licenses, workshops, student organization roles, community work, and part-time responsibilities that show useful skills.",
          "Be specific. Instead of writing 'volunteer,' explain what you handled: registration, inventory, customer questions, event setup, reports, or coordination.",
        ],
        bullets: [
          "Certification name, provider, and completion date when available.",
          "Volunteer role, event, and responsibility.",
          "Part-time work with customer, cash handling, admin, or support duties.",
          "Student leadership with planning, documentation, or team coordination.",
        ],
      },
      {
        title: "Check the CV before sending",
        body: [
          "Entry-level applicants often lose points because the CV is too vague. Before applying, paste the job description and CV into ApplyReadyCV. Look for missing keywords, unclear sections, weak bullets, and practical hiring details.",
          "The goal is not to sound senior. The goal is to make honest entry-level proof easy to understand.",
        ],
        bullets: [
          "Does the CV show the target role?",
          "Are education, projects, and skills easy to find?",
          "Are job-posting keywords used truthfully?",
          "Can each claim be explained in an interview?",
        ],
      },
    ],
    cta: {
      label: "Check entry-level CV",
      href: "/local-job-cv-checker",
    },
    relatedLinks: [
      {
        label: "Local Job CV Checker",
        href: "/local-job-cv-checker",
        description: "Review practical details for local and entry-level applications.",
      },
      {
        label: "Resume Summary Examples",
        href: "/guides/resume-summary-examples",
        description: "Write a focused summary for a first job or entry-level role.",
      },
      {
        label: "Local Job CV Guide for Philippine Applicants",
        href: "/guides/local-job-cv-philippines",
        description: "Improve contact, availability, qualifications, and local role fit.",
      },
    ],
    faq: [
      {
        question: "What should I put on a CV if I have no work experience?",
        answer:
          "Use education, projects, internships, volunteer work, certifications, tools, part-time responsibilities, and skills that match the job.",
      },
      {
        question: "Should I hide that I am entry-level?",
        answer:
          "No. Be honest, but make your evidence clear. Employers hiring entry-level applicants still want proof of effort, learning, tools, and responsibility.",
      },
      {
        question: "Can school projects count as experience?",
        answer:
          "They can count as evidence when they are relevant. Describe the project goal, your responsibility, tools used, and what was produced.",
      },
    ],
  },
  {
    slug: "remote-job-cv-guide",
    path: "/guides/remote-job-cv-guide",
    title: "Remote Job CV: Tailor Your CV for Remote Work and Key Skills",
    metadataTitle: "Remote Job CV Guide | ApplyReadyCV",
    metaDescription:
      "Learn how to tailor a CV for remote jobs, show remote readiness, highlight collaboration tools, and check your CV before applying.",
    seoKeywords: [
      "remote job CV",
      "remote CV checker",
      "remote resume",
      "work from home CV",
      "remote work skills resume",
      "distributed team CV",
    ],
    publishedAt: "2026-06-02",
    updatedAt: "2026-06-25",
    eyebrow: "Remote applications",
    intro:
      "Remote roles often receive a large number of applications. A remote job CV should make it easy to see that you can communicate clearly, manage work independently, and collaborate across tools and time zones.",
    summary: [
      "Remote CVs need evidence of communication, ownership, and reliable follow-through.",
      "Tools such as Slack, Zoom, Teams, Notion, Jira, Trello, GitHub, and Google Workspace can help show how you work remotely.",
      "The best remote keywords are tied to real examples, not pasted as buzzwords.",
    ],
    sections: [
      {
        title: "What makes a remote CV different",
        body: [
          "A remote CV still needs the basics: contact details, skills, experience, education, and achievements. The difference is that remote hiring teams also look for signs of trust, clarity, and self-management.",
          "If you have remote or hybrid experience, make it visible. If you do not, highlight relevant habits such as written updates, documentation, customer communication, independent project work, or online collaboration.",
        ],
        bullets: [
          "Clear written communication",
          "Async updates and documentation",
          "Ownership of tasks or projects",
          "Experience with distributed tools",
          "Comfort working across time zones or schedules",
        ],
      },
      {
        title: "Remote keywords to include when they are true",
        body: [
          "Remote keywords help reviewers see relevant experience quickly. Use them only where they fit your real work. A tool name is strongest when paired with what you used it for.",
          "For example, do not just list Slack. Mention coordinating daily updates in Slack, documenting handoffs in Notion, managing Jira tickets, or presenting progress through Zoom when those examples are accurate.",
        ],
        bullets: [
          "remote work, hybrid work, distributed team",
          "async communication, documentation, handoffs",
          "Slack, Zoom, Teams, Notion, Jira, Trello",
          "self-management, ownership, time zone coordination",
        ],
      },
      {
        title: "Remote CV structure that is easy to scan",
        body: [
          "Start with a focused summary. Keep it short and include your role focus, years or type of experience, strongest relevant tools, and remote-ready strengths.",
          "Then use experience bullets that show results. Remote employers need to understand what you owned, how you communicated, and what changed because of your work.",
        ],
        bullets: [
          "Header with professional contact details and location or time zone when relevant.",
          "Summary focused on role fit and remote strengths.",
          "Skills grouped by tools, role skills, and communication strengths.",
          "Experience bullets with actions, tools, and outcomes.",
        ],
      },
      {
        title: "Check your remote CV before applying",
        body: [
          "Before sending your application, run a remote-specific review. Look for missing remote signals, unclear tools, weak achievements, or keywords that appear in the job description but not in your CV.",
          "A checker will not guarantee interviews, but it can help you spot practical issues before you apply.",
        ],
      },
    ],
    cta: {
      label: "Check remote CV readiness",
      href: "/remote-cv-checker",
      mode: "remote",
    },
    relatedLinks: [
      {
        label: "Remote CV Checker",
        href: "/remote-cv-checker",
        description: "Review remote readiness, collaboration tools, and CV gaps.",
      },
      {
        label: "Resume Keyword Checker",
        href: "/resume-keyword-checker",
        description: "Compare your CV against a remote job description.",
      },
      {
        label: "Remote Resume Keywords",
        href: "/guides/remote-resume-keywords",
        description: "Use remote job terms naturally with real proof.",
      },
    ],
    faq: [
      {
        question: "Can I apply for remote jobs without remote experience?",
        answer:
          "Yes, but your CV should show transferable remote-ready skills such as written communication, independent work, documentation, and online collaboration.",
      },
      {
        question: "Should I list every remote tool I have used?",
        answer:
          "No. List tools that matter for the role and that you can explain with real work examples.",
      },
      {
        question: "Should I include my time zone?",
        answer:
          "It can help when the job mentions schedule overlap, global teams, or region-specific availability. Use city, country, or time zone only when it supports the application.",
      },
    ],
  },
  {
    slug: "remote-resume-keywords",
    path: "/guides/remote-resume-keywords",
    title: "Remote Resume Keywords: What to Add and Where to Use Them",
    metadataTitle: "Remote Resume Keywords Guide | ApplyReadyCV",
    metaDescription:
      "Find practical remote resume keywords for work-from-home jobs and learn where to place tools, async communication, ownership, and collaboration terms naturally.",
    seoKeywords: [
      "remote resume keywords",
      "remote job resume keywords",
      "work from home resume keywords",
      "remote work skills resume",
      "remote job CV keywords",
      "async communication resume",
      "distributed team resume",
    ],
    publishedAt: "2026-06-17",
    updatedAt: "2026-06-17",
    eyebrow: "Remote keyword strategy",
    intro:
      "Remote keywords help hiring teams recognize the way you work when they scan your resume quickly. The point is not to paste every remote-work phrase into your CV. The point is to connect the job posting's language to real proof from your work, projects, tools, and communication habits.",
    summary: [
      "Remote keywords are strongest when they sit inside evidence, not in a loose list.",
      "Tools matter, but the context around how you used them matters more.",
      "A good remote CV balances ATS-friendly terms with human-readable proof.",
    ],
    image: {
      src: "/guide-images/remote-resume-keywords.svg",
      alt: "Remote job keywords mapped to truthful resume evidence and ApplyReadyCV review steps.",
      caption:
        "Use remote keywords as a bridge between the job description and real examples from your resume.",
      width: 1200,
      height: 630,
    },
    sections: [
      {
        title: "Start with the job post, not a generic keyword list",
        body: [
          "Remote roles can use very different language. A customer support role may mention chat support, CRM, response time, escalation, and documentation. A software role may mention GitHub, pull requests, async reviews, Jira, ownership, and distributed team collaboration.",
          "Read the job post and separate terms into three groups: tools you have used, responsibilities you have done, and remote work habits you can honestly support. That keeps the resume focused and avoids the weak feeling of a copied keyword list.",
        ],
        bullets: [
          "Highlight repeated tools and systems.",
          "Mark responsibilities that match your real work.",
          "Look for schedule, time zone, or async communication language.",
          "Ignore terms you cannot explain in an interview.",
        ],
      },
      {
        title: "Remote keywords that usually need evidence",
        body: [
          "Terms such as async communication, documentation, self-management, remote collaboration, and ownership can be useful. They are also easy to overuse. Add them only where the resume can show what they meant in practice.",
          "For example, async communication is stronger when paired with weekly status updates, written handoffs, help center notes, ticket comments, SOPs, client reports, or project documentation.",
        ],
        bullets: [
          "Async communication: status updates, written handoffs, documentation.",
          "Collaboration: Slack, Teams, Zoom, Notion, Jira, Trello, GitHub.",
          "Ownership: managed tickets, shipped deliverables, followed up without daily supervision.",
          "Time zone readiness: schedule overlap, global clients, distributed team routines.",
        ],
      },
      {
        title: "Where to place remote keywords naturally",
        body: [
          "Use a short summary for your strongest remote-ready claim, then back it up in skills and experience. The skills section can list tools, but the experience section should prove how those tools were used.",
          "A weak bullet says, 'Used Slack and Jira.' A stronger bullet says, 'Tracked support bugs in Jira and posted daily Slack updates so the remote product team could prioritize fixes.' The second version gives context, tools, and value.",
        ],
        bullets: [
          "Summary: one sentence about role fit and remote-ready strengths.",
          "Skills: tools and methods you can actually use.",
          "Experience: bullets that connect tools to outcomes.",
          "Projects: remote collaboration proof from freelance, school, or volunteer work.",
        ],
        tables: [
          {
            title: "Remote keyword placement examples",
            columns: ["Section", "Keyword examples", "Proof to add"],
            rows: [
              [
                "Summary",
                "remote support, async communication, documentation",
                "One sentence naming the role and strongest supported remote habit.",
              ],
              [
                "Skills",
                "Slack, Jira, Notion, GitHub, Google Workspace",
                "Only tools you can explain with real work or projects.",
              ],
              [
                "Experience",
                "handoffs, ticket updates, distributed team, ownership",
                "A bullet showing workflow, tool, audience, and result.",
              ],
              [
                "Projects",
                "remote collaboration, client updates, timezone coordination",
                "School, freelance, volunteer, or portfolio proof when relevant.",
              ],
            ],
          },
        ],
      },
      {
        title: "Check for keyword stuffing before you send",
        body: [
          "Keyword stuffing is a risk for both software and human readers. If a term appears many times without new evidence, remove or rewrite it. A clear resume should show fit without sounding like a search engine page.",
          "Before applying, paste the job description and your resume into ApplyReadyCV. Review missing terms, but add only the ones that are accurate and useful. The goal is a better application, not a bigger keyword count.",
        ],
        bullets: [
          "Do repeated keywords add new proof?",
          "Can you explain each tool or remote-work claim?",
          "Do bullets still read naturally?",
          "Does the resume match the exact remote role you want?",
        ],
      },
    ],
    cta: {
      label: "Check remote keyword fit",
      href: "/remote-cv-checker",
      mode: "remote",
    },
    relatedLinks: [
      {
        label: "Remote CV Checker",
        href: "/remote-cv-checker",
        description: "Review remote signals, tools, keywords, and readiness gaps.",
      },
      {
        label: "Remote Job CV Guide",
        href: "/guides/remote-job-cv-guide",
        description: "Build the full structure for a remote job CV.",
      },
      {
        label: "Resume Keyword Checker",
        href: "/resume-keyword-checker",
        description: "Compare your resume against a target job description.",
      },
    ],
    faq: [
      {
        question: "What are the best remote resume keywords?",
        answer:
          "The best remote keywords are the ones in the job post that you can support with real work examples. Common terms include async communication, documentation, distributed team, Slack, Zoom, Notion, Jira, ownership, and self-management.",
      },
      {
        question: "Should I add remote keywords if I have never worked remotely?",
        answer:
          "Only add remote-ready skills you can prove through school, freelance, volunteer, hybrid, or project work. Written updates, online collaboration, documentation, and independent project ownership can still be relevant.",
      },
      {
        question: "Can remote keywords help with ATS checks?",
        answer:
          "They can help when they match the job description and appear naturally in your resume. They should not replace clear achievements, truthful skills, or readable formatting.",
      },
    ],
  },
  {
    slug: "ats-resume-formatting-tips",
    path: "/guides/ats-resume-formatting-tips",
    title: "ATS Resume Formatting Tips: Make Your Resume Easier to Parse",
    metadataTitle: "ATS Resume Formatting Tips | ApplyReadyCV",
    metaDescription:
      "Learn practical ATS resume formatting tips for clear sections, readable bullets, simple layouts, file checks, and recruiter-friendly applications.",
    seoKeywords: [
      "ATS resume formatting tips",
      "ATS friendly resume format",
      "resume formatting for ATS",
      "ATS resume layout",
      "resume parser friendly format",
      "ATS resume sections",
    ],
    publishedAt: "2026-06-17",
    updatedAt: "2026-06-25",
    eyebrow: "ATS formatting",
    intro:
      "ATS-friendly formatting is not about making a resume look empty. It is about making sure the most important information can be extracted, searched, and understood by software and by the recruiter who reads it next.",
    summary: [
      "Use standard headings, simple bullets, and text that still makes sense when copied out of the file.",
      "Avoid hiding key details inside images, decorative text boxes, or overly complex columns.",
      "Formatting supports your content, but it cannot replace relevant experience, truthful keywords, and clear achievements.",
    ],
    sections: [
      {
        title: "Use standard section headings",
        body: [
          "Applicant tracking systems and recruiters both benefit from predictable structure. Use common headings such as Experience, Skills, Education, Projects, Certifications, and Contact.",
          "Creative labels can look interesting, but they can also make important information harder to identify. If you want personality, put it in the wording of your achievements rather than in unusual section names.",
        ],
        bullets: [
          "Experience",
          "Skills",
          "Education",
          "Projects",
          "Certifications",
          "Contact",
        ],
      },
      {
        title: "Keep the layout simple where it matters",
        body: [
          "A clean layout is easier to review than a crowded one. Use readable spacing, clear date placement, and consistent job title and employer formatting.",
          "Tables, sidebars, icons, and multi-column designs can work in some files, but they carry more parsing risk. If you apply through an online form, keep a simple version ready.",
        ],
        bullets: [
          "Keep job titles, employers, dates, and locations easy to scan.",
          "Use plain bullet points for responsibilities and achievements.",
          "Avoid placing core resume text only inside images.",
          "Check that copied text appears in a logical order.",
        ],
      },
      {
        title: "Make bullets readable for humans",
        body: [
          "ATS formatting still has to serve human readers. A recruiter should be able to understand what you did, what tools you used, and what changed because of your work.",
          "Lead bullets with action verbs and include numbers when they are honest and useful. Clear evidence is stronger than long keyword lists.",
        ],
        bullets: [
          "Start with action verbs.",
          "Mention relevant tools in context.",
          "Use metrics, scope, or volume when true.",
          "Keep each bullet focused on one main idea.",
        ],
      },
      {
        title: "Run a quick formatting check before applying",
        body: [
          "Before submitting, paste your resume text into a checker or plain text editor. If names, dates, section labels, or bullets look scrambled, the file may be harder for software to parse.",
          "You do not need a perfect score. Prioritize fixes that improve readability, extractable text, and honest relevance to the job description.",
        ],
      },
    ],
    cta: {
      label: "Check ATS formatting",
      href: "/ats-resume-checker",
    },
    relatedLinks: [
      {
        label: "ATS Resume Checker",
        href: "/ats-resume-checker",
        description: "Check structure, formatting warnings, keywords, and completeness.",
      },
      {
        label: "ATS Resume Checker Guide",
        href: "/guides/ats-resume-checker-guide",
        description: "Learn how ATS checkers work and what they can and cannot prove.",
      },
      {
        label: "Resume Keywords Guide",
        href: "/guides/resume-keywords-guide",
        description: "Use role-specific terms without stuffing your resume.",
      },
    ],
    faq: [
      {
        question: "What is the safest ATS resume format?",
        answer:
          "A simple, text-based resume with standard headings, clear dates, readable bullets, and extractable contact details is usually safest for online applications.",
      },
      {
        question: "Are columns bad for ATS?",
        answer:
          "Not always, but complex columns can increase parsing risk. If you apply through an online system, keep a clean single-column version available.",
      },
      {
        question: "Should I remove all design from my resume?",
        answer:
          "No. Keep the resume professional and readable. The key is making sure important text is not hidden inside images, shapes, or confusing layout elements.",
      },
    ],
  },
  {
    slug: "freelance-cv-checklist",
    path: "/guides/freelance-cv-checklist",
    title: "Freelance CV Checklist: Build a Client-Ready Profile",
    metadataTitle: "Freelance CV Checklist | ApplyReadyCV",
    metaDescription:
      "Use this freelance CV checklist to improve service positioning, portfolio proof, project outcomes, client keywords, and proposal-ready profile copy.",
    seoKeywords: [
      "freelance CV checklist",
      "freelance resume checklist",
      "freelancer profile checklist",
      "client-ready CV",
      "freelance portfolio CV",
      "gig application resume",
    ],
    publishedAt: "2026-06-17",
    updatedAt: "2026-06-25",
    eyebrow: "Freelance applications",
    intro:
      "A freelance CV or profile has to answer a client question quickly: can this person understand my problem and deliver the result I need? The best freelance applications make services, proof, process, and outcomes easy to see.",
    summary: [
      "Lead with a clear service focus so clients understand what you do.",
      "Use selected projects, outcomes, tools, and portfolio links as proof.",
      "Tailor your profile to the client brief without copying claims you cannot support.",
    ],
    sections: [
      {
        title: "Clarify your service focus",
        body: [
          "A freelance profile that says you can do everything can feel hard to trust. Start with the work you most want to sell and the type of client or problem you understand best.",
          "Your headline or summary should make the service obvious. Mention the role, deliverables, industry, tools, or outcome when they are relevant.",
        ],
        bullets: [
          "What service do you provide?",
          "Who is it for?",
          "What problem does it solve?",
          "What tools or methods support the work?",
        ],
        tables: [
          {
            title: "Freelance CV positioning examples",
            columns: ["Weak positioning", "Stronger positioning"],
            rows: [
              [
                "General freelancer who can do many tasks.",
                "Virtual assistant for inbox cleanup, calendar coordination, lead research, and weekly client reporting.",
              ],
              [
                "Creative designer available for work.",
                "Landing page designer focused on SaaS launch pages, Figma mockups, and conversion-focused section copy.",
              ],
              [
                "Admin support.",
                "Admin support for scheduling, data cleanup, CRM updates, and weekly operations reports.",
              ],
            ],
          },
        ],
      },
      {
        title: "Show project proof",
        body: [
          "Freelance clients often need evidence before they contact you. Add selected projects, portfolio links, case studies, testimonials, or examples that match the kind of work you want.",
          "If you cannot name a client, describe the project type, deliverable, scope, tools, and result without exposing private details.",
        ],
        bullets: [
          "Selected project summaries",
          "Portfolio or case study links",
          "Tools and deliverables",
          "Client results or measurable scope",
        ],
      },
      {
        title: "Write bullets around outcomes",
        body: [
          "A task list is less persuasive than a result-focused bullet. Explain the client problem, your action, and the outcome or deliverable.",
          "Not every result needs a large number. Turnaround time, assets shipped, support volume, pages edited, reports created, or process improvements can all help when true.",
        ],
        bullets: [
          "Designed 12 landing page sections for a SaaS launch.",
          "Edited weekly product copy for a remote team across two time zones.",
          "Built reporting templates that reduced manual tracking.",
          "Handled client support replies with documented handoffs.",
        ],
      },
      {
        title: "Match the client brief honestly",
        body: [
          "Before sending a proposal, compare the client brief with your CV or profile. Add relevant tools, industries, deliverables, and project details where they are already true.",
          "Avoid stuffing unrelated keywords. Clients are more likely to trust specific evidence than a long list of unsupported skills.",
        ],
      },
    ],
    cta: {
      label: "Check freelance readiness",
      href: "/freelance-cv-checker",
      mode: "freelance",
    },
    relatedLinks: [
      {
        label: "Freelance CV Checker",
        href: "/freelance-cv-checker",
        description: "Review portfolio, project, outcome, and client-ready signals.",
      },
      {
        label: "Resume Keyword Checker",
        href: "/resume-keyword-checker",
        description: "Compare your profile against a freelance project brief.",
      },
      {
        label: "Resume Keywords Guide",
        href: "/guides/resume-keywords-guide",
        description: "Learn how to use role and project keywords naturally.",
      },
      {
        label: "Freelance CV vs Traditional Resume",
        href: "/guides/freelance-cv-vs-traditional-resume",
        description: "Reshape an employment resume into a client-ready profile.",
      },
    ],
    faq: [
      {
        question: "Can I use a freelance CV if I already have a portfolio?",
        answer:
          "Yes. The CV or profile should point clients to the right portfolio proof and summarize the services, tools, projects, and outcomes that matter.",
      },
      {
        question: "Should a freelance CV include rates?",
        answer:
          "Only include rates when the platform, client brief, or your own sales process calls for it. Many freelancers keep pricing separate from the profile.",
      },
      {
        question: "What if I am new to freelancing?",
        answer:
          "Use relevant projects, coursework, volunteer work, personal builds, or employment examples that prove the service you want to offer.",
      },
    ],
  },
  {
    slug: "freelance-cv-vs-traditional-resume",
    path: "/guides/freelance-cv-vs-traditional-resume",
    title: "Freelance CV vs Traditional Resume: What to Change",
    metadataTitle: "Freelance CV vs Traditional Resume | ApplyReadyCV",
    metaDescription:
      "Learn how a freelance CV differs from a traditional resume, including service positioning, project proof, portfolio links, client outcomes, and proposal-ready examples.",
    seoKeywords: [
      "freelance CV vs resume",
      "freelance CV",
      "freelance resume",
      "freelancer profile resume",
      "client-ready CV",
      "freelance portfolio CV",
      "gig resume tips",
    ],
    publishedAt: "2026-06-17",
    updatedAt: "2026-06-17",
    eyebrow: "Freelance positioning",
    intro:
      "A traditional resume is built around employers, job titles, and career history. A freelance CV or profile has to do something different: it must help a client trust that you understand the problem, can deliver the work, and can communicate clearly before and during the project.",
    summary: [
      "A freelance CV should lead with services, outcomes, and proof, not only job history.",
      "Clients often care more about relevant examples than complete employment timelines.",
      "The best freelance profile still stays honest, specific, and easy to verify.",
    ],
    image: {
      src: "/guide-images/freelance-cv-vs-resume.svg",
      alt: "Side-by-side diagram comparing a traditional resume with a freelance CV.",
      caption:
        "A freelance CV shifts the reader from employment history to client confidence and deliverable proof.",
      width: 1200,
      height: 630,
    },
    sections: [
      {
        title: "Lead with the service a client wants to buy",
        body: [
          "A traditional resume often starts with a broad professional summary. A freelance CV should be sharper. The first section should tell a client what you do, who you help, and what kind of result or deliverable you can support.",
          "For example, 'Virtual assistant with admin experience' is weaker than 'Virtual assistant for coaches and small teams, focused on inbox cleanup, calendar management, research, and weekly client reports.' The second version gives a client something concrete to evaluate.",
        ],
        bullets: [
          "Name the service clearly.",
          "Mention the type of client or project when useful.",
          "Include tools only when they support the service.",
          "Avoid claiming every service at once.",
        ],
      },
      {
        title: "Replace task lists with project proof",
        body: [
          "A job resume can rely on employer context. A freelance profile usually needs more visible proof. Selected projects, short case summaries, portfolio links, sample deliverables, and process notes can make a client feel safer about contacting you.",
          "If you cannot share client names, use non-private details: industry, deliverable type, tools, timeline, scope, and outcome. A careful anonymous example is better than a vague claim.",
        ],
        bullets: [
          "Landing page copy for a coaching offer.",
          "Weekly admin reports for a remote founder.",
          "Data cleanup for 1,200 CRM records.",
          "Product images edited for a marketplace launch.",
        ],
      },
      {
        title: "Keep the timeline, but do not make it the whole story",
        body: [
          "Work history still matters. It can show reliability, domain experience, and transferable skills. But freelance clients usually do not need every internal responsibility from every old job.",
          "Keep relevant roles, then rewrite bullets around client value. Instead of 'responsible for reports,' write what the reports helped someone do, how often you made them, what tools you used, and what changed because of the work.",
        ],
        bullets: [
          "Keep roles that support your freelance service.",
          "Trim details that do not help the client decide.",
          "Connect old employment examples to current deliverables.",
          "Use dates honestly, but do not let dates bury proof.",
        ],
      },
      {
        title: "Add a proposal-ready review step",
        body: [
          "Before sending a freelance application, compare your CV or profile against the client brief. Do the first 10 seconds answer the client's problem? Are the best examples visible? Are the keywords from the brief present only where they are true?",
          "ApplyReadyCV's freelance mode can help with this check by reviewing service focus, portfolio signals, client-ready wording, project proof, and missing terms from the brief.",
        ],
        bullets: [
          "Does the profile name a clear service?",
          "Can the client see proof without searching?",
          "Are outcomes more visible than generic claims?",
          "Does the profile match this brief without copying it?",
        ],
      },
    ],
    cta: {
      label: "Check freelance CV",
      href: "/freelance-cv-checker",
      mode: "freelance",
    },
    relatedLinks: [
      {
        label: "Freelance CV Checker",
        href: "/freelance-cv-checker",
        description: "Review client-ready positioning, portfolio proof, and project signals.",
      },
      {
        label: "Freelance CV Checklist",
        href: "/guides/freelance-cv-checklist",
        description: "Use a checklist to improve your freelance profile before applying.",
      },
      {
        label: "Resume Keywords Guide",
        href: "/guides/resume-keywords-guide",
        description: "Use role and project keywords naturally without stuffing.",
      },
    ],
    faq: [
      {
        question: "Can I use my normal resume for freelance applications?",
        answer:
          "You can start from it, but you should adapt it. A freelance CV needs clearer services, selected projects, portfolio proof, and client outcomes than a standard employment resume.",
      },
      {
        question: "Should a freelance CV include every past job?",
        answer:
          "No. Include past work that supports the service you are selling. Trim details that do not help the client understand your fit.",
      },
      {
        question: "What if I do not have paid freelance projects yet?",
        answer:
          "Use relevant employment work, school projects, volunteer work, personal projects, sample work, or portfolio pieces. Be clear about what each example is and avoid pretending it was a paid client project.",
      },
    ],
  },
  {
    slug: "common-cv-mistakes",
    path: "/guides/common-cv-mistakes",
    title: "Common CV Mistakes That Make Applications Harder to Review",
    metadataTitle: "Common CV Mistakes | ApplyReadyCV",
    metaDescription:
      "Find common CV mistakes before applying, including unclear summaries, missing achievements, weak keywords, formatting risks, and incomplete contact details.",
    seoKeywords: [
      "common CV mistakes",
      "resume mistakes",
      "CV mistakes to avoid",
      "resume application mistakes",
      "CV checklist",
      "resume review tips",
    ],
    publishedAt: "2026-06-17",
    updatedAt: "2026-06-25",
    eyebrow: "CV review",
    intro:
      "Many CV problems are fixable before you apply. The goal is not to make the document perfect. The goal is to remove avoidable friction so recruiters can quickly understand your fit.",
    summary: [
      "Missing contact details, unclear sections, and weak achievements slow down review.",
      "Generic wording makes it harder to see your role fit, even when you have relevant experience.",
      "A quick check can catch practical issues before you submit another application.",
    ],
    sections: [
      {
        title: "Mistake 1: unclear contact and role signals",
        body: [
          "A reviewer should immediately know who you are, how to contact you, and what type of role you are applying for. Missing or buried contact details create avoidable friction.",
          "Your summary should also be specific enough to match the application. A generic summary can make a strong CV feel unfocused.",
        ],
        bullets: [
          "Use a reliable email and phone number when appropriate.",
          "Add a professional link only when it supports your application.",
          "Mention your target role or core skill area clearly.",
          "Keep the opening section short and useful.",
        ],
      },
      {
        title: "Mistake 2: responsibilities without evidence",
        body: [
          "Many CVs list tasks but do not show what changed because of the work. Recruiters need evidence of scope, quality, volume, speed, revenue, savings, customer impact, or delivery.",
          "If you cannot use exact numbers, add context. Team size, frequency, project type, tools used, or business function can still make a bullet stronger.",
        ],
        bullets: [
          "Handled 40+ customer tickets per day.",
          "Prepared weekly reports for three department leads.",
          "Improved onboarding notes for new support hires.",
          "Managed inventory updates across two branch locations.",
        ],
      },
      {
        title: "Mistake 3: keywords without context",
        body: [
          "Relevant keywords matter, especially when applying online. But keywords work best when they appear inside honest examples, not as a disconnected list.",
          "Review the job description, identify the important skills and tools, then add the terms only where they reflect real experience, education, certifications, or projects.",
        ],
        bullets: [
          "Use exact tool names when you have used them.",
          "Place role keywords in experience bullets when possible.",
          "Support soft skills with examples.",
          "Avoid repeating the same term without adding proof.",
        ],
      },
      {
        title: "Mistake 4: formatting that fights readability",
        body: [
          "A CV can look polished and still be hard to review. Dense paragraphs, tiny text, inconsistent spacing, and overly complex layouts make important information harder to find.",
          "Before applying, check whether your CV still makes sense as plain text. This can reveal parsing and readability issues that are easy to miss visually.",
        ],
      },
    ],
    cta: {
      label: "Check your CV",
      href: "/#checker",
    },
    relatedLinks: [
      {
        label: "ATS Resume Formatting Tips",
        href: "/guides/ats-resume-formatting-tips",
        description: "Reduce parsing and layout risks before applying online.",
      },
      {
        label: "Resume Keyword Checker",
        href: "/resume-keyword-checker",
        description: "Find missing role terms and avoid keyword stuffing.",
      },
      {
        label: "Resume Summary Examples",
        href: "/guides/resume-summary-examples",
        description: "Write a clearer opening section before listing experience.",
      },
      {
        label: "Local Job CV Checker",
        href: "/local-job-cv-checker",
        description: "Review practical hiring details for local applications.",
      },
      {
        label: "CV Case Study",
        href: "/guides/cv-case-study-fix-weak-resume",
        description: "See sample before-and-after CV improvements.",
      },
    ],
    faq: [
      {
        question: "What is the biggest CV mistake?",
        answer:
          "The biggest practical mistake is making relevant experience hard to see. Clear sections, specific bullets, and truthful role keywords usually fix a lot of that problem.",
      },
      {
        question: "Should my CV be one page?",
        answer:
          "It depends on your experience and market. A concise one-page CV can work well for many applicants, but clarity and relevance matter more than a strict page count.",
      },
      {
        question: "Can a checker fix my CV automatically?",
        answer:
          "No. A checker can identify issues and suggest what to review. You still decide what is accurate, relevant, and appropriate for the job.",
      },
    ],
  },
  {
    slug: "local-job-cv-philippines",
    path: "/guides/local-job-cv-philippines",
    title: "Local Job CV Essentials for Philippine Applicants",
    metadataTitle: "Local Job CV Guide for Philippine Applicants | ApplyReadyCV",
    metaDescription:
      "Build a practical CV for Philippine local job applications with clearer contact details, role keywords, availability, qualifications, and recruiter-friendly work history.",
    seoKeywords: [
      "local job CV Philippines",
      "Philippines CV guide",
      "resume checker Philippines",
      "Philippine job application CV",
      "local job resume Philippines",
      "BPO CV Philippines",
      "fresh graduate CV Philippines",
    ],
    publishedAt: "2026-06-17",
    updatedAt: "2026-06-25",
    eyebrow: "Philippine local jobs",
    intro:
      "A local job CV in the Philippines should make the practical hiring details easy to see: what role you want, how to contact you, where you are based, when you can start, and what proof supports the job posting.",
    summary: [
      "Recruiters need quick contact, location, availability, and role-fit signals.",
      "BPO, admin, retail, healthcare, IT support, and service roles benefit from specific job-posting keywords.",
      "Fresh graduates and career shifters should use internships, school projects, certifications, and volunteer work as evidence.",
    ],
    sections: [
      {
        title: "Start with practical hiring details",
        body: [
          "For local applications, the top section should reduce basic recruiter questions. Include a reliable email, phone number when appropriate, city or province when it helps the role, and a professional link only if it supports the application.",
          "Avoid adding private details that the job posting does not need. The goal is clarity, not oversharing.",
        ],
        bullets: [
          "Name and reliable contact details",
          "City, province, or preferred work location when relevant",
          "Availability or notice period when requested",
          "Target role or short professional summary",
        ],
      },
      {
        title: "Match the job posting without copying it",
        body: [
          "Many Philippine local job posts use direct language: customer service, data entry, cashiering, inventory, bookkeeping, scheduling, helpdesk, chat support, email support, or patient support. Use those terms only when they truthfully match your experience.",
          "A keyword is stronger when it appears inside a bullet that shows what you did, what tools you used, and what result or workload you handled.",
        ],
        bullets: [
          "Handled customer inquiries by phone, chat, or email.",
          "Prepared reports, records, invoices, schedules, or inventory updates.",
          "Used tools such as Excel, Google Workspace, CRM, POS, or ticketing systems.",
          "Supported customers, patients, students, branch teams, or internal staff.",
        ],
      },
      {
        title: "Make fresh graduate experience easier to evaluate",
        body: [
          "If you are a fresh graduate, your CV still needs evidence. Use internships, thesis work, capstone projects, student organization roles, volunteer work, part-time jobs, certifications, and tools you can actually use.",
          "Do not apologize for limited experience. Show relevant proof in a clean structure so the reviewer can understand your fit quickly.",
        ],
        bullets: [
          "Course projects related to the target role",
          "Internship responsibilities and tools used",
          "Certifications, trainings, and licenses",
          "Volunteer, student, or part-time work with clear responsibilities",
        ],
      },
      {
        title: "Review local fit before sending",
        body: [
          "Before applying, check whether the CV answers the employer's practical questions: Can they contact you? Is your location or work setup clear? Do your bullets prove the role requirements? Are your skills backed by examples?",
          "ApplyReadyCV's local mode is designed for this kind of review. It checks local application signals, completeness, keywords, and readability without promising recruiter approval.",
        ],
        bullets: [
          "Contact details are easy to find.",
          "Role keywords are supported by truthful examples.",
          "Work history, education, and certifications are scannable.",
          "The CV still reads clearly when pasted as plain text.",
        ],
      },
    ],
    cta: {
      label: "Check local job CV",
      href: "/?mode=local#checker",
      mode: "local",
    },
    relatedLinks: [
      {
        label: "Local Job CV Checker",
        href: "/local-job-cv-checker",
        description: "Review location, availability, contact, and role-fit signals.",
      },
      {
        label: "Common CV Mistakes",
        href: "/guides/common-cv-mistakes",
        description: "Fix unclear details, weak achievements, and formatting friction.",
      },
      {
        label: "Resume Keywords Guide",
        href: "/guides/resume-keywords-guide",
        description: "Use job-posting keywords naturally and truthfully.",
      },
      {
        label: "No-Experience CV Guide",
        href: "/guides/no-experience-cv-guide",
        description: "Show school, volunteer, project, and entry-level proof.",
      },
    ],
    faq: [
      {
        question: "Should I include my full address on a Philippine CV?",
        answer:
          "Usually city, province, or preferred work location is enough unless the employer specifically asks for a full address. Avoid sharing unnecessary private details.",
      },
      {
        question: "Can fresh graduates use ApplyReadyCV?",
        answer:
          "Yes. Fresh graduates can use internships, projects, trainings, student leadership, volunteer work, and part-time jobs as truthful evidence for role fit.",
      },
      {
        question: "Should I use English or Filipino in my CV?",
        answer:
          "Use the language expected by the job posting and employer. For many formal applications, English is common, but clarity and truthfulness matter most.",
      },
    ],
  },
  {
    slug: "cv-case-study-fix-weak-resume",
    path: "/guides/cv-case-study-fix-weak-resume",
    title: "CV Case Study: How to Fix a Weak Resume Before Applying",
    metadataTitle: "CV Case Study: Fix a Weak Resume | ApplyReadyCV",
    metaDescription:
      "See a practical before-and-after CV case study with sample resume problems, rewritten bullets, keyword fixes, and an ApplyReadyCV review checklist.",
    seoKeywords: [
      "CV case study",
      "resume case study",
      "fix weak resume",
      "CV before and after",
      "resume improvement example",
      "resume checker example",
      "CV review example",
    ],
    publishedAt: "2026-06-17",
    updatedAt: "2026-06-17",
    eyebrow: "Before and after CV review",
    intro:
      "This guide uses a fictional sample CV to show how a weak application can be improved before sending it. The point is not to copy the wording. The point is to learn the editing decisions: what to keep, what to remove, what to make clearer, and how to turn a checker report into practical fixes.",
    summary: [
      "Weak CVs often fail because relevant proof is hidden, vague, or unsupported.",
      "Before-and-after editing works best when each change solves a specific review problem.",
      "A checker score is useful only when it helps you decide what to fix next.",
    ],
    image: {
      src: "/guide-images/cv-case-study-fix.svg",
      alt: "Before-and-after CV case study diagram showing weak resume issues becoming clearer edits.",
      caption:
        "A useful CV review turns vague wording into clearer evidence, not just a higher score.",
      width: 1200,
      height: 630,
    },
    sections: [
      {
        title: "The fictional starting CV",
        body: [
          "Imagine an applicant named Mira applying for an entry-level admin assistant role. Her CV has the right background: school projects, a part-time cashier role, Excel use, customer communication, and volunteer event support. The problem is that the first draft hides most of that value.",
          "The opening summary says, 'Hardworking and flexible person seeking a challenging role.' The experience bullets say, 'Handled customers,' 'Did reports,' and 'Helped with events.' Nothing is false, but the reader has to guess what the work involved.",
        ],
        bullets: [
          "The summary does not name the target role.",
          "Useful tools such as Excel are buried.",
          "Bullets describe tasks without scale or context.",
          "The job posting keywords are not visible.",
        ],
      },
      {
        title: "Fix 1: rewrite the summary around the target role",
        body: [
          "A generic summary is a missed chance. Mira is not applying for every job. She is applying for admin work, so the summary should quickly show admin fit, customer communication, and basic reporting.",
          "A better version: 'Entry-level admin assistant applicant with part-time customer service experience, Excel report preparation, event coordination support, and clear written communication.' This is still modest, but it gives the recruiter useful signals in one sentence.",
        ],
        bullets: [
          "Name the role direction.",
          "Mention two or three relevant strengths.",
          "Use plain language instead of vague personality claims.",
          "Avoid adding skills that are not supported later in the CV.",
        ],
      },
      {
        title: "Fix 2: turn task bullets into evidence",
        body: [
          "The old bullet 'Did reports' does not help much. A stronger version could be: 'Prepared weekly Excel sales summaries for the store supervisor using daily transaction records.' If true, that gives a tool, frequency, audience, and business context.",
          "The old bullet 'Handled customers' could become: 'Assisted 40 to 60 walk-in customers per shift, answered product questions, and escalated refund issues to the supervisor.' Exact numbers should only be used when honest. If the applicant does not know the number, she can still add useful context such as channel, tool, or responsibility.",
        ],
        bullets: [
          "Add tools: Excel, POS, Google Sheets, CRM, email, ticketing system.",
          "Add scope: weekly, daily, branch, team, customers, files, reports.",
          "Add result: faster handoff, clearer tracking, fewer missed details.",
          "Keep each bullet truthful and easy to defend.",
        ],
      },
      {
        title: "Fix 3: use keywords from the actual job post",
        body: [
          "The admin job post asks for scheduling, records management, customer service, Excel, email communication, and attention to detail. Mira should not copy the job post, but she should make matching experience visible.",
          "If she has used Excel, email, records, and customer service in real tasks, those words belong in the summary, skills section, and experience bullets. If she has never handled scheduling, she should not claim it. She can mention related event coordination only if it is accurate.",
        ],
        bullets: [
          "Add only terms supported by real examples.",
          "Put important tools in the skills section and in relevant bullets.",
          "Use synonyms naturally when they match the work.",
          "Do not repeat a keyword just to increase density.",
        ],
      },
      {
        title: "What the final review should check",
        body: [
          "After editing, Mira should run a final review. The important question is not whether the CV sounds impressive. The question is whether the reader can quickly understand her fit for this specific role.",
          "ApplyReadyCV can help by checking completeness, keywords, action verbs, measurable details, readability, and application mode. The final decision still belongs to the applicant. A tool can point to issues, but it cannot verify every detail or promise a result.",
        ],
        bullets: [
          "Is the target role clear in the first screen?",
          "Are the strongest examples near the top?",
          "Do keywords appear with evidence?",
          "Can the applicant explain every claim in an interview?",
        ],
      },
    ],
    cta: {
      label: "Run your own CV review",
      href: "/#checker",
    },
    relatedLinks: [
      {
        label: "Free Resume Score Checker Guide",
        href: "/guides/resume-score-checker-guide",
        description: "Understand score categories and what to fix first.",
      },
      {
        label: "Common CV Mistakes",
        href: "/guides/common-cv-mistakes",
        description: "Find common issues that make applications harder to review.",
      },
      {
        label: "Local Job CV Guide",
        href: "/guides/local-job-cv-philippines",
        description: "Improve practical local job application details.",
      },
    ],
    faq: [
      {
        question: "Can I copy the before-and-after examples?",
        answer:
          "Use them as structure, not as copy. Your CV should describe your real work, tools, scope, and outcomes. Copying examples that are not true can hurt trust.",
      },
      {
        question: "Is this based on a real applicant?",
        answer:
          "No. The case study uses a fictional sample so the editing method is clear without exposing anyone's private resume details.",
      },
      {
        question: "Should every CV bullet include a number?",
        answer:
          "No. Numbers help when they are honest and useful, but context such as tools, frequency, audience, or responsibility can also make a bullet stronger.",
      },
    ],
  },
  {
    slug: "ats-vs-human-resume-review",
    path: "/guides/ats-vs-human-resume-review",
    title: "ATS vs Human Resume Review: What Each One Looks For",
    metadataTitle: "ATS vs Human Resume Review | ApplyReadyCV",
    metaDescription:
      "Understand the difference between ATS resume checks and human recruiter review, including keywords, formatting, achievements, clarity, and realistic checker limitations.",
    seoKeywords: [
      "ATS vs human resume review",
      "ATS resume review",
      "human resume review",
      "resume checker limitations",
      "ATS resume checker",
      "resume review tips",
    ],
    publishedAt: "2026-06-17",
    updatedAt: "2026-06-25",
    eyebrow: "Resume review strategy",
    intro:
      "A strong resume has to survive two different reviews. Software needs readable text and relevant terms. Humans need fast evidence that your background fits the role.",
    summary: [
      "ATS checks are mostly about readable structure, extractable text, and searchable keywords.",
      "Human reviewers care about relevance, proof, clarity, and whether the story makes sense.",
      "A checker can help you edit, but it cannot guarantee interviews, rankings, or employer decisions.",
    ],
    sections: [
      {
        title: "What ATS-style checks can catch",
        body: [
          "Applicant tracking systems parse resumes into searchable records. A checker can flag common risks before you apply: missing sections, weak keyword overlap, text extraction problems, and formatting that may make important details harder to read.",
          "These signals are useful because they are fixable. They are not a complete hiring decision.",
        ],
        bullets: [
          "Missing role keywords from the job description",
          "Unclear section headings",
          "Very short or poorly extracted text",
          "Formatting that may hide important details",
        ],
      },
      {
        title: "What human reviewers still decide",
        body: [
          "Recruiters and hiring managers look for evidence. They want to know what you did, how recently you did it, the tools or environment involved, and whether your work matches the employer's actual needs.",
          "A resume can be ATS-readable and still weak for a human if it is generic, vague, or overloaded with unsupported keywords.",
        ],
        bullets: [
          "Role relevance and career direction",
          "Achievements, scope, and measurable results",
          "Clear work history and honest qualifications",
          "Readable writing and practical judgment",
        ],
      },
      {
        title: "How to satisfy both reviews",
        body: [
          "Use the job description as a map. Add relevant terms where they truthfully fit, then support those terms with bullets that show actions and outcomes. Keep the layout clean enough that the resume still works as plain text.",
          "The best edits usually improve both software readability and human understanding at the same time.",
        ],
        bullets: [
          "Use standard headings such as Experience, Skills, Education, and Projects.",
          "Put important skills in both a skills section and relevant experience bullets.",
          "Turn responsibilities into evidence with volume, tools, quality, speed, or business context.",
          "Remove keywords you cannot support in an interview.",
        ],
      },
      {
        title: "Use checker scores as editing guidance",
        body: [
          "A resume score is not a promise. Different employers configure systems differently, and human judgment always adds context that a simple checker cannot know.",
          "Use ApplyReadyCV to find editing priorities: missing keywords, weak sections, unclear achievements, and mode-specific gaps. Then make the final decision based on the actual job and your truthful experience.",
        ],
        bullets: [
          "Fix obvious completeness and readability gaps first.",
          "Add missing keywords only when accurate.",
          "Review the CV as a recruiter would: quickly and skeptically.",
          "Run another check after editing.",
        ],
      },
    ],
    cta: {
      label: "Run an ATS check",
      href: "/ats-resume-checker",
    },
    relatedLinks: [
      {
        label: "ATS Resume Checker",
        href: "/ats-resume-checker",
        description: "Check formatting, structure, and keyword risks.",
      },
      {
        label: "ATS Resume Formatting Tips",
        href: "/guides/ats-resume-formatting-tips",
        description: "Reduce parsing problems before online applications.",
      },
      {
        label: "Resume Keywords Guide",
        href: "/guides/resume-keywords-guide",
        description: "Use role keywords with evidence, not stuffing.",
      },
      {
        label: "Free Resume Score Checker Guide",
        href: "/guides/resume-score-checker-guide",
        description: "Use score feedback as an editing priority list.",
      },
    ],
    faq: [
      {
        question: "Is an ATS score the same as a recruiter score?",
        answer:
          "No. An ATS-style score can help with readability and keyword risks, but recruiters still judge relevance, proof, clarity, and fit.",
      },
      {
        question: "Should I optimize only for ATS software?",
        answer:
          "No. A resume should be easy for software to parse and easy for humans to understand. Keyword stuffing can hurt the human review.",
      },
      {
        question: "Can a resume checker guarantee interviews?",
        answer:
          "No. A checker can provide editing guidance, but interviews depend on the role, competition, employer needs, timing, and many other factors.",
      },
    ],
  },
  {
    slug: "resume-keywords-for-bpo-jobs",
    path: "/guides/resume-keywords-for-bpo-jobs",
    title: "Resume Keywords for BPO Jobs",
    metadataTitle: "Resume Keywords for BPO Jobs | ApplyReadyCV",
    metaDescription:
      "Find BPO resume keywords for customer support, chat, email, call handling, CRM, ticketing, QA, escalation, and Philippine local applications.",
    seoKeywords: [
      "resume keywords for BPO jobs",
      "BPO resume keywords",
      "BPO CV Philippines",
      "customer support resume keywords",
      "call center resume keywords",
      "resume checker Philippines",
    ],
    publishedAt: "2026-07-07",
    updatedAt: "2026-07-07",
    eyebrow: "BPO resume keywords",
    intro:
      "BPO resume keywords should show the exact support work you can prove: channels, tools, quality standards, escalation handling, customer volume, and communication habits. Use them naturally, not as a hidden keyword list.",
    summary: [
      "The best BPO keywords come from the job post and your real support experience.",
      "Customer support, chat, email, CRM, ticketing, QA, and escalation terms work best with evidence.",
      "ApplyReadyCV can compare your resume with a BPO job description before you apply.",
    ],
    sections: [
      {
        title: "High-value BPO keyword groups",
        body: [
          "Start with the channels and tools named in the job post. A voice account may emphasize call handling, empathy, scripts, and escalation. A non-voice role may emphasize chat, email, ticketing, documentation, and typing accuracy.",
          "Tools and metrics are useful when they are true. Mention CRM, Zendesk, Freshdesk, Salesforce, QA score, CSAT, first response time, resolution time, or escalation only when you can explain them.",
        ],
        bullets: [
          "Channels: voice support, chat support, email support, blended support",
          "Tools: CRM, ticketing system, knowledge base, Excel, Google Workspace",
          "Workflows: escalation, documentation, call handling, account verification",
          "Quality: QA score, CSAT, first response time, resolution time",
        ],
      },
      {
        title: "Where BPO keywords belong",
        body: [
          "Use the strongest terms in your summary, skills section, and experience bullets. A keyword in a bullet is stronger than a keyword floating alone because it shows context.",
          "For example, do not only list 'chat support.' A stronger bullet could say, 'Resolved daily chat and email inquiries using Zendesk, documented account updates, and escalated billing issues to the support lead.'",
        ],
        bullets: [
          "Summary: role direction and strongest supported channels",
          "Skills: tools, languages, and support workflows",
          "Experience: volume, channel, tool, escalation, and quality context",
          "Projects or training: certifications and simulated support work if entry-level",
        ],
      },
      {
        title: "BPO keywords for fresh graduates",
        body: [
          "If you are applying for a first BPO role, use truthful evidence from school, training, volunteer work, or part-time jobs. Communication, documentation, customer handling, typing, Excel, and English proficiency should still be backed by examples.",
          "Avoid pretending to have call center experience if you do not. Instead, show transferable proof such as handling event inquiries, answering customer questions, preparing reports, or completing customer service training.",
        ],
        bullets: [
          "Customer-facing part-time work",
          "School organization inquiry handling",
          "Customer service or English communication training",
          "Typing, reporting, spreadsheet, or documentation projects",
        ],
      },
      {
        title: "Check before applying",
        body: [
          "Paste the BPO job post into ApplyReadyCV and run local mode or general mode. Review missing terms, but add only the ones that accurately describe your skills, training, tools, projects, or experience.",
          "A strong BPO resume still needs readable sections, clear contact details, and concise bullets. Keywords help only when the rest of the resume is easy to scan.",
        ],
      },
    ],
    cta: {
      label: "Check BPO resume keywords",
      href: "/resume-checker-philippines",
      mode: "local",
    },
    relatedLinks: [
      {
        label: "Resume Checker Philippines",
        href: "/resume-checker-philippines",
        description: "Check BPO, support, admin, and local job resume signals.",
      },
      {
        label: "Resume Keyword Checker",
        href: "/resume-keyword-checker",
        description: "Compare your resume with a specific BPO job post.",
      },
      {
        label: "Local Job CV Philippines",
        href: "/guides/local-job-cv-philippines",
        description: "Review practical local application details.",
      },
    ],
    faq: [
      {
        question: "Should I add every BPO keyword from the job post?",
        answer:
          "No. Add only terms that truthfully match your experience, training, tools, school projects, or transferable work.",
      },
      {
        question: "Can fresh graduates use BPO keywords?",
        answer:
          "Yes, but they should connect keywords to training, projects, volunteer work, or customer-facing experience instead of inventing work history.",
      },
      {
        question: "Are call center and BPO keywords the same?",
        answer:
          "They overlap, but read the job post. Some roles are voice, some are non-voice, and some blend chat, email, call handling, CRM, and back-office work.",
      },
    ],
  },
  {
    slug: "bpo-resume-keywords-philippines",
    path: "/guides/bpo-resume-keywords-philippines",
    title: "BPO Resume Keywords Philippines: Voice and Non-Voice Examples",
    metadataTitle: "BPO Resume Keywords Philippines | ApplyReadyCV",
    metaDescription:
      "Use BPO resume keywords for Philippine voice, non-voice, chat, email, CRM, escalation, QA, and fresh graduate applications with truthful examples.",
    seoKeywords: [
      "BPO resume keywords Philippines",
      "BPO resume keywords",
      "call center resume keywords Philippines",
      "non voice resume keywords",
      "BPO CV Philippines",
      "resume checker Philippines",
    ],
    publishedAt: "2026-07-09",
    updatedAt: "2026-07-09",
    eyebrow: "Philippines BPO keywords",
    intro:
      "BPO resume keywords in the Philippines should match the account type, channel, tools, and quality standards in the job post. Use them to make real support experience easier to find, not to create a keyword list with no proof.",
    summary: [
      "Voice, non-voice, and blended BPO roles need different keyword emphasis.",
      "CRM, ticketing, QA, escalation, and customer handling terms work best inside evidence-rich bullets.",
      "Fresh graduates can use training, school, volunteer, and part-time proof without inventing BPO experience.",
    ],
    sections: [
      {
        title: "Start with the Philippine BPO job post",
        body: [
          "Many Philippine BPO postings are direct about account type, shift, channel, tools, communication requirements, and quality expectations. Highlight terms that appear more than once, then decide which ones match your real background.",
          "Separate the keywords into channels, tools, workflows, metrics, and practical hiring details. This keeps your resume useful for both ATS-style scanning and human recruiters.",
        ],
        bullets: [
          "Channels: voice, non-voice, chat, email, blended support.",
          "Tools: CRM, ticketing system, Zendesk, Salesforce, Excel.",
          "Workflows: escalation, account verification, refunds, documentation.",
          "Details: shifting schedule, onsite readiness, English communication, QA.",
        ],
      },
      {
        title: "Voice, non-voice, and blended keyword examples",
        body: [
          "Do not use the same keyword list for every BPO role. A voice account should show call handling and active listening. A non-voice role should show written support, ticket quality, typing, documentation, and accurate account updates.",
          "If you have only training or transferable experience, label it honestly. Training, customer-facing part-time work, school organization support, and volunteer inquiry handling can still prove communication habits.",
        ],
        tables: [
          {
            title: "BPO keyword map",
            columns: ["Role type", "Keyword examples", "Proof to include"],
            rows: [
              [
                "Voice account",
                "call handling, active listening, scripts, de-escalation, QA score",
                "Call volume, issue types, customer outcomes, escalation process.",
              ],
              [
                "Non-voice account",
                "chat support, email support, ticketing, documentation, typing accuracy",
                "Tickets handled, response quality, written updates, tools used.",
              ],
              [
                "Blended support",
                "voice, chat, email, CRM, escalation, account updates",
                "Channel mix and examples of switching between support modes.",
              ],
              [
                "Back-office support",
                "data entry, verification, records, reports, Excel, quality checks",
                "Accuracy, volume, turnaround time, and reporting context.",
              ],
            ],
          },
        ],
      },
      {
        title: "Fresh graduate and career shifter proof",
        body: [
          "If you do not have BPO work history, avoid pretending that you do. Instead, show transferable proof from school projects, internships, volunteer roles, retail, food service, campus organizations, or customer-facing part-time work.",
          "Useful proof can include English communication training, inquiry handling, reports, spreadsheets, customer questions, event coordination, documentation, or shift reliability.",
        ],
        bullets: [
          "Handled event inquiries through chat or email for a school organization.",
          "Prepared Google Sheets or Excel trackers for a project or internship.",
          "Answered customer questions in retail, food service, or volunteer work.",
          "Completed customer service, English communication, or call center training.",
        ],
      },
      {
        title: "Check the final resume before applying",
        body: [
          "Paste the BPO job post into ApplyReadyCV and use local mode or general mode. Review missing terms, but add only keywords that match your actual skills, tools, training, education, projects, or work history.",
          "A strong BPO resume still needs clean formatting, readable sections, contact clarity, and truthful bullets. Keywords help only when recruiters can understand the evidence behind them.",
        ],
        bullets: [
          "Use the job post as the keyword source.",
          "Add proof in bullets, not only in the skills list.",
          "Keep contact details and availability easy to find.",
          "Do not claim a QA score, tool, or account type you cannot explain.",
        ],
      },
    ],
    cta: {
      label: "Check BPO resume keywords",
      href: "/resume-checker-philippines",
      mode: "local",
    },
    relatedLinks: [
      {
        label: "Resume Checker Philippines",
        href: "/resume-checker-philippines",
        description: "Check local job, BPO, support, and fresh graduate signals.",
      },
      {
        label: "Customer Service Resume Keywords Philippines",
        href: "/guides/customer-service-resume-keywords-philippines",
        description: "Use service keywords with role-specific proof.",
      },
      {
        label: "Call Center Resume Sample Philippines",
        href: "/guides/call-center-resume-sample-philippines",
        description: "See sample sections and bullet patterns for PH call center roles.",
      },
      {
        label: "Resume Keyword Checker",
        href: "/resume-keyword-checker",
        description: "Compare your resume with a specific BPO job post.",
      },
    ],
    faq: [
      {
        question: "What BPO resume keywords should I use in the Philippines?",
        answer:
          "Use keywords from the job post that match your background, such as voice support, chat support, email support, CRM, ticketing, escalation, QA, documentation, and customer handling.",
      },
      {
        question: "Can fresh graduates use BPO resume keywords?",
        answer:
          "Yes, when they connect the keywords to training, projects, volunteer work, part-time jobs, or customer-facing experience.",
      },
      {
        question: "Should I add voice account keywords for a non-voice job?",
        answer:
          "Only if the job post asks for them and you can support the claim. Non-voice roles often need chat, email, ticketing, typing, and documentation proof instead.",
      },
    ],
  },
  {
    slug: "virtual-assistant-resume-keywords",
    path: "/guides/virtual-assistant-resume-keywords",
    title: "Virtual Assistant Resume Keywords: VA Skills and Examples",
    metadataTitle: "Virtual Assistant Resume Keywords | ApplyReadyCV",
    metaDescription:
      "Use virtual assistant resume keywords for inbox management, calendar coordination, lead research, CRM updates, reporting, and client communication without stuffing.",
    seoKeywords: [
      "resume keywords for virtual assistant jobs",
      "virtual assistant resume keywords",
      "VA resume keywords",
      "freelance CV checker",
      "remote resume keywords",
      "resume keyword checker",
    ],
    publishedAt: "2026-07-07",
    updatedAt: "2026-07-07",
    eyebrow: "Virtual assistant keywords",
    intro:
      "Virtual assistant resume keywords should show what you can take off a client's plate: inbox, calendar, research, reporting, CRM, documentation, and follow-up work. The strongest keywords appear with proof.",
    summary: [
      "VA keywords work best when they name deliverables, tools, and communication habits.",
      "Remote and freelance proof matters because clients need trust before delegating work.",
      "Use the job post or client brief as the keyword source, then add only supported terms.",
    ],
    sections: [
      {
        title: "Core VA keyword groups",
        body: [
          "Most virtual assistant postings name a mix of admin tasks, communication work, tools, and reliability signals. Group keywords so your skills section is easy to scan.",
          "Use terms such as inbox management, calendar coordination, travel booking, lead research, CRM updates, data entry, reporting, SOP documentation, client communication, and task tracking when they match your real work.",
        ],
        bullets: [
          "Admin: calendar, inbox, scheduling, travel, data entry",
          "Client work: follow-ups, lead research, CRM updates, reporting",
          "Tools: Google Workspace, Microsoft 365, Notion, Trello, Asana, Slack",
          "Remote habits: async updates, documentation, timezone coordination",
        ],
        tables: [
          {
            title: "Virtual assistant keyword examples",
            columns: ["VA work area", "Keywords", "Proof to add"],
            rows: [
              [
                "Inbox and calendar",
                "inbox management, calendar coordination, scheduling, follow-ups",
                "Volume, frequency, tools, and who received updates.",
              ],
              [
                "Research and CRM",
                "lead research, CRM updates, data entry, pipeline cleanup",
                "Tracker examples, records updated, quality checks, or outcomes.",
              ],
              [
                "Reporting",
                "weekly reports, Google Sheets, client updates, task tracking",
                "Report cadence, audience, template, and decisions supported.",
              ],
              [
                "Remote support",
                "async updates, SOP documentation, Slack, Trello, Notion",
                "How you kept work moving for a client or remote team.",
              ],
            ],
          },
        ],
      },
      {
        title: "How to prove VA keywords",
        body: [
          "A VA resume or freelance profile should show what changed because of your support. A client does not only want to know that you used a calendar. They want to know you reduced missed meetings, cleaned an inbox, organized leads, or kept projects moving.",
          "Use simple proof: volume, frequency, tool, audience, turnaround time, or outcome. If numbers are not available, explain the workflow clearly.",
        ],
        bullets: [
          "Managed a shared inbox and tagged urgent client messages daily.",
          "Built a weekly lead research tracker in Google Sheets.",
          "Prepared client update summaries from Trello and Slack notes.",
          "Documented recurring admin steps into a short SOP.",
        ],
      },
      {
        title: "Freelance profile placement",
        body: [
          "Put the strongest VA keywords in your headline or summary, then support them in selected projects. A marketplace profile, LinkedIn page, or proposal intro should make your service focus obvious.",
          "Avoid listing every possible VA task. A sharper profile for inbox cleanup and weekly reporting is often more credible than a generic profile claiming to do everything.",
        ],
      },
      {
        title: "Check for missing terms",
        body: [
          "Paste the client brief or VA job description into ApplyReadyCV. Review missing terms and decide which ones belong in the summary, skills, or experience sections.",
          "Do not add tools or tasks you cannot support. A client may ask about every claim during an interview or discovery call.",
        ],
      },
    ],
    cta: {
      label: "Check VA resume keywords",
      href: "/resume-keyword-checker",
      mode: "freelance",
    },
    relatedLinks: [
      {
        label: "Freelance CV Checker",
        href: "/freelance-cv-checker",
        description: "Review service positioning, portfolio proof, and client outcomes.",
      },
      {
        label: "Remote Resume Keywords",
        href: "/guides/remote-resume-keywords",
        description: "Add remote work terms with real evidence.",
      },
      {
        label: "Freelance CV Checklist",
        href: "/guides/freelance-cv-checklist",
        description: "Build a client-ready freelance CV.",
      },
    ],
    faq: [
      {
        question: "What are the best virtual assistant resume keywords?",
        answer:
          "The best keywords depend on the role, but common ones include inbox management, calendar coordination, CRM, reporting, lead research, documentation, and client communication.",
      },
      {
        question: "Should a VA resume include tools?",
        answer:
          "Yes, when you can use them. Tools such as Google Workspace, Notion, Trello, Asana, Slack, CRM systems, and spreadsheets help clients understand your workflow.",
      },
      {
        question: "Can I use this guide for freelance marketplaces?",
        answer:
          "Yes. The same keyword logic works for Upwork, LinkedIn, portfolio profiles, and direct client proposals.",
      },
    ],
  },
  {
    slug: "resume-keywords-for-customer-service-jobs",
    path: "/guides/resume-keywords-for-customer-service-jobs",
    title: "Resume Keywords for Customer Service Jobs",
    metadataTitle: "Resume Keywords for Customer Service Jobs | ApplyReadyCV",
    metaDescription:
      "Find customer service resume keywords for support channels, CRM, ticketing, escalation, QA, empathy, documentation, and measurable service outcomes.",
    seoKeywords: [
      "resume keywords for customer service jobs",
      "customer service resume keywords",
      "customer support resume keywords",
      "resume keyword checker",
      "BPO resume keywords",
      "resume checker Philippines",
    ],
    publishedAt: "2026-07-07",
    updatedAt: "2026-07-13",
    eyebrow: "Customer service keywords",
    intro:
      "Customer service resume keywords should make your support channels, tools, issue types, escalation habits, and service outcomes easy to find. They should also sound human, not stuffed.",
    summary: [
      "Use job-description language for channels, tools, workflows, and service standards.",
      "Soft skills such as empathy and communication are stronger when paired with examples.",
      "A customer service resume still needs readable sections and specific bullets.",
    ],
    sections: [
      {
        title: "Keyword groups to review",
        body: [
          "Start by separating channels, tools, workflows, and outcomes. This keeps your skills section organized and prevents a random keyword dump.",
          "Common terms include customer inquiries, phone support, chat support, email support, CRM, ticketing system, refunds, order tracking, escalation, documentation, QA, CSAT, and first response time.",
        ],
        bullets: [
          "Channels: phone, chat, email, social, in-person support",
          "Tools: CRM, Zendesk, Freshdesk, Salesforce, ticketing system",
          "Workflows: escalation, refunds, account updates, troubleshooting",
          "Outcomes: CSAT, QA score, response time, resolution time",
        ],
      },
      {
        title: "Turn soft skills into proof",
        body: [
          "Soft skills matter in service roles, but words like empathy, patience, and communication are stronger when a bullet shows what you did.",
          "Instead of saying 'excellent communicator,' show the communication channel, customer problem, action, and result. If you trained teammates or wrote help content, include that too.",
        ],
        bullets: [
          "Explained billing policy changes to customers by email and documented repeat questions for the team lead.",
          "Handled refund escalations and updated CRM notes for follow-up.",
          "Created canned response drafts for common order status questions.",
        ],
      },
      {
        title: "Entry-level customer service keywords",
        body: [
          "If you have limited support experience, use retail, volunteer, school, or part-time examples. Customer service proof can come from answering questions, handling records, coordinating events, or supporting classmates and staff.",
          "Avoid copying keywords that do not describe your experience. Transferable proof is better than inflated claims.",
        ],
      },
      {
        title: "Match each keyword to evidence",
        body: [
          "Before adding a term, identify where a recruiter can verify it in the resume. A channel belongs in an experience bullet, a tool needs a real workflow, and an outcome metric needs a period or scope you can explain.",
          "This evidence check is especially useful for broad phrases such as problem solving or communication. Replace the label with a short example whenever the job post treats that skill as important.",
        ],
        tables: [
          {
            title: "Customer service keyword evidence map",
            columns: ["Job-post term", "Useful proof", "Resume placement"],
            rows: [
              ["Chat support", "Inquiry type, platform, volume, or shift", "Experience bullet"],
              ["CRM", "Record updates, notes, follow-up, or case ownership", "Skills plus experience"],
              ["Escalation", "Issue threshold, handoff, documentation, or resolution", "Experience bullet"],
              ["Communication", "Email explanations, calls, training, or written updates", "Summary or experience"],
            ],
          },
        ],
      },
      {
        title: "Check with the job description",
        body: [
          "Paste the job post into ApplyReadyCV's resume keyword checker. Review missing terms, then add only the ones that reflect real tools, duties, or training.",
          "After keyword edits, read the resume as a recruiter would. It should still be concise and believable.",
        ],
      },
    ],
    cta: {
      label: "Find missing support keywords",
      href: "/resume-keyword-checker",
      mode: "general",
    },
    relatedLinks: [
      {
        label: "Resume Keyword Checker",
        href: "/resume-keyword-checker",
        description: "Compare a customer service resume with a job post.",
      },
      {
        label: "BPO Resume Keywords Philippines",
        href: "/guides/bpo-resume-keywords-philippines",
        description: "Use BPO-specific channel, CRM, and QA keywords.",
      },
      {
        label: "Resume Skills Section Guide",
        href: "/guides/resume-skills-section-guide",
        description: "Organize skills without creating a keyword dump.",
      },
    ],
    faq: [
      {
        question: "What customer service keywords should I use?",
        answer:
          "Use terms from the job post that match your real work, such as CRM, ticketing, chat support, email support, escalation, refunds, QA, CSAT, or documentation.",
      },
      {
        question: "Are empathy and communication good keywords?",
        answer:
          "They can be, but they are stronger when backed by examples of customer handling, written updates, training, or escalation work.",
      },
      {
        question: "Can retail experience support a customer service resume?",
        answer:
          "Yes. Retail can show customer handling, POS, product questions, issue resolution, teamwork, and shift reliability when described clearly.",
      },
    ],
  },
  {
    slug: "customer-service-resume-keywords-philippines",
    path: "/guides/customer-service-resume-keywords-philippines",
    title: "Customer Service Resume Keywords Philippines",
    metadataTitle: "Customer Service Resume Keywords Philippines | ApplyReadyCV",
    metaDescription:
      "Find customer service resume keywords for Philippine support, BPO, retail, chat, email, CRM, escalation, QA, and fresh graduate applications.",
    seoKeywords: [
      "customer service resume keywords Philippines",
      "customer service resume keywords",
      "customer support resume Philippines",
      "BPO customer service resume",
      "resume checker Philippines",
      "call center resume sample Philippines",
    ],
    publishedAt: "2026-07-09",
    updatedAt: "2026-07-09",
    eyebrow: "Philippines customer service keywords",
    intro:
      "Customer service resume keywords for Philippine applications should show channels, tools, issue handling, communication, and service outcomes. The best keywords are tied to proof from work, training, projects, or customer-facing experience.",
    summary: [
      "Support keywords should be grouped by channel, tool, workflow, and outcome.",
      "Soft skills such as empathy and communication need concrete examples.",
      "Philippine applicants can use BPO, retail, school, volunteer, and internship proof when it is accurate.",
    ],
    sections: [
      {
        title: "Map keywords to the support role",
        body: [
          "Start with the job post. Some customer service roles are BPO-heavy, some are retail or hospitality, and some are admin support roles with customer contact. The keywords should match the real role.",
          "Group terms into channels, tools, workflows, and outcomes so the resume stays readable.",
        ],
        tables: [
          {
            title: "Customer service keyword map",
            columns: ["Category", "Keyword examples", "Evidence to show"],
            rows: [
              [
                "Channels",
                "phone support, chat support, email support, front desk, retail support",
                "Customer volume, issue types, and communication channel.",
              ],
              [
                "Tools",
                "CRM, Zendesk, Freshdesk, Salesforce, POS, Excel",
                "How you recorded, tracked, or resolved customer issues.",
              ],
              [
                "Workflows",
                "refunds, order tracking, account updates, escalation, documentation",
                "Process steps, handoffs, or quality checks you handled.",
              ],
              [
                "Outcomes",
                "CSAT, QA score, response time, resolution time, repeat questions",
                "Numbers when available, or clear context when numbers are unavailable.",
              ],
            ],
          },
        ],
      },
      {
        title: "Turn soft skills into proof",
        body: [
          "Customer service resumes often overuse soft skills. Communication, empathy, patience, and problem solving are useful, but they need examples.",
          "A stronger bullet shows the customer issue, your action, the tool or channel, and the result or next step.",
        ],
        bullets: [
          "Explained billing updates by email and documented repeat questions for the team lead.",
          "Handled refund concerns at the counter and escalated policy exceptions to the supervisor.",
          "Updated CRM notes after each chat so the next agent could continue the case.",
          "Prepared a short FAQ from common customer questions during a store event.",
        ],
      },
      {
        title: "Fresh graduate and entry-level examples",
        body: [
          "Limited work history is not the same as no evidence. For entry-level support roles, use internships, volunteer work, school organizations, event support, retail part-time work, food service, or training.",
          "Keep the wording honest. If the experience was not a paid customer service role, name the context clearly and describe the transferable support behavior.",
        ],
        bullets: [
          "Answered participant questions for a campus event through Messenger and email.",
          "Tracked inventory questions and customer requests during a retail part-time role.",
          "Prepared customer-service training notes or mock call documentation.",
          "Used Excel or Google Sheets to organize requests, schedules, or reports.",
        ],
      },
      {
        title: "Check keywords before applying",
        body: [
          "Paste the customer service job post into the resume keyword checker and compare it with your resume. Missing keywords are review prompts, not instructions to add claims you cannot defend.",
          "After editing, read the resume as a recruiter would. It should still sound natural, specific, and believable.",
        ],
      },
    ],
    cta: {
      label: "Check customer service keywords",
      href: "/resume-keyword-checker",
      mode: "local",
    },
    relatedLinks: [
      {
        label: "Resume Keyword Checker",
        href: "/resume-keyword-checker",
        description: "Compare your resume with a customer service job post.",
      },
      {
        label: "BPO Resume Keywords Philippines",
        href: "/guides/bpo-resume-keywords-philippines",
        description: "Review BPO-specific voice, non-voice, CRM, and QA keywords.",
      },
      {
        label: "Call Center Resume Sample Philippines",
        href: "/guides/call-center-resume-sample-philippines",
        description: "See sample sections and bullet patterns for call center roles.",
      },
      {
        label: "Resume Checker Philippines",
        href: "/resume-checker-philippines",
        description: "Run a local job resume check before applying.",
      },
    ],
    faq: [
      {
        question: "What customer service keywords should Philippine applicants use?",
        answer:
          "Use role-specific terms from the job post, such as chat support, email support, CRM, escalation, refunds, order tracking, QA, documentation, and customer inquiries.",
      },
      {
        question: "Are empathy and communication good resume keywords?",
        answer:
          "They can be, but they are stronger when connected to real customer interactions, written updates, training, or escalation examples.",
      },
      {
        question: "Can retail work support a customer service resume?",
        answer:
          "Yes. Retail can show customer questions, POS, issue handling, shift reliability, teamwork, and product knowledge when described clearly.",
      },
    ],
  },
  {
    slug: "call-center-resume-sample-philippines",
    path: "/guides/call-center-resume-sample-philippines",
    title: "Call Center Resume Sample Philippines: Sections and Bullets",
    metadataTitle: "Call Center Resume Sample Philippines | ApplyReadyCV",
    metaDescription:
      "Use this call center resume sample for Philippine applicants to structure contact details, summary, skills, experience, BPO keywords, and fresh graduate proof.",
    seoKeywords: [
      "call center resume sample Philippines",
      "call center resume Philippines",
      "BPO resume sample Philippines",
      "call center resume keywords Philippines",
      "fresh graduate call center resume",
      "resume checker Philippines",
    ],
    publishedAt: "2026-07-09",
    updatedAt: "2026-07-09",
    eyebrow: "Call center resume sample",
    intro:
      "A good Philippine call center resume makes contact details, account fit, communication proof, tools, and support examples easy to scan. Use this sample structure as a model, not as copy for claims you cannot support.",
    summary: [
      "Call center resumes should show channel fit, communication proof, and support workflows.",
      "Voice and non-voice roles need different bullet emphasis.",
      "Fresh graduates can use training, projects, volunteer work, and customer-facing experience honestly.",
    ],
    sections: [
      {
        title: "Sample call center resume structure",
        body: [
          "Use a clean structure that works for recruiters and ATS-style parsing. The order can change depending on your experience, but the core sections should be easy to find.",
          "For Philippine local applications, keep contact details practical and avoid unnecessary private information unless an employer requests it.",
        ],
        tables: [
          {
            title: "Suggested section order",
            columns: ["Section", "What to include"],
            rows: [
              [
                "Contact",
                "Name, email, phone, city or preferred work location, relevant profile link.",
              ],
              [
                "Summary",
                "Target role, channel fit, strongest supported skill, and availability if relevant.",
              ],
              [
                "Skills",
                "Voice or non-voice support, CRM, ticketing, English communication, escalation, documentation.",
              ],
              [
                "Experience or projects",
                "Customer-facing work, internship, school org support, retail, volunteer, or BPO experience.",
              ],
              [
                "Education and training",
                "Degree, relevant coursework, communication training, certificates, or call center training.",
              ],
            ],
          },
        ],
      },
      {
        title: "Sample summary and skills wording",
        body: [
          "A summary should make the role direction clear without promising results. Keep it short, specific, and tied to evidence in the resume.",
          "Example: Entry-level customer support applicant with experience handling event inquiries by chat and email, preparing Excel trackers, and documenting follow-ups for a school organization.",
        ],
        bullets: [
          "Voice support: call handling, active listening, de-escalation, script adherence.",
          "Non-voice support: chat support, email support, ticketing, typing accuracy.",
          "Tools: CRM, Zendesk, Freshdesk, Excel, Google Workspace.",
          "Quality: QA, CSAT, documentation, escalation, response time.",
        ],
      },
      {
        title: "Weak vs stronger call center bullets",
        body: [
          "The sample bullets below show structure. Replace them with your real experience, tools, and results.",
          "A strong call center bullet usually includes channel, task, tool, customer issue, volume, quality, or escalation context.",
        ],
        tables: [
          {
            title: "Bullet rewrite examples",
            columns: ["Weak bullet", "Stronger bullet"],
            rows: [
              [
                "Handled customer concerns.",
                "Answered product and billing questions by chat, documented account notes, and escalated unresolved cases to the team lead.",
              ],
              [
                "Good communication skills.",
                "Prepared clear email replies for event participants and tracked follow-ups in Google Sheets.",
              ],
              [
                "Used CRM.",
                "Updated CRM records after each customer interaction so the next agent could continue the case.",
              ],
            ],
          },
        ],
      },
      {
        title: "Final check before sending",
        body: [
          "Paste your resume and the call center job post into ApplyReadyCV. Use the missing keyword list to review gaps, then add only terms you can honestly support.",
          "Remember that no checker can guarantee interviews, job offers, recruiter decisions, or ATS approval. The useful result is a clearer, more truthful resume.",
        ],
      },
    ],
    cta: {
      label: "Check call center resume",
      href: "/resume-checker-philippines",
      mode: "local",
    },
    relatedLinks: [
      {
        label: "Resume Checker Philippines",
        href: "/resume-checker-philippines",
        description: "Check local job and BPO resume readiness.",
      },
      {
        label: "BPO Resume Keywords Philippines",
        href: "/guides/bpo-resume-keywords-philippines",
        description: "Find voice, non-voice, CRM, escalation, and QA keywords.",
      },
      {
        label: "Customer Service Resume Keywords Philippines",
        href: "/guides/customer-service-resume-keywords-philippines",
        description: "Use customer service terms with real proof.",
      },
      {
        label: "Fresh Graduate CV Philippines",
        href: "/guides/fresh-graduate-cv-philippines",
        description: "Show entry-level evidence without inflating experience.",
      },
    ],
    faq: [
      {
        question: "Can fresh graduates use this call center resume sample?",
        answer:
          "Yes. Use the structure and examples, then replace the wording with your real training, projects, volunteer work, part-time jobs, or customer-facing experience.",
      },
      {
        question: "Should I write voice and non-voice keywords together?",
        answer:
          "Only when the target job asks for blended support or when your experience covers both. Otherwise match the account type in the posting.",
      },
      {
        question: "Can I copy the sample bullets exactly?",
        answer:
          "No. Use them as models for structure. Your resume should describe your real tools, tasks, training, and results.",
      },
    ],
  },
  {
    slug: "remote-cv-template-structure",
    path: "/guides/remote-cv-template-structure",
    title: "Remote CV Template and Structure",
    metadataTitle: "Remote CV Template and Structure | ApplyReadyCV",
    metaDescription:
      "Build a remote CV structure with summary, skills, tools, remote-ready bullets, projects, and a final checker review before applying.",
    seoKeywords: [
      "remote CV template",
      "remote CV structure",
      "remote job CV",
      "remote resume template",
      "remote CV checker",
      "remote resume keywords",
    ],
    publishedAt: "2026-07-07",
    updatedAt: "2026-07-13",
    eyebrow: "Remote CV structure",
    intro:
      "A remote CV template should make distributed work habits visible quickly: clear writing, tools, ownership, documentation, async updates, and measurable outcomes.",
    summary: [
      "Start with a focused remote-ready summary, not a generic objective.",
      "Organize tools and skills so remote reviewers can scan them quickly.",
      "Use bullets that prove how you work without constant in-person supervision.",
    ],
    sections: [
      {
        title: "Recommended remote CV order",
        body: [
          "Use a simple structure that works for both ATS parsing and human review. The order may change by experience level, but the important point is that remote signals are easy to find.",
          "For most applicants, start with contact details, a short summary, key skills and tools, work experience, projects, education, and certifications.",
        ],
        bullets: [
          "Contact details and professional links",
          "Remote-ready summary",
          "Skills and collaboration tools",
          "Experience bullets with async and ownership proof",
          "Projects, education, certifications, and portfolio links",
        ],
      },
      {
        title: "Remote-ready summary example",
        body: [
          "A remote summary should name the role direction and the strongest supported remote signals. Keep it short and avoid overclaiming.",
          "Example: 'Customer support specialist with chat and email support experience, Zendesk ticket documentation, weekly reporting, and async handoff habits for distributed teams.'",
        ],
      },
      {
        title: "Remote bullet examples",
        body: [
          "Remote bullets should show how work moved forward across tools, time zones, or written communication. A bullet can mention documentation, handoffs, status updates, project ownership, or self-managed delivery.",
          "Use exact tools only when you used them. A tool name without context is weaker than a tool name tied to a real workflow.",
        ],
        bullets: [
          "Documented support handoffs in Notion for a distributed support team.",
          "Coordinated Jira tickets and Slack updates for weekly release tasks.",
          "Prepared Loom walkthroughs and written QA notes for async review.",
        ],
      },
      {
        title: "Choose the order by experience level",
        body: [
          "A template is a starting order, not a fixed rule. Put the strongest proof closest to the top. An experienced applicant will usually lead with recent work, while a career changer may need projects or relevant tools before older unrelated roles.",
          "Remote readiness should appear in context instead of in a separate list of buzzwords. Show how you documented, coordinated, handed off, or completed work independently in the section where that experience happened.",
        ],
        tables: [
          {
            title: "Remote CV section order by applicant type",
            columns: ["Applicant", "Lead sections", "Evidence to emphasize"],
            rows: [
              ["Experienced remote worker", "Summary, skills, recent experience", "Distributed teams, outcomes, ownership"],
              ["Hybrid or office applicant", "Summary, skills, experience", "Written updates, digital tools, independent delivery"],
              ["Career changer", "Summary, transferable skills, projects", "Relevant workflows and role-specific proof"],
              ["Fresh graduate", "Summary, education, projects, tools", "Group projects, documentation, deadlines"],
            ],
          },
        ],
      },
      {
        title: "Final remote CV check",
        body: [
          "Run the remote CV checker after drafting. Look for missing remote keywords, weak ownership signals, vague tool lists, or bullets that do not show distributed collaboration.",
          "A remote CV should still be truthful and concise. Do not add remote terms if you cannot support them in an interview.",
        ],
      },
    ],
    cta: {
      label: "Check remote CV structure",
      href: "/remote-cv-checker",
      mode: "remote",
    },
    relatedLinks: [
      {
        label: "Remote CV Checker",
        href: "/remote-cv-checker",
        description: "Review async communication, tools, ownership, and remote fit.",
      },
      {
        label: "Remote Resume Keywords",
        href: "/guides/remote-resume-keywords",
        description: "Choose remote terms and place them naturally.",
      },
      {
        label: "ATS Resume Formatting Tips",
        href: "/guides/ats-resume-formatting-tips",
        description: "Keep the remote CV easy to parse and scan.",
      },
    ],
    faq: [
      {
        question: "Should remote tools be in the skills section?",
        answer:
          "Yes, when they are relevant, but the experience section should also show how you used those tools to coordinate work or deliver results.",
      },
      {
        question: "Do I need previous remote jobs to apply remotely?",
        answer:
          "Not always. You can show transferable evidence such as documentation, async updates, self-management, client communication, or distributed projects.",
      },
      {
        question: "Should I use a special remote resume design?",
        answer:
          "No special design is required. Clear sections, readable bullets, and proof of remote-ready habits matter more.",
      },
    ],
  },
  {
    slug: "freelance-cv-examples",
    path: "/guides/freelance-cv-examples",
    title: "Freelance CV Examples for Client-Ready Profiles",
    metadataTitle: "Freelance CV Examples | ApplyReadyCV",
    metaDescription:
      "Use freelance CV examples for service positioning, project proof, portfolio links, client outcomes, and proposal-ready profile copy.",
    seoKeywords: [
      "freelance CV examples",
      "freelancer CV examples",
      "freelance resume examples",
      "freelance CV checker",
      "freelance profile examples",
      "client-ready CV",
    ],
    publishedAt: "2026-07-07",
    updatedAt: "2026-07-13",
    eyebrow: "Freelance CV examples",
    intro:
      "A freelance CV should help a client understand what you do, what proof you have, and what result or deliverable they can expect. These examples show how to make that evidence clearer.",
    summary: [
      "Freelance CVs should lead with services and client outcomes.",
      "Selected projects are often more persuasive than a long employment timeline.",
      "A client-ready CV still needs truthful, specific, easy-to-scan evidence.",
    ],
    sections: [
      {
        title: "Example 1: virtual assistant",
        body: [
          "Weak summary: 'Hardworking virtual assistant who can do many tasks.' Stronger summary: 'Virtual assistant focused on inbox cleanup, calendar coordination, lead research, and weekly client reporting for small teams.'",
          "The stronger version tells a client what can be delegated. It also sets up the skills and project sections to prove those services.",
        ],
        bullets: [
          "Organized a client inbox with labels, response templates, and weekly follow-up reminders.",
          "Built a lead research tracker in Google Sheets and updated CRM records after each outreach batch.",
        ],
      },
      {
        title: "Example 2: freelance designer",
        body: [
          "A designer's freelance CV should not only list tools. It should show project type, deliverable, audience, and outcome where possible.",
          "Example bullet: 'Designed a five-page service website in Figma, prepared desktop and mobile layouts, and handed off annotated assets to the developer.'",
        ],
      },
      {
        title: "Example 3: freelance writer or marketer",
        body: [
          "For writing and marketing work, show the asset type, audience, goal, and published or shipped output. Do not invent performance metrics if you do not have them.",
          "Example bullet: 'Wrote four SEO service pages for a local clinic, organized headings around patient questions, and prepared meta descriptions for each page.'",
        ],
      },
      {
        title: "Build a client-ready project entry",
        body: [
          "A useful project entry answers four questions: what the client needed, what you delivered, which tools or process you used, and what changed. If the client did not provide a performance metric, use honest scope such as page count, turnaround, deliverable type, audience, or handoff quality.",
          "Protect confidential information. You can describe an industry and project type without naming the client, revealing internal data, or inventing a public result.",
        ],
        tables: [
          {
            title: "Freelance evidence pattern",
            columns: ["Part", "Question", "Example detail"],
            rows: [
              ["Need", "What problem was assigned?", "Disorganized lead records"],
              ["Deliverable", "What did you produce?", "Cleaned and categorized tracker"],
              ["Method", "How did you do it?", "Google Sheets validation and duplicate review"],
              ["Outcome", "What became easier?", "Sales team could filter follow-up status"],
            ],
          },
        ],
      },
      {
        title: "Check the profile before pitching",
        body: [
          "Paste your freelance CV or profile into ApplyReadyCV's freelance mode. Review whether the service focus, portfolio proof, project examples, tools, and client outcomes are visible.",
          "Then edit for the specific client brief. A strong freelance CV is reusable, but it should still match the opportunity.",
        ],
      },
    ],
    cta: {
      label: "Check freelance CV",
      href: "/freelance-cv-checker",
      mode: "freelance",
    },
    relatedLinks: [
      {
        label: "Freelance CV Checker",
        href: "/freelance-cv-checker",
        description: "Review project proof, service focus, and client outcomes.",
      },
      {
        label: "Freelance CV Checklist",
        href: "/guides/freelance-cv-checklist",
        description: "Use a step-by-step profile checklist.",
      },
      {
        label: "Freelance CV vs Traditional Resume",
        href: "/guides/freelance-cv-vs-traditional-resume",
        description: "Learn what to change for client-facing applications.",
      },
    ],
    faq: [
      {
        question: "Should a freelance CV include all work history?",
        answer:
          "Usually no. Include enough background for credibility, but emphasize selected projects, services, portfolio proof, and client outcomes.",
      },
      {
        question: "What if I do not have client results?",
        answer:
          "Use truthful context such as deliverables, tools, turnaround time, audience, project scope, or process improvements.",
      },
      {
        question: "Can I use these examples as copy?",
        answer:
          "Use them as structure, not as claims. Your CV should describe your real services, tools, projects, and outcomes.",
      },
    ],
  },
  {
    slug: "fresh-graduate-cv-checker-guide",
    path: "/guides/fresh-graduate-cv-checker-guide",
    title: "Fresh Graduate CV Checker Guide",
    metadataTitle: "Fresh Graduate CV Checker Guide | ApplyReadyCV",
    metaDescription:
      "Check a fresh graduate CV with honest evidence from school projects, internships, volunteer work, certifications, tools, and entry-level keywords.",
    seoKeywords: [
      "fresh graduate CV checker",
      "fresh graduate CV Philippines",
      "entry level CV checker",
      "no experience CV",
      "resume checker Philippines",
      "CV checker Philippines",
    ],
    publishedAt: "2026-07-07",
    updatedAt: "2026-07-07",
    eyebrow: "Fresh graduate CV",
    intro:
      "A fresh graduate CV can be strong without pretending to have full-time experience. The key is to organize school, internship, volunteer, project, certification, and tool evidence around the role you want.",
    summary: [
      "Fresh graduate CVs need direction, evidence, and clean structure.",
      "Projects, internships, training, and volunteer work can support entry-level keywords.",
      "ApplyReadyCV can help check completeness, local fit, and missing terms before applying.",
    ],
    sections: [
      {
        title: "What a fresh graduate CV should include",
        body: [
          "Start with contact details, a focused role direction, education, relevant projects, internships, skills, certifications, volunteer work, and part-time jobs if they support the target role.",
          "Do not apologize for limited experience. Make your best evidence easy to find and connect it to the job post.",
        ],
        bullets: [
          "Target role or short summary",
          "Education, thesis, capstone, or project work",
          "Internships, volunteer work, student leadership, part-time jobs",
          "Tools, certifications, training, and relevant coursework",
        ],
      },
      {
        title: "Entry-level bullet examples",
        body: [
          "A weak bullet says, 'Helped with project.' A stronger bullet says, 'Prepared survey results in Google Sheets and presented findings to a five-person project group.'",
          "Use action, tool, context, and outcome when possible. If numbers are not available, add audience, frequency, deliverable, or tool context.",
        ],
      },
      {
        title: "Fresh graduate keywords",
        body: [
          "Use job-posting terms only when they match real evidence. For BPO, customer service, admin, retail, IT support, and marketing roles, transferable keywords often come from projects and internships.",
          "Examples include customer service, data entry, Excel, Google Workspace, documentation, research, reports, chat support training, inventory, POS, troubleshooting, or social media content.",
        ],
      },
      {
        title: "Run a final checker review",
        body: [
          "Use local mode for Philippine local jobs or general mode for broader applications. Paste the job post to compare keywords, then review missing sections and weak bullets.",
          "The checker cannot guarantee interviews, but it can help you catch avoidable gaps before applying.",
        ],
      },
    ],
    cta: {
      label: "Check fresh graduate CV",
      href: "/cv-checker-philippines",
      mode: "local",
    },
    relatedLinks: [
      {
        label: "CV Checker Philippines",
        href: "/cv-checker-philippines",
        description: "Review local CV details and fresh graduate proof.",
      },
      {
        label: "No-Experience CV Guide",
        href: "/guides/no-experience-cv-guide",
        description: "Find evidence when formal work history is limited.",
      },
      {
        label: "Resume Summary Examples",
        href: "/guides/resume-summary-examples",
        description: "Write a focused opening for entry-level applications.",
      },
    ],
    faq: [
      {
        question: "What should a fresh graduate put on a CV?",
        answer:
          "Include education, projects, internships, certifications, tools, volunteer work, student leadership, and part-time jobs that support the target role.",
      },
      {
        question: "Should fresh graduates include a summary?",
        answer:
          "Yes, if it clarifies the target role and strongest evidence. Keep it short and specific.",
      },
      {
        question: "Can ApplyReadyCV guarantee a first job?",
        answer:
          "No. It can help improve common CV issues, but hiring depends on employer needs, competition, timing, and other factors.",
      },
    ],
  },
  {
    slug: "fresh-graduate-cv-philippines",
    path: "/guides/fresh-graduate-cv-philippines",
    title: "Fresh Graduate CV Philippines: What to Include Before Applying",
    metadataTitle: "Fresh Graduate CV Philippines | ApplyReadyCV",
    metaDescription:
      "Build a fresh graduate CV for Philippine job applications with education, internships, projects, certifications, tools, BPO keywords, and local job proof.",
    seoKeywords: [
      "fresh graduate CV Philippines",
      "fresh graduate resume Philippines",
      "CV checker Philippines",
      "entry level CV Philippines",
      "fresh graduate BPO resume",
      "resume checker Philippines",
    ],
    publishedAt: "2026-07-09",
    updatedAt: "2026-07-09",
    eyebrow: "Philippines fresh graduate CV",
    intro:
      "A fresh graduate CV for Philippine applications should make your direction, education, projects, internships, certifications, tools, and transferable proof easy to scan. Limited work history is normal. The goal is organized evidence.",
    summary: [
      "Fresh graduate CVs should lead with role direction and the best available proof.",
      "Projects, internships, volunteer work, student leadership, and training can support entry-level keywords.",
      "For BPO, admin, support, and local roles, practical contact and availability details can matter.",
    ],
    sections: [
      {
        title: "Fresh graduate CV structure for Philippine applications",
        body: [
          "Use a simple structure that helps recruiters quickly understand your target role and available evidence. If you have little work history, move projects, internships, training, and certifications higher.",
          "Avoid adding unnecessary private details. A city or preferred work location is usually enough unless the employer asks for a full address.",
        ],
        tables: [
          {
            title: "Suggested section order",
            columns: ["Section", "What to include"],
            rows: [
              [
                "Contact",
                "Email, phone, city or preferred work location, relevant LinkedIn or portfolio link.",
              ],
              [
                "Summary",
                "Target role plus two or three supported strengths.",
              ],
              [
                "Education",
                "Degree, school, graduation year, honors if useful, relevant coursework.",
              ],
              [
                "Projects or internships",
                "Capstone, thesis, internship tasks, tools used, deliverables, audience.",
              ],
              [
                "Skills and certifications",
                "Excel, Google Workspace, CRM training, language skills, certificates, role-specific tools.",
              ],
            ],
          },
        ],
      },
      {
        title: "How to turn school proof into CV bullets",
        body: [
          "A fresh graduate bullet should not just say you participated. Explain the action, tool, context, and deliverable. If numbers are available, use them. If not, use audience, frequency, or output.",
          "Do not inflate school or volunteer work into formal employment. Clear context is more trustworthy.",
        ],
        bullets: [
          "Prepared survey results in Google Sheets and presented findings to a five-person project group.",
          "Coordinated event registration messages and answered participant questions through email and Messenger.",
          "Created a capstone project summary with user requirements, screenshots, and testing notes.",
          "Completed customer service training with mock calls, escalation notes, and feedback review.",
        ],
      },
      {
        title: "Role-specific keywords for fresh graduates",
        body: [
          "Use keywords that match the role and your real proof. A fresh graduate applying to BPO should not use the same keywords as a fresh graduate applying to accounting, admin, or software support.",
          "Paste the job description into ApplyReadyCV, then decide which missing terms are accurate enough to add.",
        ],
        tables: [
          {
            title: "Entry-level keyword examples",
            columns: ["Role target", "Keyword examples", "Proof source"],
            rows: [
              [
                "BPO or customer support",
                "chat support, email support, customer inquiries, English communication, CRM training",
                "Training, school org support, retail, volunteer, part-time work.",
              ],
              [
                "Admin assistant",
                "data entry, scheduling, records, Excel reports, document control",
                "Internship, school office support, organization work, projects.",
              ],
              [
                "Virtual assistant",
                "calendar coordination, inbox management, lead research, reporting, Google Workspace",
                "Freelance projects, student org work, volunteer admin tasks.",
              ],
              [
                "IT support",
                "troubleshooting, help desk, ticketing, hardware setup, documentation",
                "Capstone, lab work, internship, certifications, volunteer support.",
              ],
            ],
          },
        ],
      },
      {
        title: "Run a final Philippines CV check",
        body: [
          "Use the CV checker Philippines page or local mode when the role is local, BPO, admin, support, retail, healthcare, or office-based. Add the job post for better keyword matching.",
          "The checker can surface missing sections, weak bullets, and keyword gaps, but it cannot guarantee interviews, job offers, recruiter decisions, or ATS approval.",
        ],
      },
    ],
    cta: {
      label: "Check fresh graduate CV",
      href: "/cv-checker-philippines",
      mode: "local",
    },
    relatedLinks: [
      {
        label: "CV Checker Philippines",
        href: "/cv-checker-philippines",
        description: "Review local CV details and fresh graduate proof.",
      },
      {
        label: "No-Experience CV Guide",
        href: "/guides/no-experience-cv-guide",
        description: "Find evidence when formal work history is limited.",
      },
      {
        label: "Resume Summary Examples",
        href: "/guides/resume-summary-examples",
        description: "Write a focused opening for entry-level applications.",
      },
      {
        label: "Call Center Resume Sample Philippines",
        href: "/guides/call-center-resume-sample-philippines",
        description: "Use a sample structure for entry-level call center roles.",
      },
    ],
    faq: [
      {
        question: "What should a fresh graduate CV include in the Philippines?",
        answer:
          "Include contact details, target role, education, projects, internships, certifications, tools, volunteer work, student leadership, and part-time jobs that support the role.",
      },
      {
        question: "Should I include my full address?",
        answer:
          "Usually a city, province, or preferred work location is enough unless the employer specifically asks for a full address.",
      },
      {
        question: "Can projects replace work experience?",
        answer:
          "Projects do not replace employment, but they can show tools, responsibilities, problem solving, communication, and deliverables for entry-level roles.",
      },
    ],
  },
  {
    slug: "how-to-tailor-resume-to-job-description",
    path: "/guides/how-to-tailor-resume-to-job-description",
    title: "How to Tailor a Resume to a Job Description",
    metadataTitle: "How to Tailor a Resume to a Job Description | ApplyReadyCV",
    metaDescription:
      "Tailor a resume to a job description by mapping requirements, choosing truthful keywords, rewriting bullets, and checking the final resume before applying.",
    seoKeywords: [
      "how to tailor a resume to a job description",
      "tailor resume to job description",
      "resume keyword checker",
      "job description keyword match",
      "resume checker",
      "ATS resume checker",
    ],
    publishedAt: "2026-07-07",
    updatedAt: "2026-07-13",
    eyebrow: "Resume tailoring",
    intro:
      "Tailoring a resume does not mean rewriting your background from scratch or copying the job post. It means making your truthful, relevant evidence easier to find for that specific role.",
    summary: [
      "Start by identifying must-have skills, tools, responsibilities, and qualifications.",
      "Add keywords only where they match real experience, training, projects, or education.",
      "Use ApplyReadyCV to compare your resume with the job description before applying.",
    ],
    sections: [
      {
        title: "Map the job description",
        body: [
          "Read the posting and separate requirements into hard skills, tools, responsibilities, soft skills, credentials, and nice-to-have details.",
          "Highlight repeated or specific terms. A tool, certification, or workflow named more than once is usually worth reviewing in your resume.",
        ],
        bullets: [
          "Hard skills and tools",
          "Responsibilities and workflows",
          "Required qualifications or certifications",
          "Soft skills that need proof",
        ],
      },
      {
        title: "Match only what is true",
        body: [
          "If the posting asks for Excel reporting and you have prepared Excel reports, that term belongs in the resume. If the posting asks for Salesforce and you have never used it, do not add it.",
          "A truthful near match can still be useful. For example, if you used Zendesk and the job asks for ticketing systems, mention Zendesk and ticketing context.",
        ],
      },
      {
        title: "Rewrite bullets around evidence",
        body: [
          "The best tailoring happens inside experience bullets. A keyword in a bullet should show action, context, and result.",
          "Weak: 'Responsible for reports.' Stronger: 'Prepared weekly Excel reports from customer ticket data and shared summary notes with the support lead.'",
        ],
      },
      {
        title: "Prioritize edits instead of rewriting everything",
        body: [
          "Start with must-have requirements that you can prove, then review repeated responsibilities and named tools. Nice-to-have phrases should come later. This order keeps the tailoring process focused and reduces the temptation to add unsupported keywords.",
          "Keep a master resume with complete evidence and save a separate tailored copy for each important application. That makes it easier to compare changes, remove irrelevant details, and preserve accurate dates and job history.",
        ],
        tables: [
          {
            title: "Resume tailoring priority",
            columns: ["Priority", "Job-description signal", "Resume action"],
            rows: [
              ["1", "Required skill or credential", "Show matching proof near the top"],
              ["2", "Repeated responsibility", "Rewrite the most relevant experience bullet"],
              ["3", "Named tool or workflow", "Add it only where actual use is clear"],
              ["4", "Nice-to-have preference", "Include only if it improves relevance"],
            ],
          },
        ],
      },
      {
        title: "Check the tailored version",
        body: [
          "Paste the resume and job description into ApplyReadyCV. Review matched and missing terms, then decide which edits are accurate and useful.",
          "The final resume should still sound natural to a human reviewer. Remove repeated keywords or claims you cannot support.",
        ],
      },
    ],
    cta: {
      label: "Compare resume to job post",
      href: "/resume-keyword-checker",
      mode: "general",
    },
    relatedLinks: [
      {
        label: "Resume Keyword Checker",
        href: "/resume-keyword-checker",
        description: "Find matched and missing terms from a real job post.",
      },
      {
        label: "Resume Keywords Guide",
        href: "/guides/resume-keywords-guide",
        description: "Learn where role keywords belong.",
      },
      {
        label: "ATS Resume Checker",
        href: "/ats-resume-checker",
        description: "Check readability and formatting before applying.",
      },
    ],
    faq: [
      {
        question: "Should I tailor my resume for every job?",
        answer:
          "For important applications, yes. You do not need to rewrite everything, but you should align keywords, summary, skills, and bullets with the role.",
      },
      {
        question: "Is copying the job description a good shortcut?",
        answer:
          "No. Copying can make the resume sound unnatural and unsupported. Use job language only where it matches real evidence.",
      },
      {
        question: "How many keywords should I add?",
        answer:
          "There is no fixed number. Add the high-value terms that accurately describe your skills, tools, experience, education, or projects.",
      },
    ],
  },
  {
    slug: "how-to-check-if-resume-is-ats-friendly",
    path: "/guides/how-to-check-if-resume-is-ats-friendly",
    title: "How to Check if Your Resume Is ATS Friendly",
    metadataTitle: "How to Check if Your Resume Is ATS Friendly | ApplyReadyCV",
    metaDescription:
      "Check if a resume is ATS friendly by reviewing text extraction, headings, formatting, keywords, file type, and common ATS readability issues.",
    seoKeywords: [
      "how to check if resume is ATS friendly",
      "ATS friendly resume",
      "ATS resume checker",
      "ATS score checker",
      "resume formatting checker",
      "ATS resume formatting tips",
    ],
    publishedAt: "2026-07-07",
    updatedAt: "2026-07-13",
    eyebrow: "ATS friendly resume",
    intro:
      "An ATS-friendly resume is one that remains readable when software extracts the text and still gives human reviewers clear evidence. It is not a guaranteed pass through every employer system.",
    summary: [
      "Check whether the text extracts cleanly and sections are easy to identify.",
      "Use standard headings, readable bullets, and supported role keywords.",
      "A clean ATS check does not replace human review or employer-specific requirements.",
    ],
    sections: [
      {
        title: "Step 1: inspect extracted text",
        body: [
          "Copy the resume text into a plain text editor or paste it into ApplyReadyCV. If important information disappears, appears out of order, or looks scrambled, the file may create parsing friction.",
          "Pay attention to contact details, headings, job titles, dates, skills, and education. Those details should still make sense without the original design.",
        ],
      },
      {
        title: "Step 2: review formatting risks",
        body: [
          "Complex columns, images, text boxes, icons used as labels, hidden headers, and unusual symbols can make parsing less reliable. Some designs work fine, but the safest version keeps important details as normal text.",
          "Use standard headings such as Experience, Skills, Education, Projects, and Certifications.",
        ],
        bullets: [
          "Clear section headings",
          "Consistent dates and job titles",
          "Simple bullets",
          "Readable file export",
        ],
      },
      {
        title: "Step 3: compare keywords with the job post",
        body: [
          "ATS-friendly does not only mean simple formatting. The resume should also show relevant job-description language where it truthfully matches your background.",
          "Use keywords in the summary, skills, and experience bullets, but avoid stuffing or unsupported claims.",
        ],
      },
      {
        title: "Step 4: test the exported file",
        body: [
          "The editable document and the uploaded file are not always identical. Export the final PDF or DOCX, reopen that exact file, and check whether headings, dates, bullets, and links still appear correctly. If the employer specifies a format, follow that instruction first.",
          "A plain-text copy is a useful diagnostic, but it is not a simulation of every ATS. The goal is to catch obvious extraction problems before submission and then make sure the same resume still reads well to a person.",
        ],
        tables: [
          {
            title: "Final ATS readability check",
            columns: ["Check", "Pass signal", "Fix if it fails"],
            rows: [
              ["Contact details", "Name, email, and phone extract in order", "Move important text out of headers or graphics"],
              ["Section headings", "Experience, Skills, and Education are recognizable", "Use standard text headings"],
              ["Dates and titles", "Each role stays paired with the correct employer", "Simplify columns and alignment"],
              ["Keywords", "Relevant terms appear inside truthful context", "Rewrite evidence instead of repeating terms"],
            ],
          },
        ],
      },
      {
        title: "Step 5: run an ATS check",
        body: [
          "Use ApplyReadyCV's ATS checker or ATS score checker to review common readability, keyword, clarity, and completeness signals. The report gives editing guidance, not a promise.",
          "After editing, run another check and review the resume as a human recruiter would.",
        ],
      },
    ],
    cta: {
      label: "Check ATS friendliness",
      href: "/ats-score-checker",
      mode: "general",
    },
    relatedLinks: [
      {
        label: "ATS Score Checker",
        href: "/ats-score-checker",
        description: "Review ATS score guidance and formatting risks.",
      },
      {
        label: "ATS Resume Formatting Tips",
        href: "/guides/ats-resume-formatting-tips",
        description: "Reduce common parsing problems.",
      },
      {
        label: "ATS vs Human Resume Review",
        href: "/guides/ats-vs-human-resume-review",
        description: "Understand the difference between software and human review.",
      },
    ],
    faq: [
      {
        question: "Can I know for sure if my resume will pass an ATS?",
        answer:
          "No. You can reduce common risks, but employers use different systems and settings.",
      },
      {
        question: "Is PDF or DOCX better for ATS?",
        answer:
          "Follow the employer's instructions. If either is accepted, test whether the text extracts cleanly from your chosen file.",
      },
      {
        question: "Does an ATS-friendly resume need to be plain?",
        answer:
          "Not always. The important information should remain readable, extractable, and easy for humans to scan.",
      },
    ],
    sources: [
      {
        label: "What is an Applicant Tracking System?",
        publisher: "Workday",
        href: "https://www.workday.com/en-us/topics/hr/applicant-tracking-system.html",
      },
      {
        label: "Resume Formatting and Common Errors",
        publisher: "Yale Office of Career Strategy",
        href: "https://ocs.yale.edu/resources/resume-formatting/",
      },
    ],
  },
  {
    slug: "free-resume-checker-no-email-no-sign-up",
    path: "/guides/free-resume-checker-no-email-no-sign-up",
    title: "Free Resume Checker With No Email or Sign-Up",
    metadataTitle: "Free Resume Checker With No Email or Sign-Up | ApplyReadyCV",
    metaDescription:
      "Use a free resume checker with no email or sign-up, understand privacy tradeoffs, and review resume feedback without a registration wall.",
    seoKeywords: [
      "free resume checker no email",
      "free resume checker no sign up",
      "resume checker no sign up",
      "resume checker no account",
      "private resume checker",
      "resume checker no email",
    ],
    publishedAt: "2026-07-07",
    updatedAt: "2026-07-07",
    eyebrow: "No sign-up resume review",
    intro:
      "A no-sign-up resume checker should give useful feedback without forcing account creation, email capture, or a saved resume workspace. That matters because resume text can be sensitive.",
    summary: [
      "ApplyReadyCV shows checker feedback without requiring an account or email.",
      "Resume text is checked in the browser session and is not stored in a resume database.",
      "No-sign-up feedback is still guidance, not a guarantee of hiring outcomes.",
    ],
    sections: [
      {
        title: "What no sign-up means here",
        body: [
          "ApplyReadyCV does not require a login or email field to run the checker. You can paste resume text, add a job description, and review the report in the current browser session.",
          "Because there is no account, the tool also does not provide saved resume history. Keep your own copy of edits outside the checker.",
        ],
      },
      {
        title: "What the checker reviews",
        body: [
          "The no-sign-up checker still reviews the same practical categories: ATS readability, keyword match, achievements, completeness, mode fit, strengths, warnings, and top fixes.",
          "For best results, paste the job description too. That makes missing keyword feedback more relevant.",
        ],
        bullets: [
          "ATS readability and section structure",
          "Matched and missing job-description keywords",
          "Action verbs, measurable details, and generic wording",
          "Remote, freelance, or local application signals",
        ],
      },
      {
        title: "Privacy tradeoffs to understand",
        body: [
          "No sign-up reduces friction and avoids account-linked resume history. Standard web hosting and privacy-friendly analytics may still measure page visits and basic interactions.",
          "Do not paste private details you are uncomfortable handling online. You can remove addresses, phone numbers, or names if they are not needed for your self-review.",
        ],
      },
      {
        title: "Run a careful review",
        body: [
          "Use the checker output as an edit list. Add keywords only when they are true, improve vague bullets with evidence, and keep the final resume readable for people.",
          "No resume checker can guarantee interviews, job offers, or ATS approval.",
        ],
      },
    ],
    cta: {
      label: "Check resume without sign-up",
      href: "/free-resume-checker",
      mode: "general",
    },
    relatedLinks: [
      {
        label: "Resume Checker No Sign-Up",
        href: "/free-resume-checker",
        description: "Use the no-account resume checker page.",
      },
      {
        label: "ATS Resume Checker No Sign-Up",
        href: "/ats-resume-checker-no-sign-up",
        description: "Review ATS readability without a registration wall.",
      },
      {
        label: "Privacy",
        href: "/privacy",
        description: "Read how ApplyReadyCV handles resume text and analytics.",
      },
    ],
    faq: [
      {
        question: "Do I need an email to use ApplyReadyCV?",
        answer:
          "No. The current checker does not require email capture to show the report.",
      },
      {
        question: "Does no sign-up mean my resume is saved?",
        answer:
          "No. There is no account-linked resume history or resume database.",
      },
      {
        question: "Can a no-sign-up checker be as useful as a paid review?",
        answer:
          "It can help with common readability, keyword, and completeness issues, but it is not a substitute for professional judgment or employer-specific advice.",
      },
    ],
  },
  {
    slug: "resume-accomplishment-examples",
    path: "/guides/resume-accomplishment-examples",
    title: "Resume Accomplishment Examples: Turn Duties Into Results",
    metadataTitle: "Resume Accomplishment Examples | ApplyReadyCV",
    metaDescription:
      "See resume accomplishment examples for support, admin, sales, VA, operations, and entry-level roles, with a formula for truthful result bullets.",
    seoKeywords: [
      "resume accomplishment examples",
      "resume achievement examples",
      "resume bullet examples",
      "achievement bullet resume",
      "turn duties into accomplishments",
      "resume measurable achievements",
    ],
    publishedAt: "2026-07-13",
    updatedAt: "2026-07-13",
    eyebrow: "Achievement bullets",
    intro:
      "Strong resume bullets do more than list tasks. They show what you handled, how you worked, and what changed because of your contribution without inventing numbers or overstating your role.",
    summary: [
      "A duty says what you were assigned. An accomplishment shows useful proof from that duty.",
      "The safest formula is action, scope, result, and context, using numbers only when they are true.",
      "If you do not have exact metrics, you can still show frequency, scale, quality, speed, complexity, or ownership.",
    ],
    image: {
      src: "/guide-images/resume-accomplishment-examples.webp",
      alt: "Resume page turning into evidence cards with charts and result icons",
      caption:
        "Use each duty as raw material, then add scope, evidence, and context so the bullet is useful to a recruiter.",
      width: 1200,
      height: 630,
    },
    sections: [
      {
        title: "Start with the difference between duty and accomplishment",
        body: [
          "A duty-only bullet usually sounds like a job description: answered calls, managed calendars, prepared reports, helped customers, or supported projects. That information is not wrong, but it gives the reader very little proof of how you performed.",
          "An accomplishment bullet keeps the task but adds useful evidence. The evidence might be volume, speed, accuracy, collaboration, customer impact, revenue support, reduced errors, a cleaner process, or a clearer handoff. The goal is not to sound dramatic. The goal is to make your contribution easier to understand.",
        ],
        bullets: [
          "Duty: what the job required",
          "Scope: how much, how often, or for whom",
          "Result: what improved, finished, shipped, or became easier",
          "Context: why the work mattered to the team, customer, client, or operation",
        ],
      },
      {
        title: "Use a truthful bullet formula",
        body: [
          "A practical formula is: action verb plus work handled plus result or evidence plus context. You can change the order, but each strong bullet should answer at least two questions: what did you do, and why should the reader care?",
          "Do not add numbers just because examples use numbers. If you do not know a percentage or dollar amount, use an honest substitute such as weekly volume, team size, response time, number of tools, type of customer, deadline, or project scope.",
        ],
        bullets: [
          "Use a specific action verb such as resolved, coordinated, built, reviewed, trained, scheduled, reconciled, improved, documented, or launched.",
          "Name the work plainly so the reader can connect it to the job description.",
          "Add evidence that you can defend in an interview.",
          "Keep the bullet focused on your contribution, not the whole team's result unless your role is clear.",
        ],
      },
      {
        title: "Before-and-after accomplishment examples",
        body: [
          "The examples below are not templates to copy word for word. Use them to see how ordinary responsibilities can become stronger when you add truthful detail.",
          "If a result belongs to a team, make that clear. If you supported a project rather than led it, use supported, coordinated, tracked, prepared, or maintained instead of led.",
        ],
        tables: [
          {
            title: "Duty-only bullets rewritten as accomplishments",
            columns: ["Role", "Duty-only bullet", "Stronger accomplishment bullet"],
            rows: [
              [
                "Customer service",
                "Answered customer emails and chats.",
                "Resolved 35-45 customer emails and chats per shift, documenting recurring billing questions so the team could update canned responses.",
              ],
              [
                "Administrative assistant",
                "Managed calendars and meetings.",
                "Coordinated calendars for 4 managers, reducing last-minute conflicts by confirming agendas, attendees, and room details before each meeting.",
              ],
              [
                "Virtual assistant",
                "Helped with inbox and scheduling.",
                "Organized a shared inbox and weekly calendar for a remote client, flagging urgent requests and keeping follow-ups visible across three time zones.",
              ],
              [
                "Sales associate",
                "Assisted customers on the sales floor.",
                "Guided customers through product options during peak weekend shifts, using product knowledge to support repeat purchases and lower returns.",
              ],
              [
                "Operations coordinator",
                "Prepared reports for the team.",
                "Built a weekly operations tracker from order, shipping, and inventory notes, helping the team spot late handoffs before customer deadlines.",
              ],
              [
                "Entry-level applicant",
                "Worked on a school project.",
                "Presented a 12-page market research project with a 4-person team, summarizing survey findings and recommendations for a campus business case.",
              ],
            ],
          },
        ],
      },
      {
        title: "When you do not have exact numbers",
        body: [
          "Many job seekers avoid accomplishment bullets because they do not have official metrics. That is common. You can still be specific without guessing or fabricating.",
          "Look for evidence you already know: how often you did the work, how many people used it, what tools were involved, what deadline you met, what error you caught, what handoff you improved, or what type of customer problem you handled. If you cannot defend a number, leave it out.",
        ],
        bullets: [
          "Use frequency: daily, weekly, monthly, during peak shifts, or across application cycles.",
          "Use scope: 4 managers, 30 tickets per shift, 12 vendors, 3 client accounts, or 2 departments.",
          "Use complexity: multiple tools, urgent deadlines, regulated documents, bilingual support, or cross-functional approvals.",
          "Use quality signals: fewer repeated questions, cleaner records, faster handoffs, clearer documentation, or positive manager feedback.",
        ],
      },
      {
        title: "Check the finished bullet in context",
        body: [
          "A strong individual bullet can still be wrong for the resume if it repeats the same idea too many times, misses the target role's language, or takes too much space from more relevant evidence. After rewriting, read the whole experience section again.",
          "Use ApplyReadyCV to check whether your resume has enough action language, measurable proof, and role-specific keywords. Then make a human judgment: the final bullet should sound accurate, concise, and easy to discuss in an interview.",
        ],
        bullets: [
          "Keep the most relevant accomplishment first under each role.",
          "Use the job description to choose which proof matters most.",
          "Avoid stuffing every bullet with a metric.",
          "Run another check after editing so the report reflects the final version.",
        ],
      },
    ],
    cta: {
      label: "Check accomplishment bullets",
      href: "/resume-checker",
      mode: "general",
    },
    relatedLinks: [
      {
        label: "Resume Checker",
        href: "/resume-checker",
        description:
          "Review achievement language, completeness, and readability before applying.",
      },
      {
        label: "Resume Score Checker Guide",
        href: "/guides/resume-score-checker-guide",
        description: "Understand what a resume score can and cannot tell you.",
      },
      {
        label: "How to Tailor a Resume to a Job Description",
        href: "/guides/how-to-tailor-resume-to-job-description",
        description:
          "Choose the accomplishments that match a specific job post.",
      },
    ],
    faq: [
      {
        question: "Should every resume bullet include a number?",
        answer:
          "No. Use numbers when they are true and useful. If you do not have exact metrics, use honest scope, frequency, tools, deadlines, or context.",
      },
      {
        question: "Can I write accomplishments if I was not the project lead?",
        answer:
          "Yes. Use accurate verbs such as supported, coordinated, tracked, reviewed, documented, or prepared so the bullet shows your contribution without overstating ownership.",
      },
      {
        question: "How many accomplishment bullets should each job have?",
        answer:
          "There is no fixed number. Prioritize the strongest and most relevant proof for the role, then remove repetitive or low-value bullets.",
      },
    ],
    sources: [
      {
        label: "Writing Impactful Resume Bullets",
        publisher: "Yale Office of Career Strategy",
        href: "https://ocs.yale.edu/resources/writing-impactful-resume-bullets/",
      },
      {
        label: "Write a Resume/CV",
        publisher: "University of Pennsylvania Career Services",
        href: "https://careerservices.upenn.edu/channels/resume/",
      },
    ],
  },
  {
    slug: "career-change-resume-guide",
    path: "/guides/career-change-resume-guide",
    title: "Career Change Resume Guide: Show Transferable Skills",
    metadataTitle: "Career Change Resume Guide | ApplyReadyCV",
    metaDescription:
      "Write a career change resume that connects transferable skills, target-role keywords, projects, training, and truthful proof without hiding your history.",
    seoKeywords: [
      "career change resume",
      "career change resume guide",
      "resume for career change",
      "transferable skills resume",
      "career switch resume",
      "changing careers resume",
    ],
    publishedAt: "2026-07-13",
    updatedAt: "2026-07-13",
    eyebrow: "Career change resumes",
    intro:
      "A career change resume should not pretend your past work was something else. It should help the reader see which parts of your experience, training, projects, and tools are relevant to the target role.",
    summary: [
      "Pick one target role before rewriting so the resume has a clear direction.",
      "Translate past work into transferable evidence using the language of the new field.",
      "Add training, projects, certifications, or portfolio proof where your work history alone does not show enough fit.",
    ],
    image: {
      src: "/guide-images/career-change-resume-guide.webp",
      alt: "Resume connecting prior work evidence to new career target signals",
      caption:
        "A career-change resume should bridge old experience and new role requirements with clear, truthful evidence.",
      width: 1200,
      height: 630,
    },
    sections: [
      {
        title: "Pick one target before rewriting",
        body: [
          "The biggest career-change resume mistake is trying to sound open to everything. A resume for project coordinator roles, customer success roles, data analyst roles, and virtual assistant roles cannot all emphasize the same evidence.",
          "Choose one target role or one narrow role family first. Then read three to five job descriptions and list the repeated skills, tools, responsibilities, and outcomes. Your resume should answer that pattern, not every possible path you might consider.",
        ],
        bullets: [
          "Target role name",
          "Repeated skills from job descriptions",
          "Tools or certifications employers mention often",
          "Examples from your history that can prove those requirements",
        ],
      },
      {
        title: "Translate transferable skills into proof",
        body: [
          "Transferable skills are not a loose list of soft skills. They become credible when connected to situations, tools, responsibilities, and outcomes from your past work.",
          "For example, a teacher moving into customer success might show onboarding, documentation, stakeholder communication, and progress tracking. A retail supervisor moving into operations might show scheduling, inventory, issue escalation, process cleanup, and team coordination.",
        ],
        bullets: [
          "Replace generic phrases like strong communicator with the type of communication you handled.",
          "Connect old tools to new tools only when the underlying work is similar.",
          "Show recent learning or projects near the top if your target field needs new technical proof.",
          "Avoid hiding your career change. Make the link understandable.",
        ],
      },
      {
        title: "Choose a resume order that explains the change",
        body: [
          "Most career changers still use a reverse-chronological resume, but the top sections need to work harder. A short summary, focused skills section, selected projects, and relevant certifications can help the reader understand the direction before they reach older job titles.",
          "Do not bury the strongest target-role evidence at the bottom. If a certification, portfolio project, volunteer project, bootcamp capstone, or freelance project proves the new direction, give it a clear section.",
        ],
        bullets: [
          "Summary: name the target role and 2-3 proof areas.",
          "Skills: group target-role skills, not every skill you have ever used.",
          "Projects or training: show recent evidence for the new field.",
          "Experience: rewrite bullets to highlight transferable work.",
        ],
      },
      {
        title: "Career-change resume examples",
        body: [
          "Use the table to map old experience to new-role evidence. The wording should stay honest about what you did, but the emphasis changes based on the role you want next.",
          "A good rewrite does not erase your background. It selects the parts of that background that a hiring manager can connect to the target job.",
        ],
        tables: [
          {
            title: "Transferable skill mapping",
            columns: ["Past background", "Target direction", "Resume evidence to highlight"],
            rows: [
              [
                "Teacher",
                "Customer success",
                "Onboarded new learners, documented progress, handled parent or stakeholder updates, and explained complex steps clearly.",
              ],
              [
                "Retail supervisor",
                "Operations coordinator",
                "Built schedules, tracked inventory issues, handled escalations, coached team members, and improved shift handoffs.",
              ],
              [
                "Call center agent",
                "Virtual assistant",
                "Managed high-volume communication, used CRM notes, followed escalation rules, and kept daily task records organized.",
              ],
              [
                "Administrative assistant",
                "Project coordinator",
                "Coordinated calendars, prepared status updates, tracked deadlines, organized documents, and followed up with stakeholders.",
              ],
              [
                "Student or fresh graduate",
                "Entry-level analyst",
                "Used coursework, spreadsheets, research projects, dashboards, survey findings, or internship reports as proof of analysis skills.",
              ],
            ],
          },
        ],
      },
      {
        title: "Run a consistency check before applying",
        body: [
          "A career-change resume has to pass two tests. Software and recruiters should find the target-role language, and a human reader should understand why your background fits without feeling misled.",
          "Paste the resume and target job description into ApplyReadyCV. Review missing keywords, but add only terms backed by real training, projects, tools, or experience. Then read the resume aloud and ask whether each section supports the same career direction.",
        ],
        bullets: [
          "Check for a clear target in the summary.",
          "Make sure skills are backed by projects, training, or job bullets.",
          "Remove old responsibilities that do not support the new role.",
          "Keep honest limitations visible instead of trying to fake direct experience.",
        ],
      },
    ],
    cta: {
      label: "Check career-change fit",
      href: "/resume-keyword-checker",
      mode: "general",
    },
    relatedLinks: [
      {
        label: "Resume Keyword Checker",
        href: "/resume-keyword-checker",
        description:
          "Compare your rewritten resume with a target job description.",
      },
      {
        label: "Resume Keywords Guide",
        href: "/guides/resume-keywords-guide",
        description:
          "Use job-description language without stuffing unsupported terms.",
      },
      {
        label: "No Experience CV Guide",
        href: "/guides/no-experience-cv-guide",
        description:
          "Use projects, training, volunteer work, and coursework when direct experience is limited.",
      },
    ],
    faq: [
      {
        question: "Should I use a functional resume for a career change?",
        answer:
          "Usually a hybrid or reverse-chronological resume is clearer. You can add a strong skills and projects section near the top, but keep dates, employers, and experience easy to follow.",
      },
      {
        question: "Should I hide old job titles?",
        answer:
          "No. Keep job titles accurate. Use the bullets under each role to show the parts of the work that connect to the target job.",
      },
      {
        question: "What if I am missing direct experience?",
        answer:
          "Add credible bridge evidence such as training, certifications, portfolio projects, volunteer work, internships, or freelance projects. Do not claim experience you have not done.",
      },
    ],
    sources: [
      {
        label: "How to Navigate a Midlife Career Change",
        publisher: "Harvard Mignone Center for Career Success",
        href: "https://careerservices.fas.harvard.edu/blog/2022/04/06/how-to-navigate-a-midlife-career-change-step-by-step-guide/",
      },
      {
        label: "Resume Formatting and Common Errors",
        publisher: "Yale Office of Career Strategy",
        href: "https://ocs.yale.edu/resources/resume-formatting/",
      },
    ],
  },
  {
    slug: "employment-gap-on-resume",
    path: "/guides/employment-gap-on-resume",
    title: "Employment Gap on a Resume: Honest Ways to Explain It",
    metadataTitle: "Employment Gap on a Resume | ApplyReadyCV",
    metaDescription:
      "Learn how to handle an employment gap on a resume with concise wording, relevant evidence, projects, training, and a consistent application story.",
    seoKeywords: [
      "employment gap on resume",
      "resume gap explanation",
      "career gap resume",
      "how to explain employment gap",
      "employment gap resume examples",
      "resume gap wording",
    ],
    publishedAt: "2026-07-13",
    updatedAt: "2026-07-13",
    eyebrow: "Employment gaps",
    intro:
      "An employment gap does not automatically make a resume weak. The important question is whether the resume gives enough current, relevant proof for the job and handles the gap in a calm, truthful way.",
    summary: [
      "Not every short gap needs a detailed explanation on the resume.",
      "Use brief, neutral wording when context helps the reader understand the timeline.",
      "Balance the explanation with current proof: skills, projects, training, freelance work, volunteer work, or recent achievements.",
    ],
    image: {
      src: "/guide-images/employment-gap-on-resume.webp",
      alt: "Resume timeline with a pause and neutral evidence cards for training, care, projects, and review",
      caption:
        "Handle a resume gap by keeping the timeline clear and adding relevant proof around it.",
      width: 1200,
      height: 630,
    },
    sections: [
      {
        title: "Decide whether the gap needs context",
        body: [
          "A one-month or two-month gap between roles often does not need special wording. Longer gaps may benefit from a short explanation, especially if the dates create confusion or if the gap included relevant learning, caregiving, relocation, recovery, freelance work, volunteering, or projects.",
          "The resume does not need to tell your entire personal story. It should give enough context to keep the reader focused on your fit for the role.",
        ],
        bullets: [
          "Short gap: usually no separate explanation needed.",
          "Longer gap with relevant activity: consider a short entry.",
          "Longer gap with private reasons: keep wording broad and professional.",
          "Recent gap: add current proof so the resume feels active.",
        ],
      },
      {
        title: "Keep the explanation brief and neutral",
        body: [
          "If you explain the gap, use direct language and then move back to evidence. A resume is not the place for a long apology, a defensive paragraph, or private details that do not help the application.",
          "Choose wording you would be comfortable discussing briefly in an interview. Keep it factual, do not blame previous employers, and do not make claims you cannot support.",
        ],
        bullets: [
          "Career break for family caregiving",
          "Planned relocation and job search",
          "Independent coursework and portfolio projects",
          "Freelance administrative support and client work",
          "Volunteer coordination and community support",
        ],
      },
      {
        title: "Show current and relevant evidence",
        body: [
          "The best way to reduce concern about a gap is to make the rest of the resume strong. Show that your skills are current, your experience is relevant, and you can step into the target role with realistic proof.",
          "Work experience does not have to be paid to be useful. Volunteer projects, coursework, certifications, portfolio work, community leadership, and freelance projects can all support your application when they are described honestly.",
        ],
        bullets: [
          "Add recent training only if it relates to the target role.",
          "Describe projects with tools, scope, and outcomes.",
          "Keep older work experience concise if it is less relevant.",
          "Use the skills section to surface current tools and abilities.",
        ],
      },
      {
        title: "Employment gap wording examples",
        body: [
          "The wording below is intentionally plain. Your goal is to make the timeline understandable, not to turn the gap into the main story.",
          "If the reason is sensitive, keep the resume broad. You can decide later how much to share in a conversation based on the role, country, and your comfort level.",
        ],
        tables: [
          {
            title: "Neutral gap entries and resume focus",
            columns: ["Situation", "Possible resume wording", "Evidence to add nearby"],
            rows: [
              [
                "Family caregiving",
                "Career break for family caregiving, 2024-2025",
                "Recent coursework, volunteer coordination, scheduling, budgeting, or communication responsibilities if relevant.",
              ],
              [
                "Relocation",
                "Planned relocation and local job search, 2025",
                "Availability, local contact details, certifications, and experience that matches the new market.",
              ],
              [
                "Training period",
                "Independent study in data analysis and spreadsheet reporting, 2025",
                "Portfolio project, tools used, dashboard, report, or certificate completion.",
              ],
              [
                "Freelance or project work",
                "Freelance administrative support for small business clients, 2024-2025",
                "Client tasks, tools, deliverables, communication, and measurable scope where available.",
              ],
              [
                "Health or personal break",
                "Career break, 2024-2025",
                "Current readiness signals, recent training, projects, and the most relevant earlier achievements.",
              ],
            ],
          },
        ],
      },
      {
        title: "Keep the resume and interview story consistent",
        body: [
          "After editing, check whether the dates, summary, experience section, and LinkedIn profile tell the same basic story. Inconsistent dates or vague entries can create more concern than the gap itself.",
          "Use ApplyReadyCV to review completeness, role keywords, and achievement language. Then read the resume from a recruiter's point of view: can the reader see what you can do now, why the target role fits, and how to contact you?",
        ],
        bullets: [
          "Keep date formatting consistent across all roles.",
          "Do not hide a gap by using misleading dates.",
          "Prepare a short spoken explanation for interviews.",
          "Move quickly from the gap to your current skills and evidence.",
        ],
      },
    ],
    cta: {
      label: "Check resume completeness",
      href: "/resume-checker",
      mode: "general",
    },
    relatedLinks: [
      {
        label: "Resume Checker",
        href: "/resume-checker",
        description:
          "Check whether your resume has enough current proof and completeness signals.",
      },
      {
        label: "No Experience CV Guide",
        href: "/guides/no-experience-cv-guide",
        description:
          "Use nontraditional experience when formal work history is limited.",
      },
      {
        label: "Resume Accomplishment Examples",
        href: "/guides/resume-accomplishment-examples",
        description:
          "Turn project, volunteer, freelance, or work duties into clear proof.",
      },
    ],
    faq: [
      {
        question: "Do I have to explain every employment gap on my resume?",
        answer:
          "No. Short gaps often do not need a separate explanation. Longer or recent gaps may need brief context if the timeline would otherwise confuse the reader.",
      },
      {
        question: "Should I disclose private health or family details?",
        answer:
          "Usually keep the resume broad and professional. Share only what you choose to share and what helps the application. For legal or country-specific questions, get local professional guidance.",
      },
      {
        question: "Can volunteer work or projects help fill a gap?",
        answer:
          "Yes, if they are relevant and truthful. Describe the work, tools, scope, and outcomes instead of presenting it as paid employment if it was not paid employment.",
      },
    ],
    sources: [
      {
        label: "Resume Formatting and Common Errors",
        publisher: "Yale Office of Career Strategy",
        href: "https://ocs.yale.edu/resources/resume-formatting/",
      },
      {
        label: "Write a Resume/CV",
        publisher: "University of Pennsylvania Career Services",
        href: "https://careerservices.upenn.edu/channels/resume/",
      },
    ],
  },
  {
    slug: "one-page-vs-two-page-resume",
    path: "/guides/one-page-vs-two-page-resume",
    title: "One-Page vs Two-Page Resume: How to Choose",
    metadataTitle: "One-Page vs Two-Page Resume | ApplyReadyCV",
    metaDescription:
      "Decide between a one-page and two-page resume using relevance, experience depth, readability, job requirements, and practical editing checks.",
    seoKeywords: [
      "one page vs two page resume",
      "should resume be one page",
      "two page resume",
      "resume length",
      "one page resume",
      "how long should a resume be",
    ],
    publishedAt: "2026-07-13",
    updatedAt: "2026-07-13",
    eyebrow: "Resume length",
    intro:
      "Resume length is not a moral rule. A one-page resume is useful when it keeps the strongest proof easy to scan. A two-page resume is useful when the second page adds relevant evidence that would be harmful to cut.",
    summary: [
      "Choose length based on relevance and readability, not a universal rule.",
      "One page works well for focused, early-career, or role-specific applications.",
      "Two pages can work when the extra space adds meaningful achievements, projects, credentials, or leadership proof.",
    ],
    image: {
      src: "/guide-images/one-page-vs-two-page-resume.webp",
      alt: "One-page resume and two-page resume comparison with a balance scale",
      caption:
        "The right length is the shortest version that still gives enough relevant proof for the target role.",
      width: 1200,
      height: 630,
    },
    sections: [
      {
        title: "There is no universal resume length rule",
        body: [
          "The better question is not whether a resume must be one page. The better question is whether every line helps a recruiter understand your fit for the specific role.",
          "Some early-career resumes become stronger when compressed to one page because weak filler disappears. Some experienced resumes become weaker when forced to one page because important achievements, leadership scope, technical tools, or regulated credentials get removed.",
        ],
        bullets: [
          "Relevance matters more than page count.",
          "A crowded one-page resume can be harder to read than a clean two-page resume.",
          "A two-page resume is not an invitation to keep old or repetitive details.",
          "Employer, school, or application instructions override general advice.",
        ],
      },
      {
        title: "Use one page when focus is the priority",
        body: [
          "A one-page resume often works well for students, fresh graduates, career changers with limited target-role proof, applicants with fewer years of experience, or anyone applying to a role that needs a direct match more than a long history.",
          "The page should not feel like a compressed wall of text. If keeping one page forces tiny fonts, narrow margins, unclear dates, or missing achievements, the format is hurting readability.",
        ],
        bullets: [
          "You have fewer than 5-7 years of directly relevant experience.",
          "Your strongest evidence fits without shrinking the design.",
          "Older roles repeat the same skills and can be summarized.",
          "The job posting asks for a concise resume or simple upload.",
        ],
      },
      {
        title: "Use two pages when the second page earns its place",
        body: [
          "A two-page resume can be appropriate when the second page contains relevant achievements, technical depth, leadership scope, project outcomes, certifications, publications, regulated credentials, or client work that supports the target role.",
          "Page two should still be useful if a recruiter skims it quickly. Do not put all important evidence on page one and leave page two as a storage area for old duties.",
        ],
        bullets: [
          "You have substantial directly relevant experience.",
          "Your field expects project, publication, credential, or technical detail.",
          "Cutting to one page removes proof the job description clearly asks for.",
          "The layout remains readable with normal margins, headings, and spacing.",
        ],
      },
      {
        title: "What to keep, cut, or compress",
        body: [
          "Length decisions get easier when you separate evidence from filler. Keep proof that connects to the job. Cut details that are old, repeated, unsupported, or unrelated.",
          "If you are unsure, make a two-page draft first, then create a one-page version. Compare which version answers the job description more clearly.",
        ],
        tables: [
          {
            title: "Resume length editing decisions",
            columns: ["Content type", "Keep", "Cut or compress"],
            rows: [
              [
                "Recent relevant roles",
                "Achievements, scope, tools, metrics, and responsibilities tied to the target job.",
                "Daily tasks that every similar role already implies.",
              ],
              [
                "Older roles",
                "Only the details that prove transferable or target-role skills.",
                "Long bullet lists from roles that no longer support your direction.",
              ],
              [
                "Skills",
                "Tools, methods, languages, or certifications that match the job description.",
                "Generic traits such as hard-working, punctual, or team player without evidence.",
              ],
              [
                "Education",
                "Degree, certification, coursework, honors, or training that matters for the role.",
                "Old coursework or school details that do not support the application.",
              ],
              [
                "Projects",
                "Projects with clear tools, scope, outcome, or portfolio relevance.",
                "Projects without context, outcome, or connection to the target role.",
              ],
            ],
          },
        ],
      },
      {
        title: "Test the final length",
        body: [
          "After choosing one page or two pages, check whether the final document still works as a job application. It should have readable headings, enough white space, clear dates, strong bullets, and target-role keywords used in truthful context.",
          "Run the resume through ApplyReadyCV with the job description pasted in. If the one-page version loses important keywords or achievements, reconsider. If the two-page version adds repetition but not relevance, compress it.",
        ],
        bullets: [
          "Can a recruiter understand the target role in 10 seconds?",
          "Are the strongest achievements visible near the top?",
          "Does every section support the same application direction?",
          "Does the document still extract cleanly when checked for ATS readability?",
        ],
      },
    ],
    cta: {
      label: "Check resume length and fit",
      href: "/resume-score-checker",
      mode: "general",
    },
    relatedLinks: [
      {
        label: "Resume Score Checker",
        href: "/resume-score-checker",
        description:
          "Review completeness, clarity, achievements, and role fit after editing length.",
      },
      {
        label: "Resume Accomplishment Examples",
        href: "/guides/resume-accomplishment-examples",
        description:
          "Decide which bullets are strong enough to keep.",
      },
      {
        label: "Common CV Mistakes",
        href: "/guides/common-cv-mistakes",
        description:
          "Avoid clutter, repetition, and generic sections that make any length weaker.",
      },
    ],
    faq: [
      {
        question: "Is a two-page resume bad?",
        answer:
          "No. A two-page resume can be fine when the second page adds relevant proof. It becomes weak when it only adds repetition, old duties, or unrelated detail.",
      },
      {
        question: "Should a fresh graduate use one page?",
        answer:
          "Usually yes, unless the application specifically asks for a longer CV or the graduate has unusually relevant projects, publications, clinical work, or credentials.",
      },
      {
        question: "Can ATS software read a two-page resume?",
        answer:
          "A two-page resume can be readable if the text is extractable and the structure is simple. The bigger risk is clutter, unclear headings, or unsupported keywords.",
      },
    ],
    sources: [
      {
        label: "Resume Formatting and Common Errors",
        publisher: "Yale Office of Career Strategy",
        href: "https://ocs.yale.edu/resources/resume-formatting/",
      },
      {
        label: "Law School Resume Guidance",
        publisher: "Yale Office of Career Strategy",
        href: "https://ocs.yale.edu/channels/law-school/",
      },
    ],
  },
  {
    slug: "cv-vs-resume-difference",
    path: "/guides/cv-vs-resume-difference",
    title: "CV vs Resume: Difference, When to Use Each, and How to Adapt",
    metadataTitle: "CV vs Resume Difference Guide | ApplyReadyCV",
    metaDescription:
      "Learn the practical CV vs resume difference, when employers expect each document, and how to adapt your experience for job, academic, or research applications.",
    seoKeywords: [
      "CV vs resume",
      "CV resume difference",
      "difference between CV and resume",
      "when to use a CV",
      "when to use a resume",
      "CV checker",
      "resume checker",
    ],
    publishedAt: "2026-07-28",
    updatedAt: "2026-07-28",
    eyebrow: "CV and resume basics",
    intro:
      "People use the words CV and resume differently depending on country, industry, and application type. The safest approach is to read the job instructions first, then shape the document around the evidence the reviewer needs.",
    summary: [
      "A resume is usually shorter and focused on the role you want now.",
      "A CV is often broader and may include academic, research, publication, presentation, or credential details.",
      "The best document is the one that matches the employer's requested format and proves the target role clearly.",
    ],
    image: {
      src: "/guide-images/cv-vs-resume-difference.svg",
      alt: "CV and resume comparison showing a focused resume and a longer credentials-based CV",
      caption:
        "Use a focused resume for most job applications and a fuller CV when the application needs academic, research, or credential detail.",
      width: 1200,
      height: 630,
    },
    sections: [
      {
        title: "The practical difference between a CV and a resume",
        body: [
          "A resume is usually a focused job application document. It highlights the education, skills, projects, and work history that best match one role or role family. A strong resume leaves out details that do not help the current application.",
          "A CV can be broader. In academic, research, medical, scientific, and some international contexts, a CV may include publications, presentations, research work, teaching, grants, awards, licenses, and references. In some countries, CV simply means the same thing many employers call a resume.",
        ],
        bullets: [
          "Resume: shorter, targeted, role-specific, often one or two pages.",
          "CV: broader, credential-focused, sometimes longer when the field expects detail.",
          "International usage: some job posts use CV to mean a standard job resume.",
          "Application rule: follow the employer's document request before applying generic advice.",
        ],
      },
      {
        title: "When a resume is usually the better fit",
        body: [
          "Use a resume for most private-sector, nonprofit, government, remote, freelance, customer support, admin, operations, marketing, sales, design, and technology job applications unless the posting specifically asks for a CV.",
          "A resume should make the target role obvious quickly. It should not be a lifetime record. Select the proof that helps the reviewer understand your fit, then remove old, repeated, or unrelated details that make the document harder to scan.",
        ],
        bullets: [
          "You are applying to a normal job posting or employer portal.",
          "The posting asks for a resume or one-page application document.",
          "Your work history needs tailoring to one role direction.",
          "You need a cleaner version for ATS-style parsing and recruiter scanning.",
        ],
      },
      {
        title: "When a CV is usually the better fit",
        body: [
          "Use a CV when the application asks for detailed credentials, especially in academic, research, graduate school, clinical, grant, fellowship, or teaching contexts. In those cases, cutting everything to one page can remove important evidence.",
          "A CV still needs structure. Longer does not mean unedited. Put the most relevant sections earlier, keep headings consistent, and use enough detail for the reader to evaluate your background without hunting for the basics.",
        ],
        bullets: [
          "Academic roles, research positions, fellowships, grants, or graduate programs.",
          "Applications that request publications, presentations, teaching, or references.",
          "Roles where licenses, certifications, clinical work, or research outputs matter.",
          "Countries or employers that use the word CV for normal job applications.",
        ],
      },
      {
        title: "How to convert a CV into a job resume",
        body: [
          "Start with the job description. Mark the skills, tools, qualifications, responsibilities, and outcomes that truly match your background. Then move only the strongest matching evidence into the resume.",
          "Do not delete your full CV. Keep it as a source document. Build a separate resume version for each target role family so the final document feels deliberate instead of crowded.",
        ],
        tables: [
          {
            title: "CV to resume editing map",
            columns: ["CV section", "Resume decision", "Reason"],
            rows: [
              [
                "Publications and presentations",
                "Keep only the most relevant items or summarize them.",
                "Most job reviewers need the takeaway, not a complete academic record.",
              ],
              [
                "Research projects",
                "Translate methods, tools, data, collaboration, and outcomes into role language.",
                "Employers need to see how research experience maps to the job.",
              ],
              [
                "Teaching or training",
                "Show communication, curriculum, mentoring, or facilitation proof.",
                "These details can support leadership, support, operations, or enablement roles.",
              ],
              [
                "Long credential lists",
                "Keep credentials that the posting requests or strongly values.",
                "Unrelated credentials can distract from the target role.",
              ],
            ],
          },
        ],
      },
      {
        title: "Check the final document before sending",
        body: [
          "After you choose CV or resume, run the document through ApplyReadyCV with the job description pasted in. The checker can help you find missing keywords, weak sections, unclear achievements, and formatting issues before you upload the file.",
          "The checker cannot decide which document an employer wants. It can help you evaluate whether the chosen document is complete, readable, truthful, and aligned with the role.",
        ],
        bullets: [
          "Confirm the employer's requested document type.",
          "Use consistent headings, dates, and contact details.",
          "Tailor the summary, skills, and first page to the target role.",
          "Keep a complete CV and a separate focused resume version.",
        ],
      },
    ],
    cta: {
      label: "Check your CV or resume",
      href: "/cv-checker",
      mode: "general",
    },
    relatedLinks: [
      {
        label: "CV Checker",
        href: "/cv-checker",
        description: "Review a CV or resume for clarity, keywords, and completeness.",
      },
      {
        label: "One-Page vs Two-Page Resume",
        href: "/guides/one-page-vs-two-page-resume",
        description: "Decide how long your resume should be for a specific application.",
      },
      {
        label: "Career Change Resume Guide",
        href: "/guides/career-change-resume-guide",
        description: "Turn older or broader experience into relevant proof for a new direction.",
      },
    ],
    faq: [
      {
        question: "Is a CV always longer than a resume?",
        answer:
          "Not always. In some countries, CV simply means a job application resume. In academic and research contexts, a CV is often longer because it includes publications, presentations, credentials, and research details.",
      },
      {
        question: "Should I send both a CV and a resume?",
        answer:
          "Send what the employer asks for. If the application allows only one upload, choose the document type requested in the posting and make it targeted to that opportunity.",
      },
      {
        question: "Can ApplyReadyCV check both CVs and resumes?",
        answer:
          "Yes. You can paste or upload either document. The feedback is practical guidance, not a guarantee of ATS approval or hiring results.",
      },
    ],
    sources: [
      {
        label: "Create a Resume/CV or Cover Letter",
        publisher: "Harvard Mignone Center for Career Success",
        href: "https://careerservices.fas.harvard.edu/channels/create-a-resume-cv-or-cover-letter/",
      },
      {
        label: "Resumes",
        publisher: "Berkeley Career Engagement",
        href: "https://career.berkeley.edu/prepare-for-success/resumes/",
      },
      {
        label: "Creating a STEM Curriculum Vitae",
        publisher: "University of Pennsylvania Career Services",
        href: "https://careerservices.upenn.edu/stemcv/",
      },
    ],
  },
  {
    slug: "best-resume-file-format-for-ats",
    path: "/guides/best-resume-file-format-for-ats",
    title: "Best Resume File Format for ATS: PDF, DOCX, or TXT?",
    metadataTitle: "Best Resume File Format for ATS | ApplyReadyCV",
    metaDescription:
      "Compare PDF, DOCX, and TXT resume formats for ATS applications, learn when each format is safer, and check whether your resume text extracts cleanly.",
    seoKeywords: [
      "best resume file format for ATS",
      "PDF or DOCX resume",
      "ATS resume format",
      "resume file format",
      "ATS friendly PDF",
      "DOCX resume for ATS",
      "resume formatting checker",
    ],
    publishedAt: "2026-07-28",
    updatedAt: "2026-07-28",
    eyebrow: "ATS file format",
    intro:
      "The best resume file format is the one the employer asks for. When the posting gives no instruction, choose a format that keeps your text selectable, readable, and easy to parse.",
    summary: [
      "Follow the employer's upload instructions before any general resume format advice.",
      "PDF can preserve layout, DOCX can work well for many parsers, and TXT is useful for testing plain-text readability.",
      "The biggest risk is not the extension alone. It is hidden text, scrambled order, images, text boxes, tables, or headers that do not extract correctly.",
    ],
    image: {
      src: "/guide-images/best-resume-file-format-for-ats.svg",
      alt: "PDF, DOCX, and TXT resume file formats flowing into an ATS parser",
      caption:
        "Check file instructions first, then test whether the resume text remains readable after extraction.",
      width: 1200,
      height: 630,
    },
    sections: [
      {
        title: "Start with the employer's instructions",
        body: [
          "If the application asks for PDF, upload PDF. If it asks for DOCX, upload DOCX. If it restricts file types, do not fight the form. Employer instructions matter more than general internet advice because the employer knows the system they are using.",
          "When there is no instruction, consider how the file will be read. A resume that looks polished but extracts poorly can lose names, dates, skills, or job titles. The safest format is the one that keeps the important content readable in the upload process.",
        ],
        bullets: [
          "Read the upload field and job posting before exporting the file.",
          "Avoid older DOC files unless the employer specifically accepts them.",
          "Keep a PDF and DOCX version ready so you can match instructions quickly.",
          "Paste text into a checker or plain-text editor to inspect extraction order.",
        ],
      },
      {
        title: "PDF vs DOCX vs TXT",
        body: [
          "PDF is useful when you want layout stability, but a PDF made from images or complex design can be hard to parse. DOCX is useful when the application system accepts editable documents and the resume uses simple formatting. TXT is not usually your final upload format, but it is excellent for checking whether the resume still makes sense as plain text.",
          "The practical test is simple: if copied or extracted text reads in the right order, with contact details and headings intact, the file is more likely to be usable by both systems and people.",
        ],
        tables: [
          {
            title: "Resume file format comparison",
            columns: ["Format", "Useful when", "Watch for"],
            rows: [
              [
                "PDF",
                "The employer accepts PDF and you want the layout to stay stable.",
                "Scanned PDFs, image-only text, unusual columns, and hidden contact details.",
              ],
              [
                "DOCX",
                "The employer requests Word files or the portal parses DOCX well.",
                "Headers, footers, text boxes, graphics, and heavy tables.",
              ],
              [
                "TXT",
                "You want to test whether the resume is readable without design.",
                "Plain text may not preserve the final visual layout for human review.",
              ],
            ],
          },
        ],
      },
      {
        title: "Formatting choices that survive parsing",
        body: [
          "Most ATS-friendly formatting is plain: text-based contact details, standard section labels, clear dates, simple bullets, and a reading order that still works without columns. This does not mean your resume must be ugly. It means the important evidence should not depend on design tricks.",
          "If your name is in an image, skills are only icons, or dates sit in a decorative sidebar, a parser may miss them. Use design as support, not as the only place where important information exists.",
        ],
        bullets: [
          "Use normal headings such as Experience, Skills, Education, Projects, and Certifications.",
          "Keep names, job titles, employers, dates, and contact details as selectable text.",
          "Use standard bullets instead of icons for key achievements.",
          "Avoid putting critical information only in headers, footers, text boxes, or images.",
        ],
      },
      {
        title: "How to test your resume before uploading",
        body: [
          "Open the file, copy all text, and paste it into a plain text editor or ApplyReadyCV. If the text appears out of order, missing, duplicated, or full of strange characters, simplify the design before applying.",
          "Then paste the job description into the checker. A format test tells you whether the resume can be read. A keyword and evidence check tells you whether the content matches the job.",
        ],
        bullets: [
          "Copy and paste the full resume text.",
          "Confirm the first lines show your name and contact details.",
          "Scan section order from top to bottom.",
          "Check whether dates, job titles, and bullets remain connected.",
          "Run a job-description match after the text looks readable.",
        ],
      },
      {
        title: "File naming and version control",
        body: [
          "A clean file name helps you avoid upload mistakes. Use your name, target role, and date or version. Avoid vague names such as resume-final-final or files with another employer's name when applying elsewhere.",
          "Keep your source DOCX, exported PDF, and a plain-text extraction test. That small workflow makes it easier to adapt your resume for future roles without rebuilding from scratch.",
        ],
        bullets: [
          "Use a file name such as Jordan-Santos-Customer-Support-Resume.pdf.",
          "Create separate versions for different role families.",
          "Do not reuse a file name with the wrong company or role.",
          "Store the editable source file before exporting the final version.",
        ],
      },
    ],
    cta: {
      label: "Check ATS formatting",
      href: "/ats-resume-checker",
      mode: "general",
    },
    relatedLinks: [
      {
        label: "ATS Resume Checker",
        href: "/ats-resume-checker",
        description: "Test readability, structure, keywords, and common ATS-style risks.",
      },
      {
        label: "ATS Resume Formatting Tips",
        href: "/guides/ats-resume-formatting-tips",
        description: "Review section labels, bullets, and layout choices that reduce parsing issues.",
      },
      {
        label: "How to Check if a Resume Is ATS Friendly",
        href: "/guides/how-to-check-if-resume-is-ats-friendly",
        description: "Use a practical pre-upload checklist before sending applications.",
      },
    ],
    faq: [
      {
        question: "Is PDF or DOCX better for ATS?",
        answer:
          "Use the format the employer requests. If no format is specified, both PDF and DOCX can work when the document uses clean, selectable text and simple structure.",
      },
      {
        question: "Should I upload a TXT resume?",
        answer:
          "Usually no, unless the employer requests it. TXT is most useful as a test to see whether your resume text still reads in the right order.",
      },
      {
        question: "Can a designed resume still be ATS friendly?",
        answer:
          "Yes, if the important content remains selectable, logically ordered, and easy to extract. Avoid relying on images, icons, text boxes, or headers for critical details.",
      },
    ],
    sources: [
      {
        label: "Resumes",
        publisher: "Berkeley Career Engagement",
        href: "https://career.berkeley.edu/prepare-for-success/resumes/",
      },
      {
        label: "Optimizing Your Resume for AI Scanners",
        publisher: "University of Pennsylvania Career Services",
        href: "https://careerservices.upenn.edu/blog/2024/10/08/optimizing-your-resume-for-ai-scanners/",
      },
      {
        label: "Resume Formatting and Common Errors",
        publisher: "Yale Office of Career Strategy",
        href: "https://ocs.yale.edu/resources/resume-formatting/",
      },
    ],
  },
  {
    slug: "resume-contact-information",
    path: "/guides/resume-contact-information",
    title: "Resume Contact Information: What to Include and Leave Out",
    metadataTitle: "Resume Contact Information Guide | ApplyReadyCV",
    metaDescription:
      "Learn what contact information to put on a resume, what to leave out, and how to make your header readable for recruiters and ATS-style systems.",
    seoKeywords: [
      "resume contact information",
      "what contact information on resume",
      "resume header examples",
      "resume phone email LinkedIn",
      "should I put address on resume",
      "resume contact details",
    ],
    publishedAt: "2026-07-28",
    updatedAt: "2026-07-28",
    eyebrow: "Resume header",
    intro:
      "Your resume contact section has one job: help the right reviewer contact you without forcing them to search. It should be simple, readable, professional, and careful with personal information.",
    summary: [
      "Include your name, professional email, reliable phone number, and useful professional links.",
      "City or region can help when location matters, but a full street address is often unnecessary.",
      "Leave out sensitive personal details that do not help the application.",
    ],
    image: {
      src: "/guide-images/resume-contact-information.svg",
      alt: "Resume header card showing professional email, phone, location, LinkedIn URL, portfolio link, and privacy reminders",
      caption:
        "A strong header makes the necessary contact details obvious and avoids unnecessary personal information.",
      width: 1200,
      height: 630,
    },
    sections: [
      {
        title: "What to include in a resume header",
        body: [
          "At minimum, include your name, a professional email address, and a phone number you actually check. Add a city, region, LinkedIn URL, portfolio, or professional website only when it supports the job search.",
          "Keep the header as selectable text. If your contact details sit inside an image or decorative icon row, a parser may miss them and a recruiter may have to work harder than necessary.",
        ],
        bullets: [
          "Full professional name.",
          "Professional email address.",
          "Reliable phone number with country code when useful.",
          "City, state, province, or country when location matters.",
          "LinkedIn, portfolio, GitHub, or website when relevant and updated.",
        ],
      },
      {
        title: "What to leave out",
        body: [
          "Do not include details that are unnecessary, sensitive, or likely to distract from your qualifications. Rules vary by country and role, but for many job applications, the resume does not need a full street address, marital status, religion, age, passport number, national ID, or personal photo.",
          "If a local application requires a specific detail later, provide it through the employer's secure form instead of putting it in every resume version.",
        ],
        bullets: [
          "Full home address unless the employer specifically needs it.",
          "Birth date, age, marital status, religion, or family details.",
          "Government ID numbers or passport information.",
          "Personal photo unless it is expected in your market and role.",
          "Unprofessional email addresses or inactive social profiles.",
        ],
      },
      {
        title: "Contact information examples",
        body: [
          "A strong header is not complicated. It uses consistent separators, readable spacing, and links that lead to pages you are comfortable showing an employer.",
          "If you apply across countries or time zones, add enough location context to reduce confusion. If you apply locally, city and region are often enough unless the posting asks for more.",
        ],
        tables: [
          {
            title: "Resume header examples",
            columns: ["Situation", "Header detail to include", "Why it helps"],
            rows: [
              [
                "Local job application",
                "Name, email, phone, city or region.",
                "Shows contact path and practical location fit without oversharing.",
              ],
              [
                "Remote role",
                "Name, email, phone, country or time zone, LinkedIn or portfolio.",
                "Helps reviewers understand communication context and online proof.",
              ],
              [
                "Developer or designer",
                "Name, email, phone, LinkedIn, GitHub or portfolio.",
                "Gives a path to work samples when the role depends on them.",
              ],
              [
                "Fresh graduate",
                "Name, email, phone, city, LinkedIn if updated.",
                "Keeps the header professional while the rest of the resume proves skills.",
              ],
            ],
          },
        ],
      },
      {
        title: "Make links useful before adding them",
        body: [
          "A link is useful only if it supports the application. Before adding LinkedIn, GitHub, a portfolio, or a website, open it in a private browser window and check what an employer can actually see.",
          "Make sure names, job titles, dates, projects, and skills do not conflict with the resume. Small inconsistencies can create avoidable doubt.",
        ],
        bullets: [
          "Use a clean LinkedIn URL if possible.",
          "Check that the profile is visible enough for a recruiter.",
          "Remove broken portfolio links.",
          "Update old job titles, dates, or skills that conflict with the resume.",
          "Do not link to personal accounts that weaken your professional story.",
        ],
      },
      {
        title: "Run a final readability check",
        body: [
          "Paste the resume into ApplyReadyCV and confirm the contact section is still visible in the extracted text. Then check whether the rest of the document has clear sections, useful role keywords, and enough proof for the target job.",
          "A clean header will not carry a weak resume, but a messy header can create friction before anyone gets to your experience.",
        ],
        bullets: [
          "Your name appears first or near the top.",
          "Email and phone are spelled correctly.",
          "Links are current and open correctly.",
          "Location details match the job search context.",
          "No sensitive details appear by accident.",
        ],
      },
    ],
    cta: {
      label: "Check resume contact details",
      href: "/resume-checker",
      mode: "general",
    },
    relatedLinks: [
      {
        label: "Resume Checker",
        href: "/resume-checker",
        description: "Check contact details, completeness, sections, and job fit.",
      },
      {
        label: "Local Job CV Checker",
        href: "/local-job-cv-checker",
        description: "Review location, availability, education, and local application details.",
      },
      {
        label: "LinkedIn URL on Resume",
        href: "/guides/linkedin-url-on-resume",
        description: "Decide whether your LinkedIn profile is ready to list in the header.",
      },
    ],
    faq: [
      {
        question: "Should I put my full address on my resume?",
        answer:
          "Often no. City and region are usually enough unless the employer specifically asks for a full address or the location detail is important for the role.",
      },
      {
        question: "Should I include a photo on my resume?",
        answer:
          "It depends on the country and role. For many applications, a photo is not needed and can distract from qualifications. Follow local norms and employer instructions.",
      },
      {
        question: "Should my LinkedIn URL be in the contact section?",
        answer:
          "Yes, if the profile is updated, professional, visible enough, and consistent with the resume.",
      },
    ],
    sources: [
      {
        label: "Resumes",
        publisher: "Berkeley Career Engagement",
        href: "https://career.berkeley.edu/prepare-for-success/resumes/",
      },
      {
        label: "Resume Formatting and Common Errors",
        publisher: "Yale Office of Career Strategy",
        href: "https://ocs.yale.edu/resources/resume-formatting/",
      },
    ],
  },
  {
    slug: "linkedin-url-on-resume",
    path: "/guides/linkedin-url-on-resume",
    title: "LinkedIn URL on Resume: Where to Put It and What to Check",
    metadataTitle: "LinkedIn URL on Resume Guide | ApplyReadyCV",
    metaDescription:
      "Learn when to include a LinkedIn URL on your resume, where to place it, how to clean it up, and what to check before employers view your profile.",
    seoKeywords: [
      "LinkedIn URL on resume",
      "LinkedIn profile on resume",
      "where to put LinkedIn on resume",
      "custom LinkedIn URL",
      "resume LinkedIn link",
      "LinkedIn resume header",
    ],
    publishedAt: "2026-07-28",
    updatedAt: "2026-07-28",
    eyebrow: "LinkedIn and resume",
    intro:
      "A LinkedIn URL can strengthen a resume when it gives employers a clean path to current professional proof. It can also create friction if the profile is private, outdated, inconsistent, or cluttered.",
    summary: [
      "Put LinkedIn in the resume header only when the profile supports the application.",
      "Use a clean public profile URL and check what non-connections can see.",
      "Make the resume and LinkedIn profile consistent on names, roles, dates, skills, and target direction.",
    ],
    image: {
      src: "/guide-images/linkedin-url-on-resume.svg",
      alt: "Resume header with LinkedIn URL connected to a public profile checklist",
      caption:
        "Before listing LinkedIn on a resume, check the URL, public visibility, headline, experience, and outdated claims.",
      width: 1200,
      height: 630,
    },
    sections: [
      {
        title: "When to include LinkedIn on a resume",
        body: [
          "Include LinkedIn when your profile makes the application stronger. This is common for professional, remote, freelance, technical, marketing, operations, admin, customer success, and leadership roles where recruiters may look for extra context.",
          "Skip it or update it first if the profile is empty, inconsistent, inactive in a way that hurts trust, or shows a career direction that conflicts with the role you are applying for.",
        ],
        bullets: [
          "Include it when the profile is current and professional.",
          "Include it when it adds projects, recommendations, portfolio links, or role context.",
          "Update it first if old roles, dates, or titles conflict with the resume.",
          "Skip it when it exposes personal information you do not want employers to review.",
        ],
      },
      {
        title: "Where to put the LinkedIn URL",
        body: [
          "Place the LinkedIn URL in the resume header near your email, phone, city, portfolio, or website. Do not bury it in the footer or a decorative area that may not extract well.",
          "Use a readable format. A full URL is often safer than only writing LinkedIn because it remains useful if the resume is printed, converted, or copied into another system.",
        ],
        bullets: [
          "Header line: Name | Email | Phone | City | LinkedIn URL.",
          "Use a clean URL that starts with linkedin.com/in/ when available.",
          "Avoid long tracking links or copied URLs with unnecessary parameters.",
          "Check that the link works after exporting to PDF.",
        ],
      },
      {
        title: "Clean up the public profile before linking",
        body: [
          "A custom LinkedIn URL is easier to read and share. LinkedIn allows members to view and manage public profile URLs, but availability and change limits apply. Choose a version tied to your name or professional brand when possible.",
          "Also check public visibility. Some profile sections may be hidden from people who are not signed in or connected. Open the profile from a private browser session so you can see what an employer might see.",
        ],
        bullets: [
          "Confirm the public URL works.",
          "Customize the URL if a clean version is available.",
          "Review public visibility settings.",
          "Update headline, About, Experience, Skills, and portfolio links.",
          "Remove outdated or unsupported claims.",
        ],
      },
      {
        title: "Make LinkedIn and the resume tell the same story",
        body: [
          "The resume should be the focused application document. LinkedIn can give broader context, but it should not contradict the resume. If your resume says customer support specialist and LinkedIn says aspiring data analyst, the reader may not understand your current direction.",
          "Consistency does not mean copying every bullet. It means the same person, timeline, skills, and target direction are visible across both places.",
        ],
        tables: [
          {
            title: "LinkedIn and resume consistency check",
            columns: ["Item", "Check", "Fix if needed"],
            rows: [
              [
                "Name",
                "Same professional name or an explainable variation.",
                "Use one consistent version across resume, LinkedIn, and email.",
              ],
              [
                "Headline",
                "Matches the target role or broad role family.",
                "Rewrite vague or outdated headlines before applying.",
              ],
              [
                "Experience dates",
                "No unexplained conflicts with the resume.",
                "Update dates or clarify contract, freelance, or part-time work.",
              ],
              [
                "Skills",
                "Important resume keywords also appear on the profile when truthful.",
                "Add supported skills and remove old terms that no longer fit.",
              ],
            ],
          },
        ],
      },
      {
        title: "Use the checker after updating the header",
        body: [
          "After adding LinkedIn, run the resume through ApplyReadyCV. Confirm the link appears in the extracted text and that the resume still scores well for completeness, job-description keywords, achievements, and application fit.",
          "A LinkedIn URL is a support signal. It does not replace strong resume evidence, and it should not be used to hide missing proof in the actual resume.",
        ],
        bullets: [
          "The LinkedIn URL appears near other contact details.",
          "The resume remains easy to scan without clicking the link.",
          "Profile dates and role direction match the application.",
          "Portfolio links are relevant, current, and professional.",
        ],
      },
    ],
    cta: {
      label: "Check your resume header",
      href: "/resume-checker",
      mode: "general",
    },
    relatedLinks: [
      {
        label: "Resume Contact Information",
        href: "/guides/resume-contact-information",
        description: "Decide what belongs in your resume header and what to leave out.",
      },
      {
        label: "Resume Checker",
        href: "/resume-checker",
        description: "Review contact details, completeness, keywords, and clarity.",
      },
      {
        label: "Freelance CV Examples",
        href: "/guides/freelance-cv-examples",
        description: "Use project and portfolio proof when freelance links matter.",
      },
    ],
    faq: [
      {
        question: "Should I include LinkedIn if my profile is not updated?",
        answer:
          "Update it first or leave it out. An outdated profile can weaken trust if it conflicts with the resume or target role.",
      },
      {
        question: "Is a custom LinkedIn URL required?",
        answer:
          "No, but a clean custom URL is easier to read and share. Use it if available and make sure it still opens correctly.",
      },
      {
        question: "Can LinkedIn replace a portfolio link?",
        answer:
          "Usually no. LinkedIn can support your profile, but designers, developers, writers, marketers, and freelancers may still need a direct portfolio or project link.",
      },
    ],
    sources: [
      {
        label: "Find your LinkedIn public profile URL",
        publisher: "LinkedIn Help",
        href: "https://www.linkedin.com/help/linkedin/answer/a522735",
      },
      {
        label: "Manage your public profile URL",
        publisher: "LinkedIn Help",
        href: "https://www.linkedin.com/help/linkedin/answer/a542685/manage-your-public-profile-url?lang=en",
      },
      {
        label: "Control your public LinkedIn profile",
        publisher: "LinkedIn Help",
        href: "https://www.linkedin.com/help/linkedin/answer/a528138",
      },
      {
        label: "Resumes",
        publisher: "Berkeley Career Engagement",
        href: "https://career.berkeley.edu/prepare-for-success/resumes/",
      },
    ],
  },
  {
    slug: "resume-cover-letter-match",
    path: "/guides/resume-cover-letter-match",
    title: "Resume and Cover Letter Match: How to Make Them Work Together",
    metadataTitle: "Resume and Cover Letter Match Guide | ApplyReadyCV",
    metaDescription:
      "Learn how to align your resume and cover letter with the same job description while keeping each document useful, specific, and non-repetitive.",
    seoKeywords: [
      "resume and cover letter match",
      "cover letter and resume",
      "tailor resume and cover letter",
      "resume cover letter alignment",
      "job description cover letter",
      "application materials checklist",
    ],
    publishedAt: "2026-07-28",
    updatedAt: "2026-07-28",
    eyebrow: "Application alignment",
    intro:
      "A resume and cover letter should support the same application story. The resume proves fit with scannable evidence. The cover letter explains why that evidence matters for this employer and role.",
    summary: [
      "Use the same job description to tailor both documents.",
      "Do not repeat the resume line by line in the cover letter.",
      "Make the resume keyword-aligned and the cover letter specific to the company, role, and evidence.",
    ],
    image: {
      src: "/guide-images/resume-cover-letter-match.svg",
      alt: "Job description connected to a resume and cover letter through shared evidence and role keywords",
      caption:
        "The resume and cover letter should use the same fit story while doing different jobs in the application.",
      width: 1200,
      height: 630,
    },
    sections: [
      {
        title: "Give each document a different job",
        body: [
          "The resume should make your relevant experience easy to scan. It needs clear headings, role keywords, tools, achievements, dates, education, and proof that connects to the posting.",
          "The cover letter should not retell every resume bullet. It should introduce your fit, explain your interest in the role or organization, and connect one or two pieces of evidence to what the employer needs.",
        ],
        bullets: [
          "Resume: evidence, keywords, scope, achievements, and chronology.",
          "Cover letter: motivation, context, selected proof, and role-specific connection.",
          "Both: truthful claims, clean writing, and direct alignment with the job description.",
          "Neither: generic filler, unsupported claims, or copied job-post language without evidence.",
        ],
      },
      {
        title: "Start with the job description",
        body: [
          "Before editing either document, mark the role's repeated skills, tools, responsibilities, outcomes, and required qualifications. Then choose the evidence from your background that most directly answers those needs.",
          "Use the resume to show the evidence in bullet form. Use the cover letter to explain the strongest match in a short narrative. This keeps the application consistent without making both documents identical.",
        ],
        bullets: [
          "Highlight hard skills, tools, certifications, and core responsibilities.",
          "Identify one or two business problems the role needs to solve.",
          "Choose matching achievements, projects, coursework, client work, or volunteer proof.",
          "Remove claims from either document if you cannot support them.",
        ],
      },
      {
        title: "Map proof across both documents",
        body: [
          "A simple mapping table prevents scattered application materials. For each important job requirement, decide where it appears in the resume and how, if at all, the cover letter expands on it.",
          "Not every requirement needs cover letter space. Save the letter for the proof that benefits from context: a career change, a project that shows fit, a local connection, a remote work habit, or a reason you understand the organization.",
        ],
        tables: [
          {
            title: "Resume and cover letter alignment map",
            columns: ["Job requirement", "Resume proof", "Cover letter angle"],
            rows: [
              [
                "Customer support and Zendesk",
                "Skills section lists Zendesk, experience bullet shows daily ticket volume.",
                "Explain how support documentation reduced repeat questions or escalations.",
              ],
              [
                "Remote collaboration",
                "Bullets mention Slack, Notion, async handoffs, and timezone coordination.",
                "Describe how you kept work moving with clear written updates.",
              ],
              [
                "Project coordination",
                "Experience bullet shows timelines, stakeholders, and deliverables.",
                "Connect that project to the employer's posted responsibilities.",
              ],
              [
                "Fresh graduate potential",
                "Education, coursework, projects, tools, and volunteer proof.",
                "Explain why the role fits your training and what evidence shows readiness.",
              ],
            ],
          },
        ],
      },
      {
        title: "Avoid common mismatch mistakes",
        body: [
          "A common mistake is using a tailored resume with a generic cover letter. Another is writing a strong cover letter while the resume does not show the keywords or experience the letter claims. Both create doubt.",
          "The reviewer should feel that the documents came from the same applicant, for the same role, on the same day. Check names, employer references, role titles, dates, and file names before submitting.",
        ],
        bullets: [
          "Do not mention the wrong company or role.",
          "Do not claim a skill in the letter that is missing from the resume.",
          "Do not paste the same paragraph into every application.",
          "Do not use a cover letter to compensate for a resume that lacks basic evidence.",
          "Do not ignore employer instructions about file type, length, or required documents.",
        ],
      },
      {
        title: "Use ApplyReadyCV as the resume check step",
        body: [
          "ApplyReadyCV reviews the resume side of the application. Paste the job description and check whether the resume includes the right role keywords, clear achievements, readable sections, and enough evidence for the application type.",
          "After the resume is stronger, use the report to decide what the cover letter should emphasize. The best cover letter often expands on one or two important proof points that already appear in the resume.",
        ],
        bullets: [
          "Run the resume with the target job description.",
          "Fix missing keywords only when they are truthful.",
          "Use the top fixes to strengthen the resume first.",
          "Write the cover letter around the strongest matching evidence.",
          "Final check: both documents support the same target role.",
        ],
      },
    ],
    cta: {
      label: "Check resume job match",
      href: "/resume-keyword-checker",
      mode: "general",
    },
    relatedLinks: [
      {
        label: "Resume Keyword Checker",
        href: "/resume-keyword-checker",
        description: "Compare your resume with the job description before writing the letter.",
      },
      {
        label: "How to Tailor a Resume to a Job Description",
        href: "/guides/how-to-tailor-resume-to-job-description",
        description: "Use the posting to choose keywords, evidence, and section focus.",
      },
      {
        label: "Resume Accomplishment Examples",
        href: "/guides/resume-accomplishment-examples",
        description: "Find stronger proof points to use in both application documents.",
      },
    ],
    faq: [
      {
        question: "Should my cover letter repeat my resume?",
        answer:
          "No. The cover letter should expand on selected evidence and explain fit for the specific role or employer. It should not restate every bullet.",
      },
      {
        question: "Should I tailor the resume or cover letter first?",
        answer:
          "Tailor the resume first because it holds the core proof. Then use the strongest resume evidence to shape the cover letter.",
      },
      {
        question: "Can I use ApplyReadyCV for cover letters?",
        answer:
          "ApplyReadyCV is primarily a resume and CV checker. You can use the resume report to decide which evidence the cover letter should emphasize.",
      },
    ],
    sources: [
      {
        label: "Cover Letters",
        publisher: "Berkeley Career Engagement",
        href: "https://career.berkeley.edu/prepare-for-success/cover-letters/",
      },
      {
        label: "Create a Resume/CV or Cover Letter",
        publisher: "Harvard Mignone Center for Career Success",
        href: "https://careerservices.fas.harvard.edu/channels/create-a-resume-cv-or-cover-letter/",
      },
      {
        label: "Resumes",
        publisher: "Berkeley Career Engagement",
        href: "https://career.berkeley.edu/prepare-for-success/resumes/",
      },
    ],
  },
  ...extraGuidePages,
  ...applicationGuides,
];

const consolidatedGuideSlugs = new Set([
  "resume-keywords-for-bpo-jobs",
  "fresh-graduate-cv-checker-guide",
  "free-resume-checker-no-email-no-sign-up",
]);

export const guidePages = allGuidePages.filter(
  (guide) => !consolidatedGuideSlugs.has(guide.slug),
);

export function getGuideBySlug(slug: string) {
  return guidePages.find((guide) => guide.slug === slug);
}

/**
 * Hero images for guides that do not define an inline `image`. Kept as a map so
 * illustrations can be added without editing each large guide object. Every
 * file is a 1200x630 branded SVG in public/guide-images.
 */
export const supplementalGuideImages: Record<string, GuideImage> = {
  "how-to-write-a-resume": {
    src: "/guide-images/how-to-write-a-resume.svg",
    alt: "Five steps to write a resume: format, header and summary, experience, skills and education, and a final check",
    caption: "Writing a resume is a repeatable five-step process, not a talent.",
    width: 1200,
    height: 630,
  },
  "resume-format-chronological-functional-combination": {
    src: "/guide-images/resume-format-chronological-functional-combination.svg",
    alt: "Chronological, functional, and combination resume layouts shown side by side",
    caption: "Chronological is the safest default; functional and combination solve specific situations.",
    width: 1200,
    height: 630,
  },
  "how-to-write-a-cover-letter": {
    src: "/guide-images/how-to-write-a-cover-letter.svg",
    alt: "A cover letter split into an opening hook, why-you, why-them, and a closing paragraph",
    caption: "A strong cover letter has four short parts: hook, why you, why them, and a clear close.",
    width: 1200,
    height: 630,
  },
  "cover-letter-examples": {
    src: "/guide-images/cover-letter-examples.svg",
    alt: "Cover letter example cards for no experience, career change, remote roles, and application emails",
    caption: "Adapt the cover letter example that matches your situation.",
    width: 1200,
    height: 630,
  },
  "resume-action-verbs-power-words": {
    src: "/guide-images/resume-action-verbs-power-words.svg",
    alt: "Weak, overused resume phrases replaced by specific action verbs",
    caption: "Swap weak phrases like 'responsible for' for specific action verbs backed by evidence.",
    width: 1200,
    height: 630,
  },
  "linkedin-headline-examples": {
    src: "/guide-images/linkedin-headline-examples.svg",
    alt: "A LinkedIn headline formula of role plus specialty plus value, with example headlines",
    caption: "Build a LinkedIn headline from role, specialty, and the value you provide.",
    width: 1200,
    height: 630,
  },
  "how-to-answer-expected-salary": {
    src: "/guide-images/how-to-answer-expected-salary.svg",
    alt: "Three ways to answer an expected salary question: give a researched range, defer politely, or ask their range",
    caption: "Research first, then choose the salary response that fits the stage of the process.",
    width: 1200,
    height: 630,
  },
  "why-not-getting-interviews": {
    src: "/guide-images/why-not-getting-interviews.svg",
    alt: "A diagnostic list of resume reasons for not getting interviews",
    caption: "Rule out the fixable resume reasons before you apply to more roles.",
    width: 1200,
    height: 630,
  },
  "resume-score-checker-guide": {
    src: "/guide-images/resume-score-checker-guide.svg",
    alt: "A resume score gauge beside the five scoring categories and their point weights",
    caption: "The score combines five categories into a prioritized edit list, not a hiring verdict.",
    width: 1200,
    height: 630,
  },
  "resume-keywords-guide": {
    src: "/guide-images/resume-keywords-guide.svg",
    alt: "A job description column and a resume column with matched keywords and one missing term",
    caption: "Compare the job description with your resume, then add only what is true.",
    width: 1200,
    height: 630,
  },
  "ats-resume-formatting-tips": {
    src: "/guide-images/ats-resume-formatting-tips.svg",
    alt: "A risky multi-column resume layout next to a clean single-column ATS-safe layout",
    caption: "Simple single-column layouts extract more reliably than heavy designs.",
    width: 1200,
    height: 630,
  },
  "how-to-tailor-resume-to-job-description": {
    src: "/guide-images/how-to-tailor-resume-to-job-description.svg",
    alt: "Three steps to tailor a resume: read the job post, match true evidence, and rewrite bullets",
    caption: "Tailoring maps real job requirements to real evidence, one role at a time.",
    width: 1200,
    height: 630,
  },
  "how-to-check-if-resume-is-ats-friendly": {
    src: "/guide-images/how-to-check-if-resume-is-ats-friendly.svg",
    alt: "A checklist of ATS-friendly checks: extractable text, standard headings, simple layout, and keyword review",
    caption: "Run a quick self-check before you upload to an application portal.",
    width: 1200,
    height: 630,
  },
  "common-cv-mistakes": {
    src: "/guide-images/common-cv-mistakes.svg",
    alt: "Common CV mistakes paired with clearer fixes for summaries and achievement bullets",
    caption: "Most CV problems are small and fixable once you can see them.",
    width: 1200,
    height: 630,
  },
  "remote-job-cv-guide": {
    src: "/guide-images/remote-job-cv-guide.svg",
    alt: "Four remote-readiness signals: async communication, collaboration tools, ownership, and measurable outcomes",
    caption: "Remote teams look for evidence of independent, written, well-documented work.",
    width: 1200,
    height: 630,
  },
  "freelance-cv-checklist": {
    src: "/guide-images/freelance-cv-checklist.svg",
    alt: "A freelance CV checklist covering service focus, selected projects, portfolio links, and outcomes",
    caption: "Freelance buyers want proof you can deliver a clear result.",
    width: 1200,
    height: 630,
  },
  "ats-vs-human-resume-review": {
    src: "/guide-images/ats-vs-human-resume-review.svg",
    alt: "Two columns comparing what ATS software checks with what a human reviewer judges",
    caption: "Your resume has to pass a parser and persuade a person.",
    width: 1200,
    height: 630,
  },
  "bpo-resume-keywords-philippines": {
    src: "/guide-images/bpo-resume-keywords-philippines.svg",
    alt: "BPO resume keyword groups: support channels, tools, metrics, and skills",
    caption: "Use BPO keywords from the job post that your real experience can support.",
    width: 1200,
    height: 630,
  },
  "virtual-assistant-resume-keywords": {
    src: "/guide-images/virtual-assistant-resume-keywords.svg",
    alt: "Virtual assistant resume keyword groups: admin support, tools, growth tasks, and communication",
    caption: "Group VA keywords by service, and prove each one with a real task.",
    width: 1200,
    height: 630,
  },
  "resume-keywords-for-customer-service-jobs": {
    src: "/guide-images/resume-keywords-for-customer-service-jobs.svg",
    alt: "Customer service resume keyword groups: channels, systems, outcomes, and proven soft skills",
    caption: "Pair each customer service keyword with a specific, believable example.",
    width: 1200,
    height: 630,
  },
  "customer-service-resume-keywords-philippines": {
    src: "/guide-images/customer-service-resume-keywords-philippines.svg",
    alt: "Customer service resume keyword groups for Philippine applicants across voice and non-voice roles",
    caption: "Match voice and non-voice roles with the keywords local employers use.",
    width: 1200,
    height: 630,
  },
  "call-center-resume-sample-philippines": {
    src: "/guide-images/call-center-resume-sample-philippines.svg",
    alt: "A call center resume sample structure with a metric-driven summary and experience",
    caption: "A clean, metric-driven structure both recruiters and ATS software can read.",
    width: 1200,
    height: 630,
  },
  "fresh-graduate-cv-philippines": {
    src: "/guide-images/fresh-graduate-cv-philippines.svg",
    alt: "Evidence sources for a fresh graduate CV: OJT and internships, projects, leadership, and certifications",
    caption: "No work history yet? Use the OJT, project, and volunteer proof you already have.",
    width: 1200,
    height: 630,
  },
  "local-job-cv-philippines": {
    src: "/guide-images/local-job-cv-philippines.svg",
    alt: "A checklist for local Philippine job CVs: contact and location, availability, work history, and qualifications",
    caption: "Make the practical hiring details easy for a local employer to find.",
    width: 1200,
    height: 630,
  },
  "remote-cv-template-structure": {
    src: "/guide-images/remote-cv-template-structure.svg",
    alt: "A remote CV section order: header with timezone, remote summary, skills and tools, and experience",
    caption: "Order the sections so remote readiness is obvious in the first screen.",
    width: 1200,
    height: 630,
  },
  "freelance-cv-examples": {
    src: "/guide-images/freelance-cv-examples.svg",
    alt: "Freelance CV example cards for a virtual assistant, a designer, and a writer or marketer",
    caption: "Lead with the service, then prove it with a selected project.",
    width: 1200,
    height: 630,
  },
};

/** Resolve a guide's hero image: an inline image wins, then the supplemental map. */
export function getGuideHeroImage(guide: GuidePage): GuideImage | undefined {
  return guide.image ?? supplementalGuideImages[guide.slug];
}

// Reusable link objects for the newest guides, so older guides can link back to
// them (reciprocal internal linking / topic clusters) without editing each
// large guide object. Merged into the sidebar in guide-article-layout.
const NEW_GUIDE_LINKS = {
  writeResume: {
    label: "How to Write a Resume",
    href: "/guides/how-to-write-a-resume",
    description: "The full step-by-step process from a blank page to a final check.",
  },
  formats: {
    label: "Resume Format Guide",
    href: "/guides/resume-format-chronological-functional-combination",
    description: "Chronological vs functional vs combination — which layout to use.",
  },
  writeCover: {
    label: "How to Write a Cover Letter",
    href: "/guides/how-to-write-a-cover-letter",
    description: "A simple structure plus an honest example you can adapt.",
  },
  coverExamples: {
    label: "Cover Letter Examples",
    href: "/guides/cover-letter-examples",
    description: "Situation-based examples for no experience, career change, and remote roles.",
  },
  actionVerbs: {
    label: "Resume Action Verbs & Power Words",
    href: "/guides/resume-action-verbs-power-words",
    description: "Strong verbs to use and weak words to cut, paired with evidence.",
  },
  linkedinHeadline: {
    label: "LinkedIn Headline Examples",
    href: "/guides/linkedin-headline-examples",
    description: "Copy-ready headline formulas by role and job-search status.",
  },
  expectedSalary: {
    label: "How to Answer Expected Salary",
    href: "/guides/how-to-answer-expected-salary",
    description: "Safe ways to respond on application forms and in email.",
  },
  whyNoInterviews: {
    label: "Why You're Not Getting Interviews",
    href: "/guides/why-not-getting-interviews",
    description: "A resume diagnostic for when applications get no response.",
  },
} as const satisfies Record<string, GuideLink>;

/**
 * Extra contextual links from established guides to the newer cluster guides.
 * Keyed by the OLDER guide's slug. Appended (deduped) to that guide's own
 * relatedLinks in the article sidebar so the new guides earn inbound links.
 */
export const supplementalRelatedLinks: Record<string, GuideLink[]> = {
  "freelance-cv-examples": [
    { label: "Graphic design resume keywords", href: "/resume-keywords/graphic-design-creative", description: "Show what you designed, who used it and how you handled revisions." },
  ],
  "resume-keywords-for-customer-service-jobs": [
    { label: "Customer support bullet examples", href: "/resume-keywords/customer-support", description: "Turn ticket handling and escalations into specific resume bullets." },
  ],
  "remote-job-cv-guide": [
    { label: "Project management keywords", href: "/resume-keywords/project-management", description: "Show how you tracked deadlines and coordinated a distributed team." },
  ],
  "resume-keywords-guide": [
    { label: "Resume keywords by job role", href: "/resume-keywords", description: "Choose a role to see relevant tools and examples of how to describe your work." },
  ],
  "fresh-graduate-cv-philippines": [
    { label: "OJT resume sample", href: "/guides/ojt-resume-sample-philippines", description: "Adapt a student project for a placement application." },
  ],
  "how-to-write-a-cover-letter": [
    { label: "How to email a resume", href: "/guides/how-to-email-a-resume", description: "Choose a subject line and introduce your attachments." },
  ],
  "resume-summary-examples": [
    NEW_GUIDE_LINKS.writeResume,
    NEW_GUIDE_LINKS.actionVerbs,
    NEW_GUIDE_LINKS.linkedinHeadline,
  ],
  "resume-accomplishment-examples": [
    NEW_GUIDE_LINKS.actionVerbs,
    NEW_GUIDE_LINKS.writeResume,
  ],
  "resume-skills-section-guide": [
    NEW_GUIDE_LINKS.actionVerbs,
    { label: "Listing certifications", href: "/guides/certifications-on-resume", description: "Separate training and scheduled exams from active credentials." },
  ],
  "resume-contact-information": [
    NEW_GUIDE_LINKS.writeResume,
    { label: "Asking for a job reference", href: "/guides/how-to-ask-for-a-job-reference", description: "Get permission before sharing contact details." },
  ],
  "how-to-email-a-resume": [
    { label: "Application follow-up emails", href: "/guides/job-application-follow-up-email", description: "Decide when and how to check on a submitted application." },
  ],
  "cv-vs-resume-difference": [NEW_GUIDE_LINKS.writeResume, NEW_GUIDE_LINKS.formats],
  "no-experience-cv-guide": [
    NEW_GUIDE_LINKS.writeResume, NEW_GUIDE_LINKS.writeCover,
    { label: "Projects on a resume", href: "/guides/projects-on-resume", description: "Describe your part in a team assignment." },
  ],
  "linkedin-url-on-resume": [NEW_GUIDE_LINKS.linkedinHeadline],
  "resume-cover-letter-match": [
    NEW_GUIDE_LINKS.writeCover,
    NEW_GUIDE_LINKS.coverExamples,
    NEW_GUIDE_LINKS.expectedSalary,
  ],
  "career-change-resume-guide": [
    NEW_GUIDE_LINKS.formats,
    NEW_GUIDE_LINKS.coverExamples,
  ],
  "employment-gap-on-resume": [NEW_GUIDE_LINKS.formats],
  "one-page-vs-two-page-resume": [NEW_GUIDE_LINKS.formats],
  "how-to-check-if-resume-is-ats-friendly": [NEW_GUIDE_LINKS.formats],
  "common-cv-mistakes": [NEW_GUIDE_LINKS.whyNoInterviews],
  "ats-vs-human-resume-review": [NEW_GUIDE_LINKS.whyNoInterviews],
  "how-to-tailor-resume-to-job-description": [NEW_GUIDE_LINKS.whyNoInterviews],
  "resume-score-checker-guide": [NEW_GUIDE_LINKS.whyNoInterviews],
  "bpo-resume-keywords-philippines": [
    NEW_GUIDE_LINKS.expectedSalary,
    { label: "BPO to VA resume rewrite", href: "/guides/bpo-to-va-resume", description: "Translate contact center duties into client support examples." },
  ],
  "virtual-assistant-resume-keywords": [
    { label: "Your first VA portfolio", href: "/guides/virtual-assistant-portfolio", description: "Demonstrate inbox management with a practice assignment." },
  ],
};

/** A guide's own relatedLinks plus any supplemental links, deduped by href. */
export function getGuideRelatedLinks(guide: GuidePage): GuideLink[] {
  const extra = supplementalRelatedLinks[guide.slug] ?? [];
  const seen = new Set(guide.relatedLinks.map((link) => link.href));
  return [...guide.relatedLinks, ...extra.filter((link) => !seen.has(link.href))];
}

/**
 * Concise, self-contained direct answers for question-style guides, rendered as
 * a lead "quick answer" block to target featured snippets. Kept as a map so it
 * can be extended without editing each guide object.
 */
export const guideAnswers: Record<string, string> = {
  "cv-vs-resume-difference":
    "A resume is a short (usually one-page) summary of the skills and recent experience most relevant to a specific job — the norm in the US and the Philippines. A CV (curriculum vitae) is a longer, complete record of your career and academic history, standard in the UK, EU, and academia.",
  "one-page-vs-two-page-resume":
    "Use one page if you have under about 10 years of relevant experience, and two pages when extra roles, achievements, or technical detail genuinely support the job. Length matters less than relevance: never pad to fill a second page, and never shrink text to force everything onto one.",
  "resume-format-chronological-functional-combination":
    "Most job seekers should use the reverse-chronological format (most recent job first) because recruiters and ATS software expect it. Use a combination format to lead with skills while keeping a clear timeline, and be cautious with purely functional formats, which hide dates and can raise recruiter suspicion.",
  "how-to-answer-expected-salary":
    "Research a realistic market range first, then either give that range, politely defer until you know more about the role, or ask for the employer's budgeted range. On a required application field, enter a researched range or your target figure rather than a single fixed, non-negotiable number.",
  "why-not-getting-interviews":
    "If applications get no response, check the resume first: is it tailored to each job, readable by ATS software, using the posting's keywords, and showing measurable achievements instead of duties? Role fit and application volume matter too, but these fixable resume issues are the most common cause worth ruling out.",
  "best-resume-file-format-for-ats":
    "Submit a PDF unless the posting or application form specifically asks for a Word (.docx) file. Both are readable by modern ATS software; a text-based PDF preserves your layout while some older systems parse .docx more reliably — so always follow the employer's stated instruction first.",
};

/** Resolve a guide's featured-snippet answer: inline field wins, then the map. */
export function getGuideAnswer(guide: GuidePage): string | undefined {
  return guide.answer ?? guideAnswers[guide.slug];
}
