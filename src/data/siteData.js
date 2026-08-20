import {
  BookOpenCheck,
  BriefcaseBusiness,
  FilePenLine,
  Newspaper,
  ScanText,
  SearchCheck,
} from 'lucide-react';

export const services = [
  {
    icon: FilePenLine,
    title: 'Essays, Research Papers & Writing Support',
    description:
      'Planning, drafting guidance, model examples, editing, and feedback built around your brief, source material, audience, and formatting requirements.',
    items: ['Essay and research-paper planning and drafting guidance', 'Thesis and dissertation research, structure, and editing support', 'Case-study and term-paper feedback and revision support'],
  },
  {
    icon: BookOpenCheck,
    title: 'Research, Thesis & Dissertation Support',
    description:
      'Structured research and long-form academic support covering planning, source synthesis, organization, citations, and editorial development.',
    items: ['Thesis and dissertation research, structure, and editing', 'Proposal, report, and literature-review support', 'Research guidance, source synthesis, and referencing'],
  },
  {
    icon: ScanText,
    title: 'Editing, Rewriting & Proofreading',
    description:
      'Academic and professional drafts are tightened, reorganized, rewritten, and polished for stronger flow, grammar, consistency, and readability.',
    items: ['Drafting guidance, editing, and proofreading for academic papers', 'Developmental and line editing', 'Formatting, citations, and final cleanup'],
  },
  {
    icon: SearchCheck,
    title: 'Math, STEM & Online Class Support',
    description:
      'Step-by-step tutoring, explanations, assignment guidance, and technical support for quantitative subjects and online coursework.',
    items: ['Calculus, algebra, math, and statistics tutoring', 'Assignments, discussion posts, and homework guidance', 'ALEKS and online class study support'],
  },
  {
    icon: BookOpenCheck,
    title: 'Exam Preparation & Technical Readiness',
    description:
      'Preparation support for online and proctored exams, including study planning, practice, platform readiness, and troubleshooting before exam day.',
    items: ['TEAS, HESI, GED, and certification exam preparation', 'LockDown Browser, ProctorU, Pearson VUE, and Respondus readiness', 'Practice-question walkthroughs, study planning, and concept review'],
  },
  {
    icon: Newspaper,
    title: 'Articles, Blogs & Web Content',
    description:
      'Useful, readable content shaped for the audience, platform, and purpose instead of generic filler written only to hit a word count.',
    items: ['Blog posts and feature articles', 'Website and landing-page copy', 'SEO-aware content writing'],
  },
  {
    icon: BriefcaseBusiness,
    title: 'Business & Professional Writing',
    description:
      'Professional documents written to communicate clearly, look credible, and make the right impression with clients, employers, or stakeholders.',
    items: ['Reports and proposals', 'Profiles, bios, and personal statements', 'Formal business communication'],
  },
];

export const pricing = [
  {
    label: 'Writing & research',
    price: '$10–$15',
    unit: '/ page',
    note: 'Starting rate',
    description: 'For essay and research-paper guidance, thesis or dissertation research/editing, case studies, literature reviews, reports, and similar writing projects.',
    items: ['Brief review before work starts', 'Original writing or structured editorial support', 'Reasonable revisions within the agreed scope'],
    featured: true,
  },
  {
    label: 'Lab reports & technical papers',
    price: '$15',
    unit: '/ page',
    note: 'Starting rate',
    description: 'For technical reports, lab-report editing, data-analysis writeups, STEM explanations, and similar technical work.',
    items: ['Technical structure and clarity review', 'Data and calculation walkthroughs', 'Citation and formatting support'],
  },
  {
    label: 'Non-technical term support',
    price: '$500',
    unit: '/ term',
    note: 'Starting plan',
    description: 'For recurring tutoring, study planning, writing feedback, and review support across a non-technical term.',
    items: ['Weekly support schedule', 'Study planning and progress check-ins', 'Writing, editing, and feedback sessions'],
  },
  {
    label: 'Technical term support',
    price: '$600',
    unit: '/ term',
    note: 'Starting plan',
    description: 'For recurring STEM tutoring, technical explanations, data support, and structured review throughout a term.',
    items: ['Regular technical tutoring sessions', 'Problem-solving and concept review', 'Lab-report and data-analysis guidance'],
  },
];

export const serviceBenefits = [
  ['14-day revision window', 'Reasonable revisions are available for up to 14 days when the delivery needs to better match the original agreed brief.'],
  ['Direct one-to-one support', 'Communicate directly about requirements, feedback, and next steps without being passed between multiple people.'],
  ['Review sessions', 'Book a focused review session for feedback, concept clarification, or preparation before you submit your own work.'],
  ['15% off a first order', 'New clients receive 15% off their first eligible writing, editing, or tutoring order.'],
  ['Bulk-project discounts', 'Discounted pricing may be available when several related deliverables are scoped and scheduled together.'],
  ['Flexible payment scheduling', 'Larger recurring projects can be split into agreed weekly, biweekly, or monthly milestones.'],
];

export const supportAreas = [
  'Essays & research papers',
  'Thesis & dissertation research/editing',
  'Proposals, reports & literature reviews',
  'Academic drafting guidance & proofreading',
  'Case studies & term papers',
  'Discussion posts & assignment guidance',
  'Online class tutoring',
  'Calculus & algebra',
  'Math & statistics tutoring',
  'Accounting concepts',
  'Biology & science support',
  'Lab-report review',
  'Data analysis',
  'Programming guidance',
  'Citation & formatting support',
];

export const examPrepAreas = [
  'TEAS',
  'HESI A2',
  'HESI Pharmacology',
  'HESI Fundamentals',
  'HESI Pathophysiology',
  'HESI Health Assessment',
  'GED preparation',
  'ALEKS preparation',
  'ExCPT',
  'CCMA',
  'CPhT',
  'CPT',
  'CET',
  'CMAA',
  'CEHRS',
  'CBCS',
  'CPC / CPC-A',
  'LockDown Browser readiness',
  'ProctorU readiness',
  'Pearson VUE readiness',
  'Respondus readiness',
];

export const testimonials = [
  {
    name: 'Shinta',
    major: 'Pre-Nursing Student',
    avatar: '/testimonials/shinta.png',
    rating: 5,
    quote:
      'I am Shinta, from India lives in TEXAS. I took the subscription for a month, and passed the exam at the first time 92% These classes are excellent and helped me very much. Oxford Writes explained the logical reasoning behind the questions every time.',
  },
  {
    name: 'J Brownen',
    major: 'Biology Major',
    avatar: '/testimonials/j-brownen.png',
    rating: 5,
    quote:
      "I took my TEAS on 3/30/23 and I want to say, thanks to Oxford Writes I can proudly say I am in the program. Oxford Writes is the truth and if it wasn't for this program and GOD I don't believe I would have passed. Thanks for simplifying my preparation.",
  },
  {
    name: 'Sarah Clinton',
    major: 'Nursing Student',
    avatar: '/testimonials/sarah-clinton.png',
    rating: 5,
    quote:
      "I thank Oxford Writes and his simplenursing.com team for the amazing job they did putting the content and this program together. If it wasn't for Oxford Writes I dont think I would have passed the TEAS TEST. Thank you very much",
  },
  {
    name: 'Catherine Emmy',
    major: 'Public Health Student',
    avatar: '/testimonials/catherine-emmy.png',
    rating: 5,
    quote:
      'Many thanks to Oxford Writes, the questions on this platform were 90% similar only a few figures changed. I improved my score from 48% to 88% on the second attempt. Very grateful for their resources',
  },
  {
    name: 'Modesta',
    major: 'Nursing Student',
    avatar: '/testimonials/modesta.png',
    rating: 5,
    quote:
      'At Oxford Writes, I found the ultimate support system with comprehensive test banks for my nursing journey.',
  },
  {
    name: 'Maria Kate',
    major: 'Allied Health Student',
    avatar: '/testimonials/maria-kate.png',
    rating: 5,
    quote:
      'Thanks to Oxford Writes, I aced my TEAS 7 test with flying colors! Their comprehensive resources and expert guidance made all the difference.',
  },
];

export const trustPoints = [
  ['Original work', 'Writing is created for the specific brief rather than recycled from generic templates.'],
  ['Confidential handling', 'Project details, files, and communication are kept private.'],
  ['Clear pricing', 'Scope, timing, and price are confirmed before work begins, with no surprise charges.'],
  ['Revision support', 'Reasonable revisions are available when the delivered work needs to better match the original agreed brief.'],
  ['Direct communication', 'You communicate directly with Oxford Writes rather than being passed between multiple people.'],
  ['Deadline-aware delivery', 'Deadlines are confirmed before accepting a project, and urgent work is only taken when the timing is realistic.'],
  ['Flexible support', 'One-off projects and recurring writing, editing, research, or tutoring support can be arranged.'],
  ['Academic integrity', 'Support focuses on tutoring, guidance, writing, and editing—not impersonation, proctor bypass, or taking graded assessments.'],
];

export const processSteps = [
  {
    number: '01',
    title: 'Send the job',
    text: 'Share the brief, instructions, deadline, word count, formatting requirements, and any source material that matters.',
  },
  {
    number: '02',
    title: 'Confirm scope & quote',
    text: 'I review what the job requires, clarify anything important, and confirm the scope, timeline, and price before work begins.',
  },
  {
    number: '03',
    title: 'Write, guide & quality-check',
    text: 'Depending on the service, I write, research, edit, tutor, or review the work and check that the result follows the agreed brief.',
  },
  {
    number: '04',
    title: 'Deliver & refine',
    text: 'You receive the completed deliverable or support session by the agreed deadline, with reasonable refinements where the original brief calls for them.',
  },
];

export const faqs = [
  {
    question: 'What kinds of writing and study support do you offer?',
    answer:
      'I support essay and research-paper planning, thesis and dissertation research/editing, proposals, reports, literature reviews, academic drafting guidance and proofreading, online class tutoring, discussion and assignment guidance, math and STEM tutoring, TEAS/HESI/GED/ALEKS preparation, data-analysis support, lab-report review, programming guidance, and professional writing. Send the requirements and I will confirm whether the project is a good fit.',
  },
  {
    question: 'How much does the service cost?',
    answer:
      'Writing, editing, and research support generally starts from $10–$15 per page depending on workload, complexity, urgency, length, and research requirements. Recurring non-technical term support starts from $500 and technical term support starts from $600. Final pricing is confirmed before work begins.',
  },
  {
    question: 'Do new clients or larger projects receive discounts?',
    answer:
      'New clients receive 15% off their first eligible order. Bulk-project discounts and milestone-based payment scheduling may also be available when the scope is agreed in advance.',
  },
  {
    question: 'How do I send a project?',
    answer:
      'Use the contact page or any “Send a writing job” button. Include the type of work, instructions, approximate length, deadline, and any files or sources I should review. The website opens a prefilled email so you can send everything directly.',
  },
  {
    question: 'Do you accept urgent deadlines?',
    answer:
      'Yes, when the workload and project complexity make the deadline realistic. Send urgent work as early as possible so I can confirm availability before you depend on the turnaround time.',
  },
  {
    question: 'Can you follow a specific brief or formatting style?',
    answer:
      'Yes. I can work from supplied instructions, templates, tone guides, citation styles, source materials, and formatting requirements. The clearer the brief, the more precisely the final work can match it.',
  },
  {
    question: 'Do you offer revisions?',
    answer:
      'Yes. Reasonable revisions are available for up to 14 days when the delivered work needs to better match the original agreed brief. A major change in topic, scope, length, or instructions may require a new quote.',
  },
  {
    question: 'Can you take tests, exams, or graded quizzes for me?',
    answer:
      'No. I can help you prepare through tutoring, concept explanations, practice, study planning, editing, and feedback, but I do not impersonate students, bypass proctoring, access student accounts, or take graded assessments on their behalf.',
  },
  {
    question: 'Is my project kept private?',
    answer:
      'Yes. Project details and files are treated as confidential and used only to understand and provide the agreed service.',
  },
];

export const strengths = [
  'Brief-driven work',
  'Original, human writing',
  'Deadline-focused delivery',
  'Direct communication',
];
