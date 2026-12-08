import type { ReactNode } from 'react'

export const LINKS = {
  email: 'shtshikhar12@gmail.com',
  github: 'https://github.com/ShikharSth',
  linkedin: 'https://www.linkedin.com/in/shikhar1-shrestha/',
  instagram: 'https://www.instagram.com/shikhar_sth/',
  resume: '/assets/resume_shikhar_new.pdf',
}

/** Web3Forms public access key (same one the previous portfolio used). */
export const WEB3FORMS_KEY = '360cb86b-7e76-4db2-9f86-ebc1a1731094'

export const NAV = [
  { label: 'About', href: '#about', n: '01' },
  { label: 'Work', href: '#work', n: '02' },
  { label: 'Stack', href: '#stack', n: '03' },
  { label: 'Path', href: '#path', n: '04' },
]

export const ROLES = ['APIs that hold up.', 'databases that scale.', 'LLM tools that ship.', 'full-stack web apps.']

/** About statement; `em` parts render in Fraunces italic. */
export const STATEMENT: { t: string; em?: boolean }[] = [
  { t: "I'm Shikhar, a developer from Nepal who likes the" },
  { t: 'quiet half', em: true },
  { t: "of the web: the APIs, the databases and the logic that makes a button actually do something. Lately I've been teaching that logic to talk, with LLM tools, semantic search and" },
  { t: 'agents that get real work done.', em: true },
]

export const FACTS = [
  { k: 'Currently', v: 'Jr. Backend Developer', s: 'at Vrit Technologies' },
  { k: 'Speaks fluently', v: 'Python, Django, FastAPI', s: 'and enough React to finish the job' },
  { k: 'Studied', v: 'Bachelor of Information Management', s: 'Tribhuvan University' },
]

export type Project = {
  title: string
  sub: string
  badge: string
  desc: string
  tags: string[]
  url: string
  path: string
  term: ReactNode
}

const C = ({ children }: { children: ReactNode }) => <span className="term-c">{children}</span>
const G = ({ children }: { children: ReactNode }) => <span className="term-g">{children}</span>
const O = ({ children }: { children: ReactNode }) => <span className="term-o">{children}</span>

export const PROJECTS: Project[] = [
  {
    title: 'Prompt to Storefront',
    sub: 'a shop, from one sentence',
    badge: 'LLM · Python',
    desc: 'A UI configuration system for an e-commerce storefront. An LLM turns plain language into layout, with semantic search and a chatbot assistant built in.',
    tags: ['LLMs', 'Semantic search', 'Chatbot'],
    url: 'https://github.com/ShikharSth/prompt-to-storefront-ai',
    path: '~/prompt-to-storefront-ai',
    term: (
      <>
        <C># clone and run it yourself</C>{'\n'}
        <G>$</G> git clone github.com/ShikharSth/<G>prompt-to-storefront-ai</G>{'\n'}
        <G>$</G> cd prompt-to-storefront-ai{'\n\n'}
        <C># describe the store you want</C>{'\n'}
        <O>›</O> <G>"a calm shop for handmade ceramics"</G>{'\n'}
        <C>{'  → layout, search and assistant configured'}</C>
      </>
    ),
  },
  {
    title: 'AI Agent To-Do',
    sub: 'a list that listens',
    badge: 'Agents · Full stack',
    desc: 'A simple full-stack task manager with an AI agent in the loop, so managing your day can be a conversation instead of a form.',
    tags: ['Python', 'AI agent', 'Full stack'],
    url: 'https://github.com/ShikharSth/ai-agent-todo',
    path: '~/ai-agent-todo',
    term: (
      <>
        <G>$</G> git clone github.com/ShikharSth/<G>ai-agent-todo</G>{'\n\n'}
        <O>›</O> <G>"move the API docs to tomorrow,</G>{'\n'}
        <G>{'   and remind me about the deploy"'}</G>{'\n'}
        <C>{'  ✓ 1 task rescheduled'}</C>{'\n'}
        <C>{'  ✓ 1 reminder added'}</C>
      </>
    ),
  },
  {
    title: 'Chatbot Project',
    sub: 'front to back',
    badge: 'React · REST',
    desc: 'An AI chatbot with a React interface on top and a Python REST API underneath, wired together end to end.',
    tags: ['React', 'REST API', 'Python'],
    url: 'https://github.com/ShikharSth/chatbot-project',
    path: '~/chatbot-project',
    term: (
      <>
        <G>POST</G> /api/chat{'\n'}
        {'{\n  '}<G>"message"</G>: "what can you help me with?"{'\n}\n\n'}
        <O>200</O> <C>OK</C>{'\n'}
        {'{ '}<G>"reply"</G>{': "…" }'}
      </>
    ),
  },
  {
    title: 'Basic Python Projects',
    sub: 'where it started',
    badge: 'Python',
    desc: 'A collection of beginner-friendly Python projects for practising the core ideas: user input, conditionals, error handling and basic operations.',
    tags: ['Python', 'Fundamentals'],
    url: 'https://github.com/ShikharSth/Basic-Python-Projects',
    path: '~/Basic-Python-Projects',
    term: (
      <>
        <G>try</G>:{'\n'}
        {'    n = int(input('}<G>"enter a number: "</G>{'))\n'}
        <G>except</G> ValueError:{'\n'}
        {'    print('}<G>"that's not a number"</G>{')\n\n'}
        <C># every backend starts somewhere</C>
      </>
    ),
  },
]

export const ROW_A = [
  { t: 'Python' }, { t: 'Django', f: true }, { t: 'and', e: true }, { t: 'FastAPI' }, { t: 'PostgreSQL', f: true },
  { t: 'REST' }, { t: '&', e: true }, { t: 'MySQL', f: true }, { t: 'PHP' },
]
export const ROW_B = [
  { t: 'React', f: true }, { t: 'Next.js' }, { t: 'on', e: true }, { t: 'Vite', f: true }, { t: 'JavaScript' },
  { t: 'AWS', f: true }, { t: 'to', e: true }, { t: 'Azure' }, { t: 'Vercel', f: true },
]

export const TOOLBOX = [
  { group: 'Backend', mark: 'A', title: 'Logic & APIs', items: ['Python', 'Django', 'FastAPI', 'RESTful APIs', 'PHP'] },
  { group: 'Frontend', mark: 'B', title: 'Interfaces', items: ['React & Vite', 'Next.js', 'JavaScript', 'HTML & CSS'] },
  { group: 'Data', mark: 'C', title: 'Storage', items: ['PostgreSQL', 'MySQL', 'Schema design', 'Selenium automation'] },
  { group: 'Ship', mark: 'D', title: 'Hosting', items: ['AWS', 'Azure', 'Vercel', 'Netlify', 'GitHub'] },
]

export const TIMELINE = [
  {
    group: 'Experience',
    items: [
      {
        when: 'Jun 2026 — Present',
        title: 'Jr. Backend Developer',
        where: [{ t: 'Vrit Technologies Pvt. Ltd.', href: 'https://www.vrittechnologies.com' }],
        desc: 'Building backend features and REST APIs with Django and DRF for production apps: databases, auth and permissions, and the business logic in between. Shipped through Git, Docker and CI/CD, side by side with the frontend team.',
      },
      {
        when: 'Jan 2025 — Mar 2026',
        title: 'Backend / Full-Stack Developer',
        where: [{ t: 'Goodwish Engineering Pvt. Ltd.', href: 'https://goodwish.com.np' }],
        desc: 'Built and maintained web applications end to end: designed databases, shipped RESTful APIs and worked with the frontend team on integration, with a steady focus on clean code and performance.',
      },
      {
        when: 'Oct 2024 — Dec 2024',
        title: 'Django Backend Intern',
        where: [{ t: 'Goodwish Engineering Pvt. Ltd.', href: 'https://goodwish.com.np' }],
        desc: "First real production code: backend systems, APIs and databases on live projects, plus the habits that come with a team, like debugging properly and reviewing each other's work.",
      },
    ],
  },
  {
    group: 'Education',
    items: [
      {
        when: '2020 — 2024',
        title: 'Bachelor of Information Management',
        where: [{ t: 'Orchid International College', href: 'https://www.oic.edu.np' }, { t: 'Tribhuvan University' }],
        desc: 'Software development, database systems and web technologies, with the problem-solving and analysis to go with them.',
      },
      {
        when: '2018 — 2020',
        title: '+2 Computer Science (Management)',
        where: [{ t: 'Modern College of Management', href: 'https://modern.edu.np' }],
        desc: 'Programming, computer fundamentals and business studies. The part where tech stopped being a subject and became the plan.',
      },
    ],
  },
]

// Extra details for the visual beside the timeline (keyed by timeline title).
// `stack` = what each stage added to the toolbox — edit freely, it's my best reading of the résumé.
const PATH_EXTRAS: Record<string, { year: number; short: string; camp: string; hash: string; commit: string; stack: string[] }> = {
  '+2 Computer Science (Management)': { year: 2018, short: 'Modern College', camp: 'Base camp', hash: '7f20e13', commit: 'init: +2 computer science', stack: ['HTML', 'CSS', 'Web design'] },
  'Bachelor of Information Management': { year: 2020, short: 'Orchid College', camp: 'Camp I', hash: 'a0d4b61', commit: 'feat: BIM @ Orchid International', stack: ['Java', 'PHP', 'MySQL', 'Python', 'Django'] },
  'Django Backend Intern': { year: 2024, short: 'Goodwish', camp: 'Camp II', hash: '3e7f9c2', commit: 'feat: first prod code, Django intern', stack: ['REST APIs', 'Git', 'RBAC'] },
  'Backend / Full-Stack Developer': { year: 2025, short: 'Goodwish', camp: 'Camp III', hash: '51b2d08', commit: 'feat: full-stack dev @ Goodwish', stack: ['React', 'Tailwind', 'FastAPI', 'S3 / R2'] },
  'Jr. Backend Developer': { year: 2026, short: 'Vrit', camp: 'Camp IV', hash: '9c1e4a7', commit: 'feat: join Vrit Technologies', stack: ['DRF', 'Docker', 'CI/CD'] },
}

/** The timeline as stages, oldest first. */
export const STAGES = TIMELINE.flatMap((g) => g.items)
  .reverse()
  .map((it) => ({ when: it.when, title: it.title, org: it.where[0].t, ...PATH_EXTRAS[it.title] }))

export type Stage = (typeof STAGES)[number]

export const VIDEOS = {
  particleWave: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260702_135039_b04d00db-6ee2-4e2a-a7f5-b2dfd3d24fd2.mp4',
  eclipseRing: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261021_005636_b3cfb8b5-d8a7-4627-b543-4194e24ab5b7.mp4',
}

// photo credits for the photo backgrounds — CC BY-SA requires credit; the edited versions in public/assets
// are shared under the same licence
export const PHOTO_CREDITS: Partial<Record<string, { title: string; author: string; url: string; license: string; licenseUrl: string }>> = {
  mountains: {
    title: 'Machhapuchhre',
    author: 'Bijay Chaurasia',
    url: 'https://commons.wikimedia.org/wiki/File:Machhapuchhre_or_Fishtail_Mountain_6,993_m_(22,943_ft)-_IMG_5246.jpg',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  },
  city: {
    title: 'View of Kathmandu from Singletree',
    author: 'Sarojnepal786',
    url: 'https://commons.wikimedia.org/wiki/File:View_of_Kathmandu_from_Singletree.jpg',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  },
}
