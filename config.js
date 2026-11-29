/* =====================================================================
   RESUME CONFIG  -  edit ONLY this file to change your resume content.
   ---------------------------------------------------------------------
   * Every section has  enabled: true/false   (false = hidden completely,
     including its navigation link; no empty gap is left behind).
   * Every item inside a list also has  enabled: true/false.
   * A section whose items are all disabled is hidden automatically.
   * The ORDER of the sections below is the order shown on the page.
   * column: "main" (wide left column) or "side" (narrow right column).
   * type tells the page how to draw a section:
       text | timeline | cards | tagGroups | pills | list
   ===================================================================== */

window.RESUME_CONFIG = {
  site: {
    title: "Saipriya Alluri | SOC Analyst Resume",
    description: "Computer Science graduate seeking an entry-level SOC Analyst role: SIEM monitoring, alert triage, log analysis and incident response.",
    accentColor: "#1f4e79",          // main colour (any CSS colour)
    pdfFile: "",                      // optional: e.g. "Saipriya_Alluri_Resume.pdf" adds a direct "Download" link
    showFooter: true
  },

  /* ---------------- HEADER / CONTACT ---------------- */
  header: {
    enabled: true,
    name: "Saipriya Alluri",
    title: "Aspiring SOC Analyst",
    contacts: [
      { enabled: true, label: "Email",    value: "reddysaipriya568@gmail.com",                 href: "mailto:reddysaipriya568@gmail.com" },
      { enabled: true, label: "Location", value: "Hyderabad, India 500003",                    href: "" },
      { enabled: true, label: "LinkedIn", value: "linkedin.com/in/saipriya-alluri-35856b365",  href: "https://linkedin.com/in/saipriya-alluri-35856b365" },
      { enabled: true, label: "GitHub",   value: "github.com/reddysaipriya",                   href: "https://github.com/reddysaipriya" }
    ]
  },

  sections: [
    /* ---------------- SUMMARY ---------------- */
    {
      id: "summary", title: "Professional Summary", type: "text", column: "main", enabled: true,
      text: "Computer Science graduate seeking an entry-level SOC Analyst opportunity, with foundational knowledge of security operations, SIEM monitoring, alert triage, log analysis and incident response. Familiar with Splunk, IBM QRadar and Microsoft Sentinel concepts, along with endpoint security, phishing investigation, IOC analysis and the MITRE ATT&CK framework through training and lab-based practice. Strong foundation in computer networks, Windows/Linux concepts, analytical problem-solving and technical documentation."
    },

    /* ---------------- EXPERIENCE ---------------- */
    {
      id: "experience", title: "Experience", type: "timeline", column: "main", enabled: true,
      items: [
        {
          enabled: true,
          title: "Software Intern",
          subtitle: "Livspace",
          location: "",
          period: "August 2026 – Present",
          bullets: [
            "Performed end-to-end security testing of the HRMS portal, evaluating application security across its modules.",
            "Assessed security controls and identified potential vulnerabilities to support application security and reliability."
          ]
        },
        {
          enabled: true,
          title: "Volunteer",
          subtitle: "Malla Reddy University",
          location: "Hyderabad, India",
          period: "03/2025 – 12/2025",
          bullets: [
            "Supported special events and university programs.",
            "Helped maintain organized and operational facilities."
          ]
        }
      ]
    },

    /* ---------------- CYBERSECURITY LAB & PRACTICE PROJECTS ---------------- */
    {
      id: "lab-projects", title: "Cybersecurity Lab & Practice Projects", type: "cards", column: "main", enabled: true,
      items: [
        { enabled: true, title: "SIEM Alert Triage Simulation",
          description: "Practised reviewing simulated security alerts, assigning priority based on available log evidence and documenting escalation reasoning.", link: "", tags: [] },
        { enabled: true, title: "Phishing Email Investigation",
          description: "Practised checking sender details, email-header indicators and suspicious domains; organized observations into a basic triage checklist.", link: "", tags: [] },
        { enabled: true, title: "Windows Event Log Investigation",
          description: "Reviewed sample Windows Security events to understand failed logons, account lockout patterns and privileged-account activity.", link: "", tags: [] },
        { enabled: true, title: "Threat Intelligence & IOC Correlation",
          description: "Practised reviewing sample IP addresses, domains and file hashes against threat-intelligence information.", link: "", tags: [] }
      ]
    },

    /* ---------------- PYTHON SECURITY TOOLS ---------------- */
    {
      id: "python-tools", title: "Python Security Tools (GitHub)", type: "cards", column: "main", enabled: true,
      items: [
        { enabled: true, title: "SOC Log Analyzer",
          description: "Python tool that detects brute force, password spraying and success-after-failure logins in SSH and Windows logs, mapped to MITRE ATT&CK. Unit-tested on synthetic logs.",
          link: "", tags: ["Python"] },
        { enabled: true, title: "Phishing Email Analyzer",
          description: "Python tool that triages .eml files: headers, SPF/DKIM/DMARC, links, attachments and IOCs, with a risk score. Unit-tested on synthetic emails.",
          link: "", tags: ["Python"] },
        { enabled: true, title: "Network Anomaly Detector",
          description: "Python tool that finds port scans, beaconing, data exfiltration and DNS tunneling in flow and DNS logs. Unit-tested on synthetic data.",
          link: "", tags: ["Python"] }
      ]
    },

    /* ---------------- ACADEMIC PROJECTS ---------------- */
    {
      id: "academic-projects", title: "Academic Projects", type: "cards", column: "main", enabled: true,
      items: [
        { enabled: true, title: "Real Estate Platform (MERN Stack)",
          description: "Developed a user-friendly platform for exploring property listings.", link: "", tags: ["MERN"] },
        { enabled: true, title: "SkillSync – AI-Driven Career Advisor",
          description: "Created a data analytics-based application concept to recommend career paths using user profiles and job market trends.", link: "", tags: [] }
      ]
    },

    /* ---------------- SKILLS ---------------- */
    {
      id: "skills", title: "Software & Security Skills", type: "tagGroups", column: "side", enabled: true,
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

    /* ---------------- CORE SECURITY KNOWLEDGE ---------------- */
    {
      id: "core-knowledge", title: "Core Security Knowledge", type: "pills", column: "side", enabled: true,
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

    /* ---------------- CYBERSECURITY TRAINING ---------------- */
    {
      id: "training", title: "Cybersecurity Training", type: "list", column: "side", enabled: true,
      items: [
        { enabled: true, title: "SOC Analyst concepts and SIEM/XDR tool training", meta: "Fortizen Academy" }
      ]
    },

    /* ---------------- EDUCATION ---------------- */
    {
      id: "education", title: "Education", type: "timeline", column: "side", enabled: true,
      items: [
        { enabled: true, title: "Bachelor of Technology: Computer Science", subtitle: "Malla Reddy University", location: "Hyderabad, India", period: "04/2026", bullets: [] },
        { enabled: true, title: "Intermediate: MPC", subtitle: "SR Junior College For Girls", location: "Karimnagar, India", period: "03/2022", bullets: [] },
        { enabled: true, title: "SSC: Secondary Education", subtitle: "Sri Rama Vidhya Mandir School", location: "Mallial, India", period: "03/2020", bullets: [] }
      ]
    },

    /* ---------------- CERTIFICATIONS ---------------- */
    {
      id: "certifications", title: "Certifications", type: "list", column: "side", enabled: true,
      items: [
        { enabled: true, title: "Participation Certificate – 24-Hour Hackathon 2024", meta: "08/2024" },
        { enabled: true, title: "Python Web Developer – ICT Academy",                  meta: "07/2025" },
        { enabled: true, title: "Python Basics – Coursera (University of Michigan)",   meta: "06/2023" },
        { enabled: true, title: "Introduction to Python Programming – Coursera (University of Pennsylvania)", meta: "06/2023" },
        { enabled: true, title: "Introduction to Java – Coursera (LearnQuest)",        meta: "10/2023" }
      ]
    },

    /* ---------------- STRENGTHS ---------------- */
    {
      id: "strengths", title: "Strengths", type: "pills", column: "side", enabled: true,
      items: [
        { enabled: true, name: "Quick learner" },
        { enabled: true, name: "Analytical thinking" },
        { enabled: true, name: "Teamwork and collaboration" },
        { enabled: true, name: "Problem solving" },
        { enabled: true, name: "Time management" }
      ]
    },

    /* ---------------- LANGUAGES ---------------- */
    {
      id: "languages", title: "Languages", type: "pills", column: "side", enabled: true,
      items: [
        { enabled: true, name: "English" },
        { enabled: true, name: "Telugu" },
        { enabled: true, name: "Hindi" }
      ]
    }
  ]
};
