import type { GuidePage } from "./guides";

// Additional in-depth guides (2026-09-06 content expansion). Appended to
// allGuidePages in guides.ts; auto-wired into the sitemap, guide index, and
// dynamic route. Hero images are supplied by supplementalGuideImages.
export const extraGuidePages: GuidePage[] = [
  {
    "slug": "how-to-write-a-resume",
    "path": "/guides/how-to-write-a-resume",
    "title": "How to Write a Resume: A Step-by-Step Guide From Blank Page to Final Check",
    "metadataTitle": "How to Write a Resume: Step-by-Step Guide | ApplyReadyCV",
    "metaDescription": "Learn how to write a resume step by step: choose a format, write your contact header, summary, achievement bullets, skills, and run a final ATS check.",
    "seoKeywords": [
      "how to write a resume",
      "write a resume step by step",
      "resume writing guide",
      "how to make a resume",
      "resume sections explained",
      "resume format guide",
      "resume for beginners",
      "build a resume from scratch"
    ],
    "publishedAt": "2026-09-06",
    "updatedAt": "2026-09-06",
    "eyebrow": "Resume basics",
    "intro": "Writing a resume is a repeatable process, not a talent. This guide walks you through it from a blank page: choosing a format, writing each section in order, and running a final check so the document is accurate, readable, and easy for both recruiters and software to scan.",
    "summary": [
      "A reverse-chronological format is the safest starting point for most job seekers and for ATS software.",
      "Every section has one job: your header helps people reach you, and your experience bullets prove what you did.",
      "A finished draft is not a ready application until you proofread, tailor it to the job, and run a final check."
    ],
    "sections": [
      {
        "title": "Start by choosing a resume format",
        "body": [
          "Before you write a single line, decide how the page will be organized. The format controls what a recruiter sees first and how easily applicant tracking software can read your history. Three layouts cover almost every situation: reverse-chronological, functional, and combination.",
          "The reverse-chronological format lists your most recent job first and works backward. It is the most familiar to recruiters and the safest for ATS parsing, so most people should use it. The functional format leads with skills and downplays dates, which can help career changers or people with gaps, but it sometimes raises questions and can confuse parsing software. The combination format keeps a skills-focused top section and a dated work history below, giving you flexibility without hiding your timeline.",
          "If you are unsure, start with reverse-chronological and change it only if your situation truly needs something else. [Our guide on resume format types](/guides/resume-format-chronological-functional-combination) compares each layout in more depth, but the table below gives you a quick way to decide."
        ],
        "bullets": [
          "Save and send as a PDF unless the posting specifically asks for .docx.",
          "Use one clear font and consistent spacing throughout.",
          "Avoid text boxes, multiple columns, and images that ATS software may misread.",
          "Name the file with your name and the role, such as maria-santos-customer-support.pdf."
        ],
        "tables": [
          {
            "title": "Comparing the three main resume formats",
            "description": "Use this to pick a starting layout, then adjust only if your history calls for it.",
            "columns": [
              "Format",
              "Best for",
              "Watch out for"
            ],
            "rows": [
              [
                "Reverse-chronological",
                "A steady history in the same or a related field",
                "Recent gaps or frequent short stints are visible"
              ],
              [
                "Functional (skills-based)",
                "Career changers, large gaps, or first-time job seekers",
                "Some recruiters distrust it, and ATS parsing can struggle"
              ],
              [
                "Combination",
                "Showing skills while keeping a clear timeline",
                "Can run long if you repeat the same skills and duties"
              ]
            ]
          }
        ]
      },
      {
        "title": "Write a contact header recruiters can actually use",
        "body": [
          "The top of your resume is not the place to be creative. Include your name, a phone number, a professional email address, your city and country or region, and a link to your LinkedIn profile or portfolio. That is enough for a recruiter to identify you and reach out quickly.",
          "Leave off your full street address, date of birth, marital status, and a photo unless a specific market or employer clearly requires them. Use an email that is some version of your real name rather than a nickname from years ago, and if you add a LinkedIn URL, shorten it so it is clean and readable. [Our resume contact information guide](/guides/resume-contact-information) and [the guide on adding a LinkedIn URL](/guides/linkedin-url-on-resume) cover the details.",
          "Keep this section compact. It should sit at the very top, take only a line or two, and never push your experience below the fold on the first page."
        ],
        "bullets": [
          "Full name, slightly larger than the body text",
          "Phone number with a country code if you apply internationally",
          "A professional email you check regularly",
          "City and country or region, not a full home address",
          "One link: LinkedIn, a portfolio, or a personal site"
        ]
      },
      {
        "title": "Open with a short summary that frames your fit",
        "body": [
          "A summary is two to four sentences under your header that tell the reader who you are professionally and what you are targeting. It is optional, but it helps when a recruiter skims the top third of the page in only a few seconds.",
          "Keep it specific. Name your role or field, your years or type of experience, one or two genuine strengths, and the kind of work you want. Avoid empty phrases such as hardworking team player seeking growth, because they describe almost everyone and prove nothing. Concrete details do more work in less space.",
          "If you are early in your career, a summary can still work by focusing on your field of study, your strongest skills, and the type of role you are pursuing. [Our resume summary examples guide](/guides/resume-summary-examples) shows strong openings for support, admin, virtual assistant, and entry-level applicants."
        ],
        "bullets": [
          "Include: your role or field, experience level, one or two key skills, and your target.",
          "Include: language a recruiter will recognize from the job posting.",
          "Avoid: generic adjectives with no evidence behind them.",
          "Avoid: an objective that only says what you want without what you offer."
        ]
      },
      {
        "title": "Build the experience section with achievement bullets",
        "body": [
          "This is the part recruiters read most closely, so give it the most care. For each job, list your title, the employer, the location, and the dates. Then add three to six bullets that show what you did and what changed because of your work.",
          "Start each bullet with a specific action verb, name the work plainly, and add evidence you can defend. Numbers help when they are true, but scope, frequency, tools, and outcomes count too. Never invent a metric, because a recruiter can ask about any line during an interview. [Our resume action verbs guide](/guides/resume-action-verbs-power-words) and [the accomplishment examples guide](/guides/resume-accomplishment-examples) give you language and before-and-after models to work from.",
          "The difference between a duty and an achievement is usually one added detail. The examples below are not templates to copy word for word; they show how an ordinary responsibility becomes stronger when you add truthful scope or a result."
        ],
        "bullets": [
          "Put the strongest, most relevant bullet first under each role.",
          "Vary your action verbs so bullets do not all begin the same way.",
          "Quantify honestly, and use frequency or scope when you lack exact figures.",
          "Tie each bullet to the target role rather than describing the whole team."
        ],
        "tables": [
          {
            "title": "Turning duties into achievement bullets",
            "columns": [
              "Duty-only bullet",
              "Stronger achievement bullet"
            ],
            "rows": [
              [
                "Answered customer calls.",
                "Handled 40-60 customer calls per shift, resolving billing and account issues without escalation."
              ],
              [
                "Did data entry.",
                "Entered and verified 300+ records per day in the CRM, keeping error rates low during peak season."
              ],
              [
                "Helped with social media.",
                "Scheduled weekly posts across 3 platforms and tracked engagement to repeat the formats that performed best."
              ],
              [
                "Managed the front desk.",
                "Coordinated the front desk for a 20-person office, screening calls and visitors and keeping the shared calendar current."
              ]
            ]
          }
        ]
      },
      {
        "title": "Add a skills section and education",
        "body": [
          "Your skills section should list the tools, technical abilities, and role-specific capabilities you can genuinely back up. Match them to the job description without copying it word for word, and group them into categories if you have many. Soft skills are fine here, but they land harder when your experience bullets already demonstrate them. [The resume skills section guide](/guides/resume-skills-section-guide) shows how to turn posting language into a focused list.",
          "For education, include your degree or program, the institution, and the graduation year or expected date. Fresh graduates can place education higher on the page and add relevant coursework, honors, or projects, which is exactly what [our fresh graduate CV guide](/guides/fresh-graduate-cv-philippines) recommends. Experienced candidates keep this section short and near the bottom.",
          "If you hold certifications or licenses that matter for the role, such as a CPA, an NC II, or a Google certificate, add a short section for them. List only what is current and relevant to the job you want."
        ],
        "bullets": [
          "Group skills, for example: tools, technical, and languages.",
          "List only skills you could discuss confidently in an interview.",
          "Place education first when you are a recent graduate.",
          "Add certifications and licenses that are current and role-relevant."
        ]
      },
      {
        "title": "Run a final ATS and keyword check before you send",
        "body": [
          "A finished draft is not the same as a ready application. Read it once for accuracy, once for clarity, and once for how well it fits the specific job. Fix typos, inconsistent verb tenses, and dates that do not line up, since small errors quietly undermine an otherwise strong resume.",
          "Then compare your resume against the job description. The strongest keywords are the skills and tools that appear in the posting and truthfully match your experience. Place them naturally in your summary, skills, and bullets rather than in a hidden list. [Our resume keywords guide](/guides/resume-keywords-guide) and [the guide on tailoring a resume to a job description](/guides/how-to-tailor-resume-to-job-description) explain how to do this without stuffing.",
          "Finally, run it through a checker. ApplyReadyCV reviews readability, keywords, achievements, and completeness right in your browser, so nothing is uploaded anywhere. Treat the report as an editing aid, not a promise: no tool can guarantee interviews, recruiter decisions, or automatic ATS approval."
        ],
        "bullets": [
          "Proofread for typos, tense consistency, and matching dates.",
          "Compare your resume against each specific job description.",
          "Confirm the layout is simple enough for software to parse.",
          "Run the checker again after editing so the report reflects the final version."
        ]
      }
    ],
    "cta": {
      "label": "Check your resume free",
      "href": "/resume-checker",
      "mode": "general"
    },
    "relatedLinks": [
      {
        "label": "Resume Format Types Guide",
        "href": "/guides/resume-format-chronological-functional-combination",
        "description": "Compare chronological, functional, and combination layouts in detail."
      },
      {
        "label": "Resume Summary Examples",
        "href": "/guides/resume-summary-examples",
        "description": "See strong opening summaries for support, admin, VA, and entry-level roles."
      },
      {
        "label": "Resume Accomplishment Examples",
        "href": "/guides/resume-accomplishment-examples",
        "description": "Turn plain duties into truthful, specific achievement bullets."
      }
    ],
    "faq": [
      {
        "question": "How long should a resume be?",
        "answer": "One page is right for most people with under about ten years of relevant experience. Two pages are fine when you have enough relevant history to fill them. When trimming, remove older or unrelated roles first, not your strongest recent work."
      },
      {
        "question": "Do I need both a summary and an objective?",
        "answer": "A short summary is usually more useful than an objective. Use a summary to frame who you are and what you offer. Only add an objective if you are changing fields and want to state your target directly, and keep it to one line."
      },
      {
        "question": "What should I write if I have no work experience?",
        "answer": "Lead with education, skills, coursework, volunteer work, and projects that show what you can do. Our no-experience CV guide walks through this in detail, including how to present academic and personal projects as real evidence."
      },
      {
        "question": "Should I use the same resume for every job?",
        "answer": "Keep one strong base version, then tailor the summary, skills, and top bullets to each posting using its language and keywords. This is far more effective than sending an identical file to every employer."
      }
    ],
    "sources": [
      {
        "label": "Resumes and Cover Letters",
        "publisher": "Harvard University Faculty of Arts and Sciences, Office of Career Services",
        "href": "https://careerservices.fas.harvard.edu/channels/create-a-resume-cv-or-cover-letter/"
      },
      {
        "label": "Resumes and Cover Letters",
        "publisher": "UC Berkeley Career Center",
        "href": "https://career.berkeley.edu/prepare-for-success/resumes/"
      },
      {
        "label": "Resume Workshop",
        "publisher": "Purdue Online Writing Lab (OWL)",
        "href": "https://owl.purdue.edu/owl/job_search_writing/resumes_and_vitas/index.html"
      }
    ]
  },
  {
    "slug": "resume-format-chronological-functional-combination",
    "path": "/guides/resume-format-chronological-functional-combination",
    "title": "Best Resume Format: Chronological vs Functional vs Combination",
    "metadataTitle": "Best Resume Format: Which Layout to Choose | ApplyReadyCV",
    "metaDescription": "Compare reverse-chronological, functional, and combination resume formats, see which layout fits your situation, and why purely functional resumes raise flags.",
    "seoKeywords": [
      "best resume format",
      "chronological vs functional resume",
      "combination resume format",
      "reverse chronological resume",
      "functional resume",
      "hybrid resume format",
      "resume format for career change",
      "resume format for employment gap"
    ],
    "publishedAt": "2026-09-06",
    "updatedAt": "2026-09-06",
    "eyebrow": "Resume format",
    "intro": "The best resume format is not a fixed template. It is the layout that presents your relevant experience most clearly for a specific situation, whether that is steady progression, a career change, a gap, or limited history. This guide compares the three main structures and helps you choose without accidentally raising red flags.",
    "summary": [
      "There are three main resume formats: reverse-chronological, functional, and combination (hybrid).",
      "Reverse-chronological suits most people, while combination helps career changers, gaps, and mixed histories.",
      "Purely functional formats can look like you are hiding something and often confuse ATS parsers."
    ],
    "sections": [
      {
        "title": "The three resume formats, defined",
        "body": [
          "When people search for the best resume format, they usually want to know which of three structures to build on. The difference between them is mostly about what leads the page and how your dates are handled. Reverse-chronological leads with a dated work history, newest role first. Functional leads with grouped skill categories and pushes dates down or out entirely. Combination, also called hybrid, opens with a short summary and a skills or highlights block, then still shows a full dated work history underneath.",
          "None of these is universally correct. The right one depends on how strong, recent, and continuous your relevant experience is. A steady specialist and a career changer are answering different questions for the reader, so they benefit from different layouts. The table below shows the trade-offs at a glance before we look at each format in detail."
        ],
        "bullets": [
          "Reverse-chronological: dated roles, newest first, achievements under each.",
          "Functional: accomplishments grouped by skill, timeline minimized or removed.",
          "Combination: skills or highlights up top, then a real dated history below.",
          "The wrong choice can hide your strengths or make a parser drop your experience."
        ],
        "tables": [
          {
            "title": "Resume format trade-offs at a glance",
            "columns": [
              "Format",
              "Strength",
              "Main risk"
            ],
            "rows": [
              [
                "Reverse-chronological",
                "Familiar to recruiters and easy for ATS to parse.",
                "Exposes gaps and short stints plainly."
              ],
              [
                "Functional",
                "Front-loads skills for changers or limited history.",
                "Reads as evasive and often confuses ATS parsing."
              ],
              [
                "Combination",
                "Highlights skills while keeping a trusted timeline.",
                "Runs longer and needs careful editing to stay tight."
              ]
            ]
          }
        ]
      },
      {
        "title": "Reverse-chronological: the safe default",
        "body": [
          "The reverse-chronological resume lists your roles from most recent to oldest, each with an employer, job title, dates, and a few achievement-focused bullets. It is by far the most common format, which means recruiters read it quickly and applicant tracking systems parse it reliably. When your work history supports the job you want, the timeline itself is persuasive because it shows progression and recency.",
          "This format is the strongest choice when your relevant experience is steady and continuous. Its weakness is honesty in the wrong direction: it puts any employment gaps, short stints, or off-target titles right in the reader's line of sight. That is not a reason to abandon it, but it is a reason to consider a combination layout if your history needs a little reframing before the dates appear."
        ],
        "bullets": [
          "Best when you are staying in the same field or advancing within it.",
          "Works well for senior specialists whose depth shows through progression.",
          "Preferred by most large-company ATS portals.",
          "Least flattering for frequent job changes or a recent long gap."
        ]
      },
      {
        "title": "Functional (skills-based): use with real caution",
        "body": [
          "A functional resume groups your accomplishments under skill headings such as \"Project coordination\" or \"Customer support\" and either minimizes or removes the dated timeline. It is marketed as the fix for employment gaps, career changes, and thin experience, because it lets you lead with capability instead of chronology. On paper that sounds ideal, which is why it keeps getting recommended.",
          "In practice it carries two real costs, and you should know both before choosing it. First, many recruiters have learned to read a skills-only layout as an attempt to hide dates, gaps, or a lack of relevant tenure, so it can create the exact suspicion you were trying to avoid. Second, applicant tracking systems expect skills to be attached to a specific job and date; when they are floating in a standalone block, parsers often mis-file them, drop them, or duplicate entries. If you are tempted to go functional because of a gap, our guide on handling an employment gap on a resume shows framing that keeps your dates and your credibility intact."
        ],
        "bullets": [
          "Hides the timeline, which experienced recruiters notice immediately.",
          "Often parses poorly because skills are detached from roles and dates.",
          "Can bury recency, which many hiring managers weigh heavily.",
          "Rarely the best choice when a combination format solves the same problem more safely."
        ]
      },
      {
        "title": "Combination (hybrid): the practical middle path",
        "body": [
          "The combination format opens with a short professional summary and a grouped skills or highlights section, then follows with a genuine reverse-chronological work history complete with dates. It gives you a place to front-load the most relevant proof for a target role while still showing the continuous, dated timeline that recruiters and ATS software trust. For most people who cannot use a plain chronological resume, this is the honest, effective answer instead of going fully functional.",
          "It shines for career changers, applicants returning after a gap, fresh graduates leaning on projects and internships, and anyone with a mix of relevant and unrelated roles. The highlights block lets you connect transferable skills to the new target before the reader reaches older titles, but nothing is hidden because the full history is still there. If you are switching fields, pair this format with the tactics in our career change resume guide so the summary and skills section speak directly to the new role."
        ],
        "bullets": [
          "Lead with a summary and skills tied to the specific job you want.",
          "Keep a real dated work history so nothing looks concealed.",
          "Ideal for changers, returners, fresh graduates, and mixed backgrounds.",
          "Edit tightly, since two lead sections plus a full history can sprawl."
        ]
      },
      {
        "title": "Which format fits your situation",
        "body": [
          "Choosing the best resume format is really a matter of matching the layout to your circumstances and the role. The decision table below maps common situations to a recommended format and explains the reasoning, so you can pick deliberately rather than defaulting to whatever a template offered.",
          "Treat these as strong starting points, not rigid rules. If a job posting or employer asks for a specific structure, follow that instruction first. And whichever way you lean, avoid a purely functional build unless you have a very specific reason, because the reader-trust and parsing costs usually outweigh the benefit."
        ],
        "tables": [
          {
            "title": "Situation to recommended resume format",
            "description": "Match your circumstances to a format, then adapt it to the specific job.",
            "columns": [
              "Your situation",
              "Recommended format",
              "Why"
            ],
            "rows": [
              [
                "Steady, relevant experience in one field",
                "Reverse-chronological",
                "Your timeline is your strongest asset and parses instantly."
              ],
              [
                "Changing careers",
                "Combination",
                "Lead with transferable skills but keep dates so nothing looks hidden."
              ],
              [
                "Employment gap of several months or more",
                "Combination",
                "Highlights skills up top while a dated history reassures rather than alarms."
              ],
              [
                "First job or fresh graduate",
                "Combination or chronological",
                "Pull education, projects, and internships forward instead of a thin timeline."
              ],
              [
                "Frequent short stints or many moves",
                "Combination",
                "Group achievements by skill, but never delete the dates."
              ],
              [
                "Senior specialist, deep single-track history",
                "Reverse-chronological",
                "Depth and progression read best in order."
              ],
              [
                "Applying mostly through large-company ATS portals",
                "Reverse-chronological or combination",
                "Both parse reliably; avoid a purely functional layout."
              ]
            ]
          }
        ]
      },
      {
        "title": "Make your chosen format ATS-safe",
        "body": [
          "Structure decides how your story reads, but formatting decides whether the software can read it at all. Whatever layout you pick, keep a single-column design, use standard section headings such as Experience and Education, write real selectable text instead of images or text boxes, and save in a widely supported file type. A clever design that a parser cannot extract will undo the benefit of any format. Our guide on the best resume file format for ATS covers which file types stay readable.",
          "Length matters too. A combination resume can drift onto a second page once you add a summary, a skills block, and a full history, so weigh whether the extra space earns its place using our comparison of a one-page versus two-page resume. When your draft is ready, paste the job description into ApplyReadyCV and run it locally in your browser to check readability, keyword coverage, achievements, and completeness before you apply."
        ],
        "bullets": [
          "Use one column and conventional headings so parsers map your sections.",
          "Keep text as real characters, not graphics, tables-as-layout, or headers-and-footers.",
          "Confirm the file type is ATS-friendly before uploading.",
          "Re-check length and role fit after switching formats."
        ]
      }
    ],
    "cta": {
      "label": "Check your resume format for ATS",
      "href": "/ats-resume-checker",
      "mode": "general"
    },
    "relatedLinks": [
      {
        "label": "Career Change Resume Guide",
        "href": "/guides/career-change-resume-guide",
        "description": "Build a combination resume that connects transferable skills to a new field."
      },
      {
        "label": "Employment Gap on a Resume",
        "href": "/guides/employment-gap-on-resume",
        "description": "Frame a gap honestly without resorting to a skills-only functional layout."
      },
      {
        "label": "Best Resume File Format for ATS",
        "href": "/guides/best-resume-file-format-for-ats",
        "description": "Keep your chosen structure readable by choosing an ATS-safe file type."
      }
    ],
    "faq": [
      {
        "question": "What is the best resume format overall?",
        "answer": "For most people it is the reverse-chronological format, because recruiters expect it and ATS software parses it reliably. If your history has a gap, a career change, or many short roles, a combination (hybrid) format is usually the safer choice than a purely functional one."
      },
      {
        "question": "Are functional resumes bad?",
        "answer": "Not always, but they carry real risks. Many recruiters read a skills-only layout as an attempt to hide dates or gaps, and applicant tracking systems often mis-parse skills that are not attached to a role and date. A combination format solves the same problems while keeping your timeline visible."
      },
      {
        "question": "Which resume format is best for a career change?",
        "answer": "A combination format. It lets you lead with a summary and transferable skills aimed at the new role, then still shows a complete dated work history so nothing appears concealed. That balance is more persuasive than a fully functional resume that drops your timeline."
      },
      {
        "question": "Does the resume format affect ATS parsing?",
        "answer": "Yes. Reverse-chronological and combination formats parse well when built as a single-column document with standard headings and real text. Functional formats parse worse because floating skill blocks are harder for software to attach to specific jobs and dates."
      }
    ],
    "sources": [
      {
        "label": "Resumes and Cover Letters",
        "publisher": "Harvard Faculty of Arts and Sciences Career Services",
        "href": "https://careerservices.fas.harvard.edu/channels/create-a-resume-cv-or-cover-letter/"
      },
      {
        "label": "Resumes and CVs",
        "publisher": "UC Berkeley Career Engagement",
        "href": "https://career.berkeley.edu/prepare-for-success/resumes/"
      },
      {
        "label": "Resumes and Vitas",
        "publisher": "Purdue Online Writing Lab (OWL)",
        "href": "https://owl.purdue.edu/owl/job_search_writing/resumes_and_vitas/index.html"
      }
    ]
  },
  {
    "slug": "how-to-write-a-cover-letter",
    "path": "/guides/how-to-write-a-cover-letter",
    "title": "How to Write a Cover Letter: Structure, Example, and Tips",
    "metadataTitle": "How to Write a Cover Letter (Structure + Example) | ApplyReadyCV",
    "metaDescription": "Learn how to write a cover letter with a simple five-part structure, a short honest example, and format tips that align your letter with your resume and the job.",
    "seoKeywords": [
      "how to write a cover letter",
      "cover letter structure",
      "cover letter format",
      "cover letter example",
      "cover letter opening",
      "what to include in a cover letter",
      "cover letter tips",
      "cover letter for job application"
    ],
    "publishedAt": "2026-09-06",
    "updatedAt": "2026-09-06",
    "eyebrow": "Cover letter basics",
    "intro": "A cover letter is a short, one-page note that introduces you to a specific employer and explains why you and the role fit. This guide gives you a five-part structure, a short honest example, and formatting checks so you can write one now.",
    "summary": [
      "Use a five-part structure: header, opening hook, why-you and why-them body, an evidence paragraph, and a short close.",
      "Do not repeat your resume line by line; expand on one or two proof points instead.",
      "Keep it to one page, name the real company and role, and align it with the resume you submit."
    ],
    "sections": [
      {
        "title": "What a cover letter is for (and what it cannot do)",
        "body": [
          "A cover letter is a short, focused note, usually three or four short paragraphs on one page, that introduces you to one specific employer and makes a single clear argument: here is why my background fits this role. It is not a second resume, a personal essay, or a place to list every job you have held. Its job is to give a busy reviewer a reason to read your resume with more attention.",
          "It helps to be honest about the limits. A cover letter cannot guarantee an interview, override a resume that lacks the required skills, or force a recruiter to read it, since some roles skim it and others skip it entirely. What a well-written letter can do is show that you understood the posting, connect your strongest evidence to the employer's actual need, and demonstrate that you can write clearly, which matters in most office, customer service, and remote roles.",
          "The clearest way to think about it: your resume proves fit with scannable bullets and keywords, while your cover letter explains why one or two of those proof points matter for this company. If your resume and cover letter say exactly the same thing in the same words, one of them is wasted."
        ],
        "bullets": [
          "The letter makes one argument: your fit for this specific role.",
          "It expands on selected evidence rather than repeating every resume bullet.",
          "Keep it to one page, ideally under 300 to 350 words.",
          "Write it assuming a reviewer will skim the first two lines before deciding to read on."
        ]
      },
      {
        "title": "The five parts of a cover letter",
        "body": [
          "Most effective cover letters follow the same simple skeleton. You do not need clever formatting or a design template. You need five parts, in order, each doing one job. Getting the order right is most of the work, because it moves the reader from who you are, to why this role, to the proof, to a polite close.",
          "Use the table below as a blueprint you can fill in for any application. The lengths are guidelines, not rules, but the total should stay on one page. If a section starts running long, move the detail into a resume bullet instead, since the resume is the right place for a full list of evidence."
        ],
        "bullets": [
          "Header: match the contact details on your resume so they look like one application.",
          "Opening: name the exact role and, ideally, where you saw it posted.",
          "Body: one paragraph on fit, one on evidence, so the argument stays easy to follow.",
          "Close: no hard sell and no promises about performance you cannot back up."
        ],
        "tables": [
          {
            "title": "Cover letter structure at a glance",
            "columns": [
              "Part",
              "What it does",
              "Rough length"
            ],
            "rows": [
              [
                "Header",
                "Your name and contact details, the date, and the company or hiring manager if known.",
                "2 to 4 lines"
              ],
              [
                "Opening hook",
                "States the role you want and one specific reason you are a strong fit.",
                "1 to 2 sentences"
              ],
              [
                "Why you and why them",
                "Connects your background to what the employer needs and shows you understand the company.",
                "1 short paragraph"
              ],
              [
                "Evidence paragraph",
                "Backs the claim with one or two concrete results, projects, or examples.",
                "1 short paragraph"
              ],
              [
                "Close",
                "Restates interest briefly, thanks the reader, and signs off professionally.",
                "2 to 3 sentences"
              ]
            ]
          }
        ]
      },
      {
        "title": "Write an opening that earns the next paragraph",
        "body": [
          "The opening line decides whether the rest gets read, so avoid the tired template start. Lines like \"I am writing to apply for the position advertised on your website\" waste the most valuable sentence you have. The reviewer already knows you are applying. Use that space to name the role and give one specific, truthful reason you fit.",
          "A strong hook usually pairs the role with a single concrete signal: a relevant result, a directly matching skill, or a genuine connection to the company's work. Keep it specific and defensible. If you cannot support a claim in the interview, do not open with it. The table below shows the difference between a generic opening and a sharper one for common global and Philippine job types such as BPO, virtual assistant, and customer service roles."
        ],
        "bullets": [
          "Name the exact job title and, if space allows, where you found it.",
          "Lead with one specific, verifiable reason you fit.",
          "Skip \"I am writing to\" and \"To whom it may concern\" when you can find a name or team.",
          "Do not over-claim; the opening sets an expectation the rest of the letter must meet."
        ],
        "tables": [
          {
            "title": "Weak versus improved opening lines",
            "columns": [
              "Role",
              "Weak opening",
              "Improved opening"
            ],
            "rows": [
              [
                "Customer service / BPO",
                "I am writing to apply for the customer service representative role.",
                "I am applying for the Customer Service Representative role because I resolved 40+ tickets a day at 95% CSAT and want to bring that consistency to your support team."
              ],
              [
                "Virtual assistant",
                "Please consider my application for the VA position.",
                "Your posting for a Virtual Assistant matches how I already work: managing inboxes, calendars, and CRM updates for two founders across US time zones."
              ],
              [
                "Fresh graduate",
                "I recently graduated and am looking for opportunities.",
                "As a recent Accountancy graduate who reconciled a live P200k student-org budget, I am applying for your Junior Accounting Associate opening."
              ]
            ]
          }
        ]
      },
      {
        "title": "Connect why you and why them with real evidence",
        "body": [
          "The middle of the letter is where most applicants blur into each other, because they describe themselves without ever mentioning the employer. Strong letters answer two linked questions in plain sentences: why does your background fit this role (why you), and why do you want this specific company or team (why them). The second question is what makes the letter feel written for one job rather than pasted into fifty.",
          "Follow that with an evidence paragraph. Pick one or two proof points from your resume and expand them with brief context and a result. A simple pattern is situation, action, result: what the task was, what you did, and what changed. Numbers help, but honest, specific detail works even without them. The goal is to make the reviewer trust the claim, not to impress with buzzwords.",
          "Keep both paragraphs tied to the posting. If the job stresses documentation and reducing repeat questions, your evidence should show exactly that, not a general list of everything you have ever done. Choosing the right proof is the same skill as tailoring a resume, and [our guide on how to write a resume](/guides/how-to-write-a-resume) covers how to pick achievements that match a job description."
        ],
        "bullets": [
          "Why you: match your top skills and results to the posted responsibilities.",
          "Why them: reference the company's product, mission, market, or a real reason you want in.",
          "Evidence: one or two examples, each with a clear action and a result.",
          "Prefer specifics (\"cut refund processing from 3 days to 1\") over adjectives (\"detail-oriented\")."
        ]
      },
      {
        "title": "A short, honest example you can adapt",
        "body": [
          "Here is a compact example for a customer service applicant. It is deliberately short, specific, and free of promises about outcomes. Treat it as a pattern to adapt with your own true details, not a script to copy word for word, because a reviewer can spot a recycled template quickly.",
          "Dear Hiring Team, I am applying for the Customer Support Specialist role at BrightCare. Your posting emphasizes fast, accurate email support and clear documentation, which is the work I enjoy and have done well. In my current role at a BPO handling a US retail account, I manage 40 to 50 email and chat tickets a day while keeping a 94% satisfaction rating. When I noticed the same three questions driving most contacts, I drafted five help-center articles and a reply macro, which reduced repeat tickets on those topics by about 30% over two months. I am drawn to BrightCare because your product serves small clinics, and I like support work where a clear answer genuinely helps someone's day. I would welcome the chance to bring the same care and consistency to your team. Thank you for your time and consideration. Sincerely, Maria Santos.",
          "Notice what the example does: it names the role and company, states a specific reason for fit, gives one evidence paragraph with a result, adds a genuine why-them line, and closes politely, all in well under a page. It never claims the letter will win the job, and every number is the kind an applicant could defend in an interview."
        ],
        "bullets": [
          "Open by naming the role and one reason you fit, not \"I am writing to apply.\"",
          "Include exactly one strong, verifiable result rather than a list of many.",
          "Add a short, sincere why-them sentence tied to the company.",
          "Close with thanks and a normal sign-off; keep the whole letter under one page."
        ]
      },
      {
        "title": "Format, proofread, and align with your resume",
        "body": [
          "Once the writing is right, formatting is quick. Use a clean, single-column layout, a readable font, and the same contact details and name as your resume so the two documents look like one application. Keep it to one page, save as PDF unless the employer asks for another format, and name the file clearly, for example FirstName-LastName-Cover-Letter.pdf. Address a real person or team when you can find the name.",
          "Proofread carefully, because a cover letter is a writing sample. Read it aloud, check the company and role names twice (the most common embarrassing error is the wrong employer from a previous draft), and confirm every claim also has support in your resume. A letter that promises a skill your resume never mentions creates doubt rather than confidence. Aligning the two documents is its own step, and our guide on how to make your resume and cover letter match covers that alignment in detail; you can also study finished samples in our cover letter examples.",
          "Finally, remember the letter only helps if the resume behind it is solid. Before you send, run the resume you are attaching through a checker to confirm it includes the right role keywords, clear achievements, and readable sections for this specific posting. ApplyReadyCV reviews the resume side locally in your browser, so nothing is uploaded, and you can use the report to decide which one or two proof points your cover letter should expand."
        ],
        "bullets": [
          "One page, single column, PDF unless told otherwise, clear file name.",
          "Match name and contact details to your resume exactly.",
          "Double-check the company name, role title, and every factual claim.",
          "Do not claim a skill in the letter that is missing from the resume.",
          "Strengthen the resume first, then build the letter around its strongest evidence."
        ]
      }
    ],
    "cta": {
      "label": "Check your resume against the job",
      "href": "/resume-keyword-checker",
      "mode": "general"
    },
    "relatedLinks": [
      {
        "label": "Cover Letter Examples",
        "href": "/guides/cover-letter-examples",
        "description": "See finished, adaptable cover letters for common roles and situations."
      },
      {
        "label": "Resume and Cover Letter Match",
        "href": "/guides/resume-cover-letter-match",
        "description": "Align both documents to the same job without repeating yourself."
      },
      {
        "label": "How to Write a Resume",
        "href": "/guides/how-to-write-a-resume",
        "description": "Build the resume your cover letter should point back to."
      }
    ],
    "faq": [
      {
        "question": "How long should a cover letter be?",
        "answer": "Keep it to one page, ideally three to four short paragraphs and under about 350 words. Reviewers skim, so a tight letter that makes one clear argument beats a long one that restates your whole resume."
      },
      {
        "question": "Do I need a cover letter if the application says it is optional?",
        "answer": "If you can write a specific, tailored letter in a few minutes, include one, because it can add context that a resume cannot. If you only have time for a generic template, a strong, well-tailored resume is usually the better use of your effort."
      },
      {
        "question": "How is a cover letter different from my resume?",
        "answer": "The resume is scannable evidence: keywords, achievements, dates, and skills. The cover letter is a short argument in plain sentences that expands on one or two of those proof points and explains why you fit this specific role. They should support the same story without repeating each other."
      },
      {
        "question": "How do I start a cover letter without saying I am writing to apply?",
        "answer": "Name the exact role and pair it with one specific, truthful reason you fit, such as a relevant result, a directly matching skill, or a genuine connection to the company. That single concrete detail in the first sentence gives the reviewer a reason to keep reading."
      }
    ],
    "sources": [
      {
        "label": "Cover Letters",
        "publisher": "Berkeley Career Engagement",
        "href": "https://career.berkeley.edu/prepare-for-success/cover-letters/"
      },
      {
        "label": "Create a Resume/CV or Cover Letter",
        "publisher": "Harvard Mignone Center for Career Success",
        "href": "https://careerservices.fas.harvard.edu/channels/create-a-resume-cv-or-cover-letter/"
      },
      {
        "label": "Job Search Writing",
        "publisher": "Purdue Online Writing Lab (OWL)",
        "href": "https://owl.purdue.edu/owl/job_search_writing/resumes_and_vitas/index.html"
      }
    ]
  },
  {
    "slug": "cover-letter-examples",
    "path": "/guides/cover-letter-examples",
    "title": "Cover Letter Examples for 4 Common Job-Search Situations",
    "metadataTitle": "Cover Letter Examples for 4 Common Situations | ApplyReadyCV",
    "metaDescription": "See four original cover letter examples for fresh graduates, career changers, remote roles, and quick email applications, plus what to change before you send.",
    "seoKeywords": [
      "cover letter examples",
      "cover letter sample",
      "fresh graduate cover letter",
      "career change cover letter",
      "remote job cover letter",
      "job application email example",
      "short cover letter example"
    ],
    "publishedAt": "2026-09-06",
    "updatedAt": "2026-09-06",
    "eyebrow": "Cover letter examples",
    "intro": "A good cover letter example shows you what a real, human letter sounds like, so you can write your own faster instead of staring at a blank page. Below are four original examples for common situations, with notes on exactly what to change before you send. Use them for shape and tone, then replace every detail with your own facts.",
    "summary": [
      "Treat these cover letter examples as starting points to adapt, not templates to copy word for word, because recruiters recognize generic letters quickly.",
      "Match the example to your real situation: fresh graduate, career changer, remote role, or a short application email.",
      "Keep every letter honest and specific, then confirm your resume and cover letter tell the same story before you send them."
    ],
    "sections": [
      {
        "title": "How to use these cover letter examples",
        "body": [
          "A cover letter example is most useful as a model, not a fill-in-the-blank form. Hiring teams read many letters, and a letter that still contains phrases like \"I am a hard-working team player passionate about your industry\" reads as recycled. The examples below are written so you can see how a specific, human letter is built, then rewrite each line with your own experience.",
          "Every strong letter does roughly the same job in three or four short paragraphs: it names the role, connects your most relevant experience to what the job needs, and closes with a polite, low-pressure invitation to talk. If you want the full reasoning behind that structure, [our how-to-write-a-cover-letter guide](/guides/how-to-write-a-cover-letter) walks through each part; this page focuses on finished examples you can adapt.",
          "As you read, notice what the examples never do. They do not promise the reader an outcome, invent metrics, or claim to be the perfect candidate. They stay accurate and specific, which is what makes them believable and what keeps you comfortable if a detail comes up in the interview."
        ],
        "bullets": [
          "Opening: name the exact role and where you saw it, plus one honest reason it fits.",
          "Middle: one or two paragraphs connecting your real experience to the job's needs.",
          "Close: thank the reader and offer to discuss or share references, without pressure.",
          "Sign-off: a simple \"Sincerely\" or \"Best regards\" and your name."
        ]
      },
      {
        "title": "Match the example to your situation",
        "body": [
          "The fastest way to use this page is to jump to the example that matches where you are right now. A fresh graduate, a career changer, and someone applying for a remote role each need to emphasize different things, even though the letter structure is the same.",
          "The table below shows what to lead with and what to avoid for each situation, along with a related ApplyReadyCV guide that goes deeper on the resume side. A cover letter rarely stands alone, so it helps to fix the matching resume too."
        ],
        "tables": [
          {
            "title": "Which example fits your situation",
            "columns": [
              "Your situation",
              "Lead your letter with",
              "Avoid",
              "Related guide"
            ],
            "rows": [
              [
                "Fresh graduate or first job",
                "Transferable effort from studies, volunteering, or part-time work",
                "Apologizing for having no experience",
                "No-Experience CV Guide"
              ],
              [
                "Changing careers",
                "The specific skills that carry over, plus proof you are learning the new field",
                "Explaining every reason you are leaving the old field",
                "Career Change Resume Guide"
              ],
              [
                "Remote role",
                "Written communication, time-zone overlap, and a reliable setup",
                "Writing as if it were an in-office job with no mention of remote habits",
                "Remote Job CV Guide"
              ],
              [
                "Quick email application",
                "One tight paragraph on your most relevant result",
                "Pasting a full five-paragraph letter into the email body",
                "Resume and Cover Letter Match"
              ]
            ]
          }
        ]
      },
      {
        "title": "Example 1: Fresh graduate or no-experience cover letter",
        "body": [
          "This example works when you are applying for a first role and cannot point to full-time jobs yet. The goal is to show effort and reliability from whatever you have done, without apologizing. If your resume still feels thin, [our no-experience CV guide](/guides/no-experience-cv-guide) covers how to fill it with coursework, projects, and volunteer work.",
          "Dear Hiring Manager,",
          "I am writing to apply for the Customer Support Associate role at [Company]. I recently completed my degree in Business Administration at [University], and I am looking for a first role where I can build a career in customer service.",
          "While I am new to full-time work, I have supported real people under pressure. As a volunteer at our university help desk, I answered enrollment and scheduling questions for about 30 students a day during peak registration weeks, and I learned to stay calm, listen fully, and confirm the next step before ending a conversation.",
          "My coursework also gave me practice with the tools your team uses. I am comfortable with email, spreadsheets, and shared documents, I type quickly and accurately, and I am ready to learn your ticketing system. I know that being reliable, teachable, and respectful with customers matters more than years on a resume.",
          "I would welcome the chance to bring that attitude to [Company]. Thank you for reviewing my application, and I am happy to share more about how I work.",
          "Sincerely, [Your Name]"
        ]
      },
      {
        "title": "Example 2: Career change cover letter",
        "body": [
          "When you are switching fields, the reader's first question is whether your old experience is relevant. Answer it directly: name the skills that carry over and show one piece of proof that you are already learning the new field. Do not spend paragraphs justifying why you are leaving your current work. [Our career-change resume guide](/guides/career-change-resume-guide) shows how to reframe past roles the same way.",
          "Dear [Hiring Manager Name],",
          "I am applying for the Junior Data Analyst position at [Company]. For the past six years I have worked in retail management, and I am now moving into analytics on purpose, bringing the parts of that experience that transfer directly.",
          "Running a store meant reading numbers every day. I tracked sales, staffing, and inventory, and I used those figures to set schedules and reorder stock. Over the last year I taught myself SQL and spreadsheet analysis in the evenings, and I rebuilt one of my old store reports as a small dashboard so I could practice on data I already understood.",
          "I know I am early in this field, and I am not asking you to overlook that. I am offering steady work habits, comfort with people and deadlines, and proof that I keep learning without being told to. I would rather grow into an analyst role and stay than chase a title I cannot support.",
          "Thank you for considering a candidate from a different background. I would be glad to walk you through the practice project in an interview.",
          "Best regards, [Your Name]"
        ]
      },
      {
        "title": "Example 3: Remote role cover letter",
        "body": [
          "Remote employers screen for habits an office cannot supply: clear written communication, reliable availability, and a workspace that actually functions. Name those directly. This matters for global and Philippine applicants supporting teams overseas, where time-zone overlap and a stable internet setup are real hiring factors. [Our remote job CV guide](/guides/remote-job-cv-guide) expands on the same signals in resume form.",
          "Dear Hiring Team,",
          "I am writing to apply for the Remote Executive Assistant role at [Company]. I have three years of administrative experience, two of them fully remote, supporting a manager in a different time zone.",
          "Working remotely taught me to communicate clearly in writing and to protect other people's time. I kept a shared inbox and calendar for a US-based executive while I was based in Manila, flagged urgent items within agreed hours, and sent short end-of-day summaries so nothing waited on a reply overnight. I am comfortable with Google Workspace, Slack, and scheduling tools, and I have a quiet home setup with backup internet.",
          "Because remote work depends on trust, I try to be predictable. I confirm deadlines in my own words, I raise a risk early rather than late, and I do not let messages sit. I understand your team spans several time zones, and I am flexible about overlapping hours to keep handoffs smooth.",
          "Thank you for considering my application. I would be happy to share references from remote managers I have worked with.",
          "Sincerely, [Your Name]"
        ]
      },
      {
        "title": "Example 4: Short job-application email, plus a final check",
        "body": [
          "Many applications now happen inside an email or a form field, where a full one-page letter feels too long. Send a tight version instead: a clear subject line, one or two short paragraphs, and your resume attached. Keep it scannable on a phone.",
          "Subject: Application for Social Media Coordinator - [Your Name]. Dear [Hiring Manager Name], I am applying for the Social Media Coordinator role posted on [source], and I have attached my resume for your review.",
          "For the past two years I have managed content calendars and community replies for a small e-commerce brand, growing an engaged following through consistent posting rather than paid reach. I am comfortable writing captions, scheduling across platforms, and reporting on what performed and why. I would welcome the chance to discuss how I can support your team. Thank you for your time. Best regards, [Your Name], [Phone] | [Email] | [LinkedIn].",
          "Whichever version you use, the opening line does the most work, so make it specific rather than generic. The table below contrasts weak openings with stronger ones. After you finish writing, read your resume and letter together and make sure they agree on titles, dates, and your main strengths before you send."
        ],
        "bullets": [
          "Keep the whole letter to one page, roughly 250 to 400 words, in three or four short paragraphs.",
          "Address a named person when you can find one; use \"Dear Hiring Manager\" only as a fallback.",
          "Never promise the reader a result; describe what you did and can do.",
          "Proofread the company name and role title twice, since a wrong one is an instant rejection."
        ],
        "tables": [
          {
            "title": "Weak versus stronger opening lines",
            "columns": [
              "Weak opening",
              "Why it is weak",
              "Stronger opening"
            ],
            "rows": [
              [
                "To whom it may concern, I am writing to apply for the position advertised.",
                "Generic and impersonal; it could be sent to any company.",
                "I am applying for the Customer Support Associate role at [Company] because your team handles billing questions the way I like to work: patiently and in writing."
              ],
              [
                "I am the perfect candidate for this job.",
                "Overclaims and offers no proof.",
                "I bring two years of remote admin experience and a habit of confirming deadlines before they slip."
              ],
              [
                "I have always been passionate about your brand.",
                "Vague flattery the reader cannot verify.",
                "I have followed how your support team documents recurring issues, and I want to help keep those answers current."
              ]
            ]
          }
        ]
      }
    ],
    "cta": {
      "label": "Check your resume before you apply",
      "href": "/resume-checker",
      "mode": "general"
    },
    "relatedLinks": [
      {
        "label": "How to Write a Cover Letter",
        "href": "/guides/how-to-write-a-cover-letter",
        "description": "The step-by-step structure behind every example on this page."
      },
      {
        "label": "Resume and Cover Letter Match",
        "href": "/guides/resume-cover-letter-match",
        "description": "Make sure your resume and cover letter tell the same story."
      },
      {
        "label": "Career Change Resume Guide",
        "href": "/guides/career-change-resume-guide",
        "description": "Reframe past roles when you are switching fields."
      }
    ],
    "faq": [
      {
        "question": "Can I copy these cover letter examples word for word?",
        "answer": "No. Use them for structure and tone, then replace every detail with your own facts. Copied letters read as generic, and the specific claims will not match your resume or hold up in an interview."
      },
      {
        "question": "How long should a cover letter be?",
        "answer": "Keep it to one page, roughly 250 to 400 words in three or four short paragraphs. For an email or form application, a tighter version of one or two paragraphs with your resume attached is usually enough."
      },
      {
        "question": "Do I still need a cover letter if the job only asks for a resume?",
        "answer": "Not always, but a short one rarely hurts and can help when experience is thin or you are changing fields. If a letter is optional, a two-paragraph email version like Example 4 is a reasonable middle ground."
      },
      {
        "question": "What do I write if I have no work experience?",
        "answer": "Lead with transferable effort from studies, volunteering, part-time work, or projects, and describe it specifically instead of apologizing. The fresh-graduate example above shows the approach, and our no-experience CV guide covers the matching resume."
      }
    ],
    "sources": [
      {
        "label": "Resumes and Cover Letters",
        "publisher": "Harvard Faculty of Arts and Sciences Career Services",
        "href": "https://careerservices.fas.harvard.edu/channels/create-a-resume-cv-or-cover-letter/"
      },
      {
        "label": "Job Search Writing: Cover Letters",
        "publisher": "Purdue Online Writing Lab (OWL)",
        "href": "https://owl.purdue.edu/owl/job_search_writing/resumes_and_vitas/index.html"
      },
      {
        "label": "Write a Resume and Cover Letter",
        "publisher": "UC Berkeley Career Engagement",
        "href": "https://career.berkeley.edu/prepare-for-success/resumes/"
      }
    ]
  },
  {
    "slug": "resume-action-verbs-power-words",
    "path": "/guides/resume-action-verbs-power-words",
    "title": "Resume Action Verbs and Power Words: Strong Verbs to Use and Weak Words to Cut",
    "metadataTitle": "Resume Action Verbs and Power Words | ApplyReadyCV",
    "metaDescription": "Browse resume action verbs grouped by function, plus a table of weak buzzwords to cut and how to pair every verb with proof you can defend in an interview.",
    "seoKeywords": [
      "resume action verbs",
      "action verbs for resume",
      "resume power words",
      "strong verbs for resume",
      "resume buzzwords to avoid",
      "action words for resume bullets",
      "resume verbs by category",
      "weak resume words"
    ],
    "publishedAt": "2026-09-06",
    "updatedAt": "2026-09-06",
    "eyebrow": "Action verbs",
    "intro": "The first word of every bullet does more work than most job seekers realize. A precise action verb tells a recruiter what you actually did and how you did it, while a vague or passive opener buries your contribution under filler. This guide groups strong verbs by function, lists the tired words worth cutting, and shows how to back each verb with truthful evidence.",
    "summary": [
      "A strong action verb names your contribution; a vague or passive opener hides it.",
      "Group verbs by function -- leadership, communication, analysis, delivery, and support -- so each bullet leads with the right signal.",
      "A verb only lands when it is paired with honest scope or a result you can defend in an interview."
    ],
    "sections": [
      {
        "title": "Why the opening verb carries your bullet",
        "body": [
          "Recruiters skim. On a first pass they read the first two or three words of each bullet, and those words decide whether the line reads as a real accomplishment or as recycled job-description language. A bullet that starts with \"Responsible for\" or \"Helped with\" makes the reader work to find your actual contribution. A bullet that starts with \"Resolved,\" \"Built,\" or \"Trained\" states it immediately.",
          "Action verbs also do something subtle: they signal ownership. \"Was involved in a system migration\" and \"Coordinated a system migration across three teams\" can describe the same work, but only the second makes clear what you did within it. The verb is where you claim your role, so it needs to be both strong and accurate.",
          "The ApplyReadyCV checker scores action language as part of its readability and achievement review, and it runs entirely in your browser. It flags passive openers, repeated verbs, and bullets that never reach a result. Treat that score as an editing prompt rather than a grade -- it points at lines worth rewriting, but you decide which verb is truthful for your experience."
        ],
        "bullets": [
          "The verb is the first thing a skimming recruiter reads under each role.",
          "Passive or vague openers hide ownership; specific verbs claim it.",
          "The checker highlights weak and repeated verbs, but the accurate wording is your call."
        ]
      },
      {
        "title": "Strong action verbs grouped by function",
        "body": [
          "There is no universal list of the best resume verbs, because the strongest verb is the one that matches what you actually did. It helps to shop for verbs by function: decide what a bullet is really about -- leading, communicating, analyzing, delivering, or supporting -- then choose a verb from that group. Grouping this way also keeps you from overreaching, because you are picking from verbs that fit your real role rather than the most impressive-sounding word available.",
          "Use the table below as a starting menu, not a script. Pick the verb that describes your specific action, then move on to the evidence. Notice that some verbs, such as \"resolved,\" appear in more than one group -- that is fine, because context decides their meaning."
        ],
        "bullets": [
          "Leadership verbs claim ownership -- use them only when you actually led.",
          "Support and service verbs are honest and strong for BPO, VA, admin, and customer-facing roles.",
          "Improvement verbs work best when a before-and-after result follows them."
        ],
        "tables": [
          {
            "title": "Action verbs by function",
            "description": "Choose the function first, then pick the verb that matches what you actually did.",
            "columns": [
              "Function",
              "Best used for",
              "Strong action verbs"
            ],
            "rows": [
              [
                "Leadership and ownership",
                "Managing people, projects, or decisions",
                "Led, Directed, Coordinated, Oversaw, Delegated, Mentored, Owned, Drove"
              ],
              [
                "Communication and influence",
                "Writing, presenting, persuading, training",
                "Presented, Wrote, Facilitated, Negotiated, Trained, Advised, Clarified, Persuaded"
              ],
              [
                "Analysis and problem-solving",
                "Research, data, troubleshooting",
                "Analyzed, Diagnosed, Researched, Evaluated, Investigated, Forecast, Audited, Resolved"
              ],
              [
                "Delivery and execution",
                "Building, shipping, and hitting targets",
                "Built, Launched, Delivered, Implemented, Automated, Produced, Completed, Shipped"
              ],
              [
                "Support and service",
                "Helping customers, teammates, or operations",
                "Assisted, Handled, Processed, Maintained, Scheduled, Supported, Responded, Resolved"
              ],
              [
                "Improvement and efficiency",
                "Reducing cost, error, or time",
                "Improved, Streamlined, Reduced, Optimized, Simplified, Standardized, Accelerated, Consolidated"
              ]
            ]
          }
        ]
      },
      {
        "title": "Weak buzzwords and stronger replacements",
        "body": [
          "Some words show up on almost every resume and add almost nothing. Phrases like \"responsible for\" and \"helped with\" are passive; adjectives like \"hard-working\" and \"team player\" are claims a recruiter cannot verify; and inflated jargon like \"synergized\" or \"utilized\" is just a longer way to say something plain. None of these are disqualifying on their own, but together they flatten a resume into generic language that reads like everyone else's.",
          "The fix is rarely a fancier word. It is a specific verb followed by proof. The table below pairs common weak phrasing with a stronger rewrite so you can see the pattern rather than memorize replacements. The rewrites are examples, not templates -- use your own numbers and scope."
        ],
        "tables": [
          {
            "title": "Weak phrasing rewritten with stronger verbs",
            "description": "Replace passive, vague, or inflated wording with a specific verb plus evidence.",
            "columns": [
              "Overused word or phrase",
              "Why it falls flat",
              "Stronger, specific rewrite"
            ],
            "rows": [
              [
                "Responsible for support tickets",
                "Passive; hides what you actually did",
                "Resolved 40+ support tickets per shift within target response times"
              ],
              [
                "Helped the team hit goals",
                "Vague; unclear contribution",
                "Coordinated three teammates to clear a 200-ticket backlog in two weeks"
              ],
              [
                "Worked on monthly reports",
                "No verb of value and no result",
                "Built a monthly sales report that two managers used for forecasting"
              ],
              [
                "Handled various tasks",
                "\"Various\" signals nothing specific",
                "Processed payroll, onboarding, and vendor invoices for 25 staff"
              ],
              [
                "Hard worker and team player",
                "An adjective, not evidence",
                "Trained four new hires who reached full quota within six weeks"
              ],
              [
                "Utilized new software",
                "\"Utilized\" is just a longer \"used\"",
                "Automated invoice matching in QuickBooks, cutting manual entry in half"
              ],
              [
                "Assisted with projects",
                "Weak and without scope",
                "Supported a four-month CRM migration across three departments"
              ]
            ]
          }
        ]
      },
      {
        "title": "Pair every verb with evidence",
        "body": [
          "A strong verb opens a bullet, but it cannot carry the whole line by itself. \"Led a project\" and \"managed inventory\" still leave the reader asking how big, how often, or with what result. The reliable pattern is verb plus scope plus result: start with the action, add how much or for whom, then show what changed or shipped. You do not need a percentage for every bullet -- frequency, team size, tools, deadlines, or volume are all defensible evidence when exact metrics are not available.",
          "This is where verbs and accomplishments meet. [Our guide on resume accomplishment examples](/guides/resume-accomplishment-examples) walks through turning plain duties into truthful result bullets, and the same discipline applies here: never inflate the verb to compensate for missing proof. If you supported work rather than led it, keep \"supported\" and let the scope do the lifting. The table below shows how a bare verb becomes a complete, credible bullet."
        ],
        "bullets": [
          "Use the pattern: action verb, then scope, then result or context.",
          "When you lack exact numbers, use frequency, team size, tools, or deadlines instead.",
          "Match the verb to your true role -- do not upgrade the verb to hide thin evidence."
        ],
        "tables": [
          {
            "title": "From bare verb to backed bullet",
            "description": "Add scope and a result so the verb has something to stand on.",
            "columns": [
              "Verb alone",
              "Verb + scope + result"
            ],
            "rows": [
              [
                "Managed inventory",
                "Managed inventory for 1,200 SKUs, cutting stockouts before peak season"
              ],
              [
                "Answered calls",
                "Answered 60-80 calls per day while keeping average handle time under target"
              ],
              [
                "Improved the process",
                "Improved the returns process, reducing average refund time from five days to two"
              ],
              [
                "Trained staff",
                "Trained six new agents, two of whom were promoted within the year"
              ]
            ]
          }
        ]
      },
      {
        "title": "Verb mistakes that quietly weaken a resume",
        "body": [
          "Even good verbs can hurt a resume when they are overused or mismatched. The most common problem is repetition: a work history where every bullet begins with \"Managed\" or \"Responsible for\" reads as monotonous and makes each line blur into the next. Vary your openers enough that the reader notices distinct contributions, but do not reach for a thesaurus and land on a word that overstates your role. Reusing \"resolved\" twice is far better than replacing it with \"spearheaded\" for work you only supported.",
          "Tense is the second common slip. Use past tense for previous roles and consistent present tense only for your current job. Mixing the two within one role looks careless. Finally, watch for inflated verbs -- \"orchestrated,\" \"pioneered,\" \"championed\" -- that promise leadership you may not be able to back up in an interview. A recruiter who asks \"tell me about the time you pioneered that\" will expose an exaggerated verb quickly."
        ],
        "bullets": [
          "Repetition: avoid starting most bullets with the same verb, especially \"Managed\" or \"Responsible for\".",
          "Tense: past tense for old roles, present tense only for the current one, and never mixed within a role.",
          "Inflation: do not use leadership verbs for work you supported -- an interviewer will ask you to prove it.",
          "Redundancy: cut filler like \"successfully,\" \"various,\" and \"utilized\" that adds length without meaning."
        ]
      },
      {
        "title": "Check your verbs before you apply",
        "body": [
          "A single strong bullet can still be wrong for the resume as a whole. After rewriting your openers, read each experience section top to bottom and ask three questions: does every bullet lead with a real action, do the verbs repeat too much, and does each line reach a result or scope? The strongest verbs early in a resume also feed a better professional summary -- [our guide on resume summary examples](/guides/resume-summary-examples) shows how to open with specific, defensible language rather than generic claims.",
          "Run your draft through ApplyReadyCV to see where action language is thin, passive, or repetitive; the review happens locally in your browser and points you to the lines worth another pass. If you want to understand what an automated system reads and weights, the ATS resume checker guide explains how action language fits alongside keywords, formatting, and completeness. The tool narrows your attention, but the final judgment -- which verb is accurate and which result you can defend -- is always yours."
        ],
        "bullets": [
          "Read each role as a block to catch repeated or missing verbs.",
          "Let your strongest verbs shape the summary, not just the bullets.",
          "Re-check after editing so the report reflects your final wording."
        ]
      }
    ],
    "cta": {
      "label": "Check your action verbs",
      "href": "/resume-checker",
      "mode": "general"
    },
    "relatedLinks": [
      {
        "label": "Resume Accomplishment Examples",
        "href": "/guides/resume-accomplishment-examples",
        "description": "See how verbs plus truthful evidence turn duties into result bullets."
      },
      {
        "label": "Resume Summary Examples",
        "href": "/guides/resume-summary-examples",
        "description": "Open your summary with strong, specific language recruiters trust."
      },
      {
        "label": "ATS Resume Checker Guide",
        "href": "/guides/ats-resume-checker-guide",
        "description": "Learn what an automated review checks, including action language."
      }
    ],
    "faq": [
      {
        "question": "What are the best action verbs for a resume?",
        "answer": "There is no single best list -- the strongest verb is the accurate one for what you did. Shop by function (led, presented, analyzed, built, resolved), pick the verb that matches your real role, then back it with scope or a result you can defend."
      },
      {
        "question": "Should I start every bullet with a different verb?",
        "answer": "Vary them enough to avoid a monotonous list, but do not reach for a thesaurus word that overstates your role. Reusing \"resolved\" twice is better than swapping in \"spearheaded\" for work you only supported."
      },
      {
        "question": "Are power words like \"spearheaded\" or \"synergized\" good for resumes?",
        "answer": "Plain, specific verbs usually read better than inflated jargon. \"Spearheaded\" is fine if you genuinely led the effort, but words like \"synergized\" and \"utilized\" add length without meaning and are easy to cut."
      },
      {
        "question": "Does the ApplyReadyCV checker look at action verbs?",
        "answer": "Yes. It flags passive openers and repeated verbs as part of the readability and achievement review, all in your browser. Use it as an editing prompt, then make the final wording decision yourself."
      }
    ],
    "sources": [
      {
        "label": "Resumes and Vitas",
        "publisher": "Purdue OWL",
        "href": "https://owl.purdue.edu/owl/job_search_writing/resumes_and_vitas/index.html"
      },
      {
        "label": "Resume Writing",
        "publisher": "UC Berkeley Career Engagement",
        "href": "https://career.berkeley.edu/prepare-for-success/resumes/"
      },
      {
        "label": "Writing Impactful Resume Bullets",
        "publisher": "Yale Office of Career Strategy",
        "href": "https://ocs.yale.edu/resources/"
      }
    ]
  },
  {
    "slug": "linkedin-headline-examples",
    "path": "/guides/linkedin-headline-examples",
    "title": "LinkedIn Headline Examples: Copy-Ready Formulas by Role and Status",
    "metadataTitle": "LinkedIn Headline Examples and Formulas | ApplyReadyCV",
    "metaDescription": "See 12 LinkedIn headline examples and copy-ready formulas by role and job-search status, plus honest tips to write a clear, keyword-friendly headline.",
    "seoKeywords": [
      "linkedin headline examples",
      "linkedin headline formula",
      "linkedin headline for job seekers",
      "open to work headline",
      "linkedin headline for students",
      "customer service linkedin headline",
      "virtual assistant linkedin headline",
      "career change linkedin headline"
    ],
    "publishedAt": "2026-09-06",
    "updatedAt": "2026-09-06",
    "eyebrow": "LinkedIn profile",
    "intro": "Your LinkedIn headline is the line under your name that recruiters, hiring managers, and connections see first, including in search results and comment threads. By default LinkedIn fills it with your current job title, but a specific headline that names your role, a specialty, and a piece of proof reads far better than a bare title. This guide gives you simple formulas and 12 original examples by role and job-search status so you can adapt one to your own situation.",
    "summary": [
      "A strong headline names your role, a specialty or key tool, and one piece of honest proof.",
      "Pick a simple formula, then adapt the wording to your role and current job-search status.",
      "Keep your headline, resume, and profile consistent so the same story shows up everywhere."
    ],
    "sections": [
      {
        "title": "What a LinkedIn headline is and why it matters",
        "body": [
          "The headline is the short text directly under your name at the top of your profile, with room for up to 220 characters. It is one of the most visible parts of your profile because it travels with you: it appears in LinkedIn search results, next to your name when you comment or post, in connection requests, and in messages. A vague or default headline wastes that visibility.",
          "By default, LinkedIn sets your headline to your current or most recent job title. That is fine as a starting point, but a title alone rarely tells a reader what you actually do or who you help. A headline like Customer Service Representative says little next to Customer Service Representative | Voice and Chat Support | CSAT-Focused, which signals your channel, your priority, and your specialty in the same glance.",
          "Be honest about what a headline can and cannot do. It will not guarantee that a recruiter contacts you, and no phrasing bypasses the actual review of your experience. What a clear headline does is make you easier to understand and easier to find, so the rest of your profile and your resume can do the real work."
        ]
      },
      {
        "title": "Headline formulas that work",
        "body": [
          "Most effective headlines follow a simple pattern: your role, plus a specialty or tool, plus a short piece of value or proof. You do not need all three every time, but two of them usually beat a lone job title. The separator you use, most often a vertical bar, comma, or bullet, is a matter of style; readability matters more than the symbol.",
          "Use the formulas below as scaffolding, then swap in your own words. Keep each piece truthful. Numbers and named tools are strong because they are concrete, but only include a metric you could defend if asked. If you do not have a clean number yet, a specialty and the type of person or team you support still works well."
        ],
        "tables": [
          {
            "title": "Headline formulas mapped to examples",
            "description": "Pick a formula that fits your situation, then replace the bracketed parts with your own honest details.",
            "columns": [
              "Formula",
              "Example headline"
            ],
            "rows": [
              [
                "[Role] + [Specialty] + [Proof]",
                "Customer Service Rep | Voice and Email Support | 95% CSAT Over 2 Years"
              ],
              [
                "[Role] + [Tools] + [Who you help]",
                "Virtual Assistant | Notion, Slack and Asana | Helping Coaches Stay Organized"
              ],
              [
                "[Current role] to [Target role] + [Proof]",
                "Sales Associate to Aspiring Data Analyst | Google Data Analytics Certified"
              ],
              [
                "Open to [roles] + [Skills] + [Availability]",
                "Open to Remote Bookkeeping Roles | QuickBooks Certified | Available Now"
              ],
              [
                "[Degree or status] + [Focus] + [Attitude]",
                "BS Information Technology Graduate | Java and Python | Ready to Learn Fast"
              ],
              [
                "[Role] + [Industry] + [Outcome]",
                "Project Manager | Fintech | Shipping Features Across 3 Time Zones"
              ]
            ]
          }
        ]
      },
      {
        "title": "LinkedIn headline examples by role",
        "body": [
          "The examples below span roles common among global job seekers, including BPO and customer service, virtual assistance, development, data, sales, and creative work. Each names a role, adds a specialty or tool, and closes with a short signal of value. Treat them as templates, not scripts: change the tools, numbers, and specialties to match what you can honestly claim.",
          "Notice that none of these promise results to an employer or use inflated labels like guru or ninja. Plain, specific language is easier to search and easier to trust. If a headline feels crowded, drop the weakest element rather than shrinking the font of your credibility."
        ],
        "tables": [
          {
            "title": "Original headline examples across 12 roles",
            "description": "Adapt the wording, tools, and metrics to your own experience before using any of these.",
            "columns": [
              "Role",
              "Example headline"
            ],
            "rows": [
              [
                "Customer service / BPO",
                "Customer Service Representative | Voice and Chat Support | Handling 60+ Tickets Daily"
              ],
              [
                "Virtual assistant",
                "Virtual Assistant | Calendar, Inbox and Travel Management | Helping Founders Save 10+ Hours a Week"
              ],
              [
                "Front-end developer",
                "Front-End Developer | React and TypeScript | Building Accessible, Fast Web Apps"
              ],
              [
                "Data analyst",
                "Data Analyst | SQL, Power BI and Excel | Turning Raw Data Into Clear Decisions"
              ],
              [
                "Bookkeeper / accounting",
                "Bookkeeper | AP/AR and Reconciliation | QuickBooks and Xero Certified"
              ],
              [
                "Sales",
                "SaaS Account Executive | SMB and Mid-Market | Consistent Quota Attainment"
              ],
              [
                "Graphic designer",
                "Graphic Designer | Brand Identity and Social Assets | Figma and Adobe Creative Suite"
              ],
              [
                "Content writer",
                "Content Writer and SEO Specialist | Long-Form Blogs That Rank | 200+ Articles Published"
              ],
              [
                "Project manager",
                "Project Manager | Agile and Scrum | Delivering Cross-Functional Projects On Time"
              ],
              [
                "Registered nurse",
                "Registered Nurse | Med-Surg and Telemetry | Patient-First, Detail-Oriented Care"
              ],
              [
                "HR / recruitment",
                "Recruiter | Tech and BPO Hiring | Sourcing, Screening and Candidate Experience"
              ],
              [
                "Digital marketer",
                "Digital Marketer | Paid Social and Email | Growing Small Brands With Small Budgets"
              ]
            ]
          }
        ]
      },
      {
        "title": "Headline examples by job-search status",
        "body": [
          "Your headline should reflect where you are in your search, not just your job title. Someone actively looking wants to signal availability and direction; someone employed but open wants to stay discoverable without broadcasting a search to their current employer. The examples here cover four common situations.",
          "For active seekers, naming target roles and availability helps recruiters match you. LinkedIn also has a separate Open to Work setting that can add a badge or share your search privately with recruiters, which is different from what you type in the headline itself. For career changers, a short from-to phrase plus a credential or portfolio makes your direction obvious so readers do not assume your old title is your goal.",
          "Fresh graduates often feel they have nothing to put in a headline, but your degree, a couple of skills, and a genuine willingness to learn are enough to start. If you are still building experience, [our guide on how to write a resume](/guides/how-to-write-a-resume) pairs well with this, since the same honest, specific language works in both places."
        ],
        "bullets": [
          "Open to work: Open to Customer Support Roles | Voice and Email | 3 Years in BPO | Available Immediately",
          "Employed but open: Operations Coordinator | Process Improvement and Reporting | Quietly Exploring New Opportunities",
          "Career changer: Transitioning From Teaching to UX Design | Certified in User Research | Portfolio Ready",
          "Fresh graduate: Marketing Graduate | Social Media and Content | Eager to Grow With a Data-Driven Team"
        ]
      },
      {
        "title": "Common headline mistakes to avoid",
        "body": [
          "The most common mistake is leaving the default job title in place, which tells readers nothing beyond your current role. The second is the opposite problem: stuffing the line with every keyword and buzzword until it becomes unreadable. A headline crammed with ten skills separated by bars is harder to scan than three well-chosen ones.",
          "Watch for claims you cannot support. Words like expert, guru, or best-in-class invite skepticism and are easy to challenge in an interview. Vague inspiration such as passionate about making a difference sounds nice but says nothing about what you do. Replace it with the concrete work: the role, the tool, the outcome.",
          "Finally, avoid a headline that quietly contradicts your resume or profile. If your headline says data analyst but your experience and resume still read customer support with no analytics evidence, the mismatch creates doubt. Consistency across your resume, headline, and profile is what makes the whole application feel credible."
        ],
        "bullets": [
          "Do not leave only the default job title if you can add a specialty or proof.",
          "Do not stack more than three or four elements in one headline.",
          "Avoid unprovable superlatives like expert, guru, ninja, or rockstar.",
          "Skip vague filler such as passionate professional with no specifics.",
          "Do not claim a target role your profile shows no evidence for yet."
        ]
      },
      {
        "title": "Keep your headline, resume, and profile in sync",
        "body": [
          "A headline is one signal in a larger picture. When a recruiter clicks through, they compare your headline to your About section, your experience, and often the resume you submitted. If those tell the same story, you look focused; if they conflict, you look uncertain. Before you finalize a headline, glance at your resume summary and make sure the direction matches. [Our guide on resume summary examples](/guides/resume-summary-examples) can help you phrase that opening line so it echoes your headline naturally.",
          "It is also worth deciding whether to list your profile on your resume at all, and in what form. If your profile is current and consistent, adding a clean link is usually a plus; if it is outdated, fix it first. [Our guide on adding a LinkedIn URL on your resume](/guides/linkedin-url-on-resume) walks through that decision and how to tidy the public URL.",
          "Once your resume reflects the same role, skills, and direction as your headline, run it through ApplyReadyCV. The checker reviews readability, keywords, achievements, completeness, and job fit in your browser, so you can confirm the story a recruiter sees on LinkedIn is backed by the evidence in the document you actually send."
        ],
        "bullets": [
          "Match the role in your headline to the top of your resume and profile.",
          "Use the same key skills and tools in your headline and resume where truthful.",
          "Fix an outdated profile before linking it from your resume.",
          "Check that your resume backs up the direction your headline promises."
        ]
      }
    ],
    "cta": {
      "label": "Check your resume against the role",
      "href": "/resume-checker",
      "mode": "general"
    },
    "relatedLinks": [
      {
        "label": "LinkedIn URL on Resume",
        "href": "/guides/linkedin-url-on-resume",
        "description": "Decide when to list your LinkedIn profile and how to clean up the URL first."
      },
      {
        "label": "Resume Summary Examples",
        "href": "/guides/resume-summary-examples",
        "description": "Phrase a resume opening line that echoes your LinkedIn headline."
      },
      {
        "label": "How to Write a Resume",
        "href": "/guides/how-to-write-a-resume",
        "description": "Build the full resume that backs up the story in your headline."
      }
    ],
    "faq": [
      {
        "question": "How long can a LinkedIn headline be?",
        "answer": "You can use up to 220 characters in your LinkedIn headline. You do not need to fill all of it. Two or three clear elements, such as your role, a specialty, and one proof point, usually read better than a long line packed with keywords."
      },
      {
        "question": "Should I put Open to Work in my headline?",
        "answer": "You can, and it is a fair signal if you are actively searching and comfortable being visible. Note that LinkedIn also has a separate Open to Work feature with a badge and a private option for recruiters, which is different from the text you type into the headline itself. Choose based on how public you want your search to be."
      },
      {
        "question": "What is the difference between a headline and a summary?",
        "answer": "The headline is the short line under your name, up to 220 characters, meant to be scanned in a second. The summary, or About section, is a longer paragraph where you explain your background, strengths, and goals. The headline is the hook; the summary is the context behind it."
      },
      {
        "question": "Do keywords in my headline help me get found?",
        "answer": "Relevant, honest keywords, such as your real role and core tools, can make you easier to find in LinkedIn searches. They do not guarantee that recruiters reach out, and stuffing unrelated terms hurts readability more than it helps. Use words that genuinely describe your work."
      }
    ],
    "sources": [
      {
        "label": "LinkedIn Profiles and Networking",
        "publisher": "Berkeley Career Engagement",
        "href": "https://career.berkeley.edu/prepare-for-success/resumes/"
      },
      {
        "label": "Career Resources and LinkedIn Guidance",
        "publisher": "Harvard Career Services",
        "href": "https://careerservices.fas.harvard.edu/channels/create-a-resume-cv-or-cover-letter/"
      },
      {
        "label": "Edit your intro and headline",
        "publisher": "LinkedIn Help",
        "href": "https://www.linkedin.com/help/linkedin/answer/a507508"
      }
    ]
  },
  {
    "slug": "how-to-answer-expected-salary",
    "path": "/guides/how-to-answer-expected-salary",
    "title": "How to Answer the Expected Salary Question",
    "metadataTitle": "How to Answer Expected Salary Questions | ApplyReadyCV",
    "metaDescription": "Learn safe ways to answer the expected salary question on forms, emails, and interviews, plus how to research a defensible pay range using public data.",
    "seoKeywords": [
      "expected salary answer",
      "how to answer expected salary",
      "expected salary in application form",
      "expected salary email reply",
      "salary range research",
      "expected salary BPO Philippines",
      "how to answer expected salary question",
      "negotiable expected salary"
    ],
    "publishedAt": "2026-09-06",
    "updatedAt": "2026-09-06",
    "eyebrow": "Salary question phrasing",
    "intro": "The \"expected salary\" question shows up on application forms, in recruiter emails, and in interviews, and a clumsy answer can quietly cost you before anyone reads your resume. This guide gives you three safe ways to respond, ready-to-adapt wordings, and a method for researching a defensible range from public data. It is phrasing and research guidance only, not personalized financial advice or a specific number to quote.",
    "summary": [
      "You rarely need to commit to a final figure early; aim to stay in the running while keeping room to negotiate.",
      "A researched range, a polite deferral, or a question about their budget are the three safe responses.",
      "Build your range from public job postings, salary surveys, and government wage data rather than a guess."
    ],
    "sections": [
      {
        "title": "Why the expected salary question is hard to answer",
        "body": [
          "The question appears at three moments, and each gives you a different amount of room. On an online application form it is sometimes a required field you cannot skip. In a recruiter's screening email it is usually a filter to check budget fit. In an interview it opens a two-way conversation. Answer too high and you may screen yourself out before anyone reads your resume; answer too low and you may anchor the whole negotiation below your worth.",
          "The reassuring part is that you rarely have to commit to a final figure this early. Employers ask to confirm you are roughly in range and to shortlist, not to lock you in. Your goal at the application stage is simple: stay in the running while keeping enough room to negotiate once you understand the full role, the benefits, and the total package.",
          "This guide gives you phrasing options and a research method, not a number. What a fair figure looks like depends on your role, location, experience, shift, and the employer. Treat any range you build as your own research, and never present a market figure as a promise."
        ]
      },
      {
        "title": "Three safe ways to respond",
        "body": [
          "There are three reliable approaches, and the best one depends on how much you know about the role and whether the field is optional or required. You can quote a researched range, defer politely until you know more, or turn the question around and ask about their budget. Strong candidates mix these depending on the moment.",
          "Giving a researched range signals that you have done your homework and remain flexible. State a band rather than a single number, and set the bottom of the band at a figure you would genuinely accept, because employers often hear the low end first. Deferring works best in an early email or interview: acknowledge the question, then say you would like to understand the scope before discussing compensation. Asking about their range suits a live conversation, where it is fair to ask what budget is allocated for the role.",
          "The table below maps each approach to the situation where it works and the trap to avoid. Read it as a menu, not a script, and adapt the tone to the employer."
        ],
        "bullets": [
          "Give a researched range when you know the market and the field needs an entry.",
          "Defer politely when the role details are still unclear.",
          "Ask about their range only in a genuine back-and-forth conversation.",
          "Always keep the bottom of your range at a number you would actually accept."
        ],
        "tables": [
          {
            "title": "Which response fits which situation",
            "description": "Match the approach to how and where the question is asked.",
            "columns": [
              "Approach",
              "Best used when",
              "Watch out for"
            ],
            "rows": [
              [
                "Give a researched range",
                "You know the role, market, and location, or a form needs an entry",
                "Anchoring low; set the band's floor at a figure you would truly accept"
              ],
              [
                "Politely defer",
                "An early email or interview where the scope is still unclear",
                "Sounding evasive; pair it with a reason, such as wanting to learn the responsibilities"
              ],
              [
                "Ask about their range",
                "A live conversation with a recruiter or hiring manager",
                "It does not work on a one-way form and can feel pushy if overused"
              ]
            ]
          }
        ]
      },
      {
        "title": "How to research a realistic range",
        "body": [
          "Before you can quote a range, you need evidence. Build it from several public sources rather than trusting a single figure, because any one number can be out of date, from a different market, or based on a tiny sample. The aim is a band you keep landing on from independent sources, which becomes the range you can defend calmly.",
          "Start with current job postings for the same title and seniority in your city or region, since many now list a pay band. Cross-check reputable salary survey and aggregator pages, noting the date and sample size. For a stable baseline by occupation, government labor statistics such as the U.S. Bureau of Labor Statistics wage data give a defensible reference point, and staffing-firm salary guides add industry context. Trusted peers and professional communities fill in local, current colour that public tables miss.",
          "Then adjust for the details that move pay: location and cost of living, remote versus onsite, company size, industry, your years of experience, and shift factors. In BPO and call-center roles, for example, night-differential pay, account-based allowances, and performance bonuses can form a meaningful part of total compensation, so research the monthly base for the specific program before you settle on a floor."
        ],
        "bullets": [
          "Current job postings for the same role and level in your area.",
          "Reputable salary survey and aggregator pages, checked for date and sample.",
          "Government wage data for a defensible occupational baseline.",
          "Industry salary guides from established staffing firms.",
          "Trusted peers or professional communities for local context."
        ]
      },
      {
        "title": "Example wordings you can adapt",
        "body": [
          "The wording below is meant to be copied and adjusted, not used verbatim. Replace the brackets with your own researched figures and details, and keep the tone warm and matter-of-fact. Notice that every example keeps a door open, whether by naming a range, adding \"flexible,\" or inviting a conversation about the full package.",
          "For online forms, shorter is better. For emails, a single sentence that shows your research plus a note of flexibility usually lands well. In interviews, you can say the same thing more conversationally and then pause to let the recruiter respond."
        ],
        "tables": [
          {
            "title": "Sample phrasing by context",
            "description": "Adapt these to your own research and the specific role. Brackets are placeholders.",
            "columns": [
              "Where it is asked",
              "Example wording"
            ],
            "rows": [
              [
                "Optional form field",
                "Open and negotiable based on the full role and total package."
              ],
              [
                "Email from a recruiter",
                "Based on my research for similar [role] positions in [location], I am targeting a range of [X to Y]. I am flexible depending on the scope and benefits, and happy to discuss."
              ],
              [
                "Turning it around",
                "I would like to make sure my expectations match the role. Could you share the budgeted range for this position?"
              ],
              [
                "Deferring early",
                "Right now I am focused on fit. Once I understand the responsibilities, I am confident we can agree on fair compensation."
              ],
              [
                "Required numeric field",
                "Enter the bottom of your researched range as the figure, and use any remarks or message field to note that it is your expected base and open to discussion."
              ]
            ]
          }
        ]
      },
      {
        "title": "When a form forces a single number: PH and BPO context",
        "body": [
          "Many online applications, including a number of Philippine job boards and BPO application portals, include an \"Expected Salary\" box that will not let you submit until you type a figure, often a monthly amount. When the field accepts only one number, enter the bottom of your researched range, meaning the lowest you would genuinely accept. If the box accepts text, a short monthly band works. If it only takes digits, a round figure close to your research is fine, with \"negotiable\" noted elsewhere.",
          "Two BPO-specific factors change the math. First, roles are usually quoted as a monthly rate rather than an annual salary, so research the monthly base for the specific account or program you are applying to. Second, night-shift differentials, allowances, and performance incentives can add up, so factor them in when you decide on your floor rather than quoting a bare base you would not accept once allowances are stripped out.",
          "If the application has a remarks, cover message, or \"anything else\" field, use it. A single neutral line, such as noting that the figure is your expected base and that you are open to discussing the total package, gives you room to negotiate later without leaving the required box blank. Keep it short and professional."
        ]
      },
      {
        "title": "Mistakes that quietly hurt you",
        "body": [
          "The most common error is guessing without research, which leaves you unable to explain your number if asked. The second is committing to a single exact figure very early, before you know the responsibilities or benefits, which removes your room to negotiate. The third is jumping far above a posted band with no justification, which can filter you out before a human weighs your experience.",
          "Your salary answer does not stand on its own. If applications keep stalling long before compensation ever comes up, the problem may sit earlier in the funnel; [our guide on why you might not be getting interviews](/guides/why-not-getting-interviews) walks through those causes. And when you do get space to add context, a short, tailored cover letter is a better place to frame your flexibility than the salary box itself, as covered in [our guide on how to write a cover letter](/guides/how-to-write-a-cover-letter).",
          "Above all, keep every claim honest. Do not inflate your current pay if a form asks for it, and never present an invented market figure as fact. Quote the band your research supports, say clearly that it is a range, and let the conversation about the full package do the rest."
        ],
        "bullets": [
          "Do: research a band from several sources before you answer.",
          "Do: keep the floor of your range at a number you would accept.",
          "Do not: lock yourself into one exact figure in the first email.",
          "Do not: quote a market number you cannot back up or explain."
        ]
      }
    ],
    "cta": {
      "label": "Check your resume",
      "href": "/?mode=general#checker",
      "mode": "general"
    },
    "relatedLinks": [
      {
        "label": "Why You Are Not Getting Interviews",
        "href": "/guides/why-not-getting-interviews",
        "description": "Find the funnel gaps that stop applications before salary ever comes up."
      },
      {
        "label": "How to Write a Cover Letter",
        "href": "/guides/how-to-write-a-cover-letter",
        "description": "Frame flexibility and fit in a short, tailored letter instead of the salary box."
      },
      {
        "label": "BPO Resume Keywords (Philippines)",
        "href": "/guides/bpo-resume-keywords-philippines",
        "description": "Strengthen the resume behind your salary expectations for BPO roles."
      }
    ],
    "faq": [
      {
        "question": "Do I have to answer the expected salary question?",
        "answer": "In conversation or on an optional field, you can politely defer until you understand the role. On a required form field you usually must enter something, so give the bottom of your researched range and note it is negotiable if a remarks field allows."
      },
      {
        "question": "Should I give a single number or a range?",
        "answer": "A range is usually safer than one exact figure because it shows flexibility and keeps room to negotiate. Set the bottom of the range at a figure you would genuinely accept, since employers often anchor to the low end."
      },
      {
        "question": "What if the form only accepts one number?",
        "answer": "Enter the lowest figure from your researched range, the amount you would truly accept. If the form has any remarks or message field, add a short line that the figure is your expected base and open to discussion, especially for allowances or shift pay."
      },
      {
        "question": "Is it okay to say the amount is negotiable?",
        "answer": "On optional fields and in early emails, noting that your expectation is negotiable based on the full role and package is generally fine and honest. On required numeric fields, still enter a researched figure, then add negotiable as context rather than in place of a number."
      }
    ],
    "sources": [
      {
        "label": "Occupational Employment and Wage Statistics",
        "publisher": "U.S. Bureau of Labor Statistics",
        "href": "https://www.bls.gov/oes/"
      },
      {
        "label": "Salary Negotiation and Offer Resources",
        "publisher": "Harvard Mignone Center for Career Success",
        "href": "https://careerservices.fas.harvard.edu/channels/create-a-resume-cv-or-cover-letter/"
      },
      {
        "label": "Evaluating and Negotiating Offers",
        "publisher": "Yale Office of Career Strategy",
        "href": "https://ocs.yale.edu/resources/"
      }
    ]
  },
  {
    "slug": "why-not-getting-interviews",
    "path": "/guides/why-not-getting-interviews",
    "title": "Why You're Not Getting Interviews: A Resume Diagnostic",
    "metadataTitle": "Why You're Not Getting Interviews | ApplyReadyCV",
    "metaDescription": "Applied to dozens of jobs but not getting interviews? Work through this diagnostic checklist of resume reasons - tailoring, ATS, keywords - and fix each one.",
    "seoKeywords": [
      "not getting interviews",
      "why am I not getting interviews",
      "resume not getting interviews",
      "applied to many jobs no response",
      "no interview callbacks",
      "resume diagnostic checklist",
      "fix resume no interview replies"
    ],
    "publishedAt": "2026-09-06",
    "updatedAt": "2026-09-06",
    "eyebrow": "No-interview diagnostics",
    "intro": "Sending out dozens of applications and hearing nothing back is discouraging, and it is rarely caused by a single thing. Your resume is one factor among several - role fit, timing, volume, and how you apply all matter too - but it is the factor you can inspect and fix today. This guide is a diagnostic: work through the common resume reasons for not getting interviews, then route each one to a concrete fix.",
    "summary": [
      "Treat silence as a signal to diagnose, not proof that your whole resume is broken.",
      "Most fixable resume causes are tailoring, readability, missing keywords, and weak achievements.",
      "Where your applications stall points to the likely cause and the right fix to try first."
    ],
    "sections": [
      {
        "title": "Your resume is one factor, not the whole story",
        "body": [
          "Before you rewrite anything, separate the signals. Not getting interviews can come from the resume, from applying to roles that do not actually fit, from sheer volume and timing, or from a competitive market where a single posting draws hundreds of applicants in a few days. Treating every silence as a resume failure leads to endless editing that may not touch the real bottleneck.",
          "A useful way to read the pattern is by where your applications stall. If you never hear back from online forms but referrals convert into calls, the issue is probably discoverability - readability or keywords - rather than your experience. If you already get screening calls but no first-round interviews, your resume is opening doors and the gap is somewhere else. Diagnose before you operate."
        ],
        "bullets": [
          "Job fit - do you meet the must-have requirements?",
          "Application volume and how early you apply",
          "Seasonality and paused or cancelled requisitions",
          "Referrals and network, which shift the odds sharply",
          "Location and work-authorization constraints",
          "Competition - how many people apply to each posting"
        ]
      },
      {
        "title": "Reason 1: the resume is not tailored to the role",
        "body": [
          "The most common fixable reason is a single generic resume sent to every posting. Employers, and the software they use, look for evidence that matches this job, and a resume aimed at everyone matches no one strongly. Tailoring does not mean rewriting from scratch each time - it means aligning your summary, skills, and top bullets with the specific title, tools, and responsibilities named in each post.",
          "Read the job description and mark the recurring terms: the exact title, the must-have tools, and the responsibilities that repeat. Then make sure those truthful matches appear in your resume where the evidence genuinely supports them. [Our guide on how to tailor a resume to a job description](/guides/how-to-tailor-resume-to-job-description) walks through this line by line, so you spend minutes per application rather than starting over."
        ],
        "bullets": [
          "Mirror the exact job title where it accurately describes you",
          "Move the most relevant experience into the top third",
          "Match tool and skill names to the posting's wording",
          "Cut unrelated bullets that dilute the role's focus"
        ]
      },
      {
        "title": "Reason 2: the file is hard to read - for software and skimmers",
        "body": [
          "If your resume looks polished but never gets a reply from online application forms, the file itself may be the barrier. Applicant tracking systems extract the text before a person ever sees it, and heavy columns, text boxes, images, and icons used as labels can scramble that extraction. A recruiter skimming for six to eight seconds also needs standard headings and a clean top third to find your value quickly.",
          "The safe version keeps important details as normal text under standard headings such as Experience, Skills, and Education, exported to a file the employer accepts. If you are unsure which layout to use, comparing the chronological, functional, and combination formats will show which structure fits your history, and an ATS-friendly check confirms the text extracts cleanly before you submit."
        ],
        "bullets": [
          "Standard headings: Experience, Skills, Education, Projects",
          "Keep core content in a single, readable column",
          "Use real text - not graphics - for anything important",
          "Keep dates and job titles consistent and paired",
          "Export a PDF or DOCX that reopens correctly"
        ]
      },
      {
        "title": "Reason 3: missing keywords and weak achievements",
        "body": [
          "Two resume problems often travel together: the language does not match the role, and the bullets describe duties instead of results. Keyword overlap helps your resume surface in searches and signals fit, while measurable achievements give a human a concrete reason to call. A resume can be perfectly formatted and still read as forgettable if every line starts with \"Responsible for.\"",
          "Add the role's real terms where they truthfully apply - in the summary, the skills list, and your experience - without stuffing or claiming things you cannot back up. Then upgrade duties into outcomes with numbers: volume handled, percentages moved, time saved, quality maintained. [The resume keywords guide](/guides/resume-keywords-guide) covers placement, and the contrast below shows the difference a rewrite makes."
        ],
        "tables": [
          {
            "title": "Weak duty bullets vs. achievement rewrites",
            "description": "Original examples showing why a bullet stalls and how to make it earn a callback.",
            "columns": [
              "Weak bullet",
              "Why it stalls",
              "Stronger rewrite"
            ],
            "rows": [
              [
                "Responsible for handling customer calls",
                "No scale, no outcome, generic verb",
                "Handled 60+ inbound calls daily while keeping CSAT at 92% across six months"
              ],
              [
                "Worked on social media",
                "Vague scope and no measurable result",
                "Grew a Facebook page from 1,200 to 8,500 followers in five months, tripling weekly reach"
              ],
              [
                "Did data entry tasks",
                "Filler with no accuracy or volume",
                "Processed 400+ CRM records per day at 99.6% accuracy with zero missed deadlines"
              ]
            ]
          }
        ]
      },
      {
        "title": "Reason 4: volume, fit, and timing you cannot see",
        "body": [
          "Even a strong, tailored resume runs into factors that live outside the page. Popular postings can attract hundreds of applicants within days, so applying early genuinely matters. Roles that are a stretch on years of experience, seniority, location, or work authorization may filter you out regardless of wording. And a slow hiring season or a paused requisition can produce silence that has nothing to do with you.",
          "This is why volume and fit deserve as much attention as phrasing. Twenty well-targeted applications to roles you genuinely match usually beat two hundred scattershot ones. Track which types of roles reply, and adjust the roles you target - not only the words on the page. Referrals change the odds sharply too, so a warm introduction is often worth more than one more resume tweak."
        ],
        "bullets": [
          "Apply early - the first days of a posting matter most",
          "Target roles where you meet the must-have requirements",
          "Prioritize referrals and warm introductions",
          "Track reply rates by role type, not just by count",
          "Widen or narrow your target titles based on what responds"
        ]
      },
      {
        "title": "Your 10-minute diagnostic checklist",
        "body": [
          "Use the pattern of where you stall to point at the most likely cause, then fix that one thing before changing everything at once. The table maps common symptoms to the most probable reason and to where you should address it, so your effort lands where it counts.",
          "Once you have a hypothesis, run your resume and a target job description through the ApplyReadyCV checker. It reviews readability, keyword overlap, achievements, and completeness locally in your browser and returns a prioritized list of edits - guidance, not a promise of interviews. Re-check after each change so you can see which fix actually moved the needle."
        ],
        "bullets": [
          "Is this resume tailored to this specific post?",
          "Does the text extract cleanly from the file?",
          "Do the role's keywords appear truthfully?",
          "Do bullets show measurable results, not duties?",
          "Do you genuinely meet the must-have requirements?",
          "Are you applying early and using referrals?"
        ],
        "tables": [
          {
            "title": "Symptom to likely cause to fix",
            "columns": [
              "Symptom",
              "Likely cause",
              "Where to fix it"
            ],
            "rows": [
              [
                "50+ applications, near-zero replies",
                "Generic, untailored resume or wrong-fit roles",
                "Tailor to each post and check role fit before applying"
              ],
              [
                "Replies from referrals but not job boards",
                "ATS readability or missing keywords",
                "Run an ATS-friendly check and add role terms truthfully"
              ],
              [
                "Screening calls but no first interviews",
                "Weak achievements or an unclear summary",
                "Add measurable results and sharpen the top third"
              ],
              [
                "Interviews but no offers",
                "Interview performance, not the resume",
                "Shift effort to interview prep, not more resume edits"
              ]
            ]
          }
        ]
      }
    ],
    "cta": {
      "label": "Run the free resume checker",
      "href": "/#checker",
      "mode": "general"
    },
    "relatedLinks": [
      {
        "label": "How to Tailor a Resume to a Job Description",
        "href": "/guides/how-to-tailor-resume-to-job-description",
        "description": "Align your summary, skills, and bullets with each specific post."
      },
      {
        "label": "How to Check if a Resume Is ATS Friendly",
        "href": "/guides/how-to-check-if-resume-is-ats-friendly",
        "description": "Confirm the text extracts cleanly before you submit."
      },
      {
        "label": "Resume Keywords Guide",
        "href": "/guides/resume-keywords-guide",
        "description": "Add role terms truthfully in the right places."
      }
    ],
    "faq": [
      {
        "question": "How many applications should I send before I assume my resume is the problem?",
        "answer": "There is no fixed number, but if you have sent 30 to 50 well-targeted applications with almost no replies, the resume or your role targeting is worth a hard look. Check tailoring, readability, and keywords first, since those are the fastest fixes."
      },
      {
        "question": "I get interviews from referrals but not from online applications - why?",
        "answer": "That pattern usually points to discoverability rather than your experience. Referrals skip the software filter, so silence from online forms often means the file is hard to parse or is missing the role's keywords. Run an ATS-friendly check and align your terms with each post."
      },
      {
        "question": "Could I be overqualified or underqualified instead of having a bad resume?",
        "answer": "Yes. Fit is a real factor. If you are far outside the posted range on experience, seniority, location, or work authorization, no wording will reliably fix that. Focus your applications on roles where you meet the must-have requirements and adjust the titles you target."
      },
      {
        "question": "Will running a resume checker guarantee more interviews?",
        "answer": "No, and any tool that promises that is overstating what it can do. A checker flags readability, keyword, achievement, and completeness gaps so you can edit with evidence. It improves the resume as one factor - interviews still depend on fit, volume, timing, and how you interview."
      }
    ],
    "sources": [
      {
        "label": "Resumes, CVs, and Cover Letters",
        "publisher": "Harvard FAS Career Services",
        "href": "https://careerservices.fas.harvard.edu/channels/create-a-resume-cv-or-cover-letter/"
      },
      {
        "label": "Job Search Writing",
        "publisher": "Purdue OWL",
        "href": "https://owl.purdue.edu/owl/job_search_writing/resumes_and_vitas/index.html"
      },
      {
        "label": "Job Openings and Labor Turnover Survey (JOLTS)",
        "publisher": "U.S. Bureau of Labor Statistics",
        "href": "https://www.bls.gov/jlt/"
      }
    ]
  }
];
