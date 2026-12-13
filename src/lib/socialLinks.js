export const socialProfiles = [
    {
        id: 'linkedin',
        label: 'LinkedIn',
        handle: 'GP & Partners',
        url: 'https://www.linkedin.com/company/gp-and-partners/',
    },
    {
        id: 'instagram',
        label: 'Instagram',
        handle: 'gpandpartners',
        url: 'https://www.instagram.com/gpandpartners/',
    },
    {
        id: 'facebook',
        label: 'Facebook',
        handle: 'GP & Partners',
        url: 'https://www.facebook.com/1187612164429372',
    },
];

export const socialProfileUrls = socialProfiles.map((profile) => profile.url);

// Profilo personale del fondatore. Fonte: JSON-LD "Person" in index.html
// (sameAs). Non e' tra i canali social del marchio, quindi sta a parte.
export const founderLinkedIn = {
    id: 'founder-linkedin',
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/gianlucapiazza/',
};
