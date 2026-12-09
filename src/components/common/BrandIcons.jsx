import * as SimpleIcons from 'react-icons/si';
import * as FontAwesome6 from 'react-icons/fa6';
import * as FontAwesome from 'react-icons/fa';
import * as VscodeIcons from 'react-icons/vsc';

import {
  Network,
  ShieldCheck,
  BrainCircuit,
  Code2,
  Monitor,
  Layers,
  KeyRound,
  Workflow,
  Database,
  Package,
  Bug,
  TestTube,
  Palette,
  LayoutGrid,
  Sparkles,
  Boxes,
  Globe,
  Server,
} from 'lucide-react';

// --------------------------------------------------
// HELPERS
// --------------------------------------------------

const normalizeName = (name = '') =>
  String(name)
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .replace(/\s+/g, ' ');

const createRegistry = (entries) =>
  Object.fromEntries(
    Object.entries(entries).map(([name, config]) => [normalizeName(name), config])
  );

const brand = (icon, color, fallback = Network, secondaryIcon = null) => ({
  icon: icon || fallback,
  color,
  secondaryIcon,
});

// --------------------------------------------------
// ICON REGISTRIES
// Initialize all registries BEFORE using them.
// --------------------------------------------------

const SI = {
  javascript: SimpleIcons.SiJavascript,
  react: SimpleIcons.SiReact,
  node: SimpleIcons.SiNodedotjs,
  express: SimpleIcons.SiExpress,
  mongodb: SimpleIcons.SiMongodb,
  typescript: SimpleIcons.SiTypescript,
  redux: SimpleIcons.SiRedux,
  html: SimpleIcons.SiHtml5,
  css: SimpleIcons.SiCss,
  tailwind: SimpleIcons.SiTailwindcss,
  git: SimpleIcons.SiGit,
  github: SimpleIcons.SiGithub,
  docker: SimpleIcons.SiDocker,
  postman: SimpleIcons.SiPostman,
  mysql: SimpleIcons.SiMysql,
  python: SimpleIcons.SiPython,
  jwt: SimpleIcons.SiJsonwebtokens,
  figma: SimpleIcons.SiFigma,
  vercel: SimpleIcons.SiVercel,
  notion: SimpleIcons.SiNotion,
  trello: SimpleIcons.SiTrello,
  reactRouter: SimpleIcons.SiReactrouter,
  vite: SimpleIcons.SiVite,
  framer: SimpleIcons.SiFramer,
  swiper: SimpleIcons.SiSwiper,
  reactHookForm: SimpleIcons.SiReacthookform,
  axios: SimpleIcons.SiAxios,
  mongoose: SimpleIcons.SiMongoose,
  githubPages: SimpleIcons.SiGithubpages,
  npm: SimpleIcons.SiNpm,
  chrome: SimpleIcons.SiGooglechrome,
  daisyui: SimpleIcons.SiDaisyui,
};

const FA6 = {
  aws: FontAwesome6.FaAws,
  linkedin: FontAwesome6.FaLinkedinIn,
  github: FontAwesome6.FaGithub,
  x: FontAwesome6.FaXTwitter,
  instagram: FontAwesome6.FaInstagram,
};

const FA = {
  aws: FontAwesome.FaAws,
  slack: FontAwesome.FaSlack,
  linkedin: FontAwesome.FaLinkedinIn,
  github: FontAwesome.FaGithub,
  twitter: FontAwesome.FaTwitter,
  instagram: FontAwesome.FaInstagram,
};

const VSC = {
  vscode: VscodeIcons.VscVscode,
};

// --------------------------------------------------
// SOCIAL ICONS
// Used by SocialLinks.jsx
// --------------------------------------------------

export function LinkedinIcon(props) {
  const Icon = FA6.linkedin || FA.linkedin || Network;
  return <Icon {...props} />;
}

export function GithubIcon(props) {
  const Icon = FA6.github || FA.github || SI.github || Network;
  return <Icon {...props} />;
}

export function XIcon(props) {
  const Icon = FA6.x || FA.twitter || Network;
  return <Icon {...props} />;
}

export function InstagramIcon(props) {
  const Icon = FA6.instagram || FA.instagram || Network;
  return <Icon {...props} />;
}

// --------------------------------------------------
// TECHNICAL SKILLS ICONS
// --------------------------------------------------

const BRAND_ICONS = {
  // Frontend
  JavaScript: brand(SI.javascript, '#F7DF1E', Code2),
  'React.js': brand(SI.react, '#61DAFB', Code2),
  HTML5: brand(SI.html, '#E34F26', Code2),
  CSS3: brand(SI.css, '#1572B6', Code2),
  'Redux Toolkit': brand(SI.redux, '#764ABC', Layers),
  TypeScript: brand(SI.typescript, '#3178C6', Code2),
  'Tailwind CSS': brand(SI.tailwind, '#38BDF8', Palette),
  'React Router DOM': brand(SI.reactRouter, '#CA4245', Globe),
  Vite: brand(SI.vite, '#646CFF', Code2),
  'Framer Motion': brand(SI.framer, '#FFFFFF', Sparkles),
  'Swiper.js': brand(SI.swiper, '#6332F6', Layers),
  'React Hook Form': brand(SI.reactHookForm, '#EC5990', LayoutGrid),
  'Responsive Web Design': brand(null, '#38BDF8', Monitor),
  'CSS Animations': brand(null, '#E879F9', Sparkles),
  'Component-Based Architecture': brand(null, '#61DAFB', Boxes),

  // Backend
  'Node.js': brand(SI.node, '#68A063', Server),
  'Express.js': brand(SI.express, '#D9DDE3', Server),
  'RESTful API Development': brand(null, '#2496ED', Network),
  'JWT Authentication': brand(SI.jwt, '#E34F9B', KeyRound),
  JWT: brand(SI.jwt, '#E34F9B', KeyRound),
  'Role-Based Access Control': brand(null, '#49C76B', ShieldCheck),
  'OTP Authentication': brand(null, '#49C76B', KeyRound),
  'API Integration': brand(null, '#2496ED', Workflow),
  Axios: brand(SI.axios, '#5A29E4', Network),

  // Database
  MongoDB: brand(SI.mongodb, '#47A248', Database),
  Mongoose: brand(SI.mongoose, '#880000', Database),
  'MongoDB Atlas': brand(SI.mongodb, '#47A248', Database),
  MySQL: brand(SI.mysql, '#4479A1', Database),

  // Tools and cloud
  Git: brand(SI.git, '#F05032', Code2),
  GitHub: brand(SI.github, '#F0F6FC', Code2),
  Docker: brand(SI.docker, '#2496ED', Boxes),
  'Docker Compose': brand(SI.docker, '#2496ED', Layers),
  'AWS EC2': brand(FA6.aws || FA.aws, '#FF9900', Server),
  Vercel: brand(SI.vercel, '#FFFFFF', Globe),
  'GitHub Pages': brand(SI.githubPages || SI.github, '#F0F6FC', Globe),
  npm: brand(SI.npm, '#CB3837', Package),

  // Testing and API
  Postman: brand(SI.postman, '#FF6C37', TestTube),
  'API Testing': brand(null, '#FF6C37', TestTube),
  'Chrome DevTools': brand(SI.chrome, '#4285F4', Bug),
  'Debugging & Troubleshooting': brand(null, '#F5C542', Bug),

  // UI and design
  Figma: brand(SI.figma, '#F24E1E', Palette),
  'UI Implementation': brand(null, '#61DAFB', LayoutGrid),
  'UI/UX Principles': brand(null, '#A78BFA', Palette),

  // Other
  Python: brand(SI.python, '#3776AB', Code2),
  'Generative AI': brand(null, '#10A37F', BrainCircuit),
};

const NORMALIZED_BRAND_ICONS = createRegistry(BRAND_ICONS);

// --------------------------------------------------
// SKILL ALIASES
// --------------------------------------------------

const SKILL_ALIASES = {
  rbac: 'role based access control',
  'aws ec2': 'aws ec2',
  'aws (ec2)': 'aws ec2',
  'rest apis': 'restful api development',
  'api development': 'restful api development',
  'git and github': 'github',
};

const resolveConfig = (registry, name, aliases = {}) => {
  const key = normalizeName(name);
  return registry[aliases[key] || key] || null;
};

// --------------------------------------------------
// DEVELOPMENT TOOLS AND PLATFORMS
// --------------------------------------------------

const TOOL_ICONS = {
  'Visual Studio Code': brand(VSC.vscode || SI.vscode, '#22A7F0', Code2),
  'VS Code': brand(VSC.vscode || SI.vscode, '#22A7F0', Code2),
  Git: brand(SI.git, '#F05032', Code2),
  GitHub: brand(SI.github, '#F0F6FC', Code2),
  Postman: brand(SI.postman, '#FF6C37', TestTube),
  Docker: brand(SI.docker, '#2496ED', Boxes),
  'Docker Compose': brand(SI.docker, '#2496ED', Layers),
  'AWS EC2': brand(FA6.aws || FA.aws, '#FF9900', Server),
  AWS: brand(FA6.aws || FA.aws, '#FF9900', Server),
  'MongoDB Atlas': brand(SI.mongodb, '#47A248', Database),
  'MongoDB Compass': brand(SI.mongodb, '#47A248', Database),
  Vercel: brand(SI.vercel, '#FFFFFF', Globe),
  'GitHub Pages': brand(SI.githubPages || SI.github, '#F0F6FC', Globe),
  Figma: brand(SI.figma, '#F24E1E', Palette),
  Notion: brand(SI.notion, '#FFFFFF', Layers),
  Slack: brand(FA.slack || FA6.slack, '#E01E5A', Network),
  Trello: brand(SI.trello, '#579DFF', LayoutGrid),
  npm: brand(SI.npm, '#CB3837', Package),
  Vite: brand(SI.vite, '#646CFF', Code2),
  'Chrome DevTools': brand(SI.chrome, '#4285F4', Bug),
  'React Router DOM': brand(SI.reactRouter, '#CA4245', Globe),
  'Framer Motion': brand(SI.framer, '#FFFFFF', Sparkles),
  'Swiper.js': brand(SI.swiper, '#6332F6', Layers),
  'React Hook Form': brand(SI.reactHookForm, '#EC5990', LayoutGrid),
  Axios: brand(SI.axios, '#5A29E4', Network),
  DaisyUI: brand(SI.daisyui, '#5A0EF8', Palette),
  'react-icons': brand(null, '#E9D5FF', Network),
};

const NORMALIZED_TOOL_ICONS = createRegistry(TOOL_ICONS);

// --------------------------------------------------
// TOOL ALIASES
// --------------------------------------------------

const TOOL_ALIASES = {
  'vs code': 'visual studio code',
  aws: 'aws ec2',
};

// --------------------------------------------------
// REUSABLE SKILL ICON
// Used by SkillCard.jsx
// --------------------------------------------------

export function BrandIcon({ name, className = '' }) {
  const config = resolveConfig(NORMALIZED_BRAND_ICONS, name, SKILL_ALIASES);

  const Icon = config?.icon || Network;
  const SecondaryIcon = config?.secondaryIcon;

  return (
    <span
      className={className}
      style={{ '--brand-color': config?.color || '#F5DF20' }}
      aria-hidden="true"
    >
      <Icon />
      {SecondaryIcon && <SecondaryIcon className="brand-icon-secondary" />}
    </span>
  );
}

// --------------------------------------------------
// REUSABLE TOOL ICON
// Used by ToolsGrid.jsx
// --------------------------------------------------

export function ToolIcon({ name, className = '' }) {
  const config = resolveConfig(NORMALIZED_TOOL_ICONS, name, TOOL_ALIASES);

  const Icon = config?.icon || Network;

  return (
    <Icon
      className={className}
      style={{ color: config?.color || '#F5DF20' }}
      aria-hidden="true"
    />
  );
}
