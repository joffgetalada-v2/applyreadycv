import type { RoleKeywordContent } from "@/lib/role-keyword-pages";

// Unique, per-role editorial content for the /resume-keywords/[role] pages.
// Keyword/title/proof data comes from lib/analyzer/roleTaxonomy.ts (matched by
// roleId). Empty array = the whole cluster (route, hub, sitemap) stays inactive.
// First batch: 5 tech roles (2026-09). Add more roleId entries to expand.
export const roleKeywordContent: RoleKeywordContent[] = [
  {
    "roleId": "it-support-helpdesk",
    "metaTitle": "Resume Keywords for IT Support / Helpdesk | ApplyReadyCV",
    "metaDescription": "Pick truthful resume keywords for IT support / helpdesk jobs: ticketing, Active Directory, Microsoft 365, and endpoint terms backed by real experience.",
    "intro": "IT support and helpdesk resumes get scanned for two things at once: the tools you actually touched and the way you move a ticket from first contact to resolution. A hiring manager for a service desk wants to see that you can reset an account in Active Directory, unblock a Microsoft 365 sign-in, and image a laptop, not just that you enjoy helping people. This page shows how to work the core keywords into real support work so they read as evidence rather than a skills dump.",
    "why": "Helpdesk and service desk hiring is high-volume, so postings are written as checklists and the first screen is often a keyword filter. A recruiter searching an ATS for \"Active Directory,\" \"Microsoft 365,\" \"ticketing,\" or \"VPN\" is trying to separate people who have run these systems from people who have only heard of them. The terms also carry a hidden signal about tier and scope: \"troubleshooting\" and \"desktop support\" read as tier-1 hands-on work, while \"incident management,\" \"escalation,\" and \"root cause\" read as someone who owns a problem past the first call. Because the same job title can mean anything from password resets to endpoint administration, the keywords are how a reviewer places you on that ladder in a few seconds. That only works when each term sits next to proof, the ticketing system you used, the size of the environment you supported, the resolution or SLA numbers you can defend, otherwise a matched keyword collapses the moment someone asks a follow-up question in the interview.",
    "placementTips": [
      "Name the ticketing system, not just \"ticketing.\" Write ServiceNow, Jira Service Management, Zendesk, or Freshservice in your skills line and again in a bullet that shows volume, such as tickets handled per shift. A specific tool plus a number survives both ATS filters and recruiter follow-ups.",
      "Put the environment behind \"Active Directory\" and \"Microsoft 365.\" Managed user accounts in Active Directory and Microsoft 365 for around 300 staff across two sites says far more than \"AD/M365 experience,\" and it lets a reviewer gauge your scope.",
      "Reserve seniority terms for real ownership. Use incident management, escalation, or root cause only where you actually drove a case past tier 1, and name what you escalated to or the recurring issue you traced and fixed so the term is backed by an example.",
      "Front-load a technical skills section with the exact nouns from the posting. Helpdesk searches lean on hard terms like VPN, endpoint, remote support (RMM) tools, imaging, and DNS/DHCP, so mirror the job post wording where it is true and keep it out of a graphic or table that plain-text extraction might drop."
    ],
    "examples": [
      {
        "weak": "Responsible for fixing computer problems and helping users.",
        "improved": "Resolved 30-40 hardware, Windows, and Microsoft 365 tickets per day through a Zendesk queue, escalating network and VPN issues to tier 2 with documented troubleshooting steps."
      },
      {
        "weak": "Used Active Directory and did account stuff.",
        "improved": "Managed Active Directory accounts, group membership, and password resets for roughly 250 endpoints, reducing repeat access tickets by standardizing a new-hire onboarding checklist."
      }
    ],
    "faq": [
      {
        "question": "Which keywords matter most for a tier-1 helpdesk resume?",
        "answer": "Lead with the hands-on nouns a service desk screens for: troubleshooting, ticketing (name the system), Active Directory, Microsoft 365, desktop support, VPN, and endpoint. These map to daily tier-1 work such as password resets, account setup, hardware fixes, and connectivity issues, so they are the terms most likely to match both an ATS search and the interviewer's first questions. Add each one only where you can point to real tickets or an environment you actually supported."
      },
      {
        "question": "Should I list Active Directory if I only reset passwords and unlocked accounts?",
        "answer": "Yes, but scope it honestly. \"Reset passwords and unlocked accounts in Active Directory\" is accurate and still matches the keyword, whereas claiming you \"administered Active Directory\" when you never touched group policy, OUs, or account provisioning is the kind of overstatement that falls apart in a technical interview. Describe exactly what you did in AD and let the reviewer judge the level."
      },
      {
        "question": "How do I show I am ready to move up from helpdesk to a systems or escalation role?",
        "answer": "Use the seniority signals, escalation, incident management, root cause, and systems administration, but attach each to an example. Instead of just listing \"incident management,\" write about an outage you helped coordinate or a recurring problem you traced to a root cause and fixed for good. That proof is what tells a hiring manager you handle work past the first call, which no amount of keyword listing can fake."
      }
    ]
  },
  {
    "roleId": "technical-support",
    "metaTitle": "Resume Keywords for Technical Support Jobs | ApplyReadyCV",
    "metaDescription": "See the resume keywords for technical support roles: troubleshooting, ticket handling, escalation, diagnostics, and SaaS tools, used only where they are true.",
    "intro": "Technical support sits between the customer and the product, so a Technical Support Associate, Product Support Specialist, or Support Engineer resume has to prove two things at once: that you can calm a frustrated user and that you can actually diagnose what broke. Recruiters and applicant tracking systems scan for the tools and troubleshooting language that separate product support from general call handling. This page shows how to use those keywords truthfully, so your resume reads like someone who has closed real tickets rather than someone who copied a job post.",
    "why": "Technical support keywords matter here because the role is easy to misread on paper. A resume that only says \"answered customer inquiries\" reads like generic customer service, so a recruiter filtering for product support or SaaS experience may skip it, and an ATS matching a job description for Zendesk, Freshdesk, or Intercom will not surface a resume that never names the tool. The words a hiring team looks for map to the actual workflow: troubleshooting and diagnostics show you can isolate a problem, support tickets and ticket handling show you work inside a queue and an SLA, escalation shows you know when an issue leaves your hands, and knowledge base shows you document fixes so the next agent is faster. Naming the product area and the stack also signals ramp time, because a candidate who already understands API errors, logs, or account configuration needs less training. The goal is not to load every term but to make the ones you can defend easy to find, since a reviewer often decides in seconds whether your experience is the technical kind or the front-desk kind.",
    "placementTips": [
      "Put your ticketing and support stack in a dedicated skills line, but list only tools you have actually used. If you worked in Zendesk day to day and only touched Freshdesk during a migration, say that rather than presenting both as equal experience.",
      "Use the summary or title line to state your tier and product area honestly. 'Tier 2 Technical Support Associate on a SaaS billing account' tells a reviewer more than 'experienced support professional', and if you came from a BPO technical account, naming the product type (software, telco, hardware, or SaaS) helps a reader place your experience quickly.",
      "In experience bullets, pair the troubleshooting verb with what you diagnosed and where it went next: reproduced the issue, checked the logs, and escalated a confirmed bug to engineering. One bullet like that naturally carries troubleshooting, diagnostics, bug triage, and escalation without keyword stuffing.",
      "Frame knowledge base and documentation work as ownership, not chores. 'Wrote and maintained knowledge base articles for recurring issues' supports both technical documentation and knowledge base ownership, which are the signals that move an entry-level support resume toward a Tier 2 or Tier 3 one."
    ],
    "examples": [
      {
        "weak": "Helped customers with technical issues over chat and email.",
        "improved": "Resolved 25-30 daily chat and email tickets in Zendesk, troubleshooting login, sync, and billing errors, and escalated confirmed bugs to engineering with clear reproduction steps."
      },
      {
        "weak": "Responsible for product support and escalations.",
        "improved": "Owned Tier 2 escalations for a SaaS analytics product, reproduced reported defects using account logs, and documented fixes in the knowledge base to reduce repeat tickets."
      }
    ],
    "faq": [
      {
        "question": "What is the difference between technical support and customer support keywords on a resume?",
        "answer": "Both handle customers, but technical support keywords point at the product and the diagnosis: troubleshooting, diagnostics, bug triage, support tickets, and a specific stack like Zendesk, Freshdesk, or Intercom. If your work involved reproducing issues, reading logs, or escalating to engineering, use those terms so the resume does not read as general call handling. Keep 'customer service' where it is accurate, but it should not be the strongest signal for a product support or support engineer role."
      },
      {
        "question": "I do not have a 'Tier 2' or 'Tier 3' job title. Can I still use those seniority keywords?",
        "answer": "Only if the work backs it up. If you regularly owned escalations, handled issues other agents could not resolve, or maintained the knowledge base, describe that plainly, for example 'handled escalated tickets other agents could not resolve' or 'owned the knowledge base for the billing product', even if your official title was Technical Support Associate. Do not relabel yourself Tier 3 to match a posting; describe the responsibility and let the reader draw the conclusion."
      },
      {
        "question": "Should I list every helpdesk tool in the job description even if I have only used one?",
        "answer": "No. Add only the tools you have real experience with. If a posting asks for Intercom and you have used Zendesk, list Zendesk and note in a bullet or interview that your ticketing workflow transfers. Padding a skills line with Freshdesk, Intercom, and diagnostics tools you have never opened is easy to expose in a technical interview and weakens the credibility of the terms you can actually defend."
      }
    ]
  },
  {
    "roleId": "software-development",
    "metaTitle": "Resume Keywords for Software Development Jobs | ApplyReadyCV",
    "metaDescription": "Resume keywords for software development jobs: languages, backend, APIs, databases, testing, and Git, placed with proof recruiters and engineers can verify.",
    "intro": "Software development resume keywords should make it easy to see what you build, the languages and tools you actually use, and how your code reaches production. Recruiters skim for the stack first, then a hiring engineer reads your bullets asking whether you ship, test, and version work like a teammate would. Terms like backend, API, database, and unit tests only earn their place when a real project sits behind them.",
    "why": "Engineering roles are filtered on stack fit before anything else. When a posting names Python, Node.js, or a specific database, an ATS or search filter often ranks resumes on those exact tokens, and a technical recruiter scans the top third of the page for the same words before forwarding you to the hiring manager, so the precise spelling matters (Node.js, not \"Node\"; PostgreSQL, not just \"SQL\"). But software hiring has a second gate the parser never sees: a developer reads your experience bullets and asks whether your code would survive their review. That is why git, unit tests, code review, and API development carry weight only when the surrounding bullet shows the feature you shipped, the bug you debugged, or the design decision you made. A row of \"JavaScript, TypeScript, Python, Java\" with nothing behind it reads as a checklist; the same words tied to something you built and maintained read as experience. Favor the concrete language and framework names from the job post over umbrella terms like \"programming,\" because both the filter and the interviewer match on specifics, and be ready to defend every keyword in a technical screen where someone may ask you to write in it.",
    "placementTips": [
      "Put a short, scannable tech stack near the top, grouped so both a recruiter and the ATS find languages, frameworks, databases, and tooling fast, and copy the exact spelling from the posting (Node.js, TypeScript, PostgreSQL, Git) rather than casual shorthand.",
      "Prove the verbs in experience bullets instead of the skills list: shipped, built, debugged, and reviewed should sit next to the feature, service, or endpoint they acted on, with the language or framework named inline.",
      "Reserve seniority terms such as architecture, technical design, code review, and mentored engineers for bullets where you genuinely owned that scope; a junior resume is stronger claiming \"wrote unit tests and opened pull requests\" honestly than borrowing lead-level language it can't back up.",
      "Show how the code reached users, not just that it existed: name version control (Git/GitHub), testing, and the review or deploy step, because \"shipped features\" means little to an engineer without a hint of how it got there."
    ],
    "examples": [
      {
        "weak": "Worked on the backend of a web application.",
        "improved": "Built and maintained REST API endpoints in Node.js and Express for a booking feature, backed by a PostgreSQL database, with unit tests and pull-request review before each merge."
      },
      {
        "weak": "Responsible for fixing bugs and writing code in Python.",
        "improved": "Debugged and shipped a Python data-import feature that replaced a manual CSV process for the operations team, adding unit tests so the error stopped recurring."
      }
    ],
    "faq": [
      {
        "question": "Should I list every programming language I have ever touched?",
        "answer": "No. List the languages and frameworks you can actually write and discuss in a technical screen, and lead with the ones the job post names. A short, honest stack such as JavaScript, TypeScript, and Node.js beats a long row where half the entries you used once in a tutorial, because interviewers often pick a keyword straight off your resume and ask you to code in it."
      },
      {
        "question": "I am a junior developer with mostly personal or bootcamp projects. Which keywords are fair to use?",
        "answer": "Any keyword a real project supports. If you built a full-stack app with a React frontend and a Node.js and Express API on a PostgreSQL database, used Git and GitHub, and wrote unit tests, all of those terms are fair game, and personal or bootcamp work counts. Link the repo or describe the feature so \"shipped features\" has evidence, and hold off on seniority terms like architecture or mentored engineers until you have actually done that work."
      },
      {
        "question": "What is the difference between keywords that pass the ATS and ones that impress an engineer?",
        "answer": "Filters match tokens, so exact tool and language names near the top of the resume get you onto the shortlist. An engineer reading your bullets is judging proof: whether API development, database design, testing, and code review sit next to something you clearly built, debugged, or owned. You need both. Get the stack words in for the filter, then make every one of them defensible in the experience section for the human who reads next."
      }
    ]
  },
  {
    "roleId": "web-development",
    "metaTitle": "Resume Keywords for Web Development Jobs | ApplyReadyCV",
    "metaDescription": "The resume keywords for web development that ATS filters and lead developers actually scan for, plus honest tips on placing frontend, React, and CMS terms.",
    "intro": "Web development resumes get read twice: first by an ATS matching your bullets to a required stack, then by a lead developer who wants to see something you actually shipped. The keywords that survive both are the ones tied to real work, a live site you launched, a component you built, a CMS you maintained, not a wall of framework names. Whether you write frontend for a product team or build WordPress and Shopify sites for clients, this page shows where those terms belong and how to keep them honest.",
    "why": "In web development, keywords do two different jobs, and both matter. The ATS is looking for a match between the job post's stack and the words on your resume, so if a role asks for React and Next.js and you only wrote \"JavaScript frameworks,\" you may not rank. But the moment a human opens your resume, a hiring lead is skimming for proof you can do the work, not counting buzzwords, which is why terms like responsive design, CMS, and site performance carry more weight when they sit next to something you launched. Web development is unusually verifiable: a recruiter can open your portfolio or a live website in seconds and see whether the frontend, the responsive layout, and the accessibility hold up. That cuts both ways. Exact-match wording (matching \"WordPress\" or \"Next.js\" to the posting) helps you clear the filter, but padding your skills line with tools you can't discuss in a screen share tends to surface fast in the technical interview. The strongest resumes mirror the job's language where it's true, tie each keyword to a shipped result, and leave out the frameworks you've only read about.",
    "placementTips": [
      "Keep a short Skills or Tech Stack line for exact-match scanning (e.g. HTML, CSS, JavaScript, React, Next.js, WordPress, Shopify), then prove the same terms inside your bullets with something you actually built or shipped.",
      "Put a live website, portfolio, or GitHub link near the top. Frontend and CMS work is a show-me field, and a working URL lets a recruiter verify your responsive design, accessibility, and site performance claims without guessing.",
      "Mirror the posting's exact spelling and casing, since the ATS treats them as different tokens: React vs ReactJS, Next.js vs NextJS, WordPress vs Wordpress, front end vs frontend. Match the version the job uses.",
      "Only claim what you can defend on a screen share. If you did light content edits, write \"updated site content in the WordPress CMS,\" not \"WordPress development\"; save senior terms like design system, technical lead, and performance optimization for roles where you genuinely owned that work."
    ],
    "examples": [
      {
        "weak": "Made websites for clients using WordPress and did some SEO.",
        "improved": "Built and launched WordPress sites for small-business clients, handling theme setup, responsive layout, and on-page SEO, then trained owners to update their own content in the CMS."
      },
      {
        "weak": "Good at frontend and experienced with React.",
        "improved": "Developed a customer dashboard front end in React and Next.js, turning Figma designs into reusable components and improving Lighthouse performance scores with image lazy-loading and code-splitting."
      }
    ],
    "faq": [
      {
        "question": "Should I list every framework and tool I've ever touched?",
        "answer": "No. List the stack you can actually defend in a technical screen and prioritize what the job post names. A long list of frameworks you can't discuss when a lead developer asks a follow-up question works against you, while three or four tools tied to real, shipped work reads as credible."
      },
      {
        "question": "Do I really need a portfolio or live links on a web developer resume?",
        "answer": "Effectively yes. Web development is one of the few fields where a recruiter can verify your work in seconds, so a live website, deployed project, or portfolio URL near the top does more than any adjective. It lets them check your responsive design, site performance, and accessibility directly instead of taking your word for it."
      },
      {
        "question": "I build WordPress and Shopify sites as a freelancer or VA for overseas clients. How do I word that so it still ranks?",
        "answer": "Name the platforms and the outcome, not the arrangement. \"Built and maintained Shopify stores and WordPress sites for US and AU clients, including responsive layouts and CMS setup\" scans far better than \"did web tasks for clients.\" Keep it truthful about whether you developed the sites or mainly handled content updates, since that difference comes up quickly in a screen share."
      }
    ]
  },
  {
    "roleId": "qa-software-testing",
    "metaTitle": "Resume Keywords for QA / Software Testing Jobs | ApplyReadyCV",
    "metaDescription": "See the resume keywords for QA / software testing jobs that ATS and recruiters scan for, and how to back test cases, Jira, Selenium and Playwright with proof.",
    "intro": "QA and software testing resumes get filtered on a specific vocabulary: the artifacts you produce (test cases, bug reports), the cycles you run (regression testing, UAT, release testing), and the stack you touch (Jira, Selenium, Playwright). A recruiter skimming for a Manual QA Tester or Junior QA Analyst is checking whether you have actually written and executed tests, not just sat near a product team. This page shows where those keywords belong on the page and how to back each one with something you could walk through in an interview.",
    "why": "QA job descriptions are unusually literal, so the exact match matters. A posting will name the specific test types it cares about (regression testing, UAT, release testing) and the specific tools (Jira for bug tracking, Selenium or Playwright for automated tests), and an ATS ranks your resume partly on whether those same strings appear. Recruiters then read the same words differently: they use them to separate someone who runs manual testing from someone who can build an automation framework, and to confirm you understand the defect lifecycle rather than just the word \"bug.\" That is why proof signals like test cases, bug reports, and defect tracking carry more weight than the umbrella phrase quality assurance on its own. Anyone can type \"quality assurance\"; only someone who has done the work can describe the test plans they wrote or the coverage they measured. Match the tools and test types you have genuinely used and leave off the ones you have only read about, because a QA interviewer will ask you to open Jira, explain a Selenium locator, or reproduce a defect, and the gap between the resume and the answer shows immediately.",
    "placementTips": [
      "Put your genuine stack in a dedicated Skills or Tools line so the ATS finds exact matches, for example Jira, Selenium, Playwright alongside test types like regression testing and UAT. List only what you have actually used, in the same wording the job post uses.",
      "In experience bullets, pair each keyword with an artifact and a cycle. \"Wrote test cases\" reads as filler until it becomes \"wrote test cases for the checkout flow during regression testing\" -- the context is what a recruiter is scanning for.",
      "Mirror the posting's terminology instead of doubling up. If the job says defect tracking, write defect tracking; if it says bug tracking, use that. Forcing both to hit keywords looks padded when you did one thing under one name.",
      "Reserve seniority signals like test strategy, automation framework, and test coverage for work you actually designed or owned, not work you only executed. Claiming test strategy on a junior resume invites a question you may not be able to answer."
    ],
    "examples": [
      {
        "weak": "Responsible for testing the application and reporting issues.",
        "improved": "Wrote and executed manual test cases for each release, logged defects in Jira with reproducible steps, and re-tested fixes through to closure to confirm regressions were resolved."
      },
      {
        "weak": "Did automation testing for the web app.",
        "improved": "Built automated UI tests in Playwright covering the login and checkout flows, added them to the regression suite, and reported failures with steps, expected result, and actual result."
      }
    ],
    "faq": [
      {
        "question": "Should I list both Selenium and Playwright if I have only used one?",
        "answer": "No. List the one you have actually written tests in. QA interviews get concrete fast -- you may be asked to explain a locator strategy or debug a flaky test -- so a tool on your resume you cannot discuss costs you more credibility than the missing keyword saves you. Add the second only after you have built something real with it."
      },
      {
        "question": "I only do manual testing. Do automation keywords put me at a disadvantage?",
        "answer": "Not for roles that ask for manual work, and many QA Tester and Manual QA Tester postings are explicitly manual. Padding in Selenium or automation framework to look broader tends to backfire in screening. Lead with your real strengths -- test cases, regression testing, UAT, and defect tracking in Jira -- and match the posting in front of you rather than an idealized one."
      },
      {
        "question": "How should keywords differ between a junior and a more senior QA resume?",
        "answer": "Execution words versus design words. A Junior QA Analyst resume should be dense with the doing: test cases, bug reports, regression and release testing. Seniority signals like test strategy, automation framework, and test coverage tell a recruiter you shaped the approach, not just ran it, so use them only where you genuinely owned that decision -- a screener will probe, and an unsupported claim is easy to expose."
      }
    ]
  }
];
