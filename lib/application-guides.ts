import type { GuidePage } from "./guides";

const ojt = "/guides/ojt-resume-sample-philippines";
const email = "/guides/how-to-email-a-resume";
const resumeSource = {
  publisher: "UC Berkeley Career Engagement",
  label: "Resumes",
  href: "https://career.berkeley.edu/prepare-for-success/resumes/",
};

export const applicationGuides: GuidePage[] = [
  {
    slug: "certifications-on-resume",
    path: "/guides/certifications-on-resume",
    title: "How to list certifications on a resume, including exams in progress",
    metadataTitle: "Certifications on a Resume With Status Examples | ApplyReadyCV",
    metaDescription: "See where to list a certification, how to label a scheduled exam or expired credential, and how to check that an employer can open your verification link.",
    seoKeywords: ["certifications on resume", "certification in progress resume"],
    publishedAt: "2026-12-15",
    updatedAt: "2026-12-15",
    eyebrow: "Qualifications",
    intro: "A course completion email, an exam booking and an active credential can all mention the same technology. Before putting them on your resume, check which document confirms what you have earned. A reader should be able to tell your current status from a single line.",
    image: {
      src: "/guide-images/certifications-on-resume.jpg", width: 1200, height: 630,
      alt: "A person taking handwritten notes beside a laptop",
      caption: "Check the credential name, issuer and dates against your official record. Photo from Unsplash.",
    },
    summary: ["Copy the name from the issuer’s record.", "Separate preparation from earned credentials.", "Test public verification links before applying."],
    sections: [
      {
        title: "Choose a heading that describes what you earned",
        body: [
          "Start with the organization that issued the credential. A training provider may teach a course for another company's exam. Check who awarded the qualification and use that organization on the certification line. Credit the course provider separately if the training adds useful context.",
          "If the vacancy names a credential you hold as a requirement, make it easy to find near the top of the resume. For a supporting qualification, a short Certifications section near Education works well. Keep workshops, attendance certificates and independent study under Training when they describe a learning activity.",
        ],
      },
      {
        title: "Rewrite a helpdesk applicant’s qualifications",
        body: [
          "Consider Jo, a fictional applicant for an [IT support role](/resume-keywords/it-support-helpdesk). Jo's draft says “AWS, networking, security certified.” The records show one earned certification, one completed networking course and one booked exam. A recruiter reading the draft could reasonably think all three credentials are active.",
          "Here is how Jo can separate the records. The dates are illustrative. Use the validity information shown by your own issuer.",
        ],
        tables: [{
          title: "Jo’s revised resume entries",
          columns: ["Evidence", "Section", "Suggested line"],
          rows: [
            ["Active issuer record", "Certifications", "AWS Certified Cloud Practitioner | Amazon Web Services | Earned May 2025 | Valid through May 2028"],
            ["Class completion record", "Training", "Network troubleshooting workshop | Example Training Center | Completed August 2026"],
            ["Booking confirmation", "Professional development", "CompTIA Security+ exam scheduled for February 2027"],
          ],
        }],
      },
      {
        title: "Handle a pending result or an expired credential",
        body: [
          "When you have taken the exam and are awaiting the result, replace the booking line with “Exam taken December 2026, result pending.” If you are still deciding when to take it, describe the study you have actually completed. A practice test score does not establish a certification.",
          "For an expired credential, ask whether the history helps explain earlier work. If it does, write the full name followed by “Held 2021 to 2024, expired.” Otherwise, use the space for a recent example of applying the skill. When a position requires a current credential, an expired one cannot establish that you meet the requirement.",
        ],
      },
      {
        title: "Verify the link and show the skill in use",
        body: [
          "Use the public sharing option in the issuer’s portal. Open the link while signed out and check that the displayed name, title and status match your resume. If the link opens your private dashboard, replace it with the correct public record or leave it out. Keep account numbers and exam booking codes private.",
          "Give the qualification context in your [skills section](/guides/resume-skills-section-guide) or work history. Jo could describe a troubleshooting lab by naming the symptom, the diagnostic step and how connectivity was restored. That gives an interviewer a useful question beyond the exam date.",
        ],
      },
    ],
    cta: { label: "Review my qualifications", href: "/#checker", mode: "general" },
    relatedLinks: [
      { label: "Projects on a resume", href: "/guides/projects-on-resume", description: "Turn training exercises into examples of applied skills." },
      { label: "Resume keyword checker", href: "/resume-keyword-checker", description: "Compare the exact credential wording against the job post." },
    ],
    faq: [
      { question: "Should I add a badge image?", answer: "A plain text line keeps the name and status readable when someone copies the resume. Add a verification link if it helps the employer confirm the award." },
      { question: "What if my certification has no expiry date?", answer: "Include the issue date. Leave the renewal field off unless the issuer specifies one. Check each credential separately because renewal rules vary." },
    ],
    sources: [
      { publisher: "Microsoft Learn", label: "Sharing and validating Microsoft Credentials", href: "https://learn.microsoft.com/en-us/credentials/certifications/cred-share-validate" },
      { publisher: "Amazon Web Services", label: "AWS recertification", href: "https://aws.amazon.com/certification/recertification/" },
      { publisher: "Unsplash", label: "Study photo", href: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173" }],
  },
  {
    slug: "projects-on-resume",
    path: "/guides/projects-on-resume",
    title: "How to put projects on a resume when the work was shared",
    metadataTitle: "How to List Projects on a Resume With Examples | ApplyReadyCV",
    metaDescription: "Turn a group assignment, personal build or freelance project into a resume entry. See a worked software example and choose what to link in your portfolio.",
    seoKeywords: ["projects on a resume", "group project resume examples"],
    publishedAt: "2026-12-15",
    updatedAt: "2026-12-15",
    eyebrow: "Project experience",
    intro: "Your team built a booking site. You wrote the check that stops two people reserving the same room. That single check gives you a stronger interview story than a list of everything the team built.",
    image: {
      src: "/guide-images/projects-on-resume.jpg", width: 1200, height: 630,
      alt: "Close view of color highlighted code on a monitor",
      caption: "A small piece of code can illustrate an important decision. Photo from Unsplash.",
    },
    summary: ["Choose work that demonstrates a task in the vacancy.", "Give the team context in one line.", "Describe what you personally delivered and how you checked it."],
    sections: [
      {
        title: "Decide where the project belongs",
        body: [
          "If the project is your strongest evidence for a first job, put Selected Projects near the top, just after your education or short introduction. If you completed the work as part of a paid position, keep it under that job so the reader can see who employed you and when.",
          "Give each entry a recognizable name, a date and a short description of your role. For a student team, identify the class or capstone. For an independent build, say it was personal. For freelance work, describe the service and include the client name only when you have permission.",
        ],
      },
      {
        title: "Build an entry from a real decision",
        body: [
          "In this fictional example, Sam is applying for a junior developer position. Four students built a prototype for campus room bookings. Sam owned the database rule and wrote tests. A teammate built the calendar. Here is the entry Sam could defend in an interview.",
          "Campus room booking prototype | Database contributor, four-person capstone | March to May 2026",
        ],
        bullets: [
          "Added a PostgreSQL uniqueness constraint on room ID and fixed time slot to prevent duplicate reservations.",
          "Wrote integration tests for duplicate requests, adjacent slots and simultaneous bookings in different rooms.",
          "Documented how to reproduce a booking conflict using two browser sessions so teammates could check the error message.",
        ],
      },
      {
        title: "Choose the detail that fits the opening",
        body: [
          "For a [software development application](/resume-keywords/software-development), Sam should lead with the database rule. For a [QA position](/resume-keywords/qa-software-testing), the three test cases deserve the first line. Both versions use the same work. Neither needs an invented claim about campus adoption.",
        ],
        tables: [{
          title: "Three ways to replace a vague project description",
          columns: ["Context", "First draft", "More specific wording"],
          rows: [
            ["Coursework", "Worked on a team app", "Tested that a canceled booking freed its slot for the next student."],
            ["Personal project", "Built a dashboard", "Grouped monthly expenses by category and checked the totals against a sample bank statement."],
            ["Freelance assignment", "Redesigned a website", "Rebuilt the mobile booking form and documented how the owner can edit appointment types."],
          ],
        }],
      },
      {
        title: "Make the supporting link useful",
        body: [
          "Open your link in a private window. A reviewer should be able to find the result without requesting access or installing a development environment. Put a screenshot, one example input and its expected output near the beginning of the README. Explain your part before listing installation steps.",
          "If the original work is confidential, use a permitted description or an independent demonstration with fictional data. Leave out private repositories and client records. Finally, read the entry without the link. It should still explain the problem, your action and the evidence that it worked.",
        ],
      },
    ],
    cta: { label: "Check my project descriptions", href: "/#checker", mode: "general" },
    relatedLinks: [
      { label: "Resume accomplishment examples", href: "/guides/resume-accomplishment-examples", description: "Explain results when you have no sales or traffic figures." },
      { label: "Resume keyword checker", href: "/resume-keyword-checker", description: "Compare your project wording with a vacancy." },
    ],
    faq: [
      { question: "Can I list an unfinished project?", answer: "Yes. Label it in progress and describe the portion you can demonstrate today. Leave planned features out of the completed work." },
      { question: "What if every project uses the same tools?", answer: "Keep the examples that show different decisions. A database design and a debugging investigation can demonstrate different skills even if both used SQL." },
    ],
    sources: [resumeSource,
      { publisher: "GitHub Docs", label: "About the repository README file", href: "https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes" },
      { publisher: "Unsplash", label: "Code photo", href: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6" }],
  },
  {
    path: ojt,
    slug: ojt.slice(8),
    title: "OJT resume sample for students in the Philippines",
    metadataTitle: "OJT Resume Sample Philippines for Students | ApplyReadyCV",
    metaDescription: "Build a one-page internship resume with a Philippine OJT example. Show required hours, availability, coursework and projects even without a previous job.",
    seoKeywords: ["OJT resume sample Philippines", "internship resume for students"],
    publishedAt: "2026-12-14",
    updatedAt: "2026-12-14",
    eyebrow: "Student applications",
    intro: "If your first employer will be your on-the-job training host, start with a project you can explain. A spreadsheet you built for a class can show an office supervisor how you check records, handle mistakes and work with other people.",
    image: {
      src: "/guide-images/ojt-resume.jpg", width: 1200, height: 630,
      alt: "Students working together around a table in a library",
      caption: "For a group project, describe the part you personally completed. Photo from Unsplash.",
    },
    summary: ["State your target placement and confirmed schedule.", "Show one piece of work that matches a task at the host company.", "Separate your contribution from the team's result."],
    sections: [
      {
        title: "Check the placement requirements first",
        body: [
          "Ask your coordinator for the required hours, earliest start date and any days reserved for classes. Read the host's application instructions alongside those details. If your school requires a particular resume format, keep its headings and adapt the examples below.",
          "Imagine a Cebu office looking for a trainee to update inventory records and flag missing entries. The fictional student below has never worked in a warehouse. Her strongest example comes from a class exercise with sample stock records.",
        ],
      },
      {
        title: "A one-page resume you can adapt",
        body: ["Read down the middle column for the complete example. The hours and dates belong to this fictional placement. Replace every detail with your own information before sending a draft."],
        tables: [{
          title: "Office operations trainee application",
          columns: ["Section", "Sample wording", "Why it helps"],
          rows: [
            ["Contact", "Mika Reyes | Cebu City | mika@example.com", "A recruiter can identify the applicant and reply."],
            ["Placement", "Office operations trainee | 300 OJT hours | Available Monday to Thursday from January 2027", "The host can compare the schedule with its staffing needs."],
            ["Education", "BS Business Administration, Example College, expected June 2027. Relevant coursework includes Operations Management and Business Statistics.", "The expected date shows the degree is in progress."],
            ["Class project", "Inventory reconciliation exercise, November 2026. Checked 120 sample entries in Excel against delivery slips. Flagged eight missing item codes and recorded corrections in a shared log.", "The reader can see the scale, method and output."],
            ["Volunteer experience", "Campus book drive, September 2026. Labeled donations by subject and handed the next shift a list of unsorted boxes.", "A second example shows how Mika hands work over."],
            ["Skills", "Excel filters and COUNTIF, shared spreadsheets, inventory logs", "Each skill can be demonstrated during an interview."],
          ],
        }],
      },
      {
        title: "Turn a group assignment into an individual bullet",
        body: [
          "Start with the sentence “Our group created an inventory system.” A supervisor still has to guess whether you designed the sheet, entered the data or presented the findings. Name the file you touched and the decision you made.",
          "If you built a check for duplicate codes, write “Used COUNTIF to identify repeated item codes and passed the flagged rows to the group for review.” If you only reviewed the results, write “Compared flagged rows with the original slips and recorded which entries needed correction.” Both describe useful work.",
          "For an IT placement, use the same approach with an error log or test case. For marketing, show a draft calendar and explain which audience or deadline shaped your choices. The [no-experience CV guide](/guides/no-experience-cv-guide) covers other sources of evidence.",
        ],
      },
      {
        title: "Check the handoff to the host",
        body: [
          "Read the first few lines on a phone. Can a supervisor find your course, placement type and schedule quickly? Open the exported file and check that the education and project headings stay with their text. Keep any endorsement letter separate unless the host asks for a combined file.",
          "When the host accepts applications by email, use the [application email examples](/guides/how-to-email-a-resume) to introduce the attachment. Mention any schedule constraint that could affect an interview.",
        ],
      },
    ],
    cta: { label: "Check my OJT resume", href: "/?mode=local#checker", mode: "local" },
    relatedLinks: [
      { label: "Fresh graduate CV Philippines", href: "/guides/fresh-graduate-cv-philippines", description: "Update your student draft after the placement." },
      { label: "Local job checker", href: "/local-job-cv-checker", description: "Review your contact details and qualifications." },
    ],
    faq: [
      { question: "What if my OJT schedule is still tentative?", answer: "List the hours your coordinator has confirmed and say that the start date is pending school approval. Update the host once the calendar is final." },
      { question: "Do I need to list every subject?", answer: "Choose one or two subjects that explain a relevant project. A short description of your work often answers more questions than a full course list." },
    ],
    sources: [resumeSource, { publisher: "National Careers Service", label: "How to write a CV", href: "https://nationalcareers.service.gov.uk/careers-advice/cv-sections" },
      { publisher: "Unsplash", label: "Library photo", href: "https://images.unsplash.com/photo-1523240795612-9a054b0db644" }],
  },
  {
    path: email,
    slug: email.slice(8),
    title: "How to email a resume with subject lines and sample messages",
    metadataTitle: "How to Email a Resume With Examples | ApplyReadyCV",
    metaDescription: "Choose a subject line, write a short job application email and check your attachments. Adapt examples for a direct application, a referral or an internship.",
    seoKeywords: ["how to email a resume", "job application email sample", "resume email subject line"],
    publishedAt: "2026-12-14",
    updatedAt: "2026-12-14",
    eyebrow: "Application email",
    intro: "A hiring manager forwarding your message to a colleague should be able to leave the subject line alone. Include the role, any reference number and your name. Use the body to explain one reason to open the attached resume.",
    image: {
      src: "/guide-images/email-resume.jpg", width: 1200, height: 630,
      alt: "Laptop, notebook and phone on a wooden desk",
      caption: "Open the attachment from the draft itself before you send it. Photo from Unsplash.",
    },
    summary: ["Follow any subject line format in the job post.", "Use a concrete example in the first few lines.", "Check the file and recipient together."],
    sections: [
      {
        title: "Choose the right inbox and subject line",
        body: [
          "First look for the application instructions. If the employer asks for a portal submission, use the portal. If a recruiter already asked for your resume in an email thread, reply in that thread so they can see the earlier conversation.",
          "For a new message, put the information the reader needs to sort applications first. A subject like “Interested in working with you” leaves the role unclear. Here are three alternatives for fictional applicants.",
        ],
        tables: [{
          title: "Subject lines that identify the application",
          columns: ["Situation", "Subject line", "Check before sending"],
          rows: [
            ["Advertised opening", "Customer Support Associate | CS-218 | Dani Cruz", "Copy the reference number exactly."],
            ["Employee referral", "Bookkeeping Assistant | Referred by Lee Tan | Alex Lim", "Confirm that Lee agreed to be named."],
            ["Student placement", "Office Operations OJT | January 2027 | Mika Reyes", "Include the start month only if confirmed."],
          ],
        }],
      },
      {
        title: "A direct application with one relevant example",
        body: [
          "Hello Customer Support team,",
          "I’m applying for the Customer Support Associate opening (CS-218). In my last role I handled order inquiries by email and wrote a refund checklist that our weekend team used to route urgent cases. I’ve attached my resume and would be happy to discuss how I handled escalations.",
          "Thank you for your time, Dani Cruz",
          "The checklist gives the reader a specific topic for an interview. To adapt this example, find a responsibility in the posting and describe one occasion when you carried it out. If you are also sending a [cover letter](/guides/how-to-write-a-cover-letter), save the longer story for that document.",
        ],
      },
      {
        title: "A referral email and an internship inquiry",
        body: [
          "For a referral, explain the connection briefly and let your own experience carry the application. Here is how Alex might introduce the attached file.",
          "Hello Priya, Lee Tan suggested I contact you about the Bookkeeping Assistant role. I reconciled supplier statements during my last placement and kept a weekly list of unpaid invoices for review. My resume is attached. Could we arrange a short call about the position? Thank you, Alex Lim",
          "For a student inquiry, the first decision may be whether the team can accommodate the school schedule. Mika from our [OJT resume example](/guides/ojt-resume-sample-philippines) could write the following message.",
          "Hello Operations team, I’m a business administration student looking for a 300-hour placement starting in January. I can attend Monday through Thursday. My attached resume describes an Excel inventory project from my operations course. Are you accepting trainees for that period? Many thanks, Mika Reyes",
        ],
      },
      {
        title: "Catch attachment mistakes while the message is still a draft",
        body: [
          "Attach the requested [resume file format](/guides/best-resume-file-format-for-ats) and give it a recognizable name such as Dani-Cruz-Customer-Support.pdf. Open the attached copy. Check the first page for the target job, the last page for accidental blanks and the header for an address you still use.",
          "If you are sending a portfolio link, open it in a signed-out window. Share only the intended work sample. Before adding the recipient, read the subject, greeting and attachment name together. A company name left over from yesterday’s draft is easy to miss when you review them separately.",
        ],
      },
    ],
    cta: { label: "Check my resume before sending", href: "/#checker", mode: "general" },
    relatedLinks: [
      { label: "Resume contact details", href: "/guides/resume-contact-information", description: "Check where employers can reach you." },
      { label: "Free resume checker", href: "/free-resume-checker", description: "Review the draft you plan to attach." },
    ],
    faq: [
      { question: "What if I forgot the attachment?", answer: "Reply in the same thread with the file attached. A short correction is enough. Try “Apologies, I missed the attachment in my first message. My resume for CS-218 is attached here.”" },
      { question: "Should I paste the entire resume into the email?", answer: "Do so if the employer requests plain text in the message. Otherwise, follow the attachment instructions and keep the introduction brief." },
    ],
    sources: [resumeSource, { publisher: "Purdue OWL", label: "Email etiquette", href: "https://owl.purdue.edu/owl/general_writing/academic_writing/email_etiquette.html" },
      { publisher: "Unsplash", label: "Desk photo", href: "https://images.unsplash.com/photo-1499750310107-5fef28a66643" }],
  },
];
