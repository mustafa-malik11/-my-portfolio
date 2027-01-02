import { useState, useRef, useEffect } from 'react';
export default function DeveloperTerminal() {
    const [command, setCommand] = useState('');
    const [history, setHistory] = useState([]);
    const [historyIndex, setHistoryIndex] = useState(-1);
    const terminalBodyRef = useRef(null);

    const handleKeyDown = (e) => {
        if (e.key === 'ArrowUp') {
            e.preventDefault();

            setHistoryIndex((prevIndex) => {
                const nextIndex = Math.min(
                    prevIndex + 1,
                    history.length - 1
                );

                if (history.length > 0) {
                    setCommand(
                        history[history.length - 1 - nextIndex].command
                    );
                }

                return nextIndex;
            });
        }

        if (e.key === 'ArrowDown') {
            e.preventDefault();

            setHistoryIndex((prevIndex) => {
                if (prevIndex <= 0) {
                    setCommand('');
                    return -1;
                }

                const nextIndex = prevIndex - 1;

                setCommand(
                    history[history.length - 1 - nextIndex].command
                );

                return nextIndex;
            });
        }
    };

    const commands = {
        help: `Available commands:
about     - About me
skills    - Technical skills
projects  - View my projects
contact   - Contact information
resume    - Download my resume
clear     - Clear terminal`,

        about: `Hello! I'm a developer passionate about building
modern websites and interactive digital experiences.`,


        skills: `TECHNICAL SKILLS

[01] WEB DEVELOPMENT
     HTML · CSS · JavaScript

[02] PROGRAMMING
     C++ · Python

[03] AI & MACHINE LEARNING
     Deep Learning · LLMs · Model Experiments

[04] VISUAL DESIGN
     Graphic Design · UI Thinking · HCI · Computer Graphics

[05] CYBERSECURITY
     Security Fundamentals · Web Security

[06] TOOLS & DATA
     SQL · MongoDB · GitHub

[07] CORE COMPUTER SCIENCE
     Analysis of Algorithms
     Parallel & Distributed Computing

STATUS: ALWAYS LEARNING.`,

        projects: `Explore the Projects section of this portfolio
to see my work and experiments.`,

        contact: `Let's connect!
Visit the Contact section to send me a message.`,

        resume: 'Downloading resume...'
    };

    useEffect(() => {
        if (terminalBodyRef.current) {
            terminalBodyRef.current.scrollTop =
                terminalBodyRef.current.scrollHeight;
        }
    }, [history]);

    const handleCommand = (e) => {
        e.preventDefault();

        const input = command.trim();
        if (!input) return;

        const currentCommand = input.toLowerCase();

        if (currentCommand === 'clear') {
            setHistory([]);
            setCommand('');
            return;
        }

        const output = commands[currentCommand] ||
            `Command not found: ${input}. Type "help" to see available commands.`;
        if (currentCommand === 'resume') {
            const link = document.createElement('a');

            link.href = `${import.meta.env.BASE_URL}Ghulam_Mustafa_Malik_Resume.pdf`;
            link.download = 'Ghulam_Mustafa_Malik_Resume.pdf';

            link.click();
        }

        setHistory((prev) => [
            ...prev,
            {
                command: input,
                output
            }
        ]);

        setHistoryIndex(-1);
        setCommand('');
    };

    return (
        <section className="terminal-section page-wrap" id="terminal">
            <div className="terminal-window">

                <div className="terminal-header">
                    <div className="terminal-dots">
                        <span />
                        <span />
                        <span />
                    </div>
                    <span>developer@portfolio:~</span>
                </div>

                <div className="terminal-body" ref={terminalBodyRef}>

                    <div className="terminal-welcome">
                        <p>Welcome to my developer terminal.</p>
                        <p>Type <strong>help</strong> to see available commands.</p>
                    </div>

                    {history.map((item, index) => (
                        <div key={index} className="terminal-output">
                            <p>
                                <span className="terminal-prompt">
                                    guest@portfolio:~$
                                </span>{' '}
                                {item.command}
                            </p>

                            <pre>{item.output}</pre>
                        </div>
                    ))}

                    <form
                        onSubmit={handleCommand}
                        className="terminal-input-line"
                    >
                        <label className="terminal-prompt">
                            guest@portfolio:~$
                        </label>

                        <input
                            value={command}
                            onChange={(e) => setCommand(e.target.value)}
                            onKeyDown={handleKeyDown}
                            placeholder="type a command..."
                            autoComplete="off"
                            spellCheck="false"
                        />
                    </form>

                </div>
            </div>
        </section>
    );
}
