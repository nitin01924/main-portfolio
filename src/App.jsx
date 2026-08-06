import React, { useEffect, useRef, useState } from "react";
import { Analytics } from "@vercel/analytics/react";
import Lenis from "lenis";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Braces,
  Check,
  Code2,
  Database,
  Download,
  Copy,
  Github,
  Layers3,
  Linkedin,
  Mail,
  Menu,
  MessageCircle,
  Network,
  Palette,
  Server,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import profilePicture from "../images/profile-picture.jpeg";
import resumePdf from "../NITIN_RESUME.pdf";

const contact = {
  email: "nitin981275@gmail.com",
  whatsapp: "919817506079",
  whatsappMessage:
    "Hi Nitin, I found your portfolio and would like to connect.",
};

const projects = [
  {
    number: "01",
    title: "MERN Notes Web Application",
    type: "Full-Stack • Backend Focus",
    copy: "A production-ready MERN notes application featuring secure JWT authentication, email verification, password recovery, protected CRUD operations, rate limiting, and a responsive React interface. Built with scalability, maintainability, and clean backend architecture in mind.",
    tags: ["Node.js", "Express.js", "MongoDB", "React", "JWT", "Tailwind CSS"],
    metric: "100%",
    metricLabel: "authenticated CRUD",
    image: "/projects/notes/cover.png",
    github: "https://github.com/nitin01924/note-app",
    live: "https://note-app-omega-pied.vercel.app",
    icon: Network,
  },
  {
    number: "02",
    title: "DesignFlow",
    type: "Full-Stack • Design Editor",
    copy: "A Canva-inspired web-based design editor built with React, Fabric.js, Node.js, and MongoDB. Features a powerful canvas workspace with drag-and-drop editing, image uploads, layer management, object transformations, JWT authentication, project management, and responsive UI. Designed with a scalable architecture to support templates, exports, collaborative editing, and advanced design tools.",
    tags: [
      "React",
      "Fabric.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Cloudinary",
      "JWT",
      "Tailwind CSS",
    ],
    metric: "Canvas",
    metricLabel: "real-time design editor",
    image: "/projects/designflow/cover.png",
    github: "https://github.com/nitin01924/DesignFlow",
    live: "https://design-flow-ten.vercel.app/",
    icon: Palette,
  },
  {
    number: "03",
    title: "Sync Sound",
    type: "Product direction · AI-assisted build",
    copy: "Experimental Android application exploring synchronized audio streaming over local networks with session management, real-time networking, and low-latency playback architecture.",
    tags: ["Product", "Architecture", "Testing", "AI-assisted"],
    metric: "< 80ms",
    metricLabel: "sync latency",
    github: "https://github.com/nitin01924/SyncSound",
    download:
      "https://github.com/nitin01924/SyncSound/releases/download/application/app-debug.apk",
    icon: Palette,
  },
  {
    number: "04",
    title: "PDF Studio",
    type: "Product direction · AI-assisted build",
    copy: "A focused document toolkit led from user experience and feature planning through debugging, quality assurance, and continuous refinement.",
    tags: ["UX direction", "QA", "Iteration", "AI-assisted"],
    metric: "12+",
    metricLabel: "document tools",
    github: "https://github.com/nitin01924/edit-pdf",
    download:
      "https://github.com/nitin01924/edit-pdf/releases/download/V1.0.0/app-profile.apk",
    icon: Layers3,
  },
];

const capabilities = [
  {
    icon: Server,
    title: "Backend systems",
    text: "Modular Node.js services designed to stay clear as product complexity grows.",
  },
  {
    icon: Braces,
    title: "REST API design",
    text: "Consistent contracts, validation, error handling, versioning, and documentation.",
  },
  {
    icon: ShieldCheck,
    title: "Authentication",
    text: "Secure JWT flows, authorization boundaries, password hygiene, and safe defaults.",
  },
  {
    icon: Database,
    title: "Database design",
    text: "Practical MongoDB schemas, indexes, relationships, and query-aware data models.",
  },
  {
    icon: Code2,
    title: "Full-stack MERN",
    text: "Production-ready applications connecting robust services with responsive interfaces.",
  },
  {
    icon: Sparkles,
    title: "Product thinking",
    text: "Architecture shaped by user needs, tradeoffs, testing, and iterative delivery.",
  },
];

const tools = [
  "Node.js",
  "Express.js",
  "MongoDB",
  "React",
  "JavaScript",
  "REST APIs",
  "JWT",
  "Git",
  "Postman",
  "Vite",
];

const navigationLinks = ["work", "expertise", "about"];

const reveal = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

function Header() {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("top");

  useEffect(() => {
    const sections = ["top", ...navigationLinks, "contact"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-28% 0px -58% 0px", threshold: [0, 0.15, 0.35] },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="header">
      <a className="brand" href="#top" aria-label="Nitin Kumar, home">
        <img src={profilePicture} alt="" />
        <i />
      </a>
      <nav className="desktop-nav" aria-label="Primary navigation">
        {navigationLinks.map((link) => (
          <a
            className={activeSection === link ? "active" : ""}
            key={link}
            href={`#${link}`}
            aria-current={activeSection === link ? "page" : undefined}
          >
            {link}
          </a>
        ))}
      </nav>
      <a className="availability" href="#contact">
        <span />
        Available for work
      </a>
      <button
        className="menu-button"
        onClick={() => setOpen(true)}
        aria-label="Open menu"
      >
        <Menu />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <button onClick={() => setOpen(false)} aria-label="Close menu">
              <X />
            </button>
            {navigationLinks.map((link) => (
              <a key={link} href={`#${link}`} onClick={() => setOpen(false)}>
                {link}
              </a>
            ))}
            <a href="#contact" onClick={() => setOpen(false)}>
              Let’s talk <ArrowUpRight />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function SystemVisual() {
  return (
    <motion.div
      className="system-visual"
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.25 }}
    >
      <div className="orbit orbit-one" />
      <div className="orbit orbit-two" />
      <div className="node core">
        <Server />
        <span>API</span>
      </div>
      <div className="node node-db">
        <Database />
        <span>DB</span>
      </div>
      <div className="node node-auth">
        <ShieldCheck />
        <span>AUTH</span>
      </div>
      <div className="node node-client">
        <Code2 />
        <span>CLIENT</span>
      </div>
      <svg viewBox="0 0 440 440" aria-hidden="true">
        <path d="M220 220 L93 125 M220 220 L346 116 M220 220 L354 327" />
      </svg>
      <div className="pulse-dot p1" />
      <div className="pulse-dot p2" />
      <div className="pulse-dot p3" />
      <div className="visual-caption">
        <span>STATUS</span>
        <b>
          <i /> All systems operational
        </b>
      </div>
    </motion.div>
  );
}

function SpotlightSystem() {
  const spotlight = useRef(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktopPointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    );
    if (reducedMotion.matches || !desktopPointer.matches) return undefined;

    const position = {
      x: -500,
      y: -500,
      targetX: -500,
      targetY: -500,
      scale: 1,
      targetScale: 1,
    };
    let hoveredCard = null;
    let pointerEvent = null;
    let frame;

    const render = () => {
      if (pointerEvent) {
        const { clientX, clientY, target } = pointerEvent;
        position.targetX = clientX;
        position.targetY = clientY;

        const nextCard = target.closest?.(".spotlight-card") || null;
        if (nextCard !== hoveredCard) {
          hoveredCard?.classList.remove("spotlight-active");
          nextCard?.classList.add("spotlight-active");
          hoveredCard = nextCard;
        }
        if (hoveredCard) {
          const bounds = hoveredCard.getBoundingClientRect();
          hoveredCard.style.setProperty(
            "--mouse-x",
            `${clientX - bounds.left}px`,
          );
          hoveredCard.style.setProperty(
            "--mouse-y",
            `${clientY - bounds.top}px`,
          );
        }

        const interactive = target.closest?.("a, button");
        position.targetScale = interactive ? 1.06 : 1;
        spotlight.current?.classList.toggle(
          "is-accent",
          Boolean(
            interactive?.closest(
              ".primary, .download-app, .whatsapp-action, .contact-dock",
            ),
          ),
        );
        spotlight.current?.classList.add("is-visible");
        pointerEvent = null;
      }

      position.x += (position.targetX - position.x) * 0.14;
      position.y += (position.targetY - position.y) * 0.14;
      position.scale += (position.targetScale - position.scale) * 0.12;
      if (spotlight.current) {
        spotlight.current.style.transform = `translate3d(${position.x - 250}px, ${position.y - 250}px, 0) scale(${position.scale})`;
      }
      frame = requestAnimationFrame(render);
    };
    const pointer = (event) => {
      pointerEvent = event;
    };

    frame = requestAnimationFrame(render);
    window.addEventListener("pointermove", pointer);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", pointer);
      hoveredCard?.classList.remove("spotlight-active");
    };
  }, []);

  return (
    <div ref={spotlight} className="global-spotlight" aria-hidden="true" />
  );
}

function ContactDock() {
  const [active, setActive] = useState(null);
  const [copied, setCopied] = useState(false);
  const whatsappUrl = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(contact.whatsappMessage)}`;

  const copyEmail = async () => {
    await navigator.clipboard.writeText(contact.email);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <>
      <div className="contact-dock" aria-label="Quick contact">
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => setActive("whatsapp")}
          aria-label="Open WhatsApp contact popup"
        >
          <MessageCircle />
        </motion.button>
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => setActive("email")}
          aria-label="Open email contact popup"
        >
          <Mail />
        </motion.button>
      </div>
      <AnimatePresence>
        {active && (
          <motion.div
            className="contact-modal-backdrop"
            onClick={() => setActive(null)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="contact-modal spotlight-card"
              role="dialog"
              aria-modal="true"
              aria-labelledby="contact-modal-title"
              onClick={(event) => event.stopPropagation()}
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 15, scale: 0.97 }}
            >
              <button
                className="modal-close"
                onClick={() => setActive(null)}
                aria-label="Close popup"
              >
                <X />
              </button>
              <span className={`modal-icon ${active}`}>
                {active === "whatsapp" ? <MessageCircle /> : <Mail />}
              </span>
              <span className="eyebrow">Quick contact</span>
              <h3 id="contact-modal-title">
                {active === "whatsapp"
                  ? "Let’s chat on WhatsApp"
                  : "Send me an email"}
              </h3>
              <p>
                {active === "whatsapp"
                  ? "Open WhatsApp with a ready-to-send introduction."
                  : contact.email}
              </p>
              {active === "whatsapp" ? (
                <a
                  className="button primary modal-action whatsapp-action"
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Open WhatsApp <ArrowUpRight />
                </a>
              ) : (
                <div className="modal-actions">
                  <a
                    className="button primary modal-action"
                    href={`mailto:${contact.email}`}
                  >
                    Write email <ArrowUpRight />
                  </a>
                  <button
                    className="button secondary copy-action"
                    onClick={copyEmail}
                  >
                    {copied ? <Check /> : <Copy />}
                    {copied ? "Copied" : "Copy"}
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function SectionHead({ eyebrow, title, copy }) {
  return (
    <motion.div
      className="section-head"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
      variants={{ visible: { transition: { staggerChildren: 0.09 } } }}
    >
      <motion.span className="eyebrow" variants={reveal}>
        {eyebrow}
        <motion.i
          className="section-head-accent"
          variants={{ hidden: { scaleX: 0 }, visible: { scaleX: 1 } }}
        />
      </motion.span>
      <motion.div variants={reveal}>
        <h2>{title}</h2>
        {copy && <p>{copy}</p>}
      </motion.div>
    </motion.div>
  );
}

function AnimatedMetric({ value }) {
  const metricRef = useRef(null);

  useEffect(() => {
    const node = metricRef.current;
    const match = value.match(/(\d+(?:\.\d+)?)/);
    if (!node || !match) return undefined;

    const target = Number(match[1]);
    const decimals = match[1].includes(".") ? match[1].split(".")[1].length : 0;
    const prefix = value.slice(0, match.index);
    const suffix = value.slice(match.index + match[1].length);
    const start = prefix.includes("<") ? 200 : 0;
    let frame;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const startedAt = performance.now();
        const animate = (time) => {
          const progress = Math.min((time - startedAt) / 900, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = start + (target - start) * eased;
          node.textContent = `${prefix}${current.toFixed(decimals)}${suffix}`;
          if (progress < 1) frame = requestAnimationFrame(animate);
        };
        frame = requestAnimationFrame(animate);
      },
      { threshold: 0.5 },
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return <strong ref={metricRef}>{value}</strong>;
}

function App() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  useEffect(() => {
    const lenis = new Lenis({ duration: 1.05, smoothWheel: true });
    let frame;
    const raf = (time) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, []);

  return (
    <div id="top">
      <SpotlightSystem />
      <motion.div className="scroll-progress" style={{ scaleX: progress }} />
      <Header />
      <main>
        <section className="hero">
          <div className="hero-grid" />
          <motion.div
            className="hero-copy"
            initial="hidden"
            animate="visible"
            variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
          >
            <motion.div className="hero-label" variants={reveal}>
              <span>Backend Developer</span>
              <i />
              Based in India
            </motion.div>
            <motion.h1 variants={reveal}>
              I build the systems
              <br />
              behind <em>great products.</em>
            </motion.h1>
            <motion.p variants={reveal}>
              I build secure backend systems, scalable REST APIs, and full-stack applications with React, Node.js, Express, and MongoDB.
            </motion.p>
            <motion.div className="hero-actions" variants={reveal}>
              <a className="button primary" href="#work">
                Explore my work <ArrowDown />
              </a>
              <a
                className="button secondary resume-button"
                href={resumePdf}
                download="Nitin_Kumar_Resume.pdf"
                aria-label="Download Nitin Kumar's resume as a PDF"
              >
                Download resume <Download />
              </a>
              <a className="button secondary" href="#contact">
                Start a conversation <ArrowUpRight />
              </a>
            </motion.div>
            <motion.div className="hero-meta" variants={reveal}>
              <div>
                <b>3+</b>
                <span>
                  Core products
                  <br />
                  shipped
                </span>
              </div>
              <div>
                <b>10+</b>
                <span>
                  Total products
                </span>
              </div>
              <div className="technologies-metric">
                <b>10+</b>
                <span>
                  Technologies
                  <br />
                  in practice
                </span>
              </div>
              <div>
                <b>100%</b>
                <span>
                  Focused on
                  <br />
                  quality
                </span>
              </div>
            </motion.div>
          </motion.div>
          <SystemVisual />
        </section>

        <section className="ticker" aria-label="Technology stack">
          <div>
            {[...tools, ...tools].map((tool, i) => (
              <span key={`${tool}-${i}`}>
                {tool}
                <i>✦</i>
              </span>
            ))}
          </div>
        </section>

        <section className="section work" id="work">
          <SectionHead
            eyebrow="Selected work"
            title={
              <>
                Built to solve.
                <br />
                <span>Designed to scale.</span>
              </>
            }
            copy="A selection of backend systems and products shaped from architecture through iteration."
          />
          <div className="projects">
            {projects.map((project, i) => {
              const Icon = project.icon;
              return (
                <motion.article
                  className="project-card spotlight-card"
                  key={project.title}
                  variants={reveal}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ delay: i * 0.08 }}
                  whileHover={{
                    y: -8,
                    scale: 1.01,
                    transition: {
                      type: "spring",
                      stiffness: 360,
                      damping: 25,
                      mass: 0.7,
                    },
                  }}
                >
                  <div className="project-top">
                    <span>
                      {project.number} / {project.type}
                    </span>
                    <ArrowUpRight />
                  </div>
                  <div className="project-icon">
                    <Icon />
                  </div>
                  <h3>{project.title}</h3>
                  <p className="project-description">{project.copy}</p>
                  <div className="project-bottom">
                    <span className="stack-label">Tech stack</span>
                    <div className="project-tags">
                      {project.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                    <div className="project-metric">
                      <AnimatedMetric value={project.metric} />
                      <span>{project.metricLabel}</span>
                    </div>
                    <div className="project-actions">
                      {project.live && (
                        <a href={project.live} target="_blank" rel="noreferrer">
                          Live site <ArrowUpRight />
                        </a>
                      )}
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                        >
                          <Github /> GitHub repo
                        </a>
                      )}
                      {project.download && (
                        <a className="download-app" href={project.download}>
                          Download app <ArrowDown />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </section>

        <section className="section expertise" id="expertise">
          <SectionHead
            eyebrow="Core expertise"
            title={
              <>
                Engineering beyond
                <br />
                <span>the endpoint.</span>
              </>
            }
            copy="Thoughtful systems are secure, observable, maintainable, and shaped by the product they serve."
          />
          <div className="capability-grid">
            {capabilities.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.article
                  className="spotlight-card"
                  key={item.title}
                  variants={reveal}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ delay: (i % 3) * 0.06 }}
                  whileHover={{
                    y: -6,
                    transition: { type: "spring", stiffness: 360, damping: 26 },
                  }}
                >
                  <span className="cap-number">0{i + 1}</span>
                  <Icon />
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </motion.article>
              );
            })}
          </div>
        </section>

        <section className="section about" id="about">
          <div className="about-card spotlight-card">
            <motion.div
              className="about-copy"
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <span className="eyebrow">How I work</span>
              <h2>
                Clarity first.
                <br />
                <span>Then code.</span>
              </h2>
              <p>
                I approach engineering as a product discipline: understand the
                real problem, make deliberate architecture decisions, and build
                the smallest reliable system that solves it well.
              </p>
              <p>
                For AI-assisted products, I lead the planning, feature
                definition, architecture, user experience direction, testing,
                debugging, and iterative improvement—using modern tools to move
                faster without outsourcing judgment.
              </p>
              <a href="#contact">
                More about my approach <ArrowUpRight />
              </a>
            </motion.div>
            <motion.div
              className="principles"
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {[
                "Secure by default",
                "Simple, maintainable architecture",
                "Explicit API contracts",
                "Tested real-world behavior",
                "Measure, learn, improve",
              ].map((item, i) => (
                <div key={item}>
                  <span>
                    <Check />
                  </span>
                  <p>
                    {item}
                    <small>0{i + 1}</small>
                  </p>
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        <section className="contact" id="contact">
          <motion.div
            className="contact-inner spotlight-card"
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <span className="eyebrow">Let’s build something reliable</span>
            <h2>
              Have a problem worth
              <br />
              <em>solving?</em>
            </h2>
            <p>BCA graduated & focused on backend engineering and interactive web applications. I enjoy designing scalable systems and building products that solve practical problems.</p>
            <button
              className="button primary contact-button"
              onClick={() =>
                document
                  .querySelector(".contact-dock button:last-child")
                  ?.click()
              }
            >
              {contact.email} <ArrowUpRight />
            </button>
          </motion.div>
        </section>
      </main>
      <footer>
        <div className="footer-brand">
          <img src={profilePicture} alt="Nitin Kumar" />
          <p>
            Nitin Kumar
            <br />
            <small>Backend Developer · MERN Stack Developer</small>
          </p>
        </div>
        <div className="socials">
          <a href="https://github.com/" aria-label="GitHub">
            <Github />
          </a>
          <a href="https://linkedin.com/" aria-label="LinkedIn">
            <Linkedin />
          </a>
          <a href={`mailto:${contact.email}`} aria-label="Email">
            <Mail />
          </a>
        </div>
        <p>© {new Date().getFullYear()} Nitin Kumar. Built with intent.</p>
      </footer>
      <ContactDock />
       <Analytics /> 
    </div>
  );
}

export default App;
