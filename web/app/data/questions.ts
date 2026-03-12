export type QuestionType = 'multiple-choice' | 'open-ended'

export interface MCOption {
  label: string
  text: string
}

export interface Question {
  id: string
  categoryKey: string
  points: number
  type: QuestionType
  prompt?: string
  challenge: string
  options?: MCOption[]
  correctOptionIndex?: number
  answerExplanation?: string
  suggestedAnswer?: string
}

export interface Category {
  key: string
  name: string
  icon: string
  questions: Question[]
}

export const categories: Category[] = [
  {
    key: 'glow-or-grow',
    name: 'Glow or Grow?',
    icon: 'sun',
    questions: [
      {
        id: 'gog-100',
        categoryKey: 'glow-or-grow',
        points: 100,
        type: 'multiple-choice',
        prompt: '"Your bullet points start with strong action verbs like Developed and Designed."',
        challenge: 'Is this feedback a Glow or a Grow?',
        options: [
          { label: 'A', text: 'Glow. It names a specific strength the person demonstrated.' },
          { label: 'B', text: 'Grow. It tells the person what to do differently.' },
          { label: 'C', text: 'Glow. It mentions technical terms.' },
          { label: 'D', text: 'Neither. It does not mention impact.' },
        ],
        correctOptionIndex: 0,
        answerExplanation:
          'A Glow identifies something specific and praiseworthy. This feedback names a concrete technique (starting bullets with action verbs) and calls out real examples. It is not a suggestion to change anything.',
      },
      {
        id: 'gog-200',
        categoryKey: 'glow-or-grow',
        points: 200,
        type: 'multiple-choice',
        prompt: 'Projects\nWeather App -- Built a weather app\nPortfolio Site -- Made a website',
        challenge: 'Which of these is a valid Glow for this section?',
        options: [
          { label: 'A', text: 'Great work including your projects.' },
          { label: 'B', text: 'Both project names are clear and easy to identify at a glance.' },
          { label: 'C', text: 'You listed two projects, which shows good effort.' },
          { label: 'D', text: 'The short descriptions keep things concise.' },
        ],
        correctOptionIndex: 1,
        answerExplanation:
          'B is specific. It names what works (clear project names, easy to skim). A and C are vague praise that could apply to anything. D reframes a weakness as a strength.',
      },
      {
        id: 'gog-300',
        categoryKey: 'glow-or-grow',
        points: 300,
        type: 'open-ended',
        prompt:
          'Developed a REST API using Node.js and Express that reduced average server response time by 40% and supported 500+ concurrent users.',
        challenge:
          'This bullet is strong. Write a Glow for it. It must be specific and professional, as if you were giving real peer feedback.',
        suggestedAnswer:
          'Your bullet follows best practices. It opens with a precise action verb, names the exact technologies used, and backs up the impact with two concrete metrics: a 40% drop in response time and support for 500+ concurrent users. A recruiter can immediately confirm both skill and result.',
      },
      {
        id: 'gog-400',
        categoryKey: 'glow-or-grow',
        points: 400,
        type: 'open-ended',
        prompt:
          'Experience\nSoftware Intern, Tech Company (Summer 2024)\n- Worked on backend\n- Helped with frontend\n- Did some testing',
        challenge:
          'Write 1 Glow and 2 Grows for this section. Each Grow must include how to fix it, not just what is wrong.',
        suggestedAnswer:
          'Glow: The section is correctly formatted with a role title, company name, and date.\n\nGrow 1: "Worked on backend" names no technology or task. Fix: replace with the specific thing you built (example: "Developed REST endpoints using Python and Flask").\n\nGrow 2: "Helped with frontend" hides your contribution. Fix: name your specific role (example: "Built 3 responsive UI components in React based on Figma designs").',
      },
    ],
  },
  {
    key: 'bullet-surgery',
    name: 'Bullet Surgery',
    icon: 'scissors',
    questions: [
      {
        id: 'bs-100',
        categoryKey: 'bullet-surgery',
        points: 100,
        type: 'multiple-choice',
        prompt: 'Made a login page using HTML and CSS.',
        challenge: 'Which rewrite is the strongest?',
        options: [
          { label: 'A', text: 'Created a login page using HTML and CSS.' },
          { label: 'B', text: 'Developed a login page.' },
          { label: 'C', text: 'Built a responsive login page with HTML and CSS for a student-facing portal.' },
          { label: 'D', text: 'Designed and made a login page with HTML and CSS.' },
        ],
        correctOptionIndex: 2,
        answerExplanation:
          'C follows the formula: strong verb (Built) + technology (HTML, CSS) + context that implies impact (student-facing portal). A only swaps the verb. B removes the technology. D adds a second weak verb.',
      },
      {
        id: 'bs-200',
        categoryKey: 'bullet-surgery',
        points: 200,
        type: 'multiple-choice',
        prompt: 'Helped build a mobile app for a client.',
        challenge: 'What is the main problem with this bullet?',
        options: [
          { label: 'A', text: 'It does not mention the programming language.' },
          { label: 'B', text: '"Helped" makes the contribution sound minor and undefined.' },
          { label: 'C', text: '"Mobile app" is too broad a project description.' },
          { label: 'D', text: 'It should mention the client by name.' },
        ],
        correctOptionIndex: 1,
        answerExplanation:
          '"Helped" is the most damaging problem. It signals to a recruiter that you were a bystander, not a contributor. Missing language and project details are secondary, but the verb is what kills this bullet first.',
      },
      {
        id: 'bs-300',
        categoryKey: 'bullet-surgery',
        points: 300,
        type: 'open-ended',
        prompt: 'Did backend development.',
        challenge:
          'This bullet tells a recruiter nothing. Rebuild it from scratch using a backend technology of your choice. Your rewrite must show what the backend did and why it mattered.',
        suggestedAnswer:
          'Built a RESTful API with Node.js and Express that handled user authentication and returned data to a React frontend, reducing average page load time by 30%.\n\n(Any rewrite earns points if it has: a strong action verb, a specific technology, and what the backend actually did.)',
      },
      {
        id: 'bs-400',
        categoryKey: 'bullet-surgery',
        points: 400,
        type: 'open-ended',
        prompt: 'Worked on a project with a team.',
        challenge:
          'This bullet has three problems: weak verb, no technology, and no individual contribution visible. Rewrite it so all three are fixed. Bonus: include team size.',
        suggestedAnswer:
          'Collaborated with a 4-person team to build a full-stack task manager using React and Node.js, owning the user authentication flow and database schema design.\n\n(Award full points if the rewrite fixes all three problems. Award partial for fixing two out of three.)',
      },
    ],
  },
  {
    key: 'resume-detective',
    name: 'Resume Detective',
    icon: 'search',
    questions: [
      {
        id: 'rd-100',
        categoryKey: 'resume-detective',
        points: 100,
        type: 'multiple-choice',
        prompt: 'Skills\nPython, Java, coding, computers, technology',
        challenge: 'How many distinct problems does this skills section have?',
        options: [
          { label: 'A', text: 'One. The terms are vague.' },
          { label: 'B', text: 'Two. Vague terms and no skill categories.' },
          { label: 'C', text: 'At least three. Vague terms, no categories, and missing specific tools.' },
          { label: 'D', text: 'None. Listing languages and general skills is standard.' },
        ],
        correctOptionIndex: 2,
        answerExplanation:
          'At least three problems: (1) "coding," "computers," and "technology" are meaningless on a technical resume. (2) No categories like Languages or Frameworks. (3) Missing actual tools a recruiter would search for (React, Spring, PostgreSQL, etc.).',
      },
      {
        id: 'rd-200',
        categoryKey: 'resume-detective',
        points: 200,
        type: 'multiple-choice',
        prompt: 'Experience\nIntern at Some Company (2024)\n- Did things\n- Worked with the team on stuff\n- Helped complete a project',
        challenge: 'Which of these is a real problem with this experience section?',
        options: [
          { label: 'A', text: 'There are too many bullet points.' },
          { label: 'B', text: 'The bullets use no action verbs and give no specifics.' },
          { label: 'C', text: 'Internship experience should not appear on a student resume.' },
          { label: 'D', text: 'The date should include the month, not just the year.' },
        ],
        correctOptionIndex: 1,
        answerExplanation:
          '"Did things," "stuff," and "Helped complete" give a recruiter zero information about role, technology, or impact. A is wrong: three bullets is fine. C is wrong: internships absolutely belong on a student resume. D is a minor formatting note, not a real problem.',
      },
      {
        id: 'rd-300',
        categoryKey: 'resume-detective',
        points: 300,
        type: 'open-ended',
        prompt:
          'Projects\n\nMy App -- I built an app that people can use to do things on their phone.\nTechnologies: stuff\n\nSchool Project -- Finished a group assignment.',
        challenge: 'This Projects section has at least 5 problems. Find them all.',
        suggestedAnswer:
          '1. "I built" uses first person (resumes use implied third person).\n2. "things on their phone" describes nothing.\n3. "Technologies: stuff" lists no actual technologies.\n4. "Finished a group assignment" tells a recruiter nothing about the project or your role.\n5. Neither project uses action verbs.\n6. No problem or purpose is mentioned for either project.\n7. "My App" is not a descriptive project name.\n\n(Award full points for 5+ valid problems. Partial for 3-4.)',
      },
      {
        id: 'rd-400',
        categoryKey: 'resume-detective',
        points: 400,
        type: 'open-ended',
        prompt:
          'Software Engineer, StartupXYZ (2023-Present)\n- Spearheaded the development of a microservices architecture that leveraged cutting-edge cloud-native technologies to enable scalable, fault-tolerant distributed systems with high availability and low latency.\n- Collaborated cross-functionally with diverse stakeholders to ideate and implement synergistic solutions that drove measurable business outcomes.\n- Utilized agile methodologies to facilitate iterative development cycles.',
        challenge:
          'This looks impressive but has serious problems. Identify what is wrong with how these bullets are written. (Hint: it is not that they are too short.)',
        suggestedAnswer:
          '1. Pure buzzwords with no specifics: "cutting-edge cloud-native technologies" names zero actual technologies.\n2. No metrics anywhere: "measurable business outcomes" measures nothing.\n3. "Ideate" and "synergistic" are jargon, not actions.\n4. "Utilized agile methodologies" is filler. Every tech team uses agile. This tells a recruiter nothing.\n5. The bullets describe process and style, not concrete outcomes.\n6. A recruiter cannot verify any skill from these bullets.',
      },
    ],
  },
  {
    key: 'recruiters-eye',
    name: "Recruiter's Eye",
    icon: 'eye',
    questions: [
      {
        id: 're-100',
        categoryKey: 'recruiters-eye',
        points: 100,
        type: 'multiple-choice',
        challenge: 'A recruiter opens your resume. They have 10 seconds. What do they typically look at first?',
        options: [
          { label: 'A', text: 'GPA, graduation date, and references.' },
          { label: 'B', text: 'Name and contact info, most recent experience, and skills.' },
          { label: 'C', text: 'Cover letter, personal statement, and awards.' },
          { label: 'D', text: 'Education history and extracurriculars.' },
        ],
        correctOptionIndex: 1,
        answerExplanation:
          'Recruiters do a top-to-bottom scan looking for the most scannable signals: who you are (name/contact), what you have done recently (experience), and whether you match the job (skills). GPA and cover letters are checked later, if at all.',
      },
      {
        id: 're-200',
        categoryKey: 'recruiters-eye',
        points: 200,
        type: 'multiple-choice',
        prompt:
          'Job posting requires: React, Node.js, REST APIs, AWS.\n\nCandidate Skills section: Python, Java, HTML, JavaScript, databases',
        challenge: 'What will an ATS system most likely do with this application?',
        options: [
          { label: 'A', text: 'Flag it as a strong match because JavaScript is related to React.' },
          { label: 'B', text: 'Score it low or reject it because the required keywords are absent.' },
          { label: 'C', text: 'Approve it because the candidate has general programming experience.' },
          { label: 'D', text: 'Pass it for manual review because the skills overlap.' },
        ],
        correctOptionIndex: 1,
        answerExplanation:
          'ATS systems match keywords exactly. "JavaScript" does not match "React." Missing specific terms means the resume is likely filtered before any human sees it. Conceptual overlap does not register in automated screening.',
      },
      {
        id: 're-300',
        categoryKey: 'recruiters-eye',
        points: 300,
        type: 'open-ended',
        prompt:
          'PROJECTS\n\nBudget Tracker -- A web application\n- Built the frontend\n- Added login functionality\n- Connected to a database\n\nRecipe App -- A mobile application\n- Designed the UI\n- Implemented search features\n- Tested the app',
        challenge:
          'Read the section above, then answer from memory:\n1. What technologies did this person use?\n2. What impact did their work have?\n3. Would this pass a recruiter\'s 10-second scan? Why or why not?',
        suggestedAnswer:
          '1. Technologies used: none listed anywhere.\n2. Impact: zero. No metrics, no users, no problem solved, no outcome stated.\n3. Would NOT pass the scan. A recruiter cannot confirm technical skills from this section. Nothing stands out as scannable evidence of ability. The projects look like course assignments, not real work.',
      },
      {
        id: 're-400',
        categoryKey: 'recruiters-eye',
        points: 400,
        type: 'open-ended',
        prompt:
          'I am a motivated Computer Science student looking for opportunities to grow and contribute to a team where I can apply my skills and learn from experienced professionals.',
        challenge:
          '1. What is wrong with this summary from a recruiter\'s perspective?\n2. Rewrite it in 2-3 sentences that would actually pass a 10-second scan. Include: what the student does, their key technologies, and the type of role they are targeting.',
        suggestedAnswer:
          "What's wrong: first person, zero specifics, no technologies mentioned, could describe a student in any field. \"Motivated\" and \"looking to grow\" are things every candidate says.\n\nRewrite: Computer Science junior specializing in full-stack web development with experience in React, Node.js, and PostgreSQL. Seeking a software engineering internship where I can ship production features and grow within a technical team.",
      },
    ],
  },
]
