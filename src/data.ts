// All your text lives here. Edit this file to update the website.
export const profile = {
  name: 'Deepika E',
  firstName: 'Deepika',
  email: 'deepika202514@gmail.com',
  linkedin: 'https://www.linkedin.com/in/deepika-e-340370382',
  github: 'https://github.com/deepika1410-coder',
  roles: ['Computer Science student', 'AI and ML explorer', 'Cybersecurity aspirant', 'Developer'],
  intro: 'I build AI prototypes and practical projects, and I am working towards a career in AI and cybersecurity.',
}

export const about = [
  'I am a second-year B.E. Computer Science and Engineering student at Sri Ramakrishna Institute of Technology, Coimbatore, expecting to graduate in 2029.',
  'My interests are artificial intelligence, machine learning, cybersecurity, software development and FinTech. I also explore ethical hacking and cyber forensics.',
  'I like solving real problems through hackathons, datathons and steady self-learning.',
]

export const skills = [
  { group: 'Languages', items: ['Python', 'C', 'C++', 'SQL'] },
  { group: 'Core areas', items: ['Artificial Intelligence', 'Machine Learning', 'Cybersecurity', 'DBMS', 'Data Structures and Algorithms', 'OOP'] },
  { group: 'Tools and platforms', items: ['Zoho Catalyst', 'Git and GitHub', 'Arduino IDE', 'Microsoft Office'] },
  { group: 'How I work', items: ['Problem solving', 'Teamwork', 'Communication', 'Quick learner', 'Leadership'] },
]

// Add link: 'https://github.com/...' to a project to show a "View code" button.
export const projects: { title: string; text: string; tags: string[]; link?: string }[] = [
  {
    title: 'AI Datathon Prototype',
    text: 'An AI-powered solution built in Python for a datathon and deployed as a working prototype on Zoho Catalyst.',
    tags: ['Python', 'Zoho Catalyst', 'AI'],
  },
  {
    title: 'Containerised College Portal',
    text: 'A college portal application containerised using DevOps principles, with a clean, maintainable codebase and simpler deployment.',
    tags: ['DevOps', 'Containers', 'Clean coding'],
  },
  {
    title: 'Arduino Smart Doorbell',
    text: 'A doorbell with a PIR sensor, buzzer, LED and push button that detects motion and alerts you to visitors.',
    tags: ['Arduino', 'Embedded systems', 'C++'],
  },
  {
    title: 'MediGrid AI',
    text: 'An intelligent healthcare inventory and redistribution network.',
    tags: ['AI', 'Healthcare'],
  },
  {
    title: 'Self-Diagnosing Edge Device',
    text: 'An IoT-based prototype that monitors the condition of a motor pump.',
    tags: ['IoT', 'Edge device', 'Condition monitoring'],
  },
  {
    title: 'Smart Warehouse Automation',
    text: 'A Smart India Hackathon (SIH) project on warehouse robotics with an adaptive gripper.',
    tags: ['Robotics', 'Automation', 'SIH'],
  },
]

export const experience = {
  title: 'Web Technologies training',
  place: 'AJ Tech Research Labs, Coimbatore',
  dates: '19 November to 5 December 2026',
}

export const certificates = [
  { title: 'DevOps, Agile and Design Thinking', issuer: 'IBM Career Education Program', date: '4 October 2026', link: 'https://courses.ibmcep.cognitiveclass.ai/certificates/1db75ba1621948ff8497534f07162167' },
  { title: 'Clean Coding', issuer: 'IBM Career Education Program', date: '22 September 2026', link: 'https://courses.ibmcep.cognitiveclass.ai/certificates/5895134f7c36445982bb68b4c83f9b63' },
]
