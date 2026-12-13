/**
 * Semantic design tokens for the mobile app.
 *
 * These tokens mirror the naming conventions used in web artifacts (index.css)
 * so that multi-artifact projects share a cohesive visual identity.
 *
 * Replace the placeholder values below with values that match the project's
 * brand. If a sibling web artifact exists, read its index.css and convert the
 * HSL values to hex so both artifacts use the same palette.
 *
 * To add dark mode, add a `dark` key with the same token names.
 * The useColors() hook will automatically pick it up.
 */

const colors = {
  light: {
    text: '#192924',
    tint: '#bc9538',
    background: '#f7f4ee',
    foreground: '#192924',
    card: '#faf8f5',
    cardForeground: '#192924',
    primary: '#bc9538',
    primaryForeground: '#13201c',
    secondary: '#dbe6e1',
    secondaryForeground: '#192924',
    muted: '#ebe7e0',
    mutedForeground: '#5a6d66',
    accent: '#dbe6e1',
    accentForeground: '#192924',
    destructive: '#b32929',
    destructiveForeground: '#faf8f5',
    border: '#dad3c8',
    input: '#dad3c8',
  },

  dark: {
    text: '#f7f4ee',
    tint: '#cda956',
    background: '#13201c',
    foreground: '#f7f4ee',
    card: '#1c2b26',
    cardForeground: '#f7f4ee',
    primary: '#cda956',
    primaryForeground: '#13201c',
    secondary: '#2d433c',
    secondaryForeground: '#f7f4ee',
    muted: '#293d36',
    mutedForeground: '#c0b6a5',
    accent: '#2d433c',
    accentForeground: '#f7f4ee',
    destructive: '#b32929',
    destructiveForeground: '#faf8f5',
    border: '#374943',
    input: '#374943',
  },

  radius: 5,
};

export default colors;
