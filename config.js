/* =====================================================================
   RESUME CONFIG  (config.js)  -  the ONLY file you need to edit.
   ---------------------------------------------------------------------
   WHO READS THIS FILE
     * index.html loads it in the browser; script.js turns it into the website.
     * resume-templates/generate.js reads the "header" and "sections" parts to
       build your Word (.docx) and PDF resumes in the "resumes" folder.
       (Website-only settings like "site", "menu" and "contact" are ignored there.)
     * config.private.js (local only, never pushed) adds private details such as
       your phone number. See the notes inside that file.

   RULES THAT APPLY EVERYWHERE
     * enabled: true / false   shows or hides that thing (a section, item, role,
       contact or stat). Hidden things leave no gap and no menu link.
     * Text is shown exactly as written (no HTML), so it is safe to type anything.
     * After editing, reload the page with Cmd+Shift+R. To rebuild the Word/PDF
       resumes, run generate.js (see resume-templates/generate.js, top comment).
   ===================================================================== */

window.RESUME_CONFIG = {

  /* ---------------- SITE: look and behaviour of the website ----------------
     Used by: script.js only (website). Not used in the Word/PDF resumes. */
  site: {
    // Browser tab title and the name shown when the link is shared.
    title: "Saipriya Alluri | SOC Analyst Resume",
    // Short description for search engines and link previews (not shown on the page).
    description: "Computer Science graduate seeking an entry-level SOC Analyst role: SIEM monitoring, alert triage, log analysis and incident response.",
    // Starting colour theme: vibrant | cyber | ocean | sunset | forest | mono.
    // Each theme gives every section its own colour (the colour lists live in script.js, THEMES).
    colorTheme: "vibrant",
    // true = show the round colour dots in the top bar so visitors can switch themes
    // (their choice is remembered in their own browser). false = always use colorTheme.
    showThemePicker: true,
    // Light or dark look at first visit: auto (follows the visitor's device) | light | dark.
    // The sun/moon button in the top bar still lets visitors switch.
    mode: "auto",
    // true = moving network lines behind your name (drawn by script.js, heroCanvas). false = plain gradient.
    animatedBackground: true,
    // true = every section sits on a coloured card; false = plain sections.
    // A single section can override this with  card: true  or  card: false  (see "sections" below).
    sectionCards: true,
    // true = show city names (the "location" fields below) next to jobs and schools on the website.
    // The Word/PDF resumes always print a location if one is filled in.
    showLocations: false,
    // Your own resume file for the "Download Resume" button (.pdf or .docx, placed next to index.html).
    // Clicking the button downloads this file. If it is "" or the file is missing,
    // the button opens the print dialog instead so the page can be saved as a PDF.
    // This file is PUBLIC once pushed: keep private details (phone) out of it.
    resumeFile: "Saipriya_Alluri_Resume.pdf",
    // true = small "© year name" line at the very bottom of the page.
    showFooter: true
  },

  /* ---------------- HEADER: the big top area with your name ----------------
     Used by: script.js (website hero) and generate.js (top of the Word/PDF resumes:
     name, title and contacts only). */
  header: {
    enabled: true,                       // false = hide the whole top area on the website
    name: "Saipriya Alluri",             // website hero, top menu, footer and resumes
    title: "Aspiring SOC Analyst",       // line under your name (website and resumes)
    greeting: "Hi, I'm",                 // small line above your name (website only; "" = off)
    // Website only: lines typed one after another under your title, like a terminal. [] = off.
    taglines: ["SIEM monitoring & alert triage", "Log analysis & threat detection", "Phishing & IOC investigation", "Incident response fundamentals"],
    // Website only: your photo in the round frame. Put the image next to index.html and write its
    // name, e.g. "photo.jpg". "" (or a missing file) shows your initials instead.
    photo: "",
    // Website only: number boxes under the buttons. The number is counted automatically from the
    // enabled items in the sections listed in countSections (or set  value: 12  to type it yourself).
    // enabled: false = that box is hidden; all false = no boxes at all.
    stats: [
      { enabled: false, label: "Security projects", countSections: ["lab-projects", "python-tools"] },
      { enabled: false, label: "Skills",            countSections: ["skills"] },
      { enabled: false, label: "Certifications",    countSections: ["certifications"] }
    ],
    // Contact chips (website) and contact line (resumes).
    //   label: name of the contact; it also picks the icon (Email, Phone, Location, LinkedIn, GitHub).
    //   value: the text shown.   href: where a click goes (mailto:, tel:, https:) or "" for plain text.
    // The first "mailto:" contact is also used by the "Contact me" button and the Contact section.
    // Your phone number is NOT here: it lives in config.private.js so it never goes online.
    contacts: [
      { enabled: true,  label: "Email",    value: "reddysaipriya568@gmail.com",                href: "mailto:reddysaipriya568@gmail.com" },
      { enabled: false, label: "Location", value: "Hyderabad, India",                          href: "" },
      { enabled: true,  label: "LinkedIn", value: "linkedin.com/in/saipriya-alluri-35856b365", href: "https://linkedin.com/in/saipriya-alluri-35856b365" },
      { enabled: true,  label: "GitHub",   value: "github.com/reddysaipriya",                  href: "https://github.com/reddysaipriya" }
    ]
  },

  /* ---------------- MENU: short links in the top bar ----------------
     Used by: script.js only (website).
     * title: the word shown in the top bar.
     * include: section ids (from "sections" below, plus "contact"). The link jumps to the first one,
       lights up while any of them is on screen, and, when there are 2 or more, shows a drop-down
       with each section's own heading when you hover over it (on phones they are listed under it).
     * The sections themselves are still shown one by one on the page, each with its own heading.
     * A section that is in no group still gets its own link automatically. */
  menu: [
    { enabled: true, title: "About",      include: ["summary", "strengths", "languages"] },
    { enabled: true, title: "Experience", include: ["experience"] },
    { enabled: true, title: "Projects",   include: ["lab-projects", "python-tools", "academic-projects"] },
    { enabled: true, title: "Skills",     include: ["skills", "core-knowledge"] },
    { enabled: true, title: "Education",  include: ["education", "certifications", "training"] },
    { enabled: true, title: "Contact",    include: ["contact"] }
  ],

  /* ---------------- CONTACT: last section of the website ----------------
     Used by: script.js only (website). Not printed in the PDF and not in the Word/PDF resumes.
     Shows your text, an optional Google Form, your email button and a "Copy email" button.
     To add the form: create it at forms.google.com > Send > the "<>" (embed) tab > copy the address
     inside src="..." and paste it into formUrl. Only Google Forms addresses are accepted. */
  contact: {
    enabled: true,                       // false = no Contact section and no Contact menu link
    title: "Contact",                    // heading of the section
    text: "Hiring for a SOC or security role? Send me a message and I will reply within a day.",
    formUrl: "",                         // e.g. "https://docs.google.com/forms/d/e/XXXXXXXX/viewform?embedded=true"
    formHeight: 820                      // height of the form box in pixels; raise it if the form is cut off
  },

  /* ---------------- SECTIONS: your resume content ----------------
     Used by: script.js (website, in this order) AND generate.js (Word/PDF resumes; each template
     picks its own order of these ids, see ORDER_SINGLE / ORDER_MAIN in generate.js).
     Common fields in every section:
       id       unique name used by the menu, colours, icons and generate.js. Do not rename it
                unless you also update the menu and generate.js.
       title    heading on the website and in the resumes.
       shortTitle (optional) shorter name some places may use.
       type     how it is drawn:
                  text      paragraphs
                  timeline  dated entries (jobs, schools); jobs can have several roles
                  cards     project cards; clicking one opens a details pop-up (website)
                  tagGroups groups of skill tags
                  pills     a simple row of tags
                  list      title + small note per line (certificates, training)
       enabled  true / false.
     Optional website-only fields: card (true/false background card), color ("#hex", overrides the
     theme colour), icon (user, briefcase, shield, code, bulb, chip, lock, target, cap, award, star,
     globe, mail). Short sections (pills and lists) sit side by side as small cards on the website. */
  sections: [
    /* SUMMARY (type text): each entry in "paragraphs" is one paragraph on the website.
       The Word/PDF resumes join them into one paragraph. */
    {
      id: "summary", title: "Professional Summary", type: "text", enabled: true,
      paragraphs: [
        "Computer Science graduate seeking an entry-level SOC Analyst opportunity, with foundational knowledge of security operations, SIEM monitoring, alert triage, log analysis and incident response.",
        "Familiar with Splunk, IBM QRadar and Microsoft Sentinel concepts, along with endpoint security, phishing investigation, IOC analysis and the MITRE ATT&CK framework through training and lab-based practice. Strong foundation in computer networks, Windows/Linux concepts, analytical problem-solving and technical documentation."
      ]
    },

    /* EXPERIENCE (type timeline, one entry per company):
         company: name shown with the logo.   logo: image file next to index.html ("" or a missing
         file shows the company's first letter in a coloured square).   location: see site.showLocations.
         roles: one entry per job title at that company, newest first. For a promotion or a second
         role, copy a role block and add it to the list; the website shows them joined under one
         company, and the Word/PDF resumes list each role as its own line.
         Each role: title, period (free text, e.g. "August 2026 – November 2026"), bullets. */
    {
      id: "experience", title: "Experience", type: "timeline", enabled: true,
      items: [
        {
          enabled: true, company: "Livspace", logo: "livspace-logo.png", location: "",
          roles: [
            { enabled: true, title: "Software Intern", period: "August 2026 – November 2026",
              bullets: [
                "Performed end-to-end security testing of the HRMS portal, evaluating application security across its modules.",
                "Assessed security controls and identified potential vulnerabilities to support application security and reliability."
              ] }
          ]
        },
        {
          enabled: true, company: "Malla Reddy University", logo: "", location: "",
          roles: [
            { enabled: true, title: "Volunteer", period: "03/2025 – 12/2025",
              bullets: [
                "Supported special events and university programs.",
                "Helped maintain organized and operational facilities."
              ] }
          ]
        }
      ]
    },

    /* PROJECTS: "details" fills the pop-up card shown when a project is clicked. */
    /* PROJECT CARDS (type cards). Per project:
         title, description: shown on the card (website) and in the resumes.
         tags: small labels on the card ([] = none).   link: "" = no link button (add a URL to show one).
         details (website only): fills the pop-up when the card is clicked:
           problem (text), points (list of bullets), tech (list of tags), outcome (text).
           Leave details out and the pop-up shows only the description. */
    {
      id: "lab-projects", title: "Cybersecurity Lab & Practice Projects", shortTitle: "Security labs", type: "cards", enabled: true,
      items: [
        { enabled: true, title: "SIEM Alert Triage Simulation", link: "", tags: [],
          description: "Practised reviewing simulated security alerts, assigning priority based on available log evidence and documenting escalation reasoning.",
          details: {
            problem: "A SIEM severity label is only a guess; an analyst must check evidence and context before deciding.",
            points: ["Queue of 12 simulated alerts mixing real attacks with harmless look-alikes (authorised scanner, approved VPN).",
                     "For each alert: verdict, priority P1 to P4, escalate or not, and a written reason.",
                     "Grader scores verdict, priority and escalation, and flags missed real threats as dangerous.",
                     "Turns escalated alerts into written escalation notes."],
            tech: ["Python", "CSV", "Unit tests"],
            outcome: "Practised telling true positives from false positives and writing escalation reasoning." } },
        { enabled: true, title: "Phishing Email Investigation", link: "", tags: [],
          description: "Practised checking sender details, email-header indicators and suspicious domains; organized observations into a basic triage checklist.",
          details: {
            problem: "A reported email needs a structured investigation, not just a gut feeling.",
            points: ["Reads an .eml file and pre-fills a checklist: SPF, DKIM, DMARC, From vs Reply-To, links, attachments.",
                     "Four worked cases: fake SharePoint share, invoice with a script, CEO gift-card fraud, and a legitimate email.",
                     "Manual steps (WHOIS, VirusTotal, blast radius) are left for the analyst."],
            tech: ["Python", "Email headers", "Checklists"],
            outcome: "Learned that passing SPF, DKIM and DMARC does not mean an email is safe." } },
        { enabled: true, title: "Windows Event Log Investigation", link: "", tags: [],
          description: "Reviewed sample Windows Security events to understand failed logons, account lockout patterns and privileged-account activity.",
          details: {
            problem: "Lockouts and failed logons can be an attack or a harmless saved password.",
            points: ["Analyses Security events 4624, 4625, 4740, 4720, 4732, 4698 and 1102.",
                     "Explains each lockout: external or many sources means possible attack; one known host means stale credential.",
                     "Finds attack chains: login after failures, then a new admin, a scheduled task or a cleared log."],
            tech: ["Python", "Windows Security log", "MITRE ATT&CK"],
            outcome: "Practised building a timeline and separating attacks from user mistakes." } },
        { enabled: true, title: "Threat Intelligence & IOC Correlation", link: "", tags: [],
          description: "Practised reviewing sample IP addresses, domains and file hashes against threat-intelligence information.",
          details: {
            problem: "Raw indicator feeds are noisy and create false alerts.",
            points: ["Cleans defanged indicators and merges duplicates across feeds.",
                     "Marks indicators not seen for 90 days as stale and suppresses allow-listed values.",
                     "Matches proxy, DNS and firewall logs and ranks hosts that hit more than one indicator."],
            tech: ["Python", "IOCs", "Log correlation"],
            outcome: "Learned that a match shows contact, not compromise, and must be checked." } }
      ]
    },
    /* Same fields as the project cards above. */
    {
      id: "python-tools", title: "Python Security Tools (GitHub)", shortTitle: "Python tools", type: "cards", enabled: true,
      items: [
        { enabled: true, title: "SOC Log Analyzer", link: "", tags: ["Python"],
          description: "Python tool that detects brute force, password spraying and success-after-failure logins in SSH and Windows logs, mapped to MITRE ATT&CK. Unit-tested on synthetic logs.",
          details: {
            problem: "Login alerts are the most common SOC alert; the analyst must see who, from where, how many and whether it worked.",
            points: ["Brute force: 10+ failures on one account in 10 minutes.",
                     "Password spraying: one IP failing on 5+ accounts.",
                     "Success after failures, and admin logins from outside IPs."],
            tech: ["Python", "Linux auth.log", "Windows logons", "MITRE ATT&CK"],
            outcome: "Unit-tested, including cases that must not alert." } },
        { enabled: true, title: "Phishing Email Analyzer", link: "", tags: ["Python"],
          description: "Python tool that triages .eml files: headers, SPF/DKIM/DMARC, links, attachments and IOCs, with a risk score. Unit-tested on synthetic emails.",
          details: {
            problem: "Phishing is the top way attackers get in; triage must be fast and consistent.",
            points: ["Checks authentication results, sender mismatches, look-alike domains, link text vs destination and risky attachments.",
                     "Scores LOW, MEDIUM or HIGH and lists IOCs to search for.",
                     "Never opens attachments and makes no network calls."],
            tech: ["Python", "Email parsing", "Hashing"],
            outcome: "Unit-tested; a legitimate newsletter correctly scores LOW." } },
        { enabled: true, title: "Network Anomaly Detector", link: "", tags: ["Python"],
          description: "Python tool that finds port scans, beaconing, data exfiltration and DNS tunneling in flow and DNS logs. Unit-tested on synthetic data.",
          details: {
            problem: "After a compromise, attackers scan, call home and steal data; it shows in network logs.",
            points: ["Port scans and sweeps with a 60-second sliding window.",
                     "Beaconing by regular connection gaps, with an allow-list for monitoring and NTP.",
                     "Exfiltration compared with each host's normal volume, and DNS tunneling and DGA lookups."],
            tech: ["Python", "Flow logs", "DNS logs", "Statistics"],
            outcome: "Unit-tested, including traffic that looks suspicious but is not." } }
      ]
    },
    /* Same fields as the project cards above (no pop-up details yet). */
    {
      id: "academic-projects", title: "Academic Projects", shortTitle: "Academic", type: "cards", enabled: true,
      items: [
        { enabled: true, title: "Real Estate Platform (MERN Stack)", link: "", tags: ["MERN"],
          description: "Developed a user-friendly platform for exploring property listings." },
        { enabled: true, title: "SkillSync – AI-Driven Career Advisor", link: "", tags: [],
          description: "Created a data analytics-based application concept to recommend career paths using user profiles and job market trends." }
      ]
    },

    /* SKILLS (type tagGroups): each group has a title and a list of skills (each with enabled). */
    {
      id: "skills", title: "Software & Security Skills", type: "tagGroups", enabled: true,
      groups: [
        {
          enabled: true, title: "Security tools & concepts",
          items: [
            { enabled: true, name: "Splunk Enterprise (Fundamentals)" },
            { enabled: true, name: "IBM QRadar (Fundamentals)" },
            { enabled: true, name: "Microsoft Sentinel (Fundamentals)" },
            { enabled: true, name: "Microsoft Defender for Endpoint" },
            { enabled: true, name: "CrowdStrike Falcon (Familiarity)" },
            { enabled: true, name: "Cortex XDR (Familiarity)" },
            { enabled: true, name: "Windows & Linux Logs" },
            { enabled: true, name: "TCP/IP, OSI, DNS, DHCP" },
            { enabled: true, name: "Phishing & Email Analysis" },
            { enabled: true, name: "ServiceNow (Ticketing Concepts)" },
            { enabled: true, name: "Python / PowerShell (Basic)" },
            { enabled: true, name: "Vulnerability Assessment Basics" }
          ]
        },
        {
          enabled: true, title: "Other skills",
          items: [
            { enabled: true, name: "Playwright with TypeScript" },
            { enabled: true, name: "AWS (EC2, S3, IAM)" },
            { enabled: true, name: "DBMS & MySQL" },
            { enabled: true, name: "Python" }
          ]
        }
      ]
    },
    /* PILLS: a row of tags; each item has a name. */
    {
      id: "core-knowledge", title: "Core Security Knowledge", shortTitle: "Core security knowledge", type: "pills", enabled: true,
      items: [
        { enabled: true, name: "CIA Triad" },
        { enabled: true, name: "Defense in Depth" },
        { enabled: true, name: "Access Control" },
        { enabled: true, name: "Encryption & Hashing" },
        { enabled: true, name: "Firewalls" },
        { enabled: true, name: "IDS/IPS" },
        { enabled: true, name: "IOC Fundamentals" },
        { enabled: true, name: "Incident Documentation" }
      ]
    },
    /* LIST: each item has a title and a small note (meta), e.g. who gave it or the date. */
    {
      id: "training", title: "Cybersecurity Training", shortTitle: "Training", type: "list", enabled: true,
      items: [
        { enabled: true, title: "SOC Analyst concepts and SIEM/XDR tool training", meta: "Fortizen Academy" }
      ]
    },
    /* EDUCATION (type timeline): title = qualification, subtitle = school, period = date,
       location (website shows it only if site.showLocations is true), bullets = optional lines. */
    {
      id: "education", title: "Education", type: "timeline", enabled: true,
      items: [
        { enabled: true, title: "Bachelor of Technology: Computer Science and Engineering", subtitle: "Malla Reddy University", location: "", period: "04/2026", bullets: [] },
        { enabled: true, title: "Intermediate: MPC", subtitle: "SR Junior College For Girls", location: "Karimnagar, India", period: "03/2022", bullets: [] },
        { enabled: true, title: "SSC: Secondary Education", subtitle: "Sri Rama Vidhya Mandir School", location: "Mallial, India", period: "03/2020", bullets: [] }
      ]
    },
    /* LIST: title = certificate, meta = date. */
    {
      id: "certifications", title: "Certifications", type: "list", enabled: true,
      items: [
        { enabled: true, title: "Participation Certificate – 24-Hour Hackathon 2024", meta: "08/2024" },
        { enabled: true, title: "Python Web Developer – ICT Academy",                  meta: "07/2025" },
        { enabled: true, title: "Python Basics – Coursera (University of Michigan)",   meta: "06/2023" },
        { enabled: true, title: "Introduction to Python Programming – Coursera (University of Pennsylvania)", meta: "06/2023" },
        { enabled: true, title: "Introduction to Java – Coursera (LearnQuest)",        meta: "10/2023" }
      ]
    },
    /* PILLS: one tag per strength. */
    {
      id: "strengths", title: "Strengths", type: "pills", enabled: true,
      items: [
        { enabled: true, name: "Quick learner" },
        { enabled: true, name: "Analytical thinking" },
        { enabled: true, name: "Teamwork and collaboration" },
        { enabled: true, name: "Problem solving" },
        { enabled: true, name: "Time management" }
      ]
    },
    /* PILLS: one tag per language. */
    {
      id: "languages", title: "Languages", type: "pills", enabled: true,
      items: [
        { enabled: true, name: "English" },
        { enabled: true, name: "Telugu" },
        { enabled: true, name: "Hindi" }
      ]
    }
  ]
};
