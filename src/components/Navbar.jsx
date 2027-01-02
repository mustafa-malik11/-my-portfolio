
import { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight, Download } from 'lucide-react';

export default function Navbar() {
    const [open, setOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('');

    const links = [
        ['About', '#about'],
        ['Skills', '#skills'],
        ['Projects', '#projects'],
        ['Journey', '#journey']
    ];

    useEffect(() => {
        const sections = links
            .map(([, href]) => document.querySelector(href))
            .filter(Boolean);

        const observer = new IntersectionObserver(
            (entries) => {
                const visibleSections = entries
                    .filter((entry) => entry.isIntersecting)
                    .sort(
                        (a, b) =>
                            a.boundingClientRect.top -
                            b.boundingClientRect.top
                    );

                if (visibleSections.length > 0) {
                    setActiveSection(`#${visibleSections[0].target.id}`);
                }
            },
            {
                rootMargin: '-25% 0px -60% 0px',
                threshold: 0
            }
        );

        sections.forEach((section) => observer.observe(section));

        return () => observer.disconnect();
    }, []);

    return (
        <nav className="nav-shell">
            <a
                className="brand"
                href="#home"
                onClick={() => setOpen(false)}
            >
                GM<span>.</span>
            </a>

            <div className={`nav-links ${open ? 'is-open' : ''}`}>
                {links.map(([name, href]) => (
                    <a
                        key={href}
                        href={href}
                        className={activeSection === href ? 'active' : ''}
                        onClick={() => setOpen(false)}
                    >
                        {name}
                    </a>
                ))}
            </div>


            <a
                className="nav-resume magnetic-button"
                href={`${import.meta.env.BASE_URL}Ghulam_Mustafa_Malik_Resume.pdf`}
                download
                onClick={() => setOpen(false)}
            >
                Resume <Download size={14} />
            </a>

            <a
                className="nav-contact magnetic-button"
                href="#contact"
                onClick={() => setOpen(false)}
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
                Let's connect <ArrowUpRight size={14} />
            </a>

            <button
                className="menu-toggle"
                onClick={() => setOpen(!open)}
                aria-label="Toggle navigation"
                aria-expanded={open}
            >
                {open ? <X /> : <Menu />}
            </button>
        </nav>
    );
}
