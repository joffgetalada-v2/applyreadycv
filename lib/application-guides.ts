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
    slug: "job-application-follow-up-email",
    path: "/guides/job-application-follow-up-email",
    title: "How to follow up on a job application by email",
    metadataTitle: "Job Application Follow-Up Email Examples | ApplyReadyCV",
    metaDescription: "Decide when to follow up after applying for a job. Adapt two short email examples for a missed hiring update or an application with no reply.",
    seoKeywords: ["job application follow-up email", "how to follow up after applying", "application status email sample"],
    publishedAt: "2026-12-17",
    updatedAt: "2026-12-17",
    eyebrow: "Application email",
    intro: "Open your application receipt before starting a follow-up email. One sentence about a closing date, a review window or a contact address can change when you write and where the message should go.",
    image: {
      src: "/guide-images/job-application-follow-up-email.jpg", width: 1200, height: 630,
      alt: "Hands typing on a laptop keyboard by a window",
      caption: "Keep your original application open while checking the job title and reference number. Photo from Unsplash.",
    },
    summary: ["Use the employer’s timeline first.", "Identify the application by role, date and vacancy number.", "Ask one question the recipient can answer quickly."],
    sections: [
      {
        title: "Choose a date and a contact",
        body: [
          "Start with the job advertisement and confirmation message. A closing date tells you when applications stop. A promised update tells you when the team expects to respond. Those dates can be weeks apart.",
          "The timing below is a practical starting point for a first inquiry. Follow the employer’s communication instructions whenever they give you a specific process.",
        ],
        tables: [{
          title: "What the last message tells you",
          columns: ["Last message", "Next step", "Reason"],
          rows: [
            ["“We will update you by Friday.”", "Allow Friday to pass. Check your inbox and portal again on the next business day.", "The team still has the full day to respond."],
            ["Automated receipt with no timeline", "If the vacancy has closed, consider one inquiry after about a working week using a listed hiring contact.", "An automated receipt already confirms submission."],
            ["“Please check the portal only.”", "Use the portal and check whether any tasks are pending.", "The employer has specified how to obtain updates."],
          ],
        }],
      },
      {
        title: "Example email after a promised update",
        body: [
          "In this fictional example, Nina submitted an application on March 2. A recruiter said the team expected to send an update by March 13. Nina checks the portal on March 16 and replies to the recruiter’s original thread.",
          "Hello Carlo, thank you for letting me know about the March 13 review timeline for the Operations Assistant position (OA-41). I’m still interested in the role, particularly the work coordinating supplier deliveries. Is there an updated timeline for the next step? Best wishes, Nina Santos",
          "Nina can leave the original subject in place because it already identifies the position. She skips a second copy of the resume. The recruiter has the application and only needs to answer the timing question.",
        ],
      },
      {
        title: "Example email when you only have a receipt",
        body: [
          "If the receipt comes from an unmonitored address, check the posting for an inbox that accepts recruitment questions. Start a new thread there if inquiries are welcome.",
          "Subject | Application update for Operations Assistant, OA-41, Nina Santos",
          "Hello Hiring Team, I applied for the Operations Assistant position on March 2 through your careers page. I’m interested in bringing my experience tracking supplier orders to the team. Could you share when you expect to invite applicants for interviews? Thank you, Nina Santos",
          "Choose a detail from the specific vacancy. For an [operations application](/resume-keywords/operations), that could be order tracking or shift coordination. Keep the wording consistent with the experience in your [original application email](/guides/how-to-email-a-resume).",
        ],
      },
      {
        title: "Record the reply and decide when to stop",
        body: [
          "Add the date, contact and any new deadline to your application tracker. If the recruiter says the role is on hold, ask whether they would welcome an update later only if you have a reason to stay in touch.",
          "If a single status inquiry gets no response, continue applying elsewhere. Avoid sending the same question through several channels. A missing document or a genuine offer deadline is a separate reason to write. State exactly what changed and the date that matters.",
        ],
      },
    ],
    cta: { label: "Review my next application", href: "/#checker", mode: "general" },
    relatedLinks: [
      { label: "Why applications get no response", href: "/guides/why-not-getting-interviews", description: "Check for patterns across several applications." },
      { label: "Resume keyword checker", href: "/resume-keyword-checker", description: "Compare your next draft with the job post." },
    ],
    faq: [
      { question: "What if I never received a confirmation?", answer: "Check spam and the portal’s submitted applications list. If the status is unclear, ask the listed support contact whether the application arrived before submitting a duplicate." },
      { question: "Should I send this after an interview?", answer: "After meeting the team, refer to the conversation and any next steps they discussed. A thank-you message and a later status request serve different purposes." },
    ],
    sources: [
      { publisher: "UC Santa Barbara Career Services", label: "Following up on job applications", href: "https://career.ucsb.edu/get-hired/job-search-strategies/always-follow-up" },
      { publisher: "Purdue OWL", label: "Email etiquette", href: "https://owl.purdue.edu/owl/general_writing/academic_writing/email_etiquette.html" },
      { publisher: "Unsplash", label: "Laptop photograph", href: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d" },
    ],
  },
  {
    slug: "how-to-ask-for-a-job-reference",
    path: "/guides/how-to-ask-for-a-job-reference",
    title: "How to ask for a job reference from a supervisor or teacher",
    metadataTitle: "How to Ask for a Job Reference by Email | ApplyReadyCV",
    metaDescription: "Choose someone who can describe your work, ask permission with a sample email and prepare a short reference brief for a first job or career change.",
    seoKeywords: ["how to ask for a job reference", "reference request email", "professional references for first job"],
    publishedAt: "2026-12-17",
    updatedAt: "2026-12-17",
    eyebrow: "Job references",
    intro: "Before you choose a reference, picture the call. If a recruiter asks how you handled a mistake, who could describe a specific moment they saw you catch one? That person is a good place to start.",
    image: {
      src: "/guide-images/how-to-ask-for-a-job-reference.jpg", width: 1200, height: 630,
      alt: "Colleagues working together around a table with open laptops",
      caption: "Think of someone who saw how you worked with the team. Photo from Unsplash.",
    },
    summary: ["Check which kinds of references the employer accepts.", "Ask before sharing anyone’s contact details.", "Send a short reminder of the work you did together."],
    sections: [
      {
        title: "Choose someone who saw the work",
        body: [
          "Read the request closely. A professional reference may involve a phone call or questionnaire. A letter of recommendation requires a written document. Confirm which one the employer wants, when it is due and whether they require a direct supervisor.",
          "Imagine that Luis is applying for a first [IT helpdesk job](/resume-keywords/it-support-helpdesk). The employer accepts an internship supervisor or instructor and wants one reference. Luis considers three people from his last semester.",
        ],
        tables: [{
          title: "Who could answer a question about troubleshooting?",
          columns: ["Possible reference", "What they observed", "Decision"],
          rows: [
            ["Internship supervisor", "Watched Luis diagnose a printer issue and explain the fix to a staff member.", "Ask first. She saw both the technical work and the customer conversation."],
            ["Networking instructor", "Reviewed his lab notes and testing sequence.", "A useful backup for questions about his diagnostic method."],
            ["Department chair", "Met him at an awards event.", "Limited firsthand knowledge of his work."],
          ],
        }],
      },
      {
        title: "Send a request that leaves room to decline",
        body: [
          "Here is the message Luis sends in this fictional example. He includes the submission deadline and distinguishes it from the possible call date.",
          "Subject | Reference request for an IT support application from Luis Reyes",
          "Hello Ms. Cruz, I worked with you on the campus support desk from June through August. Would you feel comfortable giving me a positive reference for a helpdesk assistant role? The employer has asked for a contact by Friday and may call next week about troubleshooting and customer communication.",
          "I can send the posting and my current resume. If you’re available, which work email and phone number would you prefer me to share? I understand if your schedule or office policy prevents you from doing this. Thank you for considering it, Luis.",
          "For a teacher, replace the placement dates with the course, term and assignment. Mention a specific piece of feedback so they can place your work.",
        ],
      },
      {
        title: "Make the next email useful",
        body: [
          "After his supervisor agrees, Luis sends his resume and a link to the vacancy. He adds one reminder. “During registration week I checked the print queue, spotted a paused job and wrote the restart steps for the next shift.” The supervisor can use her own recollection and judgment.",
          "Check your dates and job title against your resume. If you have revised your [project descriptions](/guides/projects-on-resume), make sure the boundary between your contribution and the team's work is still clear. Share the agreed contact details through the employer’s requested channel and keep them off public portfolio pages.",
        ],
      },
      {
        title: "What to do if the deadline is close",
        body: [
          "If your first choice has not answered, send a brief reminder and ask your backup while there is still time. Silence leaves permission unresolved. If the employer requires a supervisor and only your instructor is available, ask the recruiter whether an academic contact will work before entering their details.",
          "Thank the person after the check and let them know when the process ends. Ask again before using their details for a different employer.",
        ],
      },
    ],
    cta: { label: "Check the resume I’ll send my reference", href: "/#checker", mode: "general" },
    relatedLinks: [
      { label: "First job CV guide", href: "/guides/no-experience-cv-guide", description: "Find examples from school and volunteer work." },
      { label: "Resume checker", href: "/resume-checker", description: "Review the draft before sharing it." },
    ],
    faq: [
      { question: "Can I ask a former coworker?", answer: "If the employer accepts peers, choose someone who worked closely with you. Describe the relationship accurately on the reference form." },
      { question: "What if my current employer does not know I am looking?", answer: "Tell the recruiter when contact would be acceptable and ask whether a former supervisor can provide a reference at this stage." },
    ],
    sources: [
      { publisher: "Boston College Career Center", label: "Interviewing and gathering references", href: "https://www.bc.edu/bc-web/offices/studentaffairs/sites/careers/prepare/interviewing.html" },
      { publisher: "National Careers Service", label: "CV sections and references", href: "https://nationalcareers.service.gov.uk/careers-advice/cv-sections" },
      { publisher: "Unsplash", label: "Team photograph", href: "https://images.unsplash.com/photo-1521737711867-e3b97375f902" },
    ],
  },
  {
    slug: "bpo-to-va-resume",
    path: "/guides/bpo-to-va-resume",
    title: "From BPO to virtual assistant with a before-and-after resume rewrite",
    metadataTitle: "BPO to Virtual Assistant Resume Example | ApplyReadyCV",
    metaDescription: "Rewrite a Philippine call center resume for a virtual assistant job. Compare three bullet edits, a sample summary and a way to handle missing scheduling experience.",
    seoKeywords: ["BPO to VA resume Philippines", "call center to virtual assistant", "customer support VA resume"],
    publishedAt: "2026-12-16",
    updatedAt: "2026-12-16",
    eyebrow: "Career change",
    intro: "If you have worked in a business process outsourcing (BPO) team, you may already know how to keep a customer request moving across shifts. That skill can be useful to a small business owner who needs a virtual assistant to monitor outstanding orders.",
    image: {
      src: "/guide-images/bpo-to-va-resume.jpg", width: 1200, height: 630,
      alt: "Two colleagues discussing work across a table with an open laptop",
      caption: "Explain your handoff so a reader outside the contact center can follow it. Photo from Unsplash.",
    },
    summary: ["Keep your official job title.", "Translate internal shorthand into client tasks.", "Identify any duties you still need to practice."],
    sections: [
      {
        title: "Choose a specific VA vacancy",
        body: [
          "Consider this fictional job post for a small online shop. “We need a part-time assistant to answer order emails, maintain a shared order tracker, arrange supplier calls and send a daily list of unresolved issues.”",
          "Bea, a customer service representative in Quezon City, handled delivery questions by phone and sent follow-up emails. She updated a customer relationship management system and handed unresolved cases to the next shift. She has never managed a supplier calendar.",
          "The overlap is strongest in the customer follow-up and open-case work. Bea can show how she kept records current and explain her scheduling experience separately. The [customer support role guide](/resume-keywords/customer-support) can help you identify similar tasks in your own work history.",
        ],
      },
      {
        title: "Rewrite three lines from the experience section",
        body: [
          "Bea keeps “Customer Service Representative” beside her employer and dates. She moves the strongest example for this shop to the first bullet. Each rewrite below assumes she actually performed the tasks described.",
        ],
        tables: [{
          title: "From contact center shorthand to a client task",
          columns: ["Original bullet", "Rewritten bullet", "What the shop learns"],
          rows: [
            ["Handled inbound calls.", "Checked order histories during delivery inquiries and emailed customers the agreed next steps after each call.", "Bea can carry a conversation from phone to email."],
            ["Updated CRM and did ACW.", "Recorded the delivery issue, last contact and promised callback date in the customer record after each call.", "She knows which details a tracker needs."],
            ["Endorsed cases to the next shift.", "Prepared a shift handoff listing unresolved orders, the team responsible and the next customer update due.", "She can explain what still needs attention."],
          ],
        }],
      },
      {
        title: "Write a summary that sets the right expectations",
        body: [
          "Bea’s old summary read “Hardworking BPO professional looking for a new opportunity.” Here is a version tailored to the fictional shop.",
          "“Customer service representative moving into virtual assistance for online shops. Experienced in delivery inquiries, written follow-ups and customer record updates. Prepared shift handoffs so teammates could see which orders needed action and when customers expected a reply.”",
          "Notice that the summary makes no claim about managing an executive inbox. If your own experience was voice-only, describe how you documented calls. Include a separate writing sample so the client can evaluate your email style.",
        ],
      },
      {
        title: "Address the scheduling gap with a practice task",
        body: [
          "Bea can create a sample supplier calendar using invented names. She can start with two overlapping requests, propose alternative slots and draft a confirmation with the date and time zone. She should label it as a practice exercise under Projects and leave it out of her former job duties.",
          "Before applying, compare the draft against the [virtual assistant role examples](/resume-keywords/virtual-assistant). Check that every tool named in the summary has a matching example. If the employer asks for a particular ecommerce platform you have never used, describe the system you actually used and what you did in it.",
        ],
      },
    ],
    cta: { label: "Check my remote work resume", href: "/?mode=remote#checker", mode: "remote" },
    relatedLinks: [
      { label: "First VA portfolio", href: "/guides/virtual-assistant-portfolio", description: "Build a fictional inbox exercise for a prospective client." },
      { label: "Remote CV checker", href: "/remote-cv-checker", description: "Review written communication and independent work examples." },
    ],
    faq: [
      { question: "Should I remove my call center metrics?", answer: "Keep a verified result you can explain in plain language. If you mention a quality rating, explain what the review measured and which period it covered." },
      { question: "Can I put virtual assistant in my headline?", answer: "Yes, if the wording makes your target clear. “Customer support specialist seeking virtual assistant work” keeps the distinction between your current experience and your next role visible." },
    ],
    sources: [
      { publisher: "O*NET OnLine", label: "Customer service representative tasks", href: "https://www.onetonline.org/link/summary/43-4051.00" },
      { publisher: "O*NET OnLine", label: "Administrative assistant tasks", href: "https://www.onetonline.org/link/summary/43-6014.00" },
      resumeSource,
      { publisher: "Unsplash", label: "Workplace discussion photograph", href: "https://images.unsplash.com/photo-1551836022-d5d88e9218df" },
    ],
  },
  {
    slug: "virtual-assistant-portfolio",
    path: "/guides/virtual-assistant-portfolio",
    title: "Build your first virtual assistant portfolio with a sample inbox",
    metadataTitle: "Virtual Assistant Portfolio With No Experience | ApplyReadyCV",
    metaDescription: "Create a virtual assistant portfolio before your first client. Work through three fictional emails, a priority tracker, a draft reply and a handoff note.",
    seoKeywords: ["virtual assistant portfolio with no experience", "VA portfolio sample", "inbox management sample"],
    publishedAt: "2026-12-16",
    updatedAt: "2026-12-16",
    eyebrow: "Freelance work samples",
    intro: "A client who hands you an inbox wants to know which emails you can handle alone and when you will ask for help. You can demonstrate both decisions in a single page, even if you have never had a paying client.",
    image: {
      src: "/guide-images/virtual-assistant-portfolio.jpg", width: 1200, height: 630,
      alt: "Laptop and external monitor on a desk beside a window",
      caption: "Keep the sample brief and your decisions together so a client can review them in one sitting. Photo from Unsplash.",
    },
    summary: ["Pick a task that appears in a real vacancy.", "Label practice work clearly.", "Show the decision, the reply and the remaining action."],
    sections: [
      {
        title: "Give the exercise a clear brief",
        body: [
          "Start a blank document and title it “Inbox management practice sample for a tutoring business.” Add a sentence explaining that all messages are fictional. This lets a prospective client evaluate your judgment without wondering whether you shared another business’s correspondence.",
          "Imagine it is Monday at 9 a.m. in Manila. A tutor starts teaching at 10 a.m. You can resend existing invitations and acknowledge requests. Only the tutor can approve a refund or confirm a new lesson time. Your task is to prepare the inbox before the first lesson.",
        ],
      },
      {
        title: "Turn three messages into an action tracker",
        body: [
          "In this exercise the refund request arrived first. You still handle the missing invitation first because the student needs access in less than an hour. Record a reason for the change in order so the tutor can check your thinking.",
        ],
        tables: [{
          title: "Monday inbox review, Manila time",
          columns: ["Message", "Action", "Next check"],
          rows: [
            ["8:50 a.m. Student cannot find the 10 a.m. lesson link.", "Check the sender against the booking and resend the invitation to the registered address.", "Check for delivery problems at 9:30 a.m."],
            ["8:10 a.m. Parent requests a refund for a missed lesson.", "Acknowledge receipt and send the tutor the lesson date and booking reference.", "Tutor decides whether the refund is approved."],
            ["8:35 a.m. Student asks to move Friday’s class.", "Look up open slots and ask which times work for the student.", "Leave the original booking in place until the tutor confirms."],
          ],
        }],
      },
      {
        title: "Include a reply the client can read",
        body: [
          "A tracker says you can write to customers. A sample reply shows your tone. For the refund request, try this draft.",
          "“Hi Rae, I’ve received your request about Saturday’s lesson and sent the booking details to the tutor for review. I’ll check back with the tutor this afternoon and update you by 4 p.m. Manila time, even if the decision is still pending. Thanks, Ana.”",
          "Add that 4 p.m. commitment to your tracker. Then write the handoff note the tutor would see at 9:15. “I resent the 10 a.m. invitation. Please review Saturday’s refund request by 3:30 so I can update Rae at 4. Friday’s booking is unchanged while I collect alternatives.”",
        ],
      },
      {
        title: "Share the sample and make it easy to find",
        body: [
          "Export a PDF or create a dedicated view-only link. Check the link in a signed-out browser and read the table on your phone. If the columns are cramped, give each message a short block with its action and next check. Keep unrelated documents outside the shared folder.",
          "Use a descriptive link in your [freelance CV](/guides/freelance-cv-checklist). “Practice sample for inbox triage and customer replies” tells a client what will open. Compare your example with the [virtual assistant role page](/resume-keywords/virtual-assistant) and choose a second sample only if it demonstrates a different service.",
        ],
      },
    ],
    cta: { label: "Review my freelance CV", href: "/?mode=freelance#checker", mode: "freelance" },
    relatedLinks: [
      { label: "Freelance CV checker", href: "/freelance-cv-checker", description: "Review how you present services and project evidence." },
      { label: "From BPO to VA", href: "/guides/bpo-to-va-resume", description: "Connect customer support experience to a VA vacancy." },
    ],
    faq: [
      { question: "Can I use screenshots from my former workplace?", answer: "Create a fresh example with fictional details. A screenshot can expose internal links, customer names and private notes even when the message body is blurred." },
      { question: "Do I need a portfolio website?", answer: "A readable document is enough for this exercise. Follow the client's instructions if the application requires a specific platform or file type." },
    ],
    sources: [
      { publisher: "O*NET OnLine", label: "Administrative assistant tasks", href: "https://www.onetonline.org/link/summary/43-6014.00" },
      { publisher: "Google Drive Help", label: "Share files and set permissions", href: "https://support.google.com/drive/answer/2494822?hl=en" },
      { publisher: "Unsplash", label: "Workspace photograph", href: "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5" },
    ],
  },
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
