import type { RoleKeywordContent } from "@/lib/role-keyword-pages";

// Unique, per-role editorial content for the /resume-keywords/[role] pages.
// Keyword/title/proof data comes from lib/analyzer/roleTaxonomy.ts (matched by
// roleId). Empty array = the whole cluster (route, hub, sitemap) stays inactive.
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
  },
  {
    "roleId": "data-entry-admin-support",
    "metaTitle": "Resume Keywords for Data Entry / Admin Support Jobs | ApplyReadyCV",
    "metaDescription": "The resume keywords for data entry and admin support roles: accuracy, spreadsheets, Excel, records, and scheduling — placed where your real work backs them up.",
    "intro": "Data entry and admin support resumes are scanned for two things: proof that your work is accurate and proof that you keep an office organized. A reviewer wants to see the tools you use every day — Excel, Google Sheets, a records or CRM system — and some sign that your numbers can be trusted. Terms like data accuracy, records management, and document processing only help when a real task and a real volume sit behind them.",
    "why": "Admin and data-entry hiring is high-volume, so postings read like checklists and the first screen is often an automated filter. A recruiter searching for Excel, spreadsheets, data entry, or scheduling is separating people who have actually run these tasks from people who list them out of habit. The words also signal how much you can be trusted to work unsupervised: accuracy, data validation, and records management read as careful and detail-driven, while process improvement and office coordination read as someone who can own a workflow, not just complete tickets. Because the same job title covers everything from typing forms to running a back office, the keywords are how a reviewer places you in a few seconds. That only holds up when each term sits next to evidence — the system you used, the daily volume, or the error rate you kept low — otherwise a matched keyword falls apart the moment an interviewer asks how you check your own work.",
    "placementTips": [
      "Name the tools, not just \"data entry.\" Write Excel, Google Sheets, and the specific CRM or database you used, and repeat the strongest one in a bullet with a volume figure, such as records processed per day. A named tool plus a number survives both ATS filters and interview follow-ups.",
      "Turn accuracy into a claim you can defend. \"Maintained 99% data accuracy across 400+ daily entries\" says far more than \"detail-oriented,\" and it gives a reviewer a concrete reason to trust you with their records.",
      "Show the scope of what you organized. Managed filing, scheduling, and document control for a 15-person office signals real admin coordination, not just typing, and lets a reader gauge how much you can handle.",
      "Keep the layout plain and put the hard terms in a simple skills line. Data-entry and admin screens lean on exact nouns like spreadsheets, records management, document processing, and scheduling, so mirror the job-post wording where it is true and keep it out of a graphic or table that plain-text extraction might drop."
    ],
    "examples": [
      {
        "weak": "Did data entry and office tasks.",
        "improved": "Entered and verified 400+ records per day in Excel and the company CRM, keeping data accuracy above 99% during month-end peaks."
      },
      {
        "weak": "Helped keep the office organized.",
        "improved": "Managed filing, document control, and calendar scheduling for a 12-person team, cutting misfiled records by standardizing a naming and folder system."
      }
    ],
    "faq": [
      {
        "question": "Which keywords matter most for a data entry resume?",
        "answer": "Lead with the hands-on nouns a reviewer screens for: data entry, data accuracy, Excel or Google Sheets, records management, document processing, and scheduling. These map to daily work such as typing, verifying, filing, and organizing, so they are the terms most likely to match both an ATS search and the first interview questions. Add each one only where you can point to a real system you used or a volume you handled."
      },
      {
        "question": "How do I stand out when everyone lists \"detail-oriented\"?",
        "answer": "Replace the adjective with a number. Instead of \"detail-oriented data entry clerk,\" write the daily volume and the accuracy you maintained, or the error rate you reduced. A measurable claim is far more convincing than a self-description, and it is the kind of proof that keeps a keyword credible in an interview."
      },
      {
        "question": "Is admin support experience worth listing for a data entry role?",
        "answer": "Yes. Scheduling, filing, document control, and basic reporting all show you can keep information organized and work independently, which is exactly what data-entry employers want. List the admin tasks you actually did and name the tools, rather than padding the resume with duties you only touched once."
      }
    ]
  },
  {
    "roleId": "virtual-assistant",
    "metaTitle": "Resume Keywords for Virtual Assistant Jobs | ApplyReadyCV",
    "metaDescription": "Virtual assistant resume keywords that convert: calendar and inbox management, CRM, client communication, and the tools clients search for — used truthfully.",
    "intro": "A virtual assistant resume or profile has to answer one question fast: what can you take off a busy client's plate? Clients and platforms scan for the services you run — inbox and calendar management, research, CRM updates, appointment setting — and the tools you use to run them. Words like Google Workspace, client communication, and administrative support only earn their place when a real task and outcome sit behind them.",
    "why": "VA hiring, especially remote and on freelance platforms, is a keyword-first process. A client or a marketplace search for calendar management, email management, CRM, or appointment setting is trying to match a specific need, so a profile that only says \"hardworking VA\" gets skipped. The terms also signal your level: inbox management and scheduling read as core support, while client onboarding, workflow improvement, and executive support read as someone who can own a process and be trusted with a founder's time. Because \"virtual assistant\" can mean anything from data entry to running operations, the keywords are how a client places you before they ever message you. That only works when each service is backed by proof — the tool you used, the client type, or the result (an inbox cleared, a calendar kept conflict-free) — otherwise the term reads as a wish list rather than experience, and it collapses on the first discovery call.",
    "placementTips": [
      "Lead with a clear service focus, not a job title. \"Virtual assistant for inbox management, calendar coordination, and CRM updates\" tells a client what you do in one line, which matters more on a profile than a generic headline.",
      "Name the stack clients search for. List Google Workspace, Microsoft Office, the CRM (HubSpot, Salesforce, or similar), and scheduling and communication tools you actually use, then show one in a bullet that includes a task and an outcome.",
      "Prove each service with a result. \"Managed a 3-inbox setup and kept response time under 2 hours\" or \"booked 20+ appointments a week\" beats \"handled admin tasks,\" and it lets a client picture the relief you provide.",
      "Show remote-work signals. Mention written client updates, documentation or SOPs, and time-zone coordination — these tell a client you can work independently, which is the whole point of hiring a VA."
    ],
    "examples": [
      {
        "weak": "Did admin and email tasks for clients.",
        "improved": "Managed inbox and calendar for a US-based founder across time zones, clearing a 2,000-email backlog and keeping the schedule conflict-free with same-day confirmations."
      },
      {
        "weak": "Used different online tools.",
        "improved": "Ran lead research and CRM updates in HubSpot for a small agency, logging 150+ prospects a week and documenting the process in a reusable SOP."
      }
    ],
    "faq": [
      {
        "question": "What are the best keywords for a virtual assistant resume?",
        "answer": "Start with the services clients actually hire for: calendar management, inbox or email management, appointment setting, research, CRM, and client communication, plus the tools you use (Google Workspace, Microsoft Office, the CRM). These match how clients and freelance platforms search. Add only the services you can genuinely deliver, and back each with a real task so the keyword holds up on a discovery call."
      },
      {
        "question": "Should I list tools I have only used a little?",
        "answer": "Only if you can honestly discuss them. It is better to show depth in the few tools you use well — with a task and a result — than to list ten platforms you barely touched. Clients quickly test tool claims in the first conversation, so accuracy protects you and keeps your strongest keywords believable."
      },
      {
        "question": "Can I use this profile on freelance marketplaces too?",
        "answer": "Yes. The same service focus, tool keywords, and outcome bullets work on marketplace profiles, where search is also keyword-driven. Just keep the wording natural and lead with your niche, since a clear service focus converts far better than a long, generic list of everything you could possibly do."
      }
    ]
  },
  {
    "roleId": "customer-support",
    "metaTitle": "Resume Keywords for Customer Support Jobs | ApplyReadyCV",
    "metaDescription": "Customer support and BPO resume keywords: channels, CRM tools, and metrics like CSAT and QA — placed where real support work backs them up.",
    "intro": "A customer support resume has to show two things at once: that you can handle people well and that you can work a system under pressure. Recruiters and BPO hiring teams scan for the channels you have worked (calls, chat, email), the tools you know (a CRM, Zendesk, Salesforce), and the numbers that prove you were good at it. Terms like customer inquiries, escalation, and CSAT only earn their place when real work and real metrics sit behind them.",
    "why": "Support hiring — including the large BPO market — is high-volume and keyword-filtered. A recruiter searching for chat support, CRM, Zendesk, or CSAT is separating candidates who have run a real queue from those who have only worked a front desk. The terms also carry a tier signal: inbound calls and customer inquiries read as frontline work, while escalation handling, quality monitoring, and support metrics read as someone who owns outcomes and can move up. Because \"customer service\" appears on so many resumes, the keywords plus a number are how a reviewer decides in seconds whether your experience is the metric-driven kind employers pay for. That only holds up when each term sits next to proof — the channel and volume you handled, the tool you used, and a defensible figure like a QA score or CSAT — otherwise a keyword collapses the moment an interviewer asks how you hit it.",
    "placementTips": [
      "Name your channels and tools, not just \"customer service.\" Write chat support, email support, or inbound/outbound calls, plus the CRM or helpdesk (Zendesk, Salesforce, Freshdesk), and repeat the strongest in a bullet with volume.",
      "Lead with metrics where you have them. QA score, CSAT, average handle time, first-response time, or resolution rate turn a generic support claim into evidence, and BPO recruiters look for these first.",
      "Show escalation and ownership honestly. \"Handled tier-1 issues and escalated billing disputes with documented notes\" signals you know the process, which reads stronger than claiming senior work you did not do.",
      "For BPO and PH roles, name the account type. Voice or non-voice, US account, and the product area help a local recruiter place your experience quickly — and match the exact wording used in the posting where it is true."
    ],
    "examples": [
      {
        "weak": "Answered customer questions and complaints.",
        "improved": "Resolved 60-80 chat and email inquiries per shift in Zendesk, holding a 95% QA score and escalating billing disputes with documented account notes."
      },
      {
        "weak": "Worked in a call center.",
        "improved": "Handled inbound calls for a US telco account, averaging under 5-minute handle time and a 92% CSAT while logging every case in Salesforce."
      }
    ],
    "faq": [
      {
        "question": "Which keywords matter most for a customer support resume?",
        "answer": "Lead with the channels and tools a reviewer screens for: customer support, chat support, email support, inbound or outbound calls, CRM (name it), and Zendesk or Salesforce, then add the metrics — CSAT, QA score, handle time, resolution rate. These match both an ATS search and the interviewer's first questions. Include each only where a real queue or account backs it up."
      },
      {
        "question": "I don't have exact metrics from my last job. What can I use?",
        "answer": "Use honest scope instead of inventing numbers. Daily ticket or call volume, the channels you covered, the account type, and the tools you used all give a reviewer a sense of your level. If you remember an approximate QA range or CSAT, say \"around,\" but never fabricate a figure — it is the fastest way to lose credibility in a BPO interview."
      },
      {
        "question": "How do I show I'm ready for a team lead or QA role?",
        "answer": "Attach the seniority terms to real examples: coaching new agents, monitoring quality, owning escalations, or tracking support metrics for a team. \"Coached 4 new hires and reviewed their QA scores weekly\" proves readiness far better than simply listing \"team lead\" as a skill, which no keyword alone can demonstrate."
      }
    ]
  },
  {
    "roleId": "sales-business-development",
    "metaTitle": "Resume Keywords for Sales / Business Development Jobs | ApplyReadyCV",
    "metaDescription": "Sales and business development resume keywords: pipeline, lead generation, CRM, quota, and revenue — backed by numbers a hiring manager can trust.",
    "intro": "A sales resume lives or dies on numbers. Hiring managers and recruiters scan for the motion you run — lead generation, prospecting, pipeline, closing — and then look immediately for figures that prove you hit targets. Terms like CRM, quota, and revenue only earn their place when a real result sits next to them, because sales is the one field where a claim without a number reads as a red flag.",
    "why": "Sales hiring is unusually numbers-driven, so the keywords do double duty: they get you past an ATS searching for pipeline, prospecting, HubSpot, or Salesforce, and they frame the results a hiring manager actually cares about. The terms also signal your stage in the funnel — cold calling, outreach, and lead generation read as top-of-funnel SDR work, while negotiation, closing, account management, and quota attainment read as someone who carries and hits a number. Because every sales resume claims to be \"results-driven,\" the words matter far less than the figures attached to them: percentage of quota, revenue booked, meetings set, or pipeline generated. A reviewer scans the top third for exactly those numbers, so a keyword without a result is nearly invisible, and an inflated one is easy to expose in an interview where they will ask you to walk through the deal.",
    "placementTips": [
      "Attach a number to every core keyword. \"Generated $250K in pipeline\" or \"hit 112% of quota for 3 straight quarters\" is the entire point of a sales resume — a bare \"responsible for sales\" wastes the most valuable line.",
      "Name the CRM and the motion. Salesforce or HubSpot plus prospecting, outreach, or account management tells a reviewer the exact system and stage you worked, which matters for ATS matching and role fit.",
      "Separate top-of-funnel from closing. If you set meetings, say meetings booked and conversion rate; if you closed, say deals closed and revenue. Matching your keywords to the real part of the funnel you owned keeps the resume honest and correctly leveled.",
      "Keep numbers defensible. Use percentages and ranges you can explain, and be ready to walk through one deal end to end — an inflated figure is the fastest way to lose a sales interview."
    ],
    "examples": [
      {
        "weak": "Responsible for sales and meeting targets.",
        "improved": "Closed $420K in new business at 115% of annual quota, managing a 40-deal pipeline in Salesforce from first outreach to signature."
      },
      {
        "weak": "Did cold calling and lead generation.",
        "improved": "Booked 25+ qualified meetings per month through cold calling and LinkedIn outreach, sourcing leads in HubSpot at a 12% connect-to-meeting rate."
      }
    ],
    "faq": [
      {
        "question": "What keywords should a sales resume include?",
        "answer": "Cover the motion and the tools: lead generation, prospecting, pipeline, cold calling, outreach, negotiation, closing, account management, plus the CRM (Salesforce or HubSpot). Then attach numbers — quota attainment, revenue, deals closed, or meetings booked. In sales, the metrics matter more than the keywords, so lead every bullet with a defensible figure."
      },
      {
        "question": "What if I'm applying for my first sales role?",
        "answer": "Use adjacent proof: any target you hit, any outreach or persuasion you did, retail upsell numbers, or customer-facing results. Name the CRM if you have touched one, and frame transferable wins with numbers. You do not need enterprise deals to show you can hit a target — you need one honest, quantified example of persuading someone to act."
      },
      {
        "question": "Should I list revenue numbers if my deals were confidential?",
        "answer": "Use ranges or percentages instead of exact confidential figures — \"grew territory revenue ~30%\" or \"top 10% of the team\" communicates the result without breaching an NDA. Reviewers understand this, and a defensible relative number is far more useful than a vague \"exceeded targets\" with nothing behind it."
      }
    ]
  },
  {
    "roleId": "marketing-content",
    "metaTitle": "Resume Keywords for Marketing / Content Jobs | ApplyReadyCV",
    "metaDescription": "Marketing and content resume keywords: SEO, social media, email marketing, campaigns, and analytics — tied to samples and results, not buzzwords.",
    "intro": "A marketing or content resume has to prove you can both make things and measure them. Recruiters scan for the channels you work — SEO, social media, email marketing, content — and the tools behind them, then look for evidence that your work moved a number. Terms like campaigns, analytics, and content strategy only earn their place when a real deliverable or result sits next to them.",
    "why": "Marketing hiring rewards specificity because the field is full of vague self-description. A recruiter searching for SEO, email marketing, Google Analytics, or social media is trying to find someone who has actually run those channels, not just read about them. The terms also signal seniority: content, social media, and copywriting read as execution, while campaign ownership, content strategy, and budget management read as someone who plans and is accountable for outcomes. Because \"creative and data-driven\" appears on nearly every marketing resume, the keywords only work when paired with proof — a portfolio link, a published sample, a traffic or engagement number, or an email open rate. A reviewer scans the top third for the channel plus a result, so a keyword with no evidence behind it is easy to discount, and a portfolio link often does more than any adjective to prove you can do the work.",
    "placementTips": [
      "Pair each channel with a result. \"Grew organic traffic 40% in 6 months\" or \"lifted email open rate to 34%\" turns SEO or email marketing from a buzzword into evidence a reviewer can trust.",
      "Name the tools and platforms. Google Analytics, a CMS, Canva, Meta Ads, and the email platform you use tell a reviewer the exact stack and help you match the posting — list only the ones you have really used.",
      "Link a portfolio or samples. For content and design-adjacent roles, a live link to published articles, campaigns, or social work often proves more than the resume text itself, so make the path to samples obvious.",
      "Match your level to your keywords. If you executed, say what you produced and the metric; if you planned, say campaign strategy or content calendar ownership. Keeping the terms honest to your real scope keeps the resume correctly leveled."
    ],
    "examples": [
      {
        "weak": "Handled social media and content.",
        "improved": "Ran a 3-platform social calendar and grew engagement 45% in 4 months, repurposing blog content into short-form posts tracked in Google Analytics."
      },
      {
        "weak": "Did email marketing campaigns.",
        "improved": "Built and A/B-tested a weekly newsletter to 12K subscribers, lifting the open rate from 22% to 34% and click rate to 4.5%."
      }
    ],
    "faq": [
      {
        "question": "Which keywords matter most for a marketing resume?",
        "answer": "Lead with the channels and tools you actually run: SEO, social media, email marketing, content, copywriting, campaigns, and analytics, plus platforms like Google Analytics, a CMS, Canva, or Meta Ads. Then attach a result to each. Marketing reviewers look for the channel plus a number or a sample, so a keyword with proof behind it always beats a longer list of unproven skills."
      },
      {
        "question": "Do I need a portfolio for a content or marketing role?",
        "answer": "For content, design, and social roles, yes — a link to published work is often the single most persuasive thing on the resume. Even a simple document or Notion page of samples works. It lets a reviewer verify quality directly instead of trusting adjectives, and it turns \"copywriting\" from a keyword into demonstrable proof."
      },
      {
        "question": "How do I show results if my campaigns were small?",
        "answer": "Use honest, specific numbers at whatever scale you worked — subscriber counts, percentage lifts, posts published, or leads generated. A small campaign with a clear, real result reads far better than a big claim with nothing behind it. Reviewers care that you can measure and improve your own work, not just that the numbers are large."
      }
    ]
  },
  {
    "roleId": "graphic-design-creative",
    "metaTitle": "Resume Keywords for Graphic Design / Creative Jobs | ApplyReadyCV",
    "metaDescription": "Graphic design and creative resume keywords: branding, Figma, Adobe, layout, and typography — but your portfolio is what actually wins the role.",
    "intro": "For a graphic design or creative resume, the keywords get you found and the portfolio gets you hired. Recruiters scan for the tools you use — Figma, Photoshop, Illustrator, Canva — and the kind of work you do, from branding to social graphics. Terms like layout, typography, and visual design only earn their place when a real portfolio and real deliverables sit behind them.",
    "why": "Creative hiring is unusual: the resume is a filter, but the portfolio is the decision. A recruiter searching for Figma, Adobe, branding, or logo design is checking that you use the expected tools before they click your work, so missing those exact terms can quietly screen you out. The keywords also signal scope — social graphics, marketing materials, and layout read as production work, while brand system, art direction, and creative direction read as someone who shapes a visual language, not just executes files. Because a designer is judged on the work itself, the resume's job is to name the right tools, point clearly to the portfolio, and use deliverable language a reviewer recognizes. A keyword-stuffed creative resume with no visible portfolio link is a common self-inflicted wound, because the reviewer has no way to verify the one thing that matters most.",
    "placementTips": [
      "Put the portfolio link near the top, not buried at the bottom. It is the most important element on a creative resume, so make it impossible to miss and make sure it works.",
      "Name your tools precisely. Figma, Adobe Photoshop, Illustrator, and Canva are common ATS and recruiter search terms; list the ones you actually use and match the posting's wording.",
      "Use deliverable language, not adjectives. \"Designed brand assets, social graphics, and a marketing one-pager\" tells a reviewer what you produce, which is more useful than \"creative and detail-oriented.\"",
      "Match keywords to your real level. If you executed to a brief, say so; reserve art direction, brand system, and creative direction for work where you actually set the visual direction."
    ],
    "examples": [
      {
        "weak": "Created designs for the company.",
        "improved": "Designed a full brand refresh in Figma and Illustrator — logo, color system, and social templates — used across a client's site and 3 ad channels."
      },
      {
        "weak": "Made social media graphics.",
        "improved": "Produced 20+ social graphics a week in Canva and Photoshop to a brand guide, keeping a consistent visual style across Instagram and Facebook."
      }
    ],
    "faq": [
      {
        "question": "What keywords should a graphic design resume include?",
        "answer": "Name the tools and the work: graphic design, visual design, branding, layout, typography, and the software — Figma, Adobe Photoshop, Illustrator, Canva. Add deliverables like logo, social graphics, and marketing materials. These get you through the filter, but pair them with a portfolio link, since the work itself is what decides a creative role."
      },
      {
        "question": "How important is the portfolio versus the resume?",
        "answer": "The portfolio is decisive. The resume's role is to pass the keyword filter and point clearly to your work; the portfolio is what actually earns the interview. Make the link prominent and working, curate your strongest pieces, and don't let a stuffed skills section distract from the samples that prove you can design."
      },
      {
        "question": "I'm self-taught with client projects but no agency job. Does that count?",
        "answer": "Yes. Freelance and personal client projects are real, portfolio-worthy work. List the deliverables, the tools, and the client context (even \"small business rebrand\"), and link the results. Employers care whether you can produce strong, consistent design — a self-taught path with a solid portfolio competes well against a formal one."
      }
    ]
  },
  {
    "roleId": "hr-recruitment",
    "metaTitle": "Resume Keywords for HR / Recruitment Jobs | ApplyReadyCV",
    "metaDescription": "HR and recruitment resume keywords: recruitment, onboarding, employee relations, HRIS, and payroll — placed where real HR work backs them up.",
    "intro": "An HR or recruitment resume has to show you can handle both people and process. Reviewers scan for the functions you have run — recruitment, onboarding, employee relations, payroll — and the systems behind them, like an HRIS. Terms like talent acquisition, compliance, and performance management only earn their place when real cases and real numbers sit behind them.",
    "why": "HR hiring is process- and compliance-sensitive, so the keywords do more than pass a filter — they signal which corner of HR you actually know. A recruiter searching for recruitment, onboarding, HRIS, or payroll is separating a coordinator who schedules interviews from a generalist who runs employee relations and compliance. The terms also carry a seniority signal: interview scheduling and employee records read as support work, while employee relations, labor compliance, workforce planning, and policy ownership read as someone trusted with sensitive decisions. Because HR touches confidential matters, reviewers look for evidence of both scale and judgment — roles filled, time-to-hire, headcount supported, or a compliance process you owned. A keyword without that context is weak, and in HR specifically, vague claims like \"people person\" are exactly what a hiring manager discounts in favor of someone who can name the systems and the outcomes.",
    "placementTips": [
      "Show scale with numbers. \"Filled 30+ roles a quarter\" or \"supported a headcount of 200\" turns recruitment or HR generalist work into something a reviewer can size up quickly.",
      "Name the HRIS and tools. Naming the HRIS or ATS you used (and payroll or benefits systems) signals real operational experience and matches how HR postings are written.",
      "Match keywords to your true function. Use employee relations, labor compliance, and performance management only where you handled them — these read as senior and are easy to probe in an interview.",
      "Keep confidential work general but concrete. \"Managed a disciplinary process end to end\" shows judgment without disclosing details, which is the balance HR reviewers expect."
    ],
    "examples": [
      {
        "weak": "Handled recruitment and HR tasks.",
        "improved": "Managed full-cycle recruitment for 30+ roles a quarter, cutting average time-to-hire from 45 to 28 days and coordinating interviews in the ATS."
      },
      {
        "weak": "Did onboarding and employee stuff.",
        "improved": "Ran onboarding for a 200-person team, maintaining employee records in the HRIS and resolving day-to-day employee relations cases with documented follow-up."
      }
    ],
    "faq": [
      {
        "question": "Which keywords matter most for an HR resume?",
        "answer": "Match them to your function: recruitment, talent acquisition, onboarding, employee relations, payroll, benefits, HRIS, and compliance. A coordinator should emphasize scheduling and records; a generalist should emphasize employee relations and compliance. Add each only where you have real experience, and pair recruitment terms with numbers like roles filled or time-to-hire."
      },
      {
        "question": "How do I move from HR coordinator to HR generalist on paper?",
        "answer": "Show ownership beyond scheduling. Any employee-relations case you handled, a policy you helped implement, or a compliance task you owned demonstrates the judgment generalist roles require. Attach the seniority keywords to those real examples rather than listing them, since HR interviewers will ask you to walk through a sensitive situation you managed."
      },
      {
        "question": "Should I mention labor compliance if I only followed existing policy?",
        "answer": "Be precise about your role. \"Applied company policy and labor requirements in onboarding and records\" is accurate and still matches the keyword, whereas claiming you \"owned compliance\" when you never designed or audited a process overstates it. Describe exactly what you did and let the reviewer judge the level — accuracy protects your credibility in a compliance-sensitive field."
      }
    ]
  },
  {
    "roleId": "accounting-bookkeeping",
    "metaTitle": "Resume Keywords for Accounting / Bookkeeping Jobs | ApplyReadyCV",
    "metaDescription": "Accounting and bookkeeping resume keywords: accounts payable, reconciliation, QuickBooks, Xero, and payroll — placed where accurate, real work backs them up.",
    "intro": "An accounting or bookkeeping resume is judged on accuracy and trust. Reviewers scan for the processes you run — accounts payable and receivable, reconciliation, invoicing — and the software behind them, like QuickBooks or Xero. Terms like financial records, payroll, and month-end only earn their place when real work and a sense of scale sit behind them.",
    "why": "Finance hiring is precise and risk-averse, so the keywords signal exactly which processes you can be trusted to run without errors. A recruiter searching for accounts payable, reconciliation, QuickBooks, or Xero is separating someone who has actually closed books from someone who lists finance terms loosely. The words also carry a seniority signal: invoice processing and data entry read as clerk-level work, while reconciliation, month-end close, financial reporting, and audit support read as someone who owns accuracy across a period. Because the whole field runs on trust in numbers, reviewers look for proof of both tool fluency and scale — transaction volume, accounts managed, or a close you supported. A keyword with no context is weak, and in accounting specifically, any vagueness reads as a risk, because the reviewer's core question is whether your figures can be relied on.",
    "placementTips": [
      "Name the software first. QuickBooks, Xero, or the ERP you use are top ATS and recruiter search terms in finance; list the ones you actually operate and repeat the main one in a bullet.",
      "Show scale and accuracy. \"Reconciled 500+ monthly transactions\" or \"processed AP for a $2M annual spend\" gives a reviewer a concrete sense of the volume and trust involved.",
      "Match keywords to your level. Reserve month-end close, financial reporting, and audit support for work you genuinely did; invoice processing and reconciliation are honest strengths at the clerk and assistant level.",
      "Signal reliability plainly. Mention on-time closes, low error rates, or clean audits where true — in finance, evidence of accuracy is the strongest thing you can put on the page."
    ],
    "examples": [
      {
        "weak": "Did bookkeeping and invoices.",
        "improved": "Processed accounts payable and receivable for 300+ monthly invoices in QuickBooks, reconciling bank statements with zero unresolved variances at month-end."
      },
      {
        "weak": "Helped with financial records.",
        "improved": "Maintained the general ledger and supported month-end close in Xero for a 3-entity small business, preparing schedules used in the annual audit."
      }
    ],
    "faq": [
      {
        "question": "Which keywords matter most for a bookkeeping resume?",
        "answer": "Lead with the processes and software: accounts payable, accounts receivable, reconciliation, invoicing, payroll, financial records, and the tools — QuickBooks or Xero. Add month-end and reporting only where you did them. Finance reviewers screen on the exact process plus the software, so name both and back them with transaction volume or accuracy where you can."
      },
      {
        "question": "Should I list QuickBooks and Xero if I only used one?",
        "answer": "List the one you actually operate and describe real tasks in it. Claiming fluency in a tool you have barely touched is easy to expose in a finance interview or a skills test. Depth in one accounting platform, shown through reconciliation or a close you supported, is more convincing than a shallow list of several."
      },
      {
        "question": "How do I show I'm accurate without exact numbers?",
        "answer": "Use honest scope and reliability signals: the transaction volume you handled, the number of accounts or entities, on-time closes, or clean audit results. Even \"reconciled all accounts monthly with no outstanding variances\" communicates trustworthiness. In accounting, evidence that your numbers can be relied on matters more than the size of the numbers."
      }
    ]
  },
  {
    "roleId": "project-management",
    "metaTitle": "Resume Keywords for Project Management Jobs | ApplyReadyCV",
    "metaDescription": "Project management resume keywords: timelines, deliverables, stakeholders, scope, risk, and tools like Jira and Asana — tied to projects you actually delivered.",
    "intro": "A project management resume has to prove you can move work from plan to delivery. Reviewers scan for the mechanics you handle — timelines, deliverables, scope, risk, stakeholders — and the tools behind them, like Jira, Asana, or Trello. Terms like agile, milestones, and status reporting only earn their place when a real project and a real outcome sit behind them.",
    "why": "Project roles are filtered on both method and scope. A recruiter searching for project management, stakeholders, Jira, or agile is checking that you have run real projects, not just attended them. The terms also separate levels clearly: timeline, status reporting, and deliverable tracking read as coordinator work, while budget ownership, risk management, stakeholder management, and cross-functional leadership read as someone accountable for a project's outcome. Because \"project management\" is claimed broadly, reviewers look for the shape of the projects you ran — team size, budget, duration, or what shipped — to place you accurately. A keyword without that context is weak, and the strongest project resumes read like a record of things delivered on time and on scope, not a list of methodologies, because an interviewer will ask you to walk through one project end to end.",
    "placementTips": [
      "Describe projects by their shape. Team size, budget, duration, and what shipped let a reviewer size up your scope far better than \"managed projects.\"",
      "Name the tools and method. Jira, Asana, or Trello plus agile or scrum tell a reviewer your working style and match the posting — list only what you have really used.",
      "Match keywords to your level. Coordinators should own timeline, status reporting, and deliverable tracking; reserve budget ownership and stakeholder management for work where you truly held them.",
      "Lead bullets with outcomes. \"Delivered a 4-month rollout on time across 3 teams\" shows delivery, which is the whole point — a list of ceremonies attended is not."
    ],
    "examples": [
      {
        "weak": "Managed projects and coordinated teams.",
        "improved": "Coordinated a 4-month product rollout across 3 teams in Jira, tracking deliverables and risks and keeping weekly stakeholder updates that kept the launch on schedule."
      },
      {
        "weak": "Used agile methods.",
        "improved": "Ran 2-week sprints in Asana for a 6-person team, facilitating planning and retrospectives and improving on-time task completion from 70% to 90%."
      }
    ],
    "faq": [
      {
        "question": "Which keywords matter most for a project management resume?",
        "answer": "Cover the mechanics and tools: project management, timeline, deliverables, scope, risk, stakeholders, milestones, and the tools — Jira, Asana, Trello — plus agile or scrum if you use them. Match the seniority terms (budget ownership, stakeholder management) to your real level, and describe projects by team size, budget, and what shipped so a reviewer can gauge your scope."
      },
      {
        "question": "How do I show project management experience without the job title?",
        "answer": "Point to projects you actually coordinated, even under another title. If you managed a timeline, tracked deliverables, and kept stakeholders updated, that is project coordination — name it, name the tool, and describe what shipped. Many strong PMs start by coordinating work inside another role, and reviewers recognize the pattern when the delivery is concrete."
      },
      {
        "question": "Do I need a PMP or Scrum certification?",
        "answer": "It can help pass some filters, but it does not replace evidence of delivery. If you have a certification, list it; if not, lead with projects you delivered on time and on scope. A hiring manager will always weigh a real record of finished projects over a certificate with no delivery behind it."
      }
    ]
  },
  {
    "roleId": "operations",
    "metaTitle": "Resume Keywords for Operations Jobs | ApplyReadyCV",
    "metaDescription": "Operations resume keywords: process, workflow, SOPs, vendor coordination, and reporting — placed where real improvements and results back them up.",
    "intro": "An operations resume has to show you make things run smoothly and better over time. Reviewers scan for the work you handle — process, workflow, SOPs, vendor coordination, reporting — and look for signs you improved something, not just maintained it. Terms like process improvement, logistics, and documentation only earn their place when a real change and a real result sit behind them.",
    "why": "Operations hiring rewards evidence of order and improvement. A recruiter searching for operations, process, SOP, or workflow is looking for someone who can document how work happens and make it more efficient, not just complete tasks. The terms also separate levels: coordination, scheduling, and documentation read as associate work, while process ownership, team coordination, and operational strategy read as someone who runs and improves a function. Because operations sits behind many titles, reviewers look for the concrete shape of what you handled — the process you built, the vendor relationships you managed, the reporting you owned, or the efficiency you gained. A keyword without that context is weak, and the strongest operations resumes read as a series of things made faster, cheaper, or more reliable, since \"detail-oriented and organized\" is exactly the vague framing an operations hiring manager screens out.",
    "placementTips": [
      "Lead with an improvement. \"Cut order processing time 30% by rewriting the SOP\" turns process and workflow from buzzwords into a result a reviewer values.",
      "Name what you coordinated. Vendors, inventory, scheduling, or reporting — being specific about the systems and relationships you managed shows real operational scope.",
      "Show documentation work. SOPs, process maps, and reporting you built signal that you make work repeatable, which is a core operations strength; mention the tools where relevant.",
      "Match keywords to your level. Reserve process ownership and operational strategy for work you genuinely led; coordination and documentation are honest strengths at the associate level."
    ],
    "examples": [
      {
        "weak": "Handled day-to-day operations tasks.",
        "improved": "Rewrote the order-fulfillment SOP and coordinated 5 vendors, cutting average processing time 30% and reducing errors through a new tracking checklist."
      },
      {
        "weak": "Did reporting and coordination.",
        "improved": "Built a weekly operations report in Google Sheets tracking inventory and vendor SLAs, giving the team a single view that cut stockouts by a third."
      }
    ],
    "faq": [
      {
        "question": "Which keywords matter most for an operations resume?",
        "answer": "Cover the core work: operations, process, workflow, SOP, coordination, vendor management, inventory, reporting, and process improvement. Match seniority terms like process ownership to your real level. Operations reviewers look for evidence you improved something, so pair each keyword with a concrete change — faster, cheaper, or more reliable — wherever you can."
      },
      {
        "question": "How do I make routine operations work sound impactful?",
        "answer": "Find the improvement inside the routine. Any process you documented, sped up, or made less error-prone is an operations win, even if it felt small. \"Standardized a scheduling process that removed weekly conflicts\" reads far stronger than \"handled scheduling.\" Reviewers value someone who leaves a process better than they found it."
      },
      {
        "question": "What tools should I list for an operations role?",
        "answer": "List the tools you actually use to coordinate and report — spreadsheets, project or workflow tools, and any inventory, vendor, or ERP systems. Naming them signals hands-on experience and helps match the posting. Prioritize the ones central to your work rather than a long list, and tie the main one to a result."
      }
    ]
  },
  {
    "roleId": "healthcare-support",
    "metaTitle": "Resume Keywords for Healthcare Support Jobs | ApplyReadyCV",
    "metaDescription": "Healthcare support resume keywords: patient support, medical records, scheduling, EMR/EHR, insurance, and HIPAA — placed where real clinic work backs them up.",
    "intro": "A healthcare support resume has to show you can handle patients, records, and compliance with care. Reviewers scan for the work you do — patient scheduling, medical records, insurance and billing, front-desk support — and the systems behind it, like an EMR or EHR. Terms like HIPAA, care coordination, and claims only earn their place when real clinic experience sits behind them.",
    "why": "Healthcare support hiring is compliance-aware and detail-sensitive, so the keywords signal whether you can be trusted around patients and protected information. A recruiter searching for medical records, EMR, appointment scheduling, or insurance is separating someone with real clinic experience from someone new to the setting. The terms also carry a scope signal: front desk and appointment scheduling read as reception-level work, while care coordination, claims, and clinic coordination read as someone who handles more of the patient and administrative flow. Because the field runs on accuracy and privacy, reviewers look for evidence of both the systems you used and your handling of sensitive information. A keyword without context is weak, and in healthcare specifically, showing familiarity with EMR/EHR systems and HIPAA-aware handling of records often matters as much as the softer patient-facing skills, because errors and privacy lapses carry real consequences.",
    "placementTips": [
      "Name the systems. The EMR or EHR you used (and any scheduling or billing system) is a key search term and signals real clinic experience — list the specific one where you can.",
      "Show patient and record scale. \"Scheduled 60+ patient appointments a day\" or \"maintained records for a 3-provider clinic\" gives a reviewer a concrete sense of the setting.",
      "Signal compliance awareness. Mentioning HIPAA-aware handling of records or insurance verification shows you understand the privacy and accuracy the role demands.",
      "Balance people and process. Pair patient communication with the administrative work — scheduling, records, claims — so the resume reads as both caring and reliable, which is what clinics need."
    ],
    "examples": [
      {
        "weak": "Worked at the front desk of a clinic.",
        "improved": "Managed front-desk operations for a 3-provider clinic, scheduling 60+ appointments daily in the EHR and verifying insurance before each visit."
      },
      {
        "weak": "Handled patient records and paperwork.",
        "improved": "Maintained patient medical records and processed insurance claims with HIPAA-aware handling, reducing rejected claims by catching errors before submission."
      }
    ],
    "faq": [
      {
        "question": "Which keywords matter most for a healthcare support resume?",
        "answer": "Lead with the work and systems: patient support, appointment scheduling, medical records, EMR or EHR, insurance, billing, and claims, plus HIPAA awareness. These match how clinic and medical-office postings are written. Include each only where you have real experience, and name the specific EMR/EHR system, since that signals you can start with less training."
      },
      {
        "question": "I'm moving into healthcare admin from another field. What helps?",
        "answer": "Emphasize transferable strengths that clinics value: scheduling, records accuracy, front-desk or customer service, and careful handling of sensitive information. If you have any exposure to an EMR/EHR or insurance process, name it. Be honest about what is new, and show that your accuracy and people skills transfer, since those are exactly what a busy clinic relies on."
      },
      {
        "question": "How do I show I handle patient information responsibly?",
        "answer": "Reference HIPAA-aware or confidential handling of records and describe the care you took — verifying identity, protecting files, or following clinic privacy procedures. Keep it general rather than sharing any real patient detail. Demonstrating that you understand privacy and accuracy matters is often as important to a healthcare reviewer as the patient-facing side of the role."
      }
    ]
  },
  {
    "roleId": "education-training",
    "metaTitle": "Resume Keywords for Education / Training Jobs | ApplyReadyCV",
    "metaDescription": "Education and training resume keywords: curriculum, lesson plans, facilitation, LMS, and assessment — placed where real teaching and results back them up.",
    "intro": "An education or training resume has to show you can help people learn and prove it worked. Reviewers scan for the work you do — teaching, curriculum, lesson plans, facilitation, assessment — and the tools behind it, like an LMS. Terms like learning, coaching, and student support only earn their place when real delivery and real outcomes sit behind them.",
    "why": "Education and corporate-training hiring looks for both delivery skill and evidence of learning outcomes. A recruiter searching for training, curriculum, facilitation, or LMS is trying to find someone who has actually taught or built learning, not just assisted. The terms also separate levels: tutoring, lesson plans, and student support read as delivery, while curriculum design, instructional design, and learning strategy read as someone who designs programs, not only runs them. Because \"passionate about helping others learn\" appears on nearly every resume in this field, the keywords work only when paired with proof — learners taught, completion or pass rates, workshops delivered, or materials you created. A reviewer scans for the format you delivered and the result it produced, so a keyword with no outcome behind it is easy to discount, and concrete numbers (a class size, a pass rate, a satisfaction score) do more than any statement of passion.",
    "placementTips": [
      "Attach outcomes to your teaching. \"Raised average quiz scores 15%\" or \"trained 40 new hires with a 95% completion rate\" turns teaching and training into evidence a reviewer can trust.",
      "Name the format and tools. Whether you taught in a classroom, ran workshops, tutored online, or built courses in an LMS, being specific helps match the posting and shows your real mode of delivery.",
      "Match keywords to your level. Reserve curriculum design and instructional design for work where you built the materials; lesson planning, facilitation, and student support are honest strengths at the delivery level.",
      "Show materials you created. Lesson plans, training decks, assessments, or a course you built are concrete proof — reference them and link samples where you can."
    ],
    "examples": [
      {
        "weak": "Taught students and helped them learn.",
        "improved": "Taught 5 weekly classes of 25 students, building lesson plans and assessments that raised average unit scores by 15% over a term."
      },
      {
        "weak": "Did new-hire training.",
        "improved": "Designed and facilitated a 2-week onboarding program in the company LMS for 40 new hires, reaching a 95% completion rate and a 4.6/5 satisfaction score."
      }
    ],
    "faq": [
      {
        "question": "Which keywords matter most for an education or training resume?",
        "answer": "Cover delivery and design: teaching, training, curriculum, lesson plans, facilitation, assessment, coaching, and student support, plus tools like an LMS. Match the design terms (curriculum design, instructional design) to your real work. Reviewers look for the format you delivered and the outcome it produced, so pair each keyword with learners taught or a result where you can."
      },
      {
        "question": "How do I show impact as a teacher or trainer?",
        "answer": "Use honest, specific outcomes: score improvements, completion or pass rates, satisfaction ratings, class or cohort sizes, or workshops delivered. Even a simple \"trained 40 new hires with a 95% completion rate\" is far more convincing than \"passionate educator.\" Concrete results are what separate a strong education resume from a generic one."
      },
      {
        "question": "Can corporate training and classroom teaching share one resume approach?",
        "answer": "Yes — both are about designing and delivering learning and proving it worked. Use the terms that match the target role (LMS and onboarding for corporate training; curriculum and lesson plans for classroom), and in both cases lead with what learners achieved. The core evidence — delivery plus outcomes — is the same across settings."
      }
    ]
  }
];
