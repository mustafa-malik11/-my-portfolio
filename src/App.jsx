import { useEffect, useState } from 'react';
import {
    motion,
    AnimatePresence,
    useMotionValue,
    useSpring
} from 'framer-motion';

import {
    ArrowDown,
    ArrowUpRight,
    Github,
    Linkedin,
    Facebook,
    Instagram,
    Music2,
    Code2,
    BrainCircuit,
    Palette,
    ShieldCheck,
    Fingerprint,
    GraduationCap,
    Globe2,
    Terminal,
    Layers3,
    Sparkles
} from 'lucide-react';

import Scene from './components/Scene.jsx';
import Navbar from './components/Navbar.jsx';
import SectionHeading from './components/SectionHeading.jsx';

const profile = {
    github: 'https://github.com/mustafa-malik11',
    linkedin: 'https://www.linkedin.com/in/ghulam-mustafa-malik-2595a8399'
};


const skills = [
    {
        icon: Code2,
        title: 'Web Development',
        items: 'HTML · CSS · JavaScript'
    },
    {
        icon: Terminal,
        title: 'Programming',
        items: 'C++ · Python'
    },
    {
        icon: BrainCircuit,
        title: 'AI & Machine Learning',
        items: 'Deep Learning · LLMs · Model Experiments'
    },
    {
        icon: Palette,
        title: 'Visual Design',
        items: 'Graphic Design · UI Thinking · HCI · Computer Graphics'
    },
    {
        icon: ShieldCheck,
        title: 'Cybersecurity',
        items: 'Security Fundamentals · Web Security'
    },
    {
        icon: Layers3,
        title: 'Tools & Data',
        items: 'SQL · MongoDB · GitHub'
    },
    {
        icon: Terminal,
        title: 'Core Computer Science',
        items: 'Analysis of Algorithms · Parallel & Distributed Computing'
    }
];


const projects = [
    {
        n: '01',
        title: 'Student Academic Performance Prediction',
        cat: 'MACHINE LEARNING · EDUCATION',
        desc: 'An academic project focused on predicting student performance using previous-semester academic results.',
        tags: ['Python', 'Machine Learning', 'Data'],
        tone: 'lime',
        status: 'ACADEMIC PROJECT',
        githubUrl: '',
        liveUrl: '',

        overview: 'A student performance analysis system designed to use historical academic results to estimate future academic performance and support academic monitoring.',

        objective: 'To explore how machine learning can help understand student performance patterns and provide useful academic insights.',

        features: [
            'Student academic records management',
            'Previous-semester result analysis',
            'Machine learning based performance prediction',
            'Semester GPA and CGPA reporting',
            'Academic progress monitoring'
        ],

        technologies: ['Python', 'Machine Learning', 'Pandas', 'Data Analysis'],

        development: 'The project focuses on academic data processing, model training and presenting prediction results in a structured format.',

        gallery: [
            '/images/projects/academic-project-01-landing.png',
            '/images/projects/academic-project-02-dashboard.png',
            '/images/projects/academic-project-03-prediction-form.png',
            '/images/projects/academic-project-04-prediction-result.png'
        ]
    },
    {
        n: '02',
        title: 'SecureVault Pro',
        cat: 'ANDROID · APPLICATION SECURITY',
        desc: 'An Android locker application exploring secure authentication, encrypted storage and biometric access.',
        tags: ['Kotlin', 'Jetpack Compose', 'Security'],
        tone: 'violet',
        status: 'PERSONAL PROJECT',
        githubUrl: '',
        liveUrl: '',

        overview: 'SecureVault Pro is an Android application concept designed to provide protected local storage for private content using modern Android security technologies.',

        objective: 'To explore secure mobile application development and understand how authentication, encryption and biometric verification work together.',

        features: [
            'Multiple protected vault profiles',
            'Password and PIN authentication',
            'Fingerprint authentication',
            'Encrypted local data storage',
            'Recovery key based account recovery'
        ],

        technologies: ['Kotlin', 'Jetpack Compose', 'Room', 'Hilt', 'AES-256-GCM', 'BiometricPrompt'],

        development: 'The project follows a modular architecture with a focus on local security, authentication and protected data management.',
        gallery: [
            '/images/projects/SecureVault/securevault-01-login.png',
            '/images/projects/SecureVault/securevault-02-vault-dashboard.png',
            '/images/projects/SecureVault/securevault-03-file-browser.png',
            '/images/projects/SecureVault/securevault-04-fingerprint-success.png'
        ]
    },
    {
        n: '03',
        title: 'School Management System',
        cat: 'DESKTOP · SOFTWARE DEVELOPMENT',
        desc: 'A desktop application project for managing school operations through a structured interface and database.',
        tags: ['Python', 'PySide6', 'SQLAlchemy'],
        tone: 'cyan',
        status: 'DESKTOP APPLICATION',
        githubUrl: '',
        liveUrl: '',

        overview: 'A desktop management application designed to organize school information and simplify everyday administrative workflows.',

        objective: 'To build a structured desktop application with a modern graphical interface and organized database operations.',

        features: [
            'Login and dashboard interface',
            'Student management',
            'Organized school data management',
            'Reports and backup sections',
            'Database integration'
        ],

        technologies: ['Python', 'PySide6', 'SQLAlchemy', 'SQLite'],

        development: 'The application uses a desktop GUI and database-backed architecture to organize school management functionality.',
        gallery: [
            '/images/projects/SchoolManagement/school-01-landing-page.png',
            '/images/projects/SchoolManagement/school-02-admin-dashboard.png',
            '/images/projects/SchoolManagement/school-03-student-management.png',
            '/images/projects/SchoolManagement/school-04-results-reports.png'
        ]
    },
    {
        n: '04',
        title: 'SmartConnect',
        cat: 'ANDROID APPLICATION · SMART DEVICE CONTROL',
        desc: 'A universal Android application designed to discover, connect and control compatible projectors, smart devices, computers and laptops through a smartphone.',
        tags: ['Kotlin', 'Jetpack Compose', 'Android', 'IoT'],
        tone: 'lime',
        status: 'IN DEVELOPMENT',
        githubUrl: '',
        liveUrl: '',

        overview: 'SmartConnect is a universal smart device discovery and control platform for Android. It aims to bring multiple device-control capabilities into one application, allowing users to discover, connect and manage compatible electronic devices from their smartphones.',

        objective: 'To develop a unified Android application that simplifies controlling projectors, smart devices and computers through different connectivity technologies, including Wi-Fi, Bluetooth, Infrared and secure QR-based pairing.',

        features: [
            'Nearby compatible device discovery',
            'Projector discovery and remote control',
            'Universal IR remote control for supported devices',
            'Wi-Fi and Bluetooth device connectivity',
            'Secure QR code device pairing',
            'Manual device addition and configuration',
            'Connected and saved device management',
            'Smart device control for TVs, ACs, speakers and displays',
            'Computer and laptop connectivity',
            'File sharing between compatible devices',
            'Screen mirroring with supported receivers'
        ],

        technologies: [
            'Kotlin',
            'Jetpack Compose',
            'Android SDK',
            'Clean Architecture',
            'MVVM Architecture',
            'Room Database',
            'Hilt Dependency Injection',
            'Kotlin Coroutines',
            'Kotlin Flow',
            'DataStore'
        ],

        development: 'The application is planned with a modular Android architecture using Clean Architecture and MVVM. Separate components will handle device discovery, connectivity, pairing and communication. Device-control capabilities will depend on hardware availability, supported protocols and device compatibility.',
        gallery: [
            '/images/projects/SmartConnect/smartconnect-01-welcome-screen.png',
            '/images/projects/SmartConnect/smartconnect-02-home-dashboard.png',
            '/images/projects/SmartConnect/smartconnect-03-projector-remote.png',
            '/images/projects/SmartConnect/smartconnect-04-my-devices.png'
        ]
    }
];
const journey = [
    {
        date: '2024 — PRESENT',
        title: 'BS Computer Science',
        place: 'Sukkur IBA University · Kandhkot Campus',
        text: 'Studying computer science and building foundations in programming, software development, data and emerging technologies.'
    },
    {
        date: 'ONGOING',
        title: 'Web & Software Development',
        place: 'Learning through practical projects',
        text: 'Strengthening front-end development and programming skills by turning coursework and ideas into working projects.'
    },
    {
        date: 'CONTINUOUS',
        title: 'Exploring Technology',
        place: 'AI · Cybersecurity · Design',
        text: 'Expanding my knowledge through hands-on experiments, technical learning and creative problem-solving.'
    }
];

function Reveal() { useEffect(() => { const o = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); o.unobserve(e.target) } }), { threshold: .12 }); document.querySelectorAll('.reveal').forEach(x => o.observe(x)); return () => o.disconnect() }, []); return null }

function Project({ p, i, onViewDetails }) {
    const rotateX = useSpring(useMotionValue(0), {
        stiffness: 180,
        damping: 22
    });

    const rotateY = useSpring(useMotionValue(0), {
        stiffness: 180,
        damping: 22
    });

    const handlePointerMove = (e) => {
        if (e.pointerType !== 'mouse') return;

        const rect = e.currentTarget.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        rotateX.set(((centerY - y) / centerY) * 8);
        rotateY.set(((x - centerX) / centerX) * 8);

        e.currentTarget.style.setProperty('--spotlight-x', `${x}px`);
        e.currentTarget.style.setProperty('--spotlight-y', `${y}px`);
    };

    const handlePointerLeave = () => {
        rotateX.set(0);
        rotateY.set(0);
    };
    return (
        <motion.article
            className={`project-card ${p.tone}`}
            style={{
                rotateX,
                rotateY,
                transformPerspective: 1000
            }}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{
                duration: 0.8,
                delay: i * 0.35,
                ease: "easeOut"
            }}
            whileHover={{ y: -8 }}
        >
            <div className="project-card-spotlight" />
            <div className={`project-art project-art-${p.n}`}>
                <div className="art-grid" />
                <div className="art-orbit orbit-a" />
                <div className="art-orbit orbit-b" />
                <div className="project-art-glow" />

                {p.n === '01' && (
                    <div className="preview-dashboard">
                        <div className="preview-topbar">
                            <span>ACADEMIC ANALYTICS</span>
                            <span>● LIVE DATA</span>
                        </div>
                        <div className="preview-metrics">
                            <div><small>AVG GPA</small><strong>3.42</strong></div>
                            <div><small>STUDENTS</small><strong>128</strong></div>
                            <div><small>SUCCESS</small><strong>86%</strong></div>
                        </div>
                        <div className="preview-chart">
                            {[38, 58, 46, 75, 62, 88, 70, 96].map((h, index) => (
                                <span key={index} style={{ height: `${h}%` }} />
                            ))}
                        </div>
                        <div className="preview-bottom-line">
                            <span>PERFORMANCE OVERVIEW</span>
                            <span>2026</span>
                        </div>
                    </div>
                )}

                {p.n === '02' && (
                    <div className="preview-phone">
                        <div className="phone-camera" />
                        <div className="vault-lock"><ShieldCheck size={36} /></div>
                        <span className="phone-label">SECUREVAULT PRO</span>
                        <strong>Vault Protected</strong>
                        <small>Your privacy, secured.</small>
                        <div className="fingerprint-icon"><Fingerprint size={36} /></div>
                        <span className="phone-footer">BIOMETRIC ACCESS</span>
                    </div>
                )}

                {p.n === '03' && (
                    <div className="preview-desktop">
                        <div className="desktop-sidebar">
                            <span className="desktop-logo">S.</span>
                            <span>▦</span>
                            <span>▤</span>
                            <span>◷</span>
                            <span>⚙</span>
                        </div>
                        <div className="desktop-content">
                            <div className="desktop-heading">
                                <span>SCHOOL DASHBOARD</span>
                                <span>ADMIN</span>
                            </div>
                            <div className="desktop-stats">
                                <div><small>STUDENTS</small><b>1,240</b></div>
                                <div><small>TEACHERS</small><b>48</b></div>
                            </div>
                            <div className="desktop-table">
                                <span>RECENT RECORDS</span>
                                <i /><i /><i />
                            </div>
                        </div>
                    </div>
                )}

                {p.n === '04' && (
                    <div className="preview-code">
                        <div className="code-window-bar">
                            <span /><span /><span />
                            <small>learning-build.js</small>
                        </div>
                        <div className="code-lines">
                            <p><i>01</i> <b>const</b> developer = {'{'}</p>
                            <p><i>02</i> &nbsp; skills: [</p>
                            <p><i>03</i> &nbsp;&nbsp; <em>"HTML"</em>,</p>
                            <p><i>04</i> &nbsp;&nbsp; <em>"CSS"</em>,</p>
                            <p><i>05</i> &nbsp;&nbsp; <em>"JavaScript"</em></p>
                            <p><i>06</i> &nbsp; ]</p>
                            <p><i>07</i> {'}'}</p>
                            <p><i>08</i> <b>build</b>(future); <span>✓</span></p>
                        </div>
                    </div>
                )}

                <div className="project-mark">{p.n}</div>

                <span className="project-index">
                    SELECTED BUILD / {p.n}
                </span>

                <span className="project-open">
                    <ArrowUpRight size={20} />
                </span>

                <div className="project-art-caption">
                    <span>PROJECT</span>
                    <span>0{i + 1} / 04</span>
                </div>
            </div>


            <div className="project-body">
                <div className="project-category">
                    <span className="project-category-dot" />
                    {p.cat}
                </div>

                <h3>{p.title}</h3>

                <p>{p.desc}</p>

                <div className="tag-row">
                    {p.tags.map(t => (
                        <span key={t}>{t}</span>
                    ))}
                </div>

                <div className="project-footer">
                    <span>DESIGNED TO BUILD & LEARN</span>

                    <button
                        className="project-details-button"
                        onClick={() => onViewDetails(p)}
                    >
                        View Case Study
                        <ArrowUpRight size={16} />
                    </button>
                </div>
            </div>
        </motion.article>
    );
}

function ProjectModal({ project, onClose }) {

    useEffect(() => {
        if (!project) return;

        const previousOverflow = document.body.style.overflow;

        document.body.style.overflow = 'hidden';

        const handleKeyDown = (event) => {
            if (event.key === 'Escape') {
                onClose();
            }
        };

        window.addEventListener('keydown', handleKeyDown);

        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [project, onClose]);

    const [selectedImage, setSelectedImage] = useState(null);

    if (!project) return null;

    return (
        <motion.div
            className="project-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
        >
            <motion.div
                className="project-modal"
                initial={{ opacity: 0, y: 40, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 30, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    className="project-modal-close"
                    onClick={onClose}
                    aria-label="Close case study"
                >
                    ×
                </button>

                <div className="project-modal-top">
                    <span>CASE STUDY / {project.n}</span>
                    <span>{project.status}</span>
                </div>

                <div className="project-modal-category">
                    {project.cat}
                </div>

                <h2>{project.title}</h2>

                <p className="project-modal-overview">
                    {project.overview}
                </p>

                <div className="project-modal-section">
                    <h3>Project Objective</h3>
                    <p>{project.objective}</p>
                </div>

                <div className="project-modal-section">
                    <h3>Key Features</h3>
                    <ul>
                        {project.features.map((feature, index) => (
                            <li key={index}>{feature}</li>
                        ))}
                    </ul>
                </div>

                <div className="project-modal-section">
                    <h3>Technologies</h3>
                    <div className="project-modal-tags">
                        {project.technologies.map((tech) => (
                            <span key={tech}>{tech}</span>
                        ))}
                    </div>
                </div>

                <div className="project-modal-section">
                    <h3>Development Details</h3>
                    <p>{project.development}</p>
                </div>

                {project.gallery?.length > 0 && (
                    <div className="project-modal-section">
                        <h3>Project Gallery</h3>

                        <div className="project-modal-gallery">
                            {project.gallery.map((image, index) => (
                                <button
                                    type="button"
                                    className="project-gallery-item"
                                    key={image}
                                    onClick={() => {
                                        console.log("Gallery image clicked:", image);
                                        setSelectedImage(image);
                                    }}
                                    aria-label={`View project image ${index + 1}`}
                                >
                                    <img
                                        src={`${import.meta.env.BASE_URL}${image.replace(/^\/+/, '')}`}
                                        alt={`${project.title} preview ${index + 1}`}
                                    />
                                    <span>VIEW IMAGE ↗</span>
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {selectedImage && (
                    <div
                        className="project-image-lightbox"
                        onClick={() => setSelectedImage(null)}
                    >
                        <button
                            type="button"
                            className="project-image-lightbox-close"
                            onClick={() => setSelectedImage(null)}
                            aria-label="Close image preview"
                        >

                        </button>

                        <img
                            src={`${import.meta.env.BASE_URL}${selectedImage.replace(/^\/+/, '')}`}
                            alt="Enlarged project preview"
                            onClick={(e) => e.stopPropagation()}
                        />
                    </div>
                )}


                <div className="project-modal-links">
                    <a
                        href={project.githubUrl || undefined}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`case-study-link ${!project.githubUrl ? 'link-disabled' : ''}`}
                        onClick={(e) => {
                            if (!project.githubUrl) e.preventDefault();
                        }}
                    >
                        <Github size={17} />
                        GitHub Repository
                        <ArrowUpRight size={15} />
                    </a>

                    <a
                        href={project.liveUrl || undefined}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`case-study-link ${!project.liveUrl ? 'link-disabled' : ''}`}
                        onClick={(e) => {
                            if (!project.liveUrl) e.preventDefault();
                        }}
                    >
                        <Globe2 size={17} />
                        Live Demo
                        <ArrowUpRight size={15} />
                    </a>
                </div>

                <div className="project-modal-bottom">
                    <span>DESIGNED TO BUILD & LEARN</span>
                    <span>GM.</span>
                </div>
            </motion.div>
        </motion.div>
    );
}

function CustomCursor() {
    const [position, setPosition] = useState({
        x: -100,
        y: -100
    });

    const [isHovering, setIsHovering] = useState(false);

    useEffect(() => {
        const handleMouseMove = (e) => {
            setPosition({
                x: e.clientX,
                y: e.clientY
            });

            const target = e.target;

            setIsHovering(
                target instanceof Element &&
                !!target.closest(
                    'a, button, p, span, h1, h2, h3, h4, li, label, .project-card'
                )
            );
        };

        window.addEventListener('mousemove', handleMouseMove);

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
        };
    }, []);

    return (
        <div
            className={`custom-cursor-dot ${isHovering ? 'cursor-hover' : ''}`}
            style={{
                left: position.x,
                top: position.y
            }}
        />
    );
}

export default function App() {
    const [selectedProject, setSelectedProject] = useState(null);

    return <>
        <CustomCursor />
        <AnimatePresence>
            {selectedProject && (
                <ProjectModal
                    project={selectedProject}
                    onClose={() => setSelectedProject(null)}
                />
            )}
        </AnimatePresence>

        <div className="ambient ambient-one" /><div className="ambient ambient-two" /><Navbar /><main>
            <section className="hero page-wrap" id="home"><div className="hero-copy"><div className="availability"><span className="pulse" /> OPEN TO LEARNING & COLLABORATION</div><div className="hero-kicker">COMPUTER SCIENCE / WEB DEVELOPMENT</div><h1>Building<br /><span className="hollow">ideas into</span><br /><span className="lime-text">digital reality.</span></h1><p className="hero-description">I’m <strong>Ghulam Mustafa Malik</strong>, a Computer Science student and web developer exploring the space where technology, creativity and problem-solving meet.</p><div className="hero-actions"><a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={16} /></a><a className="button button-ghost" href="#about">Get to know me <ArrowDown size={15} /></a></div><div className="hero-meta"><span>BASED IN PAKISTAN</span><i /><span>ALWAYS BUILDING</span></div></div><div className="hero-visual"><div className="scene-label label-top">INTERACTIVE OBJECT <span>✳</span></div><Scene />
                <img
                    src={`${import.meta.env.BASE_URL}images/profile.png`}
                    alt="Ghulam Mustafa"
                    className="hero-avatar"
                />
                <div className="scene-label label-bottom"> <span className="tiny-dot" /> MOVE YOUR CURSOR TO INTERACT</div><div className="floating-note note-left">CREATIVE<br /><b>×</b> LOGIC</div><div className="floating-note note-right">GM<span>.</span><small>PERSONAL UNIVERSE</small></div></div><a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={14} /></a></section>

            <section className="section page-wrap" id="about">
                <SectionHeading
                    number="01"
                    eyebrow="THE PERSON BEHIND THE CODE"
                    title={<>Curiosity is my<br /><span className="muted-title">starting point.</span></>}
                    description="A computer science student exploring technology through creativity, continuous learning and practical development."
                />

                <div className="about-layout">
                    <div className="about-feature reveal">
                        <div className="feature-top">
                            <span>ABOUT / GM</span>
                            <Sparkles size={17} />
                        </div>

                        <div className="feature-monogram">
                            GM<span>.</span>
                        </div>

                        <p>
                            Learn deeply.<br />
                            Build thoughtfully.<br />
                            <em>Keep evolving.</em>
                        </p>

                        <div className="feature-ring" />

                        <div className="about-card-footer">
                            <span>CREATIVE MINDSET</span>
                            <span>01 / 06</span>
                        </div>
                    </div>

                    <div className="about-content reveal">
                        <div className="about-status">
                            <span className="about-status-dot" />
                            COMPUTER SCIENCE STUDENT
                        </div>

                        <div className="about-lead">
                            Hello, I’m <span>Ghulam Mustafa.</span>
                        </div>

                        <p>
                            I’m pursuing a <strong>BS in Computer Science at
                                Sukkur IBA University, Kandhkot Campus</strong>.
                            I enjoy understanding how technology works and
                            transforming ideas into useful digital experiences.
                        </p>

                        <p>
                            My interests include web development, programming,
                            artificial intelligence, machine learning,
                            cybersecurity and visual design. I enjoy combining
                            technical problem-solving with creative thinking.
                        </p>

                        <p>
                            I believe in learning by building. Every project
                            gives me an opportunity to explore new technologies,
                            improve my skills and develop better solutions.
                        </p>

                        <div className="about-tags">
                            <span>Web Development</span>
                            <span>AI / ML</span>
                            <span>Programming</span>
                            <span>Cybersecurity</span>
                            <span>UI / UX Design</span>
                        </div>

                        <a
                            className="text-link"
                            href={profile.github}
                            target="_blank"
                            rel="noreferrer"
                        >
                            Explore my GitHub <ArrowUpRight size={15} />
                        </a>
                    </div>
                </div>

                <div className="fact-strip reveal">
                    <div>
                        <span className="fact-number">01</span>
                        <span className="fact-label">COMPUTER SCIENCE STUDENT</span>
                    </div>

                    <div>
                        <span className="fact-number">06+</span>
                        <span className="fact-label">TECH & CREATIVE INTERESTS</span>
                    </div>

                    <div>
                        <span className="fact-number">∞</span>
                        <span className="fact-label">THINGS LEFT TO EXPLORE</span>
                    </div>
                </div>
            </section>


            <section className="section page-wrap" id="skills">
                <SectionHeading
                    number="02"
                    eyebrow="MY TECH STACK"
                    title={<>Tools for the<br /><span className="muted-title">next possibility.</span></>}
                    description="A practical mix of programming, web technologies and creative interests. I keep improving these skills through coursework and hands-on work."
                />

                <div className="skills-grid">
                    {skills.map(({ icon: Icon, title, items }, i) => (
                        <motion.div
                            className="skill-card"
                            key={title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 0.55, delay: i * 0.08 }}
                            whileHover={{ y: -8 }}
                        >
                            <div className="skill-card-top">
                                <div className="skill-icon">
                                    <Icon size={23} />
                                </div>
                                <span className="skill-count">0{i + 1}</span>
                            </div>

                            <div className="skill-card-content">
                                <h3>{title}</h3>
                                <p>{items}</p>
                            </div>

                            <div className="skill-card-bottom">
                                <span>EXPLORING & BUILDING</span>
                                <span className="skill-arrow">↗</span>
                            </div>

                            <div className="skill-line">
                                <span />
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="skills-footnote">
                    <span className="pulse" />
                    SKILLS ARE A WORK IN PROGRESS. ALWAYS LEARNING.
                </div>
            </section>

            <section className="section page-wrap" id="projects"><SectionHeading number="03" eyebrow="SELECTED WORK & BUILDS" title={<>Ideas, meet<br /><span className="muted-title">implementation.</span></>} description="A selection of academic and personal software projects. Some are ongoing builds, so the descriptions focus on their goals and technologies." /><div className="projects-grid">{projects.map((p, i) => (
                <Project
                    key={p.n}
                    p={p}
                    i={i}
                    onViewDetails={setSelectedProject}
                />
            ))}</div><div className="projects-cta reveal"><span>MORE CODE, NOTES & EXPERIMENTS ON GITHUB</span><a href={profile.github} target="_blank" rel="noreferrer">Visit GitHub <ArrowUpRight size={15} /></a></div></section>
            <section className="section page-wrap" id="journey"><SectionHeading number="04" eyebrow="THE LEARNING JOURNEY" title={<>In progress.<br /><span className="muted-title">On purpose.</span></>} description="A journey shaped by education, experimentation and the decision to keep learning beyond the classroom." /><div className="journey-layout"><div className="journey-intro reveal"><GraduationCap size={29} /><div className="journey-big">Learn.<br />Build.<br /><span>Repeat.</span></div><p>Every new concept is a chance to create something better than yesterday.</p></div><div className="timeline">{journey.map((x, i) => <div className="timeline-item reveal" key={x.title}><div className="timeline-marker">{String(i + 1).padStart(2, '0')}</div><div className="timeline-date">{x.date}</div><h3>{x.title}</h3><div className="timeline-place">{x.place}</div><p>{x.text}</p></div>)}</div></div></section>
            <section className="contact-section page-wrap" id="contact"><div className="contact-panel reveal"><div className="contact-glow" /><div className="eyebrow">05 / LET’S CONNECT</div><h2>Have a good<br />idea? <span>Let’s build.</span></h2><p>Whether it’s a project, a collaboration or a conversation about technology, I’d be glad to connect.</p><div className="contact-actions"><a className="button button-primary" href={profile.linkedin} target="_blank" rel="noreferrer">Connect on LinkedIn <ArrowUpRight size={16} /></a><a className="button button-ghost" href={profile.github} target="_blank" rel="noreferrer">Follow on GitHub <Github size={16} /></a></div><div className="contact-watermark">GM.</div></div></section></main>
        <footer className="footer page-wrap"><a className="brand" href="#home">GM<span>.</span></a><span>DESIGNED & BUILT WITH CURIOSITY · © {new Date().getFullYear()} GHULAM MUSTAFA MALIK</span>
            <div className="footer-socials">
                <a href={profile.github} aria-label="GitHub"
                    target="_blank" rel="noreferrer">
                    <Github size={18} />
                </a>

                <a href={profile.linkedin} aria-label="LinkedIn"
                    target="_blank" rel="noreferrer">
                    <Linkedin size={18} />
                </a>

                <a
                    href="https://www.facebook.com/ghulammustafa.km"
                    aria-label="Facebook"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    <Facebook size={18} />
                </a>

                <a
                    href="https://www.instagram.com/gh_mustafa_11/"
                    aria-label="Instagram"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    <Instagram size={18} />
                </a>

                <a
                    href="https://www.tiktok.com/@malikkm11"
                    aria-label="TikTok"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    <Music2 size={18} />
                </a>
            </div>
        </footer><Reveal /></>
}