import DeveloperTerminal from './components/DeveloperTerminal';
import emailjs from '@emailjs/browser';
import { useEffect, useRef, useState, lazy, Suspense } from 'react';
import {
    LazyMotion,
    domAnimation,
    m,
    AnimatePresence,
    useMotionValue,
    useSpring,
    useScroll,
    useTransform
} from 'framer-motion';

import {
    ArrowDown,
    ArrowUp,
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
    Sparkles,
    Download
} from 'lucide-react';

const Scene = lazy(() => import('./components/Scene.jsx'));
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
            '/images/projects/academic-project-01-landing.webp',
            '/images/projects/academic-project-02-dashboard.webp',
            '/images/projects/academic-project-03-prediction-form.webp',
            '/images/projects/academic-project-04-prediction-result.webp'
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
            '/images/projects/SecureVault/securevault-01-login.webp',
            '/images/projects/SecureVault/securevault-02-vault-dashboard.webp',
            '/images/projects/SecureVault/securevault-03-file-browser.webp',
            '/images/projects/SecureVault/securevault-04-fingerprint-success.webp'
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
            '/images/projects/SchoolManagement/school-01-landing-page.webp',
            '/images/projects/SchoolManagement/school-02-admin-dashboard.webp',
            '/images/projects/SchoolManagement/school-03-student-management.webp',
            '/images/projects/SchoolManagement/school-04-results-reports.webp'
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
            '/images/projects/SmartConnect/smartconnect-01-welcome-screen.webp',
            '/images/projects/SmartConnect/smartconnect-02-home-dashboard.webp',
            '/images/projects/SmartConnect/smartconnect-03-projector-remote.webp',
            '/images/projects/SmartConnect/smartconnect-04-my-devices.webp'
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

function Reveal() {
    useEffect(() => {
        document.documentElement.classList.add('motion-ready');

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        if (
                            entry.target.matches('.section, .contact-section')
                        ) {
                            entry.target.classList.add('section-entered');
                        } else {
                            entry.target.classList.add('visible');
                        }

                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.12,
                rootMargin: '0px 0px -50px 0px'
            }
        );

        document
            .querySelectorAll('.reveal, .section, .contact-section')
            .forEach((element) => {
                observer.observe(element);
            });

        return () => {
            observer.disconnect();
            document.documentElement.classList.remove('motion-ready');
        };
    }, []);

    return null;
}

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
        <m.article
            layout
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
            exit={{
                opacity: 0,
                y: 25,
                scale: 0.94
            }}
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
                        className="project-details-button magnetic-button"
                        onClick={() => onViewDetails(p)}
                        onPointerMove={(e) => {
                            if (e.pointerType !== 'mouse') return;

                            const rect = e.currentTarget.getBoundingClientRect();

                            const x = e.clientX - rect.left - rect.width / 2;
                            const y = e.clientY - rect.top - rect.height / 2;

                            e.currentTarget.style.transform =
                                `translate(${x * 0.18}px, ${y * 0.18}px)`;
                        }}
                        onPointerLeave={(e) => {
                            e.currentTarget.style.transform = 'translate(0px, 0px)';
                        }}
                    >
                        View Case Study
                        <ArrowUpRight size={16} />
                    </button>
                </div>
            </div>
        </m.article>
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
        <m.div
            className="project-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
        >
            <m.div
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
            </m.div>
        </m.div>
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

function MagneticButton({ href, className, children }) {
    const handlePointerMove = (e) => {
        if (e.pointerType !== 'mouse') return;

        const rect = e.currentTarget.getBoundingClientRect();

        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        e.currentTarget.style.transform =
            `translate(${x * 0.18}px, ${y * 0.18}px)`;
    };

    const handlePointerLeave = (e) => {
        e.currentTarget.style.transform = 'translate(0px, 0px)';
    };

    return (
        <a
            href={href}
            className={className}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
        >
            {children}
        </a>
    );
}



function TimelineCard({ x, i }) {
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

        const xPos = e.clientX - rect.left;
        const yPos = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        rotateX.set(((centerY - yPos) / centerY) * 6);
        rotateY.set(((xPos - centerX) / centerX) * 6);

        e.currentTarget.style.setProperty('--spotlight-x', `${xPos}px`);
        e.currentTarget.style.setProperty('--spotlight-y', `${yPos}px`);
    };

    const handlePointerLeave = () => {
        rotateX.set(0);
        rotateY.set(0);
    };

    return (
        <m.div
            className="timeline-item reveal"
            style={{
                rotateX,
                rotateY,
                transformPerspective: 1000
            }}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
                duration: 0.65,
                delay: i * 0.18
            }}
            whileHover={{ y: -5 }}
        >
            <div className="timeline-item-spotlight" />

            <div className="timeline-marker">
                <span>{String(i + 1).padStart(2, '0')}</span>
            </div>

            <div className="timeline-date">{x.date}</div>

            <h3>{x.title}</h3>

            <div className="timeline-place">{x.place}</div>

            <p>{x.text}</p>

            <div className="timeline-card-footer">
                <span>LEARNING IN PROGRESS</span>
                <span>↗</span>
            </div>
        </m.div>
    );
}


function AnimatedCounter({ value, suffix = '' }) {
    const [count, setCount] = useState(0);
    const [start, setStart] = useState(false);
    const counterRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setStart(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.5 }
        );

        if (counterRef.current) {
            observer.observe(counterRef.current);
        }

        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (!start) return;

        const duration = 1800;
        const startTime = performance.now();

        let frame;

        const updateCounter = (currentTime) => {
            const progress = Math.min(
                (currentTime - startTime) / duration,
                1
            );

            const eased = 1 - Math.pow(1 - progress, 4);

            setCount(Math.floor(eased * value));

            if (progress < 1) {
                frame = requestAnimationFrame(updateCounter);
            }
        };

        frame = requestAnimationFrame(updateCounter);

        return () => cancelAnimationFrame(frame);
    }, [start, value]);

    return (
        <span className="fact-number" ref={counterRef}>
            {String(count).padStart(2, '0')}{suffix}
        </span>
    );
}

function ScrollProgress() {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const updateProgress = () => {
            const scrollTop = window.scrollY;
            const documentHeight =
                document.documentElement.scrollHeight -
                window.innerHeight;

            const percentage = documentHeight > 0
                ? (scrollTop / documentHeight) * 100
                : 0;

            setProgress(percentage);
        };

        window.addEventListener('scroll', updateProgress);
        updateProgress();

        return () => {
            window.removeEventListener('scroll', updateProgress);
        };
    }, []);

    return (
        <div className="scroll-progress">
            <div
                className="scroll-progress-bar"
                style={{ width: `${progress}%` }}
            />
        </div>
    );
}

function BackToTop() {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setVisible(window.scrollY > 400);
        };

        window.addEventListener('scroll', handleScroll);
        handleScroll();

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    if (!visible) return null;

    return (
        <m.button
            className="back-to-top"
            onClick={() =>
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                })
            }
            initial={{ opacity: 0, y: 20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.8 }}
            aria-label="Back to top"
        >
            <ArrowUp size={20} />
        </m.button>
    );
}

function PageLoader() {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setLoading(false);
        }, 1800);

        return () => clearTimeout(timer);
    }, []);

    return (
        <AnimatePresence>
            {loading && (
                <m.div
                    className="page-loader"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <m.div
                        className="loader-content"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <span className="loader-name">GM.</span>
                        <span className="loader-text">
                            BUILDING DIGITAL EXPERIENCES
                        </span>
                        <div className="loader-line">
                            <m.div
                                initial={{ width: '0%' }}
                                animate={{ width: '100%' }}
                                transition={{ duration: 1.5 }}
                            />
                        </div>
                    </m.div>
                </m.div>
            )}
        </AnimatePresence>
    );
}


function GitHubShowcase() {
    const [repos, setRepos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const controller = new AbortController();

        const fetchRepositories = async () => {
            try {
                setLoading(true);
                setError('');

                const response = await fetch(
                    'https://api.github.com/users/mustafa-malik11/repos?sort=updated&per_page=100',
                    { signal: controller.signal }
                );

                if (!response.ok) {
                    const details = await response.json().catch(() => ({}));

                    throw new Error(
                        `GitHub API Error ${response.status}: ${details.message || response.statusText
                        }`
                    );
                }

                const data = await response.json();

                const publicRepos = data
                    .filter((repo) => !repo.fork)
                    .slice(0, 6);

                setRepos(publicRepos);

            } catch (err) {
                if (err.name !== 'AbortError') {
                    console.error('GitHub Fetch Error:', err);
                    setError(err.message);
                }

            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        };

        fetchRepositories();

        return () => controller.abort();

    }, []);


    return (
        <div className="github-showcase reveal">

            <div className="github-showcase-heading">
                <div>
                    <span className="eyebrow">NOTES & EXPERIMENTS ON GITHUB</span>
                    <h3>Latest repositories<span>.</span></h3>
                </div>

                <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer"
                    className="github-all-link"
                >
                    View All <ArrowUpRight size={16} />
                </a>
            </div>

            {loading && (
                <div className="github-message">
                    Loading GitHub repositories...
                </div>
            )}

            {error && (
                <div className="github-message">
                    {error}
                </div>
            )}

            {!loading && !error && repos.length === 0 && (
                <div className="github-message">
                    No public repositories found.
                </div>
            )}

            {!loading && !error && repos.length > 0 && (
                <div className="github-repo-grid">
                    {repos.map((repo) => (
                        <a
                            key={repo.id}
                            href={repo.html_url}
                            target="_blank"
                            rel="noreferrer"
                            className="github-repo-card"
                        >
                            <div className="github-repo-top">
                                <Github size={20} />
                                <ArrowUpRight size={17} />
                            </div>

                            <h4>{repo.name}</h4>

                            <p>
                                {repo.description || 'No description added yet.'}
                            </p>

                            <div className="github-repo-footer">
                                <span>
                                    <i />
                                    {repo.language || 'Other'}
                                </span>
                                <span>★ {repo.stargazers_count}</span>
                                <span>⑂ {repo.forks_count}</span>
                            </div>
                        </a>
                    ))}
                </div>
            )}
        </div>
    );

}

function LazyScene() {
    const containerRef = useRef(null);
    const [shouldLoad, setShouldLoad] = useState(false);

    useEffect(() => {
        const element = containerRef.current;

        if (!element) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setShouldLoad(true);
                    observer.disconnect();
                }
            },
            {
                rootMargin: '200px'
            }
        );

        observer.observe(element);

        return () => observer.disconnect();
    }, []);

    return (
        <div ref={containerRef} className="scene-lazy-container">
            {shouldLoad && (
                <Suspense fallback={null}>
                    <Scene />
                </Suspense>
            )}
        </div>
    );
}

export default function App() {

    const [selectedProject, setSelectedProject] = useState(null);
    const [projectFilter, setProjectFilter] = useState('ALL');

    const [contactForm, setContactForm] = useState({
        from_name: '',
        from_email: '',
        subject: '',
        message: ''
    });

    const [contactStatus, setContactStatus] = useState('');
    const [isSending, setIsSending] = useState(false);

    const visibleProjects = projects.filter((project) => {
        if (projectFilter === 'ALL') return true;

        if (projectFilter === 'ACADEMIC') {
            return project.status === 'ACADEMIC PROJECT';
        }

        return project.cat.includes(projectFilter);
    });
    const aboutRotateX = useSpring(useMotionValue(0), {
        stiffness: 180,
        damping: 22
    });

    const aboutRotateY = useSpring(useMotionValue(0), {
        stiffness: 180,
        damping: 22
    });

    const avatarRotateX = useSpring(useMotionValue(0), {
        stiffness: 120,
        damping: 18
    });

    const avatarRotateY = useSpring(useMotionValue(0), {
        stiffness: 120,
        damping: 18
    });

    const handleAvatarMove = (e) => {
        if (e.pointerType !== 'mouse') return;

        const rect = e.currentTarget.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        avatarRotateX.set(((centerY - y) / centerY) * 7);
        avatarRotateY.set(((x - centerX) / centerX) * 7);

        e.currentTarget.style.setProperty(
            '--avatar-spotlight-x',
            `${x}px`
        );

        e.currentTarget.style.setProperty(
            '--avatar-spotlight-y',
            `${y}px`
        );
    };

    const handleAvatarLeave = () => {
        avatarRotateX.set(0);
        avatarRotateY.set(0);
    };


    const handleAboutMove = (e) => {
        if (e.pointerType !== 'mouse') return;

        const rect = e.currentTarget.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        aboutRotateX.set(((centerY - y) / centerY) * 7);
        aboutRotateY.set(((x - centerX) / centerX) * 7);

        e.currentTarget.style.setProperty('--spotlight-x', `${x}px`);
        e.currentTarget.style.setProperty('--spotlight-y', `${y}px`);
    };

    const handleAboutLeave = () => {
        aboutRotateX.set(0);
        aboutRotateY.set(0);
    };


    const handleContactChange = (e) => {
        const { name, value } = e.target;

        setContactForm((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleContactSubmit = async (e) => {
        e.preventDefault();

        setIsSending(true);
        setContactStatus('');

        try {
            await emailjs.send(
                import.meta.env.VITE_EMAILJS_SERVICE_ID,
                import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
                contactForm,
                import.meta.env.VITE_EMAILJS_PUBLIC_KEY
            );

            setContactStatus('success');

            setContactForm({
                from_name: '',
                from_email: '',
                subject: '',
                message: ''
            });

        } catch (error) {
            console.error('EmailJS Error:', error);
            setContactStatus('error');

        } finally {
            setIsSending(false);
        }
    };

    const heroRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: heroRef,
        offset: ['start start', 'end start'],
        layoutEffect: false
    });

    const sceneY = useTransform(
        scrollYProgress,
        [0, 1],
        [0, 100]
    );

    const sceneRotate = useTransform(
        scrollYProgress,
        [0, 1],
        [0, 12]
    );




    return (
        <LazyMotion features={domAnimation}>
            <>
                <ScrollProgress />
                <BackToTop />
                <PageLoader />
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

                    <section
                        ref={heroRef}
                        className="hero page-wrap"
                        id="home"
                    >

                        <div className="hero-copy">

                            <m.div
                                className="availability"
                                initial={{ opacity: 0, y: 25, filter: 'blur(8px)' }}
                                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                                transition={{ duration: 0.7, delay: 1.9 }}
                            >
                                <span className="pulse" />
                                OPEN TO LEARNING & COLLABORATION
                            </m.div>

                            <m.div
                                className="hero-kicker"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.7, delay: 2.05 }}
                            >
                                COMPUTER SCIENCE / WEB DEVELOPMENT
                            </m.div>

                            <m.h1
                                initial={{ opacity: 0, y: 45, filter: 'blur(12px)' }}
                                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                                transition={{
                                    duration: 1,
                                    delay: 2.15,
                                    ease: [0.22, 1, 0.36, 1]
                                }}
                            >
                                Building<br />
                                <span className="hollow">ideas into</span><br />
                                <span className="lime-text">digital reality.</span>
                            </m.h1>

                            <m.p
                                className="hero-description"
                                initial={{ opacity: 0, y: 25 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 2.4 }}
                            >
                                I’m <strong>Ghulam Mustafa Malik</strong>, a Computer Science
                                student and web developer exploring the space where
                                technology, creativity and problem-solving meet.
                            </m.p>

                            <m.div
                                className="hero-actions"
                                initial={{ opacity: 0, y: 25 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 2.6 }}
                            >
                                <MagneticButton
                                    className="button button-primary magnetic-button"
                                    href="#projects"
                                >
                                    Explore my work <ArrowUpRight size={16} />
                                </MagneticButton>

                                <MagneticButton
                                    className="button button-ghost magnetic-button"
                                    href="#about"
                                >
                                    Get to know me <ArrowDown size={15} />
                                </MagneticButton>



                                <MagneticButton
                                    className="button button-resume magnetic-button"
                                    href={`${import.meta.env.BASE_URL}Ghulam_Mustafa_Malik_Resume.pdf`}
                                >
                                    Download Resume <Download size={16} />
                                </MagneticButton>


                            </m.div>

                            <m.div
                                className="hero-meta"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 0.8, delay: 2.85 }}
                            >
                                <span>BASED IN PAKISTAN</span>
                                <i />
                                <span>ALWAYS BUILDING</span>
                            </m.div>

                        </div>

                        <div
                            className="hero-visual"
                            onPointerMove={handleAvatarMove}
                            onPointerLeave={handleAvatarLeave}
                        >
                            <div className="scene-label label-top">
                                INTERACTIVE OBJECT <span>✳</span>
                            </div>

                            <m.div
                                style={{
                                    y: sceneY,
                                    rotate: sceneRotate
                                }}
                                className="scene-scroll-effect"
                            >
                                <LazyScene />
                            </m.div>

                            <m.div
                                className="hero-avatar-tilt"
                                style={{
                                    rotateX: avatarRotateX,
                                    rotateY: avatarRotateY,
                                    transformPerspective: 1000
                                }}
                            >
                                <img
                                    src={`${import.meta.env.BASE_URL}images/profile.webp`}
                                    alt="Ghulam Mustafa"
                                    className="hero-avatar"
                                />
                            </m.div>

                            <div className="scene-label label-bottom">
                                <span className="tiny-dot" />
                                MOVE YOUR CURSOR TO INTERACT
                            </div>

                            <div className="floating-note note-left">
                                CREATIVE<br /><b>×</b> LOGIC
                            </div>

                            <div className="floating-note note-right">
                                GM<span>.</span>
                                <small>PERSONAL UNIVERSE</small>
                            </div>
                        </div>

                        <a className="scroll-cue" href="#about">
                            <span>SCROLL TO EXPLORE</span>
                            <ArrowDown size={14} />
                        </a>

                    </section>


                    <section className="section page-wrap" id="about">
                        <SectionHeading
                            number="01"
                            eyebrow="THE PERSON BEHIND THE CODE"
                            title={<>Curiosity is my<br /><span className="muted-title">starting point.</span></>}
                            description="A computer science student exploring technology through creativity, continuous learning and practical development."
                        />

                        <div className="about-layout">
                            <m.div
                                className="about-feature reveal"

                                style={{
                                    rotateX: aboutRotateX,
                                    rotateY: aboutRotateY,
                                    transformPerspective: 1000
                                }}
                                onPointerMove={handleAboutMove}
                                onPointerLeave={handleAboutLeave}
                            >
                                <div className="about-feature-spotlight" />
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
                            </m.div>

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
                                    className="text-link magnetic-button"
                                    href={profile.github}
                                    target="_blank"
                                    rel="noreferrer"
                                    onPointerMove={(e) => {
                                        if (e.pointerType !== 'mouse') return;

                                        const rect = e.currentTarget.getBoundingClientRect();
                                        const x = e.clientX - rect.left - rect.width / 2;
                                        const y = e.clientY - rect.top - rect.height / 2;

                                        e.currentTarget.style.transform =
                                            `translate(${x * 0.18}px, ${y * 0.18}px)`;
                                    }}
                                    onPointerLeave={(e) => {
                                        e.currentTarget.style.transform = 'translate(0px, 0px)';
                                    }}
                                >
                                    Explore my GitHub <ArrowUpRight size={15} />
                                </a>
                            </div>
                        </div>


                        <div className="fact-strip reveal">
                            <div>
                                <AnimatedCounter value={1} />
                                <span className="fact-label">
                                    COMPUTER SCIENCE STUDENT
                                </span>
                            </div>

                            <div>
                                <AnimatedCounter value={6} suffix="+" />
                                <span className="fact-label">
                                    TECH & CREATIVE INTERESTS
                                </span>
                            </div>

                            <div>
                                <span className="fact-number">∞</span>
                                <span className="fact-label">
                                    THINGS LEFT TO EXPLORE
                                </span>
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
                                <SkillCard
                                    key={title}
                                    Icon={Icon}
                                    title={title}
                                    items={items}
                                    i={i}
                                />
                            ))}
                        </div>

                        <div className="skills-footnote">
                            <span className="pulse" />
                            SKILLS ARE A WORK IN PROGRESS. ALWAYS LEARNING.
                        </div>
                    </section>

                    <section className="section page-wrap" id="projects"><SectionHeading number="03" eyebrow="SELECTED WORK & BUILDS" title={<>Ideas, meet<br /><span className="muted-title">implementation.</span></>} description="A selection of academic and personal software projects. Some are ongoing builds, so the descriptions focus on their goals and technologies." />
                        <div className="project-filters reveal" role="group" aria-label="Filter projects">
                            {[
                                ['ALL', 'All Projects'],
                                ['ACADEMIC', 'Academic'],
                                ['ANDROID', 'Android'],
                                ['DESKTOP', 'Desktop']
                            ].map(([value, label]) => (
                                <button
                                    key={value}
                                    type="button"
                                    className={`project-filter-button ${projectFilter === value ? 'active' : ''
                                        }`}
                                    onClick={() => setProjectFilter(value)}
                                    aria-pressed={projectFilter === value}
                                >
                                    {label}
                                </button>
                            ))}
                        </div>

                        <div className="projects-grid">
                            <AnimatePresence initial={false}>
                                {visibleProjects.map((p, i) => (
                                    <Project
                                        key={p.n}
                                        p={p}
                                        i={i}
                                        onViewDetails={setSelectedProject}
                                    />
                                ))}
                            </AnimatePresence>
                        </div>
                        <div className="projects-cta reveal">
                            <span>MORE CODE, NOTES & EXPERIMENTS ON GITHUB</span>
                            <a href={profile.github} target="_blank" rel="noreferrer">
                                Visit GitHub <ArrowUpRight size={15} />
                            </a>
                        </div>
                        <GitHubShowcase />
                    </section>

                    <section className="section page-wrap" id="journey">
                        <SectionHeading number="04" eyebrow="THE LEARNING JOURNEY" title={<>In progress.<br />
                            <span className="muted-title">On purpose.</span>
                        </>}
                            description="A journey shaped by education, experimentation and the decision to keep learning beyond the classroom." /><div className="journey-layout"><div className="journey-intro reveal"><GraduationCap size={29} /><div className="journey-big">Learn.<br />Build.<br /><span>Repeat.</span></div><p>Every new concept is a chance to create something better than yesterday.</p></div>
                            <div className="timeline">
                                {journey.map((x, i) => (
                                    <TimelineCard
                                        key={x.title}
                                        x={x}
                                        i={i}
                                    />
                                ))}
                            </div>
                        </div>
                    </section>

                    <DeveloperTerminal />
                    <section className="contact-section page-wrap" id="contact">
                        <div className="contact-panel reveal">

                            <div className="contact-glow" />

                            <div className="contact-layout">

                                {/* LEFT SIDE */}
                                <div className="contact-info">

                                    <div className="eyebrow">05 / LET’S CONNECT</div>

                                    <h2>
                                        Have a good<br />
                                        idea? <span>Let’s build.</span>
                                    </h2>

                                    <p>
                                        Whether it’s a project, a collaboration or a
                                        conversation about technology, I’d be glad to connect.
                                        Send me a message and let's talk.
                                    </p>

                                    <div className="contact-actions">

                                        <a
                                            className="button button-primary magnetic-button"
                                            href={profile.linkedin}
                                            target="_blank"
                                            rel="noreferrer"
                                            onPointerMove={(e) => {
                                                if (e.pointerType !== 'mouse') return;
                                                const rect = e.currentTarget.getBoundingClientRect();
                                                const x = e.clientX - rect.left - rect.width / 2;
                                                const y = e.clientY - rect.top - rect.height / 2;
                                                e.currentTarget.style.transform =
                                                    `translate(${x * 0.18}px, ${y * 0.18}px)`;
                                            }}
                                            onPointerLeave={(e) => {
                                                e.currentTarget.style.transform = 'translate(0px, 0px)';
                                            }}
                                        >
                                            Connect on LinkedIn <ArrowUpRight size={16} />
                                        </a>

                                        <a
                                            className="button button-ghost magnetic-button"
                                            href={profile.github}
                                            target="_blank"
                                            rel="noreferrer"
                                            onPointerMove={(e) => {
                                                if (e.pointerType !== 'mouse') return;
                                                const rect = e.currentTarget.getBoundingClientRect();
                                                const x = e.clientX - rect.left - rect.width / 2;
                                                const y = e.clientY - rect.top - rect.height / 2;
                                                e.currentTarget.style.transform =
                                                    `translate(${x * 0.18}px, ${y * 0.18}px)`;
                                            }}
                                            onPointerLeave={(e) => {
                                                e.currentTarget.style.transform = 'translate(0px, 0px)';
                                            }}
                                        >
                                            Follow on GitHub <Github size={16} />
                                        </a>

                                    </div>
                                </div>

                                {/* RIGHT SIDE: CONTACT FORM */}
                                <form className="contact-form" onSubmit={handleContactSubmit}>

                                    <div className="contact-form-heading">
                                        <span className="contact-form-label">GET IN TOUCH</span>
                                        <h3>Send a message <span>↗</span></h3>
                                        <p>Have something in mind? Write to me.</p>
                                    </div>

                                    <div className="contact-input-row">

                                        <div className="contact-field">
                                            <label htmlFor="contact-name">YOUR NAME</label>
                                            <input
                                                id="contact-name"
                                                type="text"
                                                name="from_name"
                                                placeholder="Enter your name"
                                                value={contactForm.from_name}
                                                onChange={handleContactChange}
                                                required
                                            />
                                        </div>

                                        <div className="contact-field">
                                            <label htmlFor="contact-email">YOUR EMAIL</label>
                                            <input
                                                id="contact-email"
                                                type="email"
                                                name="from_email"
                                                placeholder="Enter your email"
                                                value={contactForm.from_email}
                                                onChange={handleContactChange}
                                                required
                                            />
                                        </div>

                                    </div>

                                    <div className="contact-field">
                                        <label htmlFor="contact-subject">SUBJECT</label>
                                        <input
                                            id="contact-subject"
                                            type="text"
                                            name="subject"
                                            placeholder="What is this about?"
                                            value={contactForm.subject}
                                            onChange={handleContactChange}
                                            required
                                        />
                                    </div>

                                    <div className="contact-field">
                                        <label htmlFor="contact-message">YOUR MESSAGE</label>
                                        <textarea
                                            id="contact-message"
                                            name="message"
                                            placeholder="Write your message here..."
                                            rows="5"
                                            value={contactForm.message}
                                            onChange={handleContactChange}
                                            required
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        className="contact-submit"
                                        disabled={isSending}
                                    >
                                        {isSending ? 'SENDING MESSAGE...' : 'SEND MESSAGE'}
                                        <ArrowUpRight size={17} />
                                    </button>

                                    {contactStatus === 'success' && (
                                        <div className="contact-feedback success">
                                            <span>✓</span> Your message has been sent successfully!
                                        </div>
                                    )}

                                    {contactStatus === 'error' && (
                                        <div className="contact-feedback error">
                                            Unable to send your message. Please try again.
                                        </div>
                                    )}

                                </form>

                            </div>

                            <div className="contact-watermark">GM.</div>

                        </div>
                    </section>
                </main>


                <footer className="footer page-wrap">

                    <div className="footer-main">

                        <div className="footer-brand-area">
                            <a className="brand footer-logo" href="#home">
                                GM<span>.</span>
                            </a>

                            <p className="footer-tagline">
                                Building ideas into digital experiences.
                            </p>

                            <span className="footer-availability">
                                <span className="footer-status-dot" />
                                OPEN TO LEARNING & COLLABORATION
                            </span>
                        </div>

                        <div className="footer-social-area">

                            <span className="footer-social-heading">
                                FIND ME ONLINE
                            </span>

                            <div className="footer-socials">

                                <a href={profile.github} aria-label="GitHub"
                                    target="_blank" rel="noreferrer">
                                    <Github size={18} />
                                </a>

                                <a href={profile.linkedin} aria-label="LinkedIn"
                                    target="_blank" rel="noreferrer">
                                    <Linkedin size={18} />
                                </a>

                                <a href="https://www.facebook.com/ghulammustafa.km"
                                    aria-label="Facebook" target="_blank"
                                    rel="noopener noreferrer">
                                    <Facebook size={18} />
                                </a>

                                <a href="https://www.instagram.com/gh_mustafa_11/"
                                    aria-label="Instagram" target="_blank"
                                    rel="noopener noreferrer">
                                    <Instagram size={18} />
                                </a>

                                <a href="https://www.tiktok.com/@malikkm11"
                                    aria-label="TikTok" target="_blank"
                                    rel="noopener noreferrer">
                                    <Music2 size={18} />
                                </a>

                            </div>

                            <a className="footer-contact-link" href="#contact">
                                LET'S TALK <ArrowUpRight size={14} />
                            </a>

                        </div>

                    </div>

                    <div className="footer-bottom">

                        <span>
                            © {new Date().getFullYear()} GHULAM MUSTAFA MALIK
                        </span>

                        <span className="footer-built">
                            DESIGNED & BUILT WITH CURIOSITY
                        </span>

                        <a href="#home" className="footer-top-link">
                            BACK TO TOP <ArrowUp size={14} />
                        </a>

                    </div>

                </footer>

                <Reveal />
            </>
        </LazyMotion>
    );
}


function SkillCard({ Icon, title, items, i }) {
    const rotateX = useSpring(useMotionValue(0), {
        stiffness: 180,
        damping: 22
    });

    const rotateY = useSpring(useMotionValue(0), {
        stiffness: 180,
        damping: 22
    });

    const technologies = items.split('·').map(item => item.trim());

    const handlePointerMove = (e) => {
        if (e.pointerType !== 'mouse') return;

        const rect = e.currentTarget.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        rotateX.set(((centerY - y) / centerY) * 7);
        rotateY.set(((x - centerX) / centerX) * 7);

        e.currentTarget.style.setProperty('--spotlight-x', `${x}px`);
        e.currentTarget.style.setProperty('--spotlight-y', `${y}px`);
    };

    const handlePointerLeave = () => {
        rotateX.set(0);
        rotateY.set(0);
    };

    return (
        <m.div
            className="skill-card"
            style={{
                rotateX,
                rotateY,
                transformPerspective: 1000
            }}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: i * 0.08 }}
            whileHover={{ y: -8 }}
        >
            <div className="skill-card-spotlight" />

            <div className="skill-card-top">
                <div className="skill-icon">
                    <Icon size={23} />
                </div>

                <span className="skill-count">
                    0{i + 1}
                </span>
            </div>

            <div className="skill-card-content">
                <h3>{title}</h3>

                <div className="skill-tech-list">
                    {technologies.map((tech, index) => (
                        <m.span
                            key={tech}
                            className="skill-tech-chip"
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{
                                duration: 0.35,
                                delay: (i * 0.08) + (index * 0.07)
                            }}
                            whileHover={{
                                y: -4,
                                scale: 1.06
                            }}
                        >
                            {tech}
                        </m.span>
                    ))}
                </div>
            </div>

            <div className="skill-card-bottom">
                <span>EXPLORING & BUILDING</span>
                <span className="skill-arrow">↗</span>
            </div>

            <div className="skill-line">
                <span />
            </div>
        </m.div>
    );
}
