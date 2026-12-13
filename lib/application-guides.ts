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
