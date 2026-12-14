import { Fragment, useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

// Titolo animato lettera per lettera.
//
// Il testo del DOM (textContent) deve coincidere con la stringa passata in
// `text`, uguale all'H1 dell'HTML statico (scripts/generate_seo_html.mjs): gli
// spazi tra le parole sono spazi veri, non NBSP, e tra una riga e l'altra c'è
// uno spazio. Le lettere sono nascoste ai lettori di schermo (aria-hidden) e il
// titolo si legge da aria-label, che contiene la stessa stringa.
export function AnimatedHeading({
    text,
    className = '',
    as: Tag = 'h1',
    initialDelay = 200,
    charDelay = 30,
}) {
    const shouldReduceMotion = useReducedMotion();
    const [started, setStarted] = useState(shouldReduceMotion);

    useEffect(() => {
        if (shouldReduceMotion) return;
        const timeout = setTimeout(() => setStarted(true), initialDelay);
        return () => clearTimeout(timeout);
    }, [initialDelay, shouldReduceMotion]);

    const lines = text.split('\n');

    // Posizione di ogni parola nella sequenza dell'animazione. Gli spazi contano
    // come un carattere, così il ritmo resta quello di sempre.
    const layout = [];
    let position = 0;
    for (const line of lines) {
        const words = [];
        const parts = line.split(' ');
        for (let i = 0; i < parts.length; i += 1) {
            if (i > 0) position += 1;
            words.push({ word: parts[i], start: position });
            position += parts[i].length;
        }
        layout.push(words);
    }

    const renderChar = (char, index) => (
        <span
            key={index}
            className="inline-block"
            style={{
                opacity: started ? 1 : 0,
                transform: started ? 'translateX(0)' : 'translateX(-18px)',
                transition: shouldReduceMotion ? 'none' : 'opacity 500ms, transform 500ms',
                transitionDelay: `${index * charDelay}ms`,
            }}
        >
            {char}
        </span>
    );

    return (
        <Tag className={className} style={{ letterSpacing: '-0.025em' }} aria-label={lines.join(' ')}>
            {layout.map((words, lineIndex) => (
                <Fragment key={lineIndex}>
                    {lineIndex > 0 && ' '}
                    <span className="block" aria-hidden="true">
                        {words.map(({ word, start }, wordIndex) => (
                            <Fragment key={wordIndex}>
                                {wordIndex > 0 && ' '}
                                <span className="inline-block whitespace-nowrap">
                                    {word.split('').map((char, charIndex) => renderChar(char, start + charIndex))}
                                </span>
                            </Fragment>
                        ))}
                    </span>
                </Fragment>
            ))}
        </Tag>
    );
}
