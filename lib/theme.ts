// Vaelith brand tokens.
// Hardcoded for now since Vaelith Studio (the tool that will eventually manage
// this centrally) isn't built yet. If Vaelith Studio's brand config system is
// built before this site's redesign cycle, migrate this file to import from
// there instead of duplicating values.

export const vaelithTheme = {
  palette: {
    background: 'linear-gradient(180deg, #18191b 0%, #0e0e10 100%)',
    accent: '#9aa4b2',
    accentBright: '#d7dee6',
    accentDim: '#6b7480',
    text: '#eef0f2',
    tagline: '#a7adb6',
  },
  fonts: {
    display: 'Cinzel',
    body: 'EB Garamond',
    utility: 'Inter',
  },
};

export type VaelithTheme = typeof vaelithTheme;
