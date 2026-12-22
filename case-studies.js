/* ============================================================
   CASE STUDIES
   Each entry becomes a full page at #/case/<id>.
   To add one:
     1. Copy an entry below, give it a new id (e.g. "lydi").
     2. In index.html, add  caseStudy: "lydi"  to that project
        in CONTENT.services[...].work. Its card then shows
        "See full case study" instead of "coming soon".

   Block types you can use inside a section's "blocks":
     { p: "A paragraph." }
     { list: ["Plain item", ["Bold lead.", "Rest of the item"]] }
     { steps: [["Step title.", "What happens"], ...] }      numbered
     { table: { cols: ["A","B"], rows: [["a1","b1"], ...] } }
     { layers: [["Name", "What it is", "custom"|"stock"], ...] }
     { flow: { top: [...], middle: "...", bottom: [[title, text], ...] } }
     { note: "A highlighted takeaway." }
     { pipeline: ["Stage 1", "Stage 2", ...] }               status chain
   ============================================================ */
const CASE_STUDIES = {

  ijsse: {
    service: "web",
    title: "IJSSE journal platform",
    headline: "A peer-review journal platform, from a name and a logo to live",
    lede: "I took a new academic journal, the International Journal of Signals, Systems and Energy, to a live, peer-review-ready publishing platform. Design started in October 2026 and the site went live on 20 November. External authors were submitting within two weeks, with 7 real submissions by 11 December. I then shipped five production releases in ten days, adding a double-anonymised peer-review system, editorial tooling and compliance features, all on Open Journal Systems (OJS 3.5) without changing a line of its core.",
    url: "https://intjsse.com",
    urlLabel: "Visit intjsse.com",
    image: "images/ijsse.png?v=2",
    facts: [
      ["Client", "The journal's editorial board, University of Ibadan"],
      ["My role", "AI-First Product Engineer: product, design, architecture, build, QA, deployment, support"],
      ["Stack", "OJS 3.5, PHP 8, Smarty, LESS, MariaDB, JavaScript, Playwright"],
      ["Timeline", "October to December 2026"],
      ["Status", "Live, taking real submissions"]
    ],
    stats: [
      ["7", "real submissions within weeks of launch"],
      ["5", "production releases in 10 days"],
      ["12", "defects caught before users saw them"],
      ["0", "rollbacks; every update installed first time"]
    ],
    sections: [
      { id: "brief", heading: "The brief and constraints", blocks: [
        { p: "A new university engineering journal needed a credible home on the web before its first call for papers. It had to look like an established academic venue, run real peer review, and later register DOIs and be indexed. The board are academics, not developers, so whatever I built had to be run by them." },
        { list: [
          ["Credibility from day one.", "A journal with no articles still has to look trustworthy to authors deciding whether to submit."],
          ["Real editorial workflow.", "Submission, review, copyediting and publication, with Crossref DOIs later. That ruled out reinventing the engine."],
          ["Rigorous double-anonymised review.", "Reviewers must never see who the authors are, and the journal's own 7-section review form had to live in the system."],
          ["Editor-in-Chief in control.", "Handling editors recommend, and only the Editor-in-Chief decides."],
          ["Non-technical owners.", "The logo, policies, board profiles and homepage text had to be editable in the admin screens, not in code."],
          ["Moving policy.", "The fee waiver, deadlines and call text changed several times, and each change touched several pages."],
          ["Compliance.", "A transparent withdrawal and data-deletion process aligned with Nigeria's Data Protection Act (NDPA)."]
        ] },
        { p: "The hard constraints: budget shared hosting with a control panel and a terminal, no staging server and no CI/CD; real submissions arriving mid-project; and a remote board working by WhatsApp and email, so every release had to be safe to apply and safe to undo." }
      ] },
      { id: "role", heading: "My role and how I worked", blocks: [
        { p: "I was product owner, architect, engineer, QA lead and support desk at once. AI agents sped up implementation and research, but every decision about what to build, what to reuse, what to risk and when to ship was mine, and so was the proof that it worked." },
        { table: { cols: ["Stage", "What I owned", "How AI sped it up"], rows: [
          ["Product definition", "Page inventory (13 journal pages), three homepage states, policies, fee model, reviewer and editor duties", "Drafting and structuring options for me to choose between"],
          ["Design", "Brand system, light and dark themes, an 18-artboard reference design", "Fast iteration on layouts and copy"],
          ["Architecture", "Build versus reuse, theme and plugin boundaries, hook points, upgrade safety, security model for invitation links", "Reading the OJS 3.5 source to confirm behaviour before writing code"],
          ["Implementation", "Theme, landing page, 4 plugins, seed, set-up and migration scripts, installers", "Generating and refactoring PHP, Smarty, LESS and JavaScript under my review"],
          ["QA", "Test plans, production replica, defect triage, release gates", "Browser-automation scripts that I specified and read"],
          ["Delivery", "Packaging, deployment commands, backups, rollback, production debugging", "Drafting commands that I checked against the host's behaviour"],
          ["Communication", "Board updates, decision requests, call for papers, team briefings, operations manual", "First drafts in the tone each reader needed"]
        ] } },
        { list: [
          ["Decide first, then generate.", "I settled the architecture and trade-offs before asking an agent for code, so it worked inside boundaries I had set."],
          ["Verify against the source, not memory.", "Claims about how OJS behaves were checked in the real release code, then in a running install."],
          ["Never ship untested.", "Every change ran on a local replica of production, loaded from the live database, before it was packaged."],
          ["Make every release reversible.", "One archive, three commands, a dated backup of what it replaced, and installers that are safe to re-run."]
        ] }
      ] },
      { id: "built", heading: "What I built", blocks: [
        { p: "The system has four layers, and only the top three are custom. No OJS core file was changed, so security updates stay safe to apply, and each plugin hooks in at a defined point so any one can be removed or rolled back on its own." },
        { layers: [
          ["Landing page", "Static page at the domain root with a live call-for-papers notice", "custom"],
          ["Journal theme", "Child of the OJS default theme: header, footer, three-state homepage, article pages", "custom"],
          ["Four plugins", "Publish gate, peer review, anonymity safeguards and withdrawals, mail oversight", "custom"],
          ["OJS 3.5 core", "Submission, review and publishing engine, untouched", "stock"]
        ] },
        { table: { cols: ["Component", "What it does", "Engineering highlights"], rows: [
          ["Brand and design", "Logo-derived brand system (forest green, gold, navy) and an 18-artboard reference design: 13 journal pages and 3 homepage states", "The board supplied their own logo midway. I realigned the palette to it without touching the layout"],
          ["Landing page", "Fast static page with mobile menu, light and dark modes, branded error pages and a live call-for-papers notice", "A small read-only PHP endpoint turns OJS announcements into the notice, which appears and expires on its own"],
          ["Journal theme", "Header, footer, three-state homepage, A4-sheet article pages, editable Editorial Board page", "Restyles archive, issue, article and search pages through CSS alone, compiled with OJS's own LESS parser"],
          ["Publish gate", "Refuses to publish an article with no abstract, fewer than 3 keywords or no licence, and says what's missing", "Extends OJS's own publish validation, so indexing and DOI deposits never receive incomplete metadata"],
          ["Peer review", "Editors and Reviewers admin sections, create-password invitations, one-click Accept or Decline, the journal's 26-question review form, annotated-PDF upload, recommend-only editors", "Signed, expiring, single-use links (HMAC). Reuses OJS's review engine rather than replacing it, and fixes an upstream OJS date bug in reviewer emails"],
          ["Anonymity safeguards", "Required anonymised manuscript and title-page uploads, an automatic scan for author names, and title pages that never reach a reviewer", "Scans Word and PDF metadata, headers, footers, comments and text. The title-page block is enforced in the interface and on the server"],
          ["Withdrawals", "Editor-managed withdrawal: log, approve, optionally return files, then permanent deletion with staged confirmations", "Audit table. Confidential review files are never returned, and policy pages match (NDPA transparency)"],
          ["Mail oversight", "Every email to the editorial mailbox is also copied to the Editor-in-Chief", "Hooks the last step before delivery, so it covers web requests and background jobs, and can't be switched off by design"],
          ["Operations", "SMTP email replacing a crashing sendmail, www-to-apex redirect, session fix for mobile users, 14-day backups", "Backups read settings from the OJS config, so no password is typed or stored. Installers are idempotent with automatic backup and rollback"],
          ["Documentation", "12 policy pages and a 12-chapter operations manual", "The board can run the journal without a developer"]
        ] } }
      ] },
      { id: "decisions", heading: "Key decisions and trade-offs", blocks: [
        { p: "Every decision followed three rules: reuse the standard engine and spend effort on what makes the journal different; keep content in the editors' hands and control with the Editor-in-Chief; make each live change reversible." },
        { table: { cols: ["Decision", "Options weighed", "Chosen, and why"], rows: [
          ["Journal engine", "Custom build, WordPress plugin, OJS", "OJS. The standard for scholarly publishing, with workflow, OAI and Crossref support a custom build would take months to match"],
          ["How to customise it", "Edit or fork core templates; child theme, hooks and plugins", "Child theme and plugins only, overriding as little as possible, so upgrades stay safe and each feature rolls back on its own"],
          ["Where content lives", "Hard-coded in the theme; OJS settings", "OJS settings and menus. Seed scripts load the first draft once, then the editors own it"],
          ["Fees and policy wording", "Hard-code; isolate in a few strings and pages", "Isolated. A mid-project change from a 100% to a 40% waiver became a one-day, five-place edit"],
          ["Call-for-papers notice", "Hand-edit the landing page; drive it from OJS", "Driven from OJS announcements: editors post once, and the notice appears and expires on its own"],
          ["Quality at publication", "Rely on memory; enforce in code", "Publish gate in code, because incomplete metadata makes indexing and DOI deposits fail silently later"],
          ["One-click review acceptance", "Magic-link login; acceptance-only link", "Acceptance only. The board rejected auto-login, so the link records acceptance, then new reviewers create a password"],
          ["Handling editors' powers", "Full decision rights; recommend-only", "Recommend-only, enforced in code. The final decision always rests with the Editor-in-Chief"],
          ["Anonymity enforcement", "Guidance; interface defaults; server enforcement", "All three: required title-page separation, automated name scanning, and title pages stripped server-side even if an editor ticks them"],
          ["Deployment", "Manual edits; git on the server; packaged installers", "Packaged, idempotent installers that back up first, restore on failed validation, and are safe to re-run"]
        ] } }
      ] },
      { id: "testing", heading: "Testing, launch and production debugging", blocks: [
        { p: "With no staging server available, I built one, and every release was proven there before it touched the live site: a full local OJS 3.5 install (PHP 8.3, MariaDB) loaded from the production database, Playwright browser tests in light and dark mode as admin, author and reviewer, and a local SMTP capture to inspect every outgoing email. Every installer was run twice to prove that re-runs change nothing and send no duplicate email." },
        { p: "Each flow was tested from both sides: an editor assigns a reviewer, the email arrives, the reviewer accepts, sets a password and lands on a review with no author names visible; an author's submission is blocked without a title page; a title page stays withheld even when an editor deliberately ticks it." },
        { table: { cols: ["Caught before release", "Root cause", "Fix"], rows: [
          ["Reviewer emails showed dates one day early", "Upstream OJS bug: dates parsed as UTC on a UTC+1 server", "Corrected the dates in outgoing reviewer emails"],
          ["Accept link wrongly said \"expired\"", "Date-string concatenation made the parser return false", "Normalised the date before comparing, then re-ran the full accept flow"],
          ["New reviewers got two emails, one with a generated password", "OJS's welcome email fired before the plugin's invitation", "Suppressed it for the right window only, keeping the editor's \"don't email\" choice"],
          ["Admin never received \"review completed\" notices", "The admin's role wasn't linked to any workflow stage", "The installer grants the stage-linked role and migrates existing assignments"],
          ["A plugin hook couldn't cancel an email", "OJS swallows exceptions thrown inside hooks", "Redesigned around a supported toggle instead of exceptions"]
        ] } },
        { p: "After launch I treated each report from real use as a small incident: reproduce, fix locally, test, release, confirm." },
        { table: { cols: ["Signal from production", "Diagnosis", "Fix"], rows: [
          ["Two authors submitted, but no editor notification arrived", "sendmail crashed for web requests on the host, so submission emails never left", "Switched to authenticated SMTP, added a mail test tool, and verified the full submission flow live"],
          ["The client couldn't find a login button", "The theme hid OJS's user menu", "Added Login and Register links and a signed-in user menu with notification count"],
          ["Phone screens had no usable navigation", "The desktop menu had no mobile version", "CSS-only menu for the journal, JavaScript menu for the landing page, tested at phone width"],
          ["Mobile users kept being logged out", "Session tied to IP address, which changes on mobile networks", "Turned the IP check off in configuration"],
          ["Most self-registered reviewers were the journal's own authors", "Registration's \"willing to review\" box assigns the role automatically", "Flagged to the board with a drafted decision, and warned editors never to assign authors to their own papers"]
        ] } }
      ] },
      { id: "client", heading: "Working with the board", blocks: [
        { p: "The board are senior academics who message by WhatsApp. I worked as their technical partner, not just their builder: I surfaced decisions, wrote to each audience in the register it needed, and kept decisions moving without meetings." },
        { list: [
          ["Decisions in plain language.", "For the first call for papers I asked only the questions that blocked progress, and one reply gave every answer. For peer review I set out each role's duties and the open choices; the board approved recommend-only editors and rejected auto-login, and both shaped the build."],
          ["Feedback turned into releases.", "Editor-uploaded anonymised copies, a Deputy Editor-in-Chief on the board page, removing placeholder accounts and granting roles to existing users each shipped the same day or the next."],
          ["Honest risk reporting.", "I flagged that the 10 December deadline left little review time before publication, set out the external registrations in a recommended order (ISSN, Crossref DOIs, DOAJ, archiving), and flagged papers that needed manual anonymisation."],
          ["Release notes a non-developer can follow.", "Each update came with a README, three terminal commands and a post-install checklist, and installer output reads in plain English (DELETED, SENT, SKIP, FAIL)."],
          ["Independence.", "A 12-chapter operations manual and running set-up notes mean the journal doesn't depend on me."]
        ] }
      ] },
      { id: "outcomes", heading: "Outcomes", blocks: [
        { p: "In about ten weeks, the journal went from a name and a logo to a live, branded platform with double-anonymised peer review, run by its own board." },
        { list: [
          ["Trusted by authors.", "External authors submitted within two weeks of launch, with 7 real submissions by 11 December, all routed to the Editor-in-Chief automatically."],
          ["Faster onboarding.", "10 senior reviewers invited in one scripted run, each with a working create-password link: 10 sent, 0 failed."],
          ["Review integrity by design.", "Author identity is protected at three layers."],
          ["Governance in code.", "Final decisions rest with the Editor-in-Chief, all editorial mail is copied to him, and the withdrawal process matches the published privacy policy."],
          ["Run without a developer.", "The board post announcements, edit policies and manage the board page themselves."],
          ["Safe operations.", "Every production update installed first time with no rollbacks, each with a backup before it."]
        ] },
        { table: { cols: ["Date (2026)", "Release", "Highlights"], rows: [
          ["13 Dec", "Update 5", "Deputy Editor-in-Chief added, 10 reviewers invited, placeholder accounts removed, roles granted to existing users"],
          ["11 Dec", "Update 4", "Editors and Reviewers sections, invitation and acceptance flow, structured review form, anonymity safeguards, recommend-only editors"],
          ["6 Dec", "Update 3", "Editable Editorial Board page with photos"],
          ["5 Dec", "Audit fixes", "www redirect, session fix for mobile users, log and backup hygiene"],
          ["4 Dec", "Updates 1 and 2", "Working email over SMTP, Editor-in-Chief mail copy, editor-managed withdrawals and policy updates"],
          ["Late Nov", "Feedback fixes", "Login and Register links, mobile menus, cache handling, fee waiver change"],
          ["20 Nov", "Launch", "Theme, landing page, publish gate, 12 policy pages, backup tooling, operations manual"]
        ] } }
      ] },
      { id: "lessons", heading: "Lessons and next steps", blocks: [
        { note: "A defect found on a local replica costs minutes. The same defect found by an author costs credibility." },
        { list: [
          ["Notifications are part of the product.", "Email delivery and dashboard visibility deserve tests before launch, not after the first submission."],
          ["Reuse the standard engine.", "Spend the effort on what differs: the experience, the guardrails and the handover."]
        ] },
        { p: "Next: a dedicated outgoing email service with full DNS records, uptime monitoring, the ISSN application and Crossref DOI registration, the next OJS patch release, and a decision on closing reviewer self-registration." }
      ] }
    ],
    skills: ["System architecture", "Framework extension (hooks and plugins)", "PHP and SQL", "LESS, Smarty, responsive CSS", "HMAC-signed auth flows", "Playwright QA", "Release engineering on shared hosting", "SMTP and email delivery", "Privacy-aware design", "AI-agent orchestration", "Technical writing"]
  },

  arena: {
    service: "web",
    title: "Arena by LUMEN CR8VE",
    headline: "An event-operations and live-gaming platform, blank repository to production in 18 days",
    lede: "Arena is the operating platform for LUMEN CR8VE LTD, a Lagos events company that runs corporate team-building days. I took it from a blank repository to a production system in 18 days. It covers four sites, two interchangeable server backends and automated deployment, and the first live client events ran on it while I shipped fixes from the floor.",
    url: "https://arena.getcr8ve.com",
    urlLabel: "Visit arena.getcr8ve.com",
    image: "images/arena.png?v=2",
    facts: [
      ["Client", "LUMEN CR8VE LTD, Lagos (events, games, MC and media)"],
      ["My role", "AI-First Product Engineer: product owner, architect, QA lead, client's technical contact"],
      ["Stack", "React 18, TypeScript, Vite, PHP 8, MariaDB, Postgres (Supabase), Vercel, GitHub Actions, Playwright"],
      ["Timeline", "1 to 18 December 2026"],
      ["Status", "Live, running client events"]
    ],
    stats: [
      ["18", "days from blank repository to production"],
      ["4", "sites built from one codebase"],
      ["280", "end-to-end checks before every release"],
      ["20+", "releases, each verified on every backend"]
    ],
    sections: [
      { id: "problem", heading: "The problem", blocks: [
        { p: "LUMEN CR8VE sells a full event day: a package of services, physical games scored team against team, live phone games, an MC and media. No off-the-shelf tool covered the whole day. Quiz apps don't know about invoices or tug of war, and event-management software doesn't run games or keep a live leaderboard." },
        { list: [
          ["Many hands, strict lines.", "Admins, event staff, client reps, read-only client viewers and anonymous guests each need different rights, and a client must never see another client's data."],
          ["Guests have no accounts.", "Participants join on their phones by code, QR or link, mid-event, often on weak mobile data."],
          ["Scores must be trustworthy.", "Physical-game results decide prizes, so entry, approval and any correction need an audit trail."],
          ["Existing infrastructure.", "The company already paid for shared hosting (PHP and MySQL, no Node), and wanted a path to a modern cloud setup later."],
          ["One person to build and support it,", "with the client changing requirements as they ran real events."]
        ] }
      ] },
      { id: "role", heading: "My role", blocks: [
        { p: "I owned the product end to end and engineered it with AI-accelerated development workflows. The architecture, the trade-offs, the verification and the client relationship were mine." },
        { table: { cols: ["Area", "What I owned"], rows: [
          ["Product", "Turned the founder's requests into requirements, and pushed back when a request conflicted with an earlier decision or the data model"],
          ["System design", "The data model, role and permission rules, the game state machine, the two-backend architecture and the deploy pipeline"],
          ["Engineering", "Full-stack delivery in React and TypeScript, PHP and SQL, and serverless TypeScript, using AI-accelerated workflows I set up and directed"],
          ["Quality", "Wrote acceptance criteria as end-to-end tests, ran every suite on every backend before each release, and reproduced field bugs locally before fixing them"],
          ["Release", "Packaged each change with a full commit message (what, why, checks and results) and a repeatable deploy procedure the client runs"],
          ["Client communication", "Explained each issue's root cause in plain language, offered options where a decision was theirs, and confirmed each fix live"]
        ] } }
      ] },
      { id: "built", heading: "What I built", blocks: [
        { p: "Arena is one codebase that builds into four sites, each shaped for the person using it." },
        { table: { cols: ["Site", "Used by", "What it does"], rows: [
          ["Arena (arena.getcr8ve.com)", "Admins and event staff", "Clients, vendors and a service catalogue; events built from packages, with invoices and PDFs; an order of events with owners and vendor bookings; teams and participants; physical-game scoring with approval and correction; digital-game builder and host console"],
          ["Client portal", "Client reps and viewers", "Their own events only: published invoices, the agenda, grouping participants into teams, preparing digital games, the leaderboard"],
          ["Event page (getcr8ve.com/<code>)", "Guests", "Join by code, QR or link with no account; agenda, scores and rankings; a public leaderboard for a big screen"],
          ["Games site (let.getcr8ve.com)", "Guests and the big screen", "Live quiz (2 to 10 answers per question) and popular-opinion games, with a join QR, host-started countdown, timed rounds, rankings and a winner celebration"]
        ] } },
        { list: [
          ["Bulk import everywhere.", "CSV and Excel templates for clients, vendors, services, participants, the agenda and game questions, read with no external library."],
          ["Event posters.", "An auto-generated 4:5 flyer per event or game, with the join link and a QR code, branded to the event."],
          ["Per-game rules.", "Teams or individuals, rankings on or off, and countdown, answer and ranking times, changeable at any stage, even after a game ends."],
          ["Safety nets.", "A recovery screen instead of a blank page if anything fails, and a full history on every score."]
        ] }
      ] },
      { id: "architecture", heading: "System design and architecture", blocks: [
        { p: "One React and TypeScript codebase builds four sites. All of them talk to one JSON API, which runs on either of two backends that enforce the same rules." },
        { flow: {
          top: ["Arena (staff)", "Client portal", "Event pages", "Games site"],
          middle: "One JSON API, one set of rules",
          bottom: [
            ["PHP 8 + MariaDB", "In production today on the company's shared hosting, deployed by GitHub Actions"],
            ["TypeScript + Postgres", "Serverless on Vercel with Supabase; passes the same test suites"]
          ]
        } },
        { list: [
          ["Data.", "A document-style store for events, clients, scores, games and answers sits alongside relational tables for credentials and sessions, so sign-in data never travels with app data."],
          ["Game engine.", "Each game is a small state machine (draft, live, countdown, question, reveal, ranking, ended). Phases come from server timestamps, and the same phase logic is mirrored in the app and both servers."],
          ["Permissions.", "Event roles are worked out per request (admin, the event's manager, its event team, or its creator) and every write is checked against them on the server."],
          ["Leaderboard.", "Approved physical scores and digital-game points combine per team. Individual games and games with rankings off are kept out of team totals by rule, not by hiding columns."]
        ] }
      ] },
      { id: "decisions", heading: "Key decisions and trade-offs", blocks: [
        { table: { cols: ["Decision", "What I chose", "What it cost, and why it was worth it"], rows: [
          ["Where it runs", "Two interchangeable backends behind one API: PHP + MariaDB for the hosting the client already paid for, TypeScript + Postgres for Vercel and Supabase", "Every permission rule exists twice. I contained that by making the end-to-end suites backend-agnostic and running them on both before every release"],
          ["How it ships", "Vite single-file builds; GitHub Actions copies them to shared hosting", "Larger bundles, in exchange for no Node runtime on the server and a deploy that is a file copy"],
          ["Live games without websockets", "The server is the clock: a game stores timestamps and every client works out the current phase from server time", "Phones poll, so changes take a moment to arrive. It works on plain PHP hosting, and a phone that drops off recovers on its own"],
          ["Who can do what", "Every rule enforced on the server and mirrored in the UI", "More code than UI-only checks, but no client can see another client's data or approve its own scores"],
          ["Trust in scores", "Scores are never deleted. Approval, corrections with a reason, moves and \"set aside\" are written to the score's history", "Staff can't quietly fix a mistake; they correct it on the record. Prizes depend on these numbers"],
          ["Invoice versus agenda", "Services drive the invoice and scoring; the order of events is a separate agenda", "Two lists to keep, but one \"Games\" slot on the agenda no longer has to match eleven scored games"],
          ["Guests", "No accounts: name and phone saved per event and tied to the device", "Lower friction at the door. In return, only admins can delete guest data, and scores stay as anonymous totals"],
          ["Changeable game rules", "Points are always calculated and kept, even when rankings are off", "A little extra work on every answer, so staff can switch rules at any stage without losing results"]
        ] } }
      ] },
      { id: "delivery", heading: "How I delivered", blocks: [
        { p: "I ran an AI-accelerated workflow in which every decision and every verification was mine. Each request went through the same loop, often several times a day during live events." },
        { steps: [
          ["Understand the ask.", "Restate the request against the current model and catch conflicts early. When the founder said scoring and the agenda were \"still mixed\", I traced it to the data model rather than patching the screen."],
          ["Decide the shape.", "Choose where the change lives (UI, shared logic or both servers), what it must never break, and the edge cases: legacy data, other roles, mid-game changes."],
          ["Implement.", "I build the change across the React app and both servers with AI coding agents, to the rules and naming I set."],
          ["Verify.", "Type checks and lint, new end-to-end checks for the change, then every suite on the test build, PHP + MariaDB and Vercel + Postgres. Nothing ships on a partial pass."],
          ["Package and document.", "Only the changed files, with a commit message covering what changed, why, the checks run and their results. GitHub Actions deploys it."],
          ["Close the loop.", "Confirm the fix with the client on the live site, and note what the next event needs."]
        ] },
        { note: "AI tools sped up typing and searching. Judgment, from what to build to whether it was right, stayed with me." }
      ] },
      { id: "testing", heading: "Testing and quality", blocks: [
        { p: "Every release passed 280 end-to-end checks in a real browser against a full local copy of production: MariaDB, Postgres, the PHP server, the Vercel server and all four sites. The tests act like users: they sign in as each role, click through screens, and play games on a phone-sized browser while a second browser plays the big screen." },
        { table: { cols: ["Suite", "What it proves", "Checks", "Runs against"], rows: [
          ["Roles", "Each role sees and does exactly what it should, and the server refuses everything else", "70", "Test build, PHP, Vercel"],
          ["Operations", "The staff journey: clients, services, invoices, agenda, bulk imports, scoring, approval and correction, game setup", "80", "Test build, PHP, Vercel"],
          ["Guest sites", "Joining by code and QR, the live game clock, quiz and popular-opinion rounds, rankings, winner celebrations, the public leaderboard and guest privacy", "130", "PHP, Vercel"]
        ] } },
        { list: [
          ["Every fix comes with a test that fails on the old behaviour,", "including field bugs such as a correction form that only listed the teams entered first."],
          ["One rule, two servers, one suite.", "Because the suites are backend-agnostic, a rule that drifts between the PHP and TypeScript servers fails immediately."],
          ["Recorded results.", "Each commit message lists the pass counts on each backend, so the history shows what was verified."]
        ] }
      ] },
      { id: "feedback", heading: "Feedback from live events", blocks: [
        { p: "Once real events ran on Arena, the founder reported issues straight from the venue, and most were fixed, tested on every backend and deployed the same day. I treated each report as a symptom and fixed the cause rather than the screen." },
        { table: { cols: ["Date", "What the client saw", "Root cause", "What I shipped"], rows: [
          ["18 Dec", "Digital games couldn't be switched to individual, or have rankings turned off, once played", "The setting lived in an edit form that disappears after a game goes live", "Switches on each game card that work at any stage; points always kept, so changes are reversible"],
          ["18 Dec", "Correcting a score showed only the 2 teams entered first, not all 5", "The form rebuilt only the rows that had been saved", "Corrections list every team with saved results filled in, with a test for this exact case"],
          ["18 Dec", "A mystery \"Activity\" column on the leaderboard", "Results recorded before the services and agenda split pointed at agenda items", "Old results named, with \"move to game\" or \"set aside\", both recorded in the score's history"],
          ["18 Dec", "One \"Games\" agenda slot was treated as a scored game", "Scoring read from the agenda instead of the services sold", "Scores come from game services; the agenda is only the programme"],
          ["17 Dec", "A guest joined an event and saw a blank page", "A package with no parts crashed rendering", "Fixed the crash and added a recovery screen so a failure can never show a blank page"],
          ["16 Dec", "Client reps had host powers they shouldn't", "Roles reflected an early assumption about who runs events", "Event staff run events; client reps only group participants into teams"]
        ] } }
      ] },
      { id: "outcomes", heading: "Outcomes", blocks: [
        { p: "In 18 days, LUMEN CR8VE went from no platform to running client events end to end on its own product." },
        { list: [
          ["In production", "on three subdomains of getcr8ve.com, deployed automatically from GitHub to the hosting the company already paid for, with no new infrastructure cost."],
          ["Used at live client events.", "One event had five teams scored across eleven physical games, plus live digital games and a public big-screen leaderboard."],
          ["More than 20 releases in 18 days,", "each verified on every backend. Issues reported from the venue were fixed and deployed the same day."],
          ["About 9,400 lines of application code", "across React, PHP and TypeScript, covered by 280 end-to-end checks."],
          ["A ready path to scale.", "The Vercel and Supabase backend passes the same suites, so moving off shared hosting is a configuration choice, not a rewrite."]
        ] }
      ] },
      { id: "lessons", heading: "Lessons and what's next", blocks: [
        { note: "Most \"bugs\" from the field were two concepts sharing one field. Separating them properly fixed a whole class of issues at once." },
        { list: [
          ["Model the business, not the screen.", "What the client pays for (services) and what happens on the day (the agenda) only looked like one list."],
          ["Make settings reversible.", "Keeping the underlying data, and treating rules like team or individual play as views over it, let staff change their minds mid-event without losing results."],
          ["Never migrate silently.", "When the model changed, older records were surfaced for a person to move or set aside on the record."],
          ["Tests are the contract.", "With two servers implementing one set of rules, the shared suites keep them honest."]
        ] },
        { p: "Next: run the suites in GitHub Actions on every push, push live game updates with server-sent events on Vercel (keeping polling as the shared-hosting fallback), online invoice payment through Paystack, and a post-event report for clients." }
      ] }
    ],
    skills: ["End-to-end delivery", "System design", "Role-based permissions", "Real-time game engine", "React and TypeScript", "PHP and SQL", "Serverless TypeScript", "Playwright QA", "Auditable data design", "CI/CD with GitHub Actions", "Client leadership"]
  },

  relay: {
    service: "ai",
    title: "Relay",
    headline: "Signal-to-resolution infrastructure for civic reports, demo built in four days",
    lede: "Relay was a two-person entry to the Andela × Open Society Foundations \"Information You Can Trust\" Peace Tech Innovation Challenge in September 2026. A citizen reports a threat, dispute or service failure by WhatsApp text or voice note. Relay classifies the report, scores confidence, assigns a named responsible actor who accepts an SLA, and tracks the case until someone other than that actor independently verifies the resolution. The citizen gets a Trust Receipt: proof that their report entered an accountable process. I engineered about 70% of the build with AI-accelerated development workflows. Relay wasn't selected, and this records what we built and what it showed.",
    image: "images/relay.png?v=2",
    facts: [
      ["Challenge", "Andela × Open Society Foundations Peace Tech Innovation Challenge"],
      ["Team", "Two: my team lead (the Andela member, who submitted) and me"],
      ["My role", "Research and product scoping; engineered most internal features and the external integration layer"],
      ["Stack", "Groq (Llama 3.3 70B, Whisper Large V3), WhatsApp Cloud API, Leaflet, OpenStreetMap"],
      ["Timeline", "September 2026"],
      ["Status", "Prototype, not selected"]
    ],
    stats: [
      ["4", "days to build the working demo"],
      ["~70%", "of the build engineered by me"],
      ["8", "case statuses from signal to independent verification"],
      ["3", "demo cases across safety, stability and transparency"]
    ],
    sections: [
      { id: "problem", heading: "The problem", blocks: [
        { p: "African civic tech is strong at capturing a report and putting it on a map. Ushahidi, BudgIT, U-Report, DUBAWA and Namola all do this well. Almost none close the loop: a verified report goes in and then sits, with no institutional actor obliged to act, no proof of what happened next, and no way for the reporter to know whether anything changed." },
        { note: "Every research pass returned the same gap in different words: no end-to-end pipeline from signal to resolution." }
      ] },
      { id: "team", heading: "The team and my part", blocks: [
        { p: "I'm not an Andela member, so the entry went in under my team lead, who is. We researched separately and arrived at Relay together. The repository was later transferred to him." },
        { table: { cols: ["Area", "Who", "What it involved"], rows: [
          ["Research", "Both of us", "I ran independent research passes with Perplexity, Gemini, ChatGPT and Claude; he ran his own. Both pointed to the same gap"],
          ["Build spec", "Me, reviewed by him", "I drafted the build brief; he overhauled it in review and added features"],
          ["Internal features", "Me", "Designed and engineered intake, transcription, classification, confidence scoring, assignment and SLA tracking, the case feed and map, the Trust Receipt and the demo cases"],
          ["External integration", "His design, my engineering", "The API features showing how government agencies and other organisations could plug into Relay. Many of the sharpest ideas in the product came from his part"],
          ["Demo video", "Both of us", "Produced with Jules"]
        ] } },
        { p: "I ran the build as an AI-accelerated workflow. Claude was my thinking partner for product scoping and design, and Google's Jules was the coding agent, working against my build brief and a day-by-day set of GitHub issues. I owned the scope, the system design, the review of every change and the testing of each demo path." }
      ] },
      { id: "concept", heading: "How we chose the concept", blocks: [
        { list: [
          ["A deliberate pause.", "The first idea was TrustLine, a civic fact-checking tool. Rather than commit, we researched first."],
          ["A shortlist, discarded.", "CommuniLink, FarmPeace, SafeVoice and TrustLine were all dropped."],
          ["A layer, not another app.", "Relay sits underneath existing civic tech instead of competing with it, and it spans all three challenge tracks, with Safety, Reporting & Protection as the primary one."],
          ["Within the rules.", "The challenge asked entrants not to use AI to generate the idea. The concept came from human-directed research, and the submission said so."]
        ] }
      ] },
      { id: "product", heading: "The product", blocks: [
        { p: "The core of Relay is its status model. A resolution claimed by the responsible actor isn't accepted on faith: someone else has to confirm it." },
        { pipeline: ["Signal", "Corroborating", "Verified", "Assigned", "Accepted", "In Progress", "Claimed Resolved", "Independently Verified"] },
        { table: { cols: ["Feature", "How it worked in the proof of concept"], rows: [
          ["Intake", "WhatsApp Cloud API test number for text and voice notes, plus a web chat fallback"],
          ["Transcription", "Whisper Large V3, hosted on Groq"],
          ["Classification", "Llama 3.3 70B on Groq: type, severity, urgency and which class of actor owns it"],
          ["Confidence score (0 to 100)", "A weighted heuristic: corroborating reports, geographic consistency, media evidence, absence of contradictions"],
          ["Responsibility assignment", "Named demo actors with a simulated SLA acceptance"],
          ["Case feed and map", "Leaflet and OpenStreetMap, with pins that reflect each case's status"],
          ["Trust Receipt", "Case ID, status, evidence, responsible actor, SLA, time to acknowledgement, action taken, how the resolution was confirmed, and what happens next"],
          ["External integration", "API features showing how agencies and organisations would receive cases and report back"]
        ] } },
        { p: "The demo ran three cases chosen to show the routing working across categories:" },
        { steps: [
          ["Deep path (safety).", "Armed men gathering near Agege market, reported in English and corroborated in Pidgin. Classified high severity and urgency with a 30-minute SLA, it runs all the way to Independently Verified, confirmed by a third community member 20 minutes later."],
          ["Shallow path (stability).", "A stall dispute at Mile 12 market, routed to a volunteer mediator and shown through Accepted."],
          ["Shallow path (transparency).", "A broken borehole at Ijegun primary school, routed to an institutional work order and shown through Assigned."]
        ] }
      ] },
      { id: "decisions", heading: "Key decisions and trade-offs", blocks: [
        { table: { cols: ["Decision", "Trade-off accepted"], rows: [
          ["A resolution layer instead of another reporting app", "Harder to demo, but far more distinctive"],
          ["One deep path, two shallow ones", "Two cases visibly stop early, in exchange for one fully proven end-to-end story"],
          ["A heuristic confidence score, not an ML model", "Shows multi-source verification without claiming a production trust engine"],
          ["Simulated responders and SLAs", "No real agency integration, which couldn't be built honestly in days"],
          ["One AI provider (Groq) for classification and transcription", "Less redundancy, but one dependency and a faster build"],
          ["WhatsApp test number plus a web fallback", "A real channel, with a safety net if WhatsApp setup stalled"],
          ["No accounts or sign-in", "Faster, but nothing production-shaped"],
          ["Crowdfunding, agent networks and full access control left on the roadmap", "Kept the build honest and left time for the video and deck"]
        ] } },
        { note: "The brief carried an explicit \"do not build\" list, repeated at the start of each day. In a few days, scope discipline is a feature." }
      ] },
      { id: "delivery", heading: "How it was built", blocks: [
        { p: "The demo was built in four days, through token expiries along the way, with a fifth day for deployment, the demo video and the pitch deck." },
        { table: { cols: ["Day", "Date", "Focus"], rows: [
          ["1", "16 Sep", "Scaffold, ingestion, text classification"],
          ["2", "17 Sep", "Pidgin, voice, confidence scoring, assignment and SLA"],
          ["3", "18 Sep", "Web interface, map, Trust Receipt, WhatsApp wiring"],
          ["4", "19 Sep", "Deep path through Independently Verified, polish, README"],
          ["5", "20 Sep", "Deploy, demo video, pitch deck, summary"]
        ] } },
        { list: [
          ["One brief, one issue per day.", "I broke the build into a written brief and five day-by-day GitHub issues, so the coding agent always had a clear finish line and I had a clear check to run at the end of each day."],
          ["Runtime AI kept separate from build AI.", "The models inside the product (Llama and Whisper on Groq) were documented separately from the coding agent used in the build, and the submission said which was which."],
          ["Built to the rubric.", "Uniqueness (the resolution-layer idea), scale across regions (a language-agnostic classification prompt, with French, Arabic and Portuguese on the roadmap), visible use of AI coding tools, and presentation (repository, video, deck and summary)."],
          ["Built to the constraints.", "Voice-first intake as a literacy accommodation, low bandwidth, privacy, multilingual access and local relevance."]
        ] }
      ] },
      { id: "reflections", heading: "Outcome and reflections", blocks: [
        { p: "Relay wasn't selected, and there was no judge feedback, so I won't guess at the reasons. It was still a worthwhile build." },
        { list: [
          ["What worked.", "The idea held up across independent research, and the Trust Receipt and the independent-verification step turned an abstract thesis into something a judge could see in one demo."],
          ["A real tension.", "Relay's moat is the response network: institutional relationships and verified case history. A proof of concept can only simulate that, so the most convincing parts of the pitch were the ones that couldn't be built in the time."],
          ["What carries over.", "The status model, the Trust Receipt, and the brief-plus-daily-issues workflow for directing a coding agent all transfer to the next build."]
        ] }
      ] }
    ],
    skills: ["Market research", "Product scoping", "LLM integration", "Speech-to-text", "WhatsApp Cloud API", "Confidence scoring", "Mapping (Leaflet)", "AI-accelerated development", "Rapid prototyping", "Pitching"]
  },

  lydi: {
    service: "web",
    title: "LYDI website and member portal",
    headline: "A website and member portal a volunteer organisation can run without a developer",
    lede: "The Lagos Youth Development Institute (LYDI), an official youth leadership organisation under NYCN Lagos, needed more than a brochure site: a public website plus a member portal for applications, events, notifications, grants and newsletters, run by volunteers rather than developers. I rebuilt it as a custom WordPress plugin and theme on the native block editor. The site is live, applications for the LYLC 2.0 cohort came in through it, and the conference went ahead successfully.",
    image: "images/lydi.png?v=2",
    facts: [
      ["Client", "Lagos Youth Development Institute (LYDI), under NYCN Lagos"],
      ["My role", "Volunteer AI-First Product Engineer: architecture, build, independent review, QA, handover"],
      ["Stack", "WordPress (block editor), PHP, custom plugin and theme, custom database tables, WP-CLI, HTML email"],
      ["Built on", "Local by Flywheel, with AI-accelerated build and review sessions"],
      ["Status", "Live, running LYDI's applications and events"]
    ],
    stats: [
      ["6", "reviewed phases to build the member portal"],
      ["5", "bugs caught by independent review before they shipped"],
      ["0", "page-builder dependencies after replacing Elementor"],
      ["LYLC 2.0", "cohort applications taken through the site"]
    ],
    sections: [
      { id: "challenge", heading: "The challenge", blocks: [
        { p: "LYDI's site had to do real work: take applications, run events, send notifications, manage grants and newsletters, and give members a portal. The people running it are volunteers and admins, not developers." },
        { list: [
          ["Editable without code.", "Admins and volunteers had to update pages, events and settings from the dashboard."],
          ["Built to survive handovers.", "Leadership changes with each cohort, so nothing about the organisation could be hard-coded into pages."],
          ["Reliable forms.", "Applications decide who joins a cohort, so a form that silently fails is not an option."]
        ] }
      ] },
      { id: "role", heading: "My role and how I worked", blocks: [
        { p: "I owned the product from architecture to handover, and engineered it with AI-accelerated development workflows. I set the structure, made the trade-offs, defined what \"done\" meant, and verified every change before it counted." },
        { p: "The workflow had two separate roles that I coordinated. A build session implemented each feature to my specification and delivered it as a zip. A separate review session then verified it: extracting the files, linting all the PHP, tracing high-risk code paths, cross-checking field names between plugin and theme, and confirming the wiring across all four plugin lifecycle paths (load, run, activation and deactivation). The build tool changed over the project, from the agentic coding tool Antigravity in the early phases to Claude later, and the verification loop worked the same way with either." },
        { p: "Whenever a session reached its context limit, I wrote a handoff and exported an updated zip snapshot, so the next session picked up without losing decisions. Where automated browser tooling proved unreliable, I tested in the browser by hand." }
      ] },
      { id: "architecture", heading: "Architecture", blocks: [
        { p: "I split the build into two parts, so logic and presentation can change independently and no third-party page builder sits in between." },
        { layers: [
          ["lydi-native theme", "Clean, block-compatible theme for presentation, with no page-builder dependency", "custom"],
          ["lydi-core plugin", "Content types, forms and a field builder, a page provisioner, portal logic, newsletters, diagnostics and all database tables", "custom"],
          ["WordPress core", "Block editor, users and admin, untouched", "stock"]
        ] },
        { p: "The member portal was built in six phases, each ending with a review checkpoint before the next began:" },
        { pipeline: ["Roles and permissions", "Submission engine", "Notifications", "Grants", "Bulk import", "Front end"] }
      ] },
      { id: "decisions", heading: "Key decisions and trade-offs", blocks: [
        { table: { cols: ["Decision", "What I chose", "What it gained, and what it cost"], rows: [
          ["Page builder", "Dropped Elementor for native block pages, seeded directly into each page by a provisioner", "A whole category of instability disappeared, with no third-party builder to maintain. It cost a rework mid-project and some drag-and-drop freedom for admins"],
          ["New pages", "A provisioner that creates real pages with full layouts, never blank canvases", "Admins start from something finished, at the cost of more engineering up front"],
          ["Form security", "One shared security token (nonce) for every front-end form instead of one per form", "A token mismatch had been breaking Career applications; this removed that whole class of bug"],
          ["Event status", "Worked out from start and end dates, not stored as a field", "Upcoming, ongoing and past can never go stale or contradict the dates"],
          ["Organisation facts", "Cohort number, founders, directors and contact details in one settings screen", "A leadership handover becomes a settings update, not a code change"],
          ["Dynamic content", "Delivered through shortcodes, never raw HTML injected into pages", "Content stays separate from logic and is safe for admins to edit"],
          ["Builder fields", "Every field in every repeater and builder independently editable", "More design work, but it is what makes the system usable by volunteers"]
        ] } }
      ] },
      { id: "verification", heading: "Independent verification", blocks: [
        { p: "The review loop caught real bugs that the build session had missed:" },
        { list: [
          ["A token mismatch on the Career form", "that stopped applications going through."],
          ["A missing backfill", "in one branch of the content-override logic."],
          ["Table creation on activation", "that bypassed the migration safety checks."],
          ["A routing rule", "that blocked multi-segment portal addresses."],
          ["Celebration effects", "firing on the wrong success pages."]
        ] },
        { note: "\"Fixed and verified\" claims repeatedly failed real testing, so \"done\" came to mean live evidence: screenshots, WP-CLI output or a downloaded CSV." },
        { list: [
          ["Check the neighbours.", "Every fix includes a look at the surrounding code, because several bugs turned out to be siblings of the one being fixed."]
        ] }
      ] },
      { id: "experience", heading: "Details people notice", blocks: [
        { p: "Beyond the core, I added touches that make the site feel cared for: a reading-progress bar, back-to-top and WhatsApp share buttons, custom pages for not-found, empty search results and maintenance, confetti when a cohort application succeeds, a tab title that changes when you look away, and a hidden easter egg that shows leadership quotes from a live source with a local fallback." },
        { p: "The same design language carries into email. I built HTML templates modelled on LYDI's branded design system, starting with a partner invitation to the Global Digital Economy Summit (GDES) 2026, so communications match the website." }
      ] },
      { id: "outcome", heading: "Outcome", blocks: [
        { list: [
          ["Live.", "Home, About, Programmes, Apply, Events (hub, upcoming, past and single event pages), Contact and Privacy Policy."],
          ["Used for real.", "Applications for the LYLC 2.0 cohort came in through the website, and the conference went ahead successfully."],
          ["Portal complete.", "All six phases of the member portal were built and reviewed."]
        ] },
        { p: "What remains is content, not code: the media and PR teams are reviewing and editing pages, and the secretariat is adding fellows' profiles, all from the dashboard, which is exactly what the system was built for." }
      ] },
      { id: "lessons", heading: "Lessons", blocks: [
        { note: "Simplifying the architecture did more than patching. Removing Elementor and unifying the form token each eliminated a whole class of bugs." },
        { list: [
          ["Independent review pays for itself.", "Separating building from verifying caught bugs every cycle."],
          ["Design for the handover.", "Keeping organisational facts in settings and content in the editor is what lets volunteers own the site."]
        ] }
      ] }
    ],
    skills: ["WordPress plugin and theme development", "PHP", "Block editor (Gutenberg)", "Custom database tables", "Form security", "System design for handover", "Independent code review", "QA with live evidence", "HTML email", "AI-accelerated development"]
  }

};
