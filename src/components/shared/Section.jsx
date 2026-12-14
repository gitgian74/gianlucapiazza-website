import React from 'react';
import { cn } from '../../lib/utils';

// Design fase 3: sopra e sotto lo spazio delle sezioni (section-y: 80 px da
// md in su, 56 px sotto), come nelle altre pagine.
export function Section({ children, className, id, ...props }) {
    return (
        <section
            id={id}
            className={cn("container mx-auto px-6 max-w-7xl section-y", className)}
            {...props}
        >
            {children}
        </section>
    );
}
