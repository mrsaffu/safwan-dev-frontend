import { motion, useReducedMotion } from 'framer-motion';
import {
  SiMongodb,
  SiExpress,
  SiReact,
  SiNodedotjs,
  SiDocker,
  SiJavascript,
  SiTypescript,
} from 'react-icons/si';
import {
  Atom,
  BrainCircuit,
  Boxes,
  Braces,
  Check,
  Cloud,
  Code2,
  Cpu,
  GitBranch,
  Layers3,
  Rocket,
  Server,
  Terminal,
  Workflow,
} from 'lucide-react';
import styles from './BlogArtwork.module.css';
import { BLOG_ARTWORK } from './blogArtwork.data';

const BRAND_ICONS = {
  mongodb: SiMongodb,
  express: SiExpress,
  react: SiReact,
  node: SiNodedotjs,
  docker: SiDocker,
  javascript: SiJavascript,
  typescript: SiTypescript,
};

function BrandIcon({ name, className }) {
  const Icon = BRAND_ICONS[name] || Code2;
  return <Icon className={className} aria-hidden="true" />;
}

function MernScene() {
  return (
    <div className={styles.mernScene}>
      <div className={styles.mernHub}>
        <div className={styles.hubOrbit} />
        <div className={styles.hubCore}>
          <Boxes />
        </div>
        <span>FULL STACK</span>
      </div>
      <div className={`${styles.techBlock} ${styles.mongoBlock}`}>
        <BrandIcon name="mongodb" />
        <span>MongoDB</span>
        <i />
      </div>
      <div className={`${styles.techBlock} ${styles.expressBlock}`}>
        <BrandIcon name="express" />
        <span>Express</span>
        <i />
      </div>
      <div className={`${styles.techBlock} ${styles.reactBlock}`}>
        <BrandIcon name="react" />
        <span>React</span>
        <i />
      </div>
      <div className={`${styles.techBlock} ${styles.nodeBlock}`}>
        <BrandIcon name="node" />
        <span>Node.js</span>
        <i />
      </div>
      <svg
        className={styles.mernConnectors}
        viewBox="0 0 520 300"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M110 72 L260 150 L410 72 M110 228 L260 150 L410 228" />
        <circle cx="260" cy="150" r="4" />
      </svg>
      <div className={styles.sceneCaption}>
        <span>01 / ARCHITECTURE</span>
        <span>CONNECTED STACK</span>
      </div>
    </div>
  );
}

function NodeScene() {
  return (
    <div className={styles.nodeScene}>
      <div className={styles.terminalWindow}>
        <div className={styles.terminalBar}>
          <span />
          <span />
          <span />
          <b>
            <Terminal size={12} /> node-runtime — bash
          </b>
          <i />
        </div>
        <div className={styles.terminalBody}>
          <p>
            <em>01</em>
            <span className={styles.prompt}>$</span> node server.js
          </p>
          <p>
            <em>02</em>
            <span className={styles.success}>✓</span> Server initialized
          </p>
          <p>
            <em>03</em>
            <span className={styles.success}>✓</span> Connected to database
          </p>
          <p>
            <em>04</em>
            <span className={styles.success}>✓</span> API listening on :5000
          </p>
          <p className={styles.terminalCursor}>
            <em>05</em>
            <span className={styles.prompt}>$</span>
            <i />
          </p>
        </div>
        <div className={styles.terminalFooter}>
          <span>
            <span className={styles.liveDot} /> PROCESS RUNNING
          </span>
          <span>NODE.JS / SERVER</span>
        </div>
      </div>
      <motion.div
        className={styles.nodeOrb}
        animate={{ rotate: 360 }}
        transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
      >
        <div>
          <BrandIcon name="node" />
        </div>
      </motion.div>
      <div className={styles.serverChip}>
        <Server size={13} /> REST API <b>ONLINE</b>
      </div>
      <div className={styles.nodeCaption}>BUILT FOR PERFORMANCE</div>
    </div>
  );
}

function ReactScene({ reduceMotion }) {
  return (
    <div className={styles.reactScene}>
      <div className={styles.reactBackdropGrid} />
      <motion.div
        className={`${styles.reactOrbit} ${styles.reactOrbitA}`}
        animate={reduceMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
      />
      <motion.div
        className={`${styles.reactOrbit} ${styles.reactOrbitB}`}
        animate={reduceMotion ? undefined : { rotate: -360 }}
        transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
      />
      <motion.div
        className={`${styles.reactOrbit} ${styles.reactOrbitC}`}
        animate={reduceMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
      />
      <div className={styles.reactCore}>
        <Atom />
        <span>REACT</span>
      </div>
      <div className={`${styles.componentCard} ${styles.componentA}`}>
        <Braces />
        <span>Component</span>
      </div>
      <div className={`${styles.componentCard} ${styles.componentB}`}>
        <Workflow />
        <span>Hooks</span>
      </div>
      <div className={`${styles.componentCard} ${styles.componentC}`}>
        <Layers3 />
        <span>UI Layers</span>
      </div>
      <div className={styles.reactCaption}>COMPOSE. RENDER. REPEAT.</div>
    </div>
  );
}

function DockerScene({ reduceMotion }) {
  return (
    <div className={styles.dockerScene}>
      <div className={styles.dockerFloor} />
      <div className={styles.containerStack}>
        <motion.div
          className={`${styles.dockerContainer} ${styles.containerTop}`}
          animate={reduceMotion ? undefined : { y: [0, -7, 0] }}
          transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <BrandIcon name="docker" />
          <span>IMAGE</span>
        </motion.div>
        <div className={`${styles.dockerContainer} ${styles.containerLeft}`}>
          <Cloud />
          <span>BUILD</span>
        </div>
        <div className={`${styles.dockerContainer} ${styles.containerRight}`}>
          <Server />
          <span>RUN</span>
        </div>
        <div className={`${styles.dockerContainer} ${styles.containerBottom}`}>
          <Layers3 />
          <span>DEPLOY</span>
        </div>
      </div>
      <div className={styles.deployPath}>
        <span />
        <span />
        <span />
        <span />
      </div>
      <div className={styles.dockerLabel}>
        <b>DOCKER</b>
        <span>CONTAINERIZED WORKFLOW</span>
      </div>
      <div className={styles.dockerStatus}>
        <Check size={12} /> DEPLOYMENT READY
      </div>
    </div>
  );
}

function AiScene({ reduceMotion }) {
  const nodes = [
    ['n1', '18%', '24%'],
    ['n2', '76%', '17%'],
    ['n3', '83%', '68%'],
    ['n4', '22%', '76%'],
    ['n5', '50%', '12%'],
    ['n6', '50%', '85%'],
  ];
  return (
    <div className={styles.aiScene}>
      <div className={styles.aiAura} />
      <svg
        className={styles.aiConnections}
        viewBox="0 0 520 300"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M95 72 L260 150 L405 51 M95 72 L115 230 L260 150 L430 205 L405 51 M260 150 L260 35 M260 150 L260 265" />
      </svg>
      {nodes.map(([key, left, top], index) => (
        <motion.span
          key={key}
          className={styles.neuralNode}
          style={{ left, top }}
          animate={
            reduceMotion ? undefined : { scale: [1, 1.35, 1], opacity: [0.55, 1, 0.55] }
          }
          transition={{
            duration: 2.8 + index * 0.25,
            delay: index * 0.2,
            repeat: Infinity,
          }}
        />
      ))}
      <motion.div
        className={styles.aiBrain}
        animate={reduceMotion ? undefined : { y: [0, -7, 0], rotateY: [0, 12, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div>
          <BrainCircuit />
        </div>
        <b>AI</b>
        <span>NEURAL ENGINE</span>
      </motion.div>
      <div className={styles.aiTag}>
        <Cpu size={12} /> MACHINE INTELLIGENCE
      </div>
      <div className={styles.aiCaption}>PATTERNS INTO POSSIBILITIES</div>
    </div>
  );
}

function CareerScene({ reduceMotion }) {
  return (
    <div className={styles.careerScene}>
      <div className={styles.careerGlow} />
      <div className={styles.growthSteps}>
        <motion.div
          className={styles.growthStep}
          animate={reduceMotion ? undefined : { y: [0, -4, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
        >
          <span>01</span>
          <Code2 />
        </motion.div>
        <motion.div
          className={styles.growthStep}
          animate={reduceMotion ? undefined : { y: [0, -6, 0] }}
          transition={{ duration: 4.5, delay: 0.2, repeat: Infinity }}
        >
          <span>02</span>
          <Layers3 />
        </motion.div>
        <motion.div
          className={styles.growthStep}
          animate={reduceMotion ? undefined : { y: [0, -8, 0] }}
          transition={{ duration: 5, delay: 0.4, repeat: Infinity }}
        >
          <span>03</span>
          <Rocket />
        </motion.div>
      </div>
      <div className={styles.careerPath} />
      <div className={styles.careerMilestone}>
        <GitBranch />
        <span>KEEP BUILDING</span>
      </div>
      <div className={styles.careerHeading}>
        <b>GROW</b>
        <span>LEARN · BUILD · EVOLVE</span>
      </div>
      <div className={styles.careerCaption}>THE JOURNEY IS THE PRODUCT</div>
    </div>
  );
}

const SCENES = {
  mern: MernScene,
  node: NodeScene,
  react: ReactScene,
  docker: DockerScene,
  ai: AiScene,
  career: CareerScene,
};

function BlogArtwork({ theme = 'mern', compact = false, className = '' }) {
  const reduceMotion = useReducedMotion();
  const art = BLOG_ARTWORK[theme] || BLOG_ARTWORK.mern;
  const Scene = SCENES[theme] || MernScene;

  return (
    <div
      className={`${styles.artwork} ${styles[theme] || ''} ${compact ? styles.compact : ''} ${className}`}
      role="img"
      aria-label={`${art.label} technology artwork`}
    >
      <div className={styles.ambient} />
      <div className={styles.noiseGrid} />
      <div className={styles.topMeta}>
        <span>FIELD NOTES / {art.edition}</span>
        <span>{art.label}</span>
      </div>
      <Scene art={art} reduceMotion={reduceMotion} />
      <div className={styles.bottomMeta}>
        <span>{art.subtitle}</span>
        <span>SA / DIGITAL JOURNAL</span>
      </div>
    </div>
  );
}

export default BlogArtwork;
