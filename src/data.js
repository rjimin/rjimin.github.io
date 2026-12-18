export const profile = {
  github: 'https://github.com/rjimin',
  linkedin: 'https://www.linkedin.com/in/jimin-ryu/',
  email: 'jiminaryu@gmail.com',
  cv: '/Jimin_Ryu_CV.pdf',
};

export const sections = ['About', 'Research', 'Experience', 'Projects', 'Contact'];

export const roles = [
  {
    company: 'Ericsson',
    title: 'Software Developer',
    dates: 'Sep 2026 – Present',
    text: 'I develop C++ baseband software for cloud radio access networks. I fixed intermittent failures in a shared test framework and compared how well AI agents caught issues in code reviews.',
  },
  {
    company: 'Dassault Systèmes',
    title: 'Software Engineer',
    dates: 'Jun 2025 – Sep 2026',
    text: 'I built scheduling tools for a construction digital twin in C++, React and TypeScript. I also prototyped a Python assistant that checked crew assignments, flagged conflicts and suggested alternative schedules.',
  },
  {
    company: 'Hanyang University',
    title: 'Research Assistant',
    dates: 'Jul 2024 – Sep 2024',
    text: 'At the Multimodal Intelligence and Interaction Lab, I built a virtual walking environment in Unity, helped run two experiments and analysed how participants experienced motion in virtual reality.',
  },
];

export const outreach = {
  company: 'Royal Academy of Engineering',
  title: 'Project Co-Creator · Ca-Pow!',
  dates: 'Oct 2023 – Mar 2024',
  text: 'I co-designed workshops for students facing barriers to higher education and trained mentors to support students from underrepresented backgrounds.',
};

export const projects = [
  {
    name: 'Distributed Game of Life',
    stack: 'Go · AWS',
    description: 'We compared parallel and distributed versions of Conway’s simulation and let users reconnect without losing the current generation.',
    link: '/game_of_life.pdf',
    action: 'Read report',
    icon: 'cells',
  },
  {
    name: 'Cornell Box renderer',
    stack: 'C++',
    description: 'I built a C++ engine to explore how rasterisation and ray tracing render the same scene as the camera orbits the Cornell Box.',
    link: 'https://github.com/rjimin/CG',
    action: 'View code',
    icon: 'box',
  },
  {
    name: 'Haunted Escape',
    stack: 'C# · Unity',
    description: 'I co-designed levels and implemented game mechanics for a 15-stage escape game. Our team won Best Visuals at the Bristol Game Jam.',
    link: 'https://github.com/rjimin/GameJam2024',
    action: 'View code',
    icon: 'ghost',
  },
];

export const archive = [
  ['Scotland Yard', 'Game state and move selection in Java', '/scotland_yard.pdf'],
  ['Edutopia', 'A city-building game for IBM SkillsBuild', require('./assets/images/ibm.png')],
  ['Therago', 'A mental wellbeing app built with Python and JavaScript', 'https://github.com/rjimin/EncodeAI'],
  ['Mood Tracker', 'A web interface for recording emotions', 'https://github.com/rjimin/BrisHack'],
  ['Contaminated World', 'A platform game built in Unity', 'https://github.com/rjimin/GameJam2023'],
];

export const skills = [
  ['Languages', 'C++, Python, C#, TypeScript, Go, SQL'],
  ['Scientific computing', 'PyTorch, NumPy, Matplotlib, Shapely'],
  ['Development', 'Unity, FastAPI, React, Git, Linux, AWS'],
];
