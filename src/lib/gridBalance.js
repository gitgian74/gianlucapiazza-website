// Griglia delle attività (design fase 2, P1.4): 2 colonne da md, 3 da lg, con
// l'ultima riga centrata quando è incompleta, così nessuna card resta orfana.
// Con 5 voci: 3 + 2 centrate da lg; a 2 colonne la quinta sta al centro.
// Con 6 voci (3 + 3) o 4 (2 + 2 a md) non serve nessuna correzione.
// Le classi sono scritte per intero: Tailwind le trova solo così.
export const BALANCED_GRID_CLASS = 'grid gap-5 md:grid-cols-2 md:gap-6 lg:grid-cols-6';

export function balancedItemClass(index, count) {
    const classes = ['lg:col-span-2'];
    const rest = count % 3;
    if (rest === 2 && index === count - 2) classes.push('lg:col-start-2');
    if (rest === 1 && index === count - 1) classes.push('lg:col-start-3');
    if (count % 2 === 1 && index === count - 1) {
        classes.push('md:max-lg:col-span-2 md:max-lg:mx-auto md:max-lg:w-[calc(50%-0.75rem)]');
    }
    return classes.join(' ');
}
