/** Personal details used across the site. Change them here only. */
export const profile = {
  name: 'Abdelrahman Barqawi',
  location: 'Amman, Jordan',
  email: 'abdelrahmanbarqawi9@gmail.com',
  intro:
    'I’m a data science and AI graduate looking for a junior developer role. I build with Python, JavaScript and Java.',
  description:
    'Portfolio of Abdelrahman Barqawi, a data science and AI graduate and junior developer in Amman, Jordan. Projects in Python, JavaScript and Java.',
  cv: 'documents/Abdelrahman_Barqawi_CV.pdf',
  github: 'https://github.com/ABarqawi9',
  linkedin: 'https://www.linkedin.com/in/abdelrahman-barqawi-b9742b275/',
  youtube: 'https://www.youtube.com/channel/UCtcFx1sNLa8qLPlY3TEIo4Q',
} as const;

export const navigation = [
  { label: 'Work', path: 'work/' },
  { label: 'Experience', path: 'experience/' },
  { label: 'About', path: 'about/' },
] as const;

/** Skills listed on the CV, split by whether the public projects show them. */
export const skills = {
  shown: [
    { group: 'Python', items: 'pandas, Matplotlib, Seaborn, NLTK, Jupyter, PyQt5, Tkinter', where: 'Data projects and desktop apps' },
    { group: 'JavaScript', items: 'HTML, CSS, Firebase', where: 'Cloud To-Do List' },
    { group: 'Java', items: 'Classes, stacks, queues, recursion', where: 'Bank Management System' },
    { group: 'C# and .NET', items: 'System.Drawing, image processing', where: 'ProgressSoft internship' },
  ],
  also: ['SQL', 'PHP', 'R', 'NumPy', 'Scikit-learn', 'TensorFlow', 'PyTorch', 'Spark', 'Databricks', 'React', 'Bootstrap', 'Git', 'Linux', 'Amadeus'],
} as const;

export const languages = [
  { name: 'Arabic', level: 'Fluent' },
  { name: 'English', level: 'Fluent' },
  { name: 'Spanish', level: 'Basic' },
] as const;

export const smallProjects = [
  { name: 'Snake Game', text: 'The arcade classic with live score and quick restart.', tech: 'Python, Tkinter', url: 'https://github.com/ABarqawi9/Snake-Game' },
  { name: 'Password Strength Checker', text: 'Rates a password, or generates a random one.', tech: 'Python', url: 'https://github.com/ABarqawi9/Password-Strength-Validator' },
  { name: 'Temperature Converter', text: 'Celsius and Fahrenheit, with a hot or cold colour cue.', tech: 'Python, Tkinter', url: 'https://github.com/ABarqawi9/Temperature-Converter-GUI' },
  { name: 'Message Automation Script', text: 'Types out messages from a text file, line by line.', tech: 'Python, PyAutoGUI', url: 'https://github.com/ABarqawi9/Spam-text' },
] as const;
