function withOpacity(variableName) {
  return ({ opacityValue }) => {
    if (opacityValue !== undefined) {
      return `rgba(var(${variableName}), ${opacityValue})`;
    }
    return `rgb(var(${variableName}))`;
  };
}

module.exports = {
  darkMode: 'class',
  content: ['./src/**/*.{html,js,jsx,ts,tsx}'],
  theme: {
    fontFamily: {
      sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      mono: [
        'JetBrains Mono',
        'ui-monospace',
        'SFMono-Regular',
        'Menlo',
        'Monaco',
        'Consolas',
        'monospace'
      ]
    },
    extend: {
      letterSpacing: {
        tightest: '-0.075em',
        tightest1: '-.1em'
      },
      colors: {
        shade0: withOpacity('--shade0'),
        shade0Opaque: 'rgba(var(--shade0), 0.9)',
        shade1: withOpacity('--shade1'),
        shade1Opaque: 'rgba(var(--shade1), 0.5)',
        shade2: withOpacity('--shade2'),
        shade3: withOpacity('--shade3'),
        shade4: withOpacity('--shade4'),
        shade5: withOpacity('--shade5'),
        shade6: withOpacity('--shade6'),
        shade7: withOpacity('--shade7'),
        shade8: withOpacity('--shade8'),
        blue: withOpacity('--blue'),
        blueOpaque: 'rgba(var(--blue), 0.5)',
        gold: '#ffc300',
        goldOpaque: 'rgba(255, 195, 0, 0.9)',
        yellow: '#ffd60a',
        yellowOpaque: 'rgba(225, 214, 10, 0.9)',
        navyBlue: '#003566',
        navyBlueOpaque: 'rgba(0, 53, 102, 0.5)',
        darkBlue: '#001d3d',
        midnightBlue: '#000814'
      },
      flex: {
        2: '2 1 0%'
      },
      boxShadow: {
        start: '25px 25px',
        finish: '15px 15px'
      }
    }
  },
  plugins: [
    function ({ addVariant }) {
      addVariant(
        'hover',
        '@media (hover: hover) and (pointer: fine) { &:hover }'
      );
      addVariant(
        'group-hover',
        '@media (hover: hover) and (pointer: fine) { :merge(.group):hover & }'
      );
      addVariant('touch-active', '&[data-touch-active="true"]');
      addVariant(
        'group-touch-active',
        ':merge(.group)[data-touch-active="true"] &'
      );
    }
  ]
};
