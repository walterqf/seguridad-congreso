import type { ThemeDefinition } from "vuetify";

// String that represents the name of the theme I am using
export const LIGHT_THEME = "light";
// Light mode theme
export const light: ThemeDefinition = {
  dark: false,
  colors: {
    background: "#FFFFFF",
    surface: "#FFFFFF",
    //primary: twColors.indigo[600],
    primary:'#001d2f',
    secondary: twColors.purple[600],
    error: twColors.red[951],
    info: twColors.blue[500],
    success: twColors.emerald[951],
    'on-success': '#ffffff',
    warning: twColors.amber[500],
    'on-warning': '#ffffff',
    plPrimary:'#001d2f', 
    plSecundary:'#b69236',
    plSuccess:'#1bc5bd',
    gold: '#B8860B',
  },
};

// String that represents the name of the dark theme I am using
export const DARK_THEME = "dark";
// Dark mode theme
export const dark: ThemeDefinition = {
  dark: true,
  colors: {
    background: twColors.slate[950],
    surface: twColors.slate[900],
    primary: twColors.indigo[500],
    secondary: twColors.purple[500],
    error: twColors.red[951],
    info: twColors.blue[500],
    success: twColors.emerald[951],
    warning: twColors.amber[500],
     plSuccess:'#1bc5bd',
     gold: '#B8860B',
  },
};
