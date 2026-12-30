
import { m } from 'framer-motion';

export default function SectionHeading({
    number,
    eyebrow,
    title,
    description
}) {
    return (
        <div className="section-heading reveal">
            <div>
                <div className="eyebrow">
                    <span>{number}</span> / {eyebrow}
                </div>

                <m.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.6 }}
                    variants={{
                        hidden: {},
                        visible: {
                            transition: {
                                staggerChildren: 0.12
                            }
                        }
                    }}
                >
                    <m.h2
                        variants={{
                            hidden: {
                                opacity: 0,
                                y: 45,
                                filter: 'blur(8px)'
                            },
                            visible: {
                                opacity: 1,
                                y: 0,
                                filter: 'blur(0px)',
                                transition: {
                                    duration: 0.8,
                                    ease: [0.22, 1, 0.36, 1]
                                }
                            }
                        }}
                    >
                        {title}
                    </m.h2>
                </m.div>
            </div>

            {description && (
                <m.p
                    className="section-description"
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.25 }}
                >
                    {description}
                </m.p>
            )}
        </div>
    );
}
