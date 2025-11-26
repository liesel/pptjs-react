export const theme = {
  colors: {
    primary: '#FF5C39',
    white: '#FFFFFF',
    black: '#000000',
    gray: {
      dark: '#1a1a1a',
      medium: '#2a2a2a',
      light: '#3a3a3a',
      lighter: '#4a4a4a',
    },
    background: {
      dark: '#0a0a0a',
      gradient: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%)',
    },
  },

  fonts: {
    family: {
      primary: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
      mono: '"Courier New", Courier, monospace',
    },
    sizes: {
      xs: '12px',
      sm: '14px',
      md: '16px',
      lg: '18px',
      xl: '22px',
      xxl: '28px',
      '3xl': '32px',
      '4xl': '45px',
      '5xl': '50px',
      '6xl': '60px',
      '7xl': '90px',
    },
    weights: {
      normal: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
    },
  },

  spacing: {
    xs: '4px',
    sm: '8px',
    md: '16px',
    lg: '24px',
    xl: '32px',
    xxl: '48px',
    '3xl': '64px',
  },

  borderRadius: {
    sm: '4px',
    md: '8px',
    lg: '12px',
    xl: '16px',
    full: '9999px',
  },

  shadows: {
    sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    md: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
    xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
  },

  transitions: {
    fast: '150ms ease-in-out',
    normal: '250ms ease-in-out',
    slow: '350ms ease-in-out',
  },

  breakpoints: {
    mobile: '768px',
    tablet: '1024px',
    desktop: '1440px',
  },

  zIndex: {
    modal: 1000,
    toast: 1100,
    tooltip: 1200,
  },
};

export default theme;
