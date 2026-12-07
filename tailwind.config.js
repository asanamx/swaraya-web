/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  // v3.1: se escanean solo los archivos del sitio. Las primitivas shadcn de
  // `src/components/ui/` no se usan y traían anillos/sombras/píldoras al CSS.
  content: [
    "./src/app/**/*.{js,jsx,ts,tsx}",
    "./src/components/*.{js,jsx,ts,tsx}",
    "./src/components/system/**/*.{js,jsx,ts,tsx}",
    "./src/views/**/*.{js,jsx,ts,tsx}",
    "./src/hooks/**/*.{js,jsx,ts,tsx}",
    "./src/lib/**/*.{js,jsx,ts,tsx}",
    "./src/data/**/*.{js,jsx,ts,tsx}",
  ],
  // v3.1: sin sombras ni anillos (los ring-* de Tailwind son box-shadow).
  corePlugins: {
    boxShadow: false,
    boxShadowColor: false,
    ringWidth: false,
    ringColor: false,
    ringOpacity: false,
    ringOffsetWidth: false,
    ringOffsetColor: false,
  },
  theme: {
    /* ─────────────────────────────────────────────────────────
       v3.1 Addendum · Tema BASE (sustituye al de Tailwind)
       ───────────────────────────────────────────────────────── */


    // Radios v3.1: 4 chips/etiquetas · 6 botones/inputs · 8 iconos/popovers
    // · 12 tarjetas/paneles/modales. `full` solo avatares y barras de progreso.
    borderRadius: {
      none:    '0',
      DEFAULT: 'var(--r-sm)',
      sm:      'var(--r-sm)',
      md:      'var(--r-md)',
      lg:      'var(--r-lg)',
      xl:      'var(--r-xl)',
      full:    'var(--r-full)',
    },

    // Pesos v3.1: display siempre 500 · Inter 400/500 · 600 solo cifras de dato.
    fontWeight: {
      normal:   '400',
      medium:   '500',
      semibold: '600',
    },

    // Breakpoints: alineados con los que usan los componentes.
    screens: {
      sm:   '480px',
      md:   '768px',
      lg:   '992px',
      xl:   '1280px',
      '2xl':'1440px',
    },

    extend: {
      colors: {
        // ── Tokens v3.1 (src/styles/tokens-v3.1.css) ───────────
        // Roles con alfa dinámico vía canales RGB: text-texto/60, bg-texto/10.
        texto: 'rgb(var(--texto-rgb) / <alpha-value>)',
        tema:  'rgb(var(--tema-rgb)  / <alpha-value>)',
        'texto-apoyo':       'var(--texto-apoyo)',
        superficie:          'var(--superficie)',
        'superficie-solida': 'var(--superficie-solida)',
        borde:               'var(--borde)',
        'borde-alfa':        'var(--borde-alfa)',
        punto:               'var(--punto)',
        // Escala neutra
        blanco:  'var(--blanco)',
        niebla:  'var(--niebla)',
        grafito: 'var(--grafito)',
        piedra:  'var(--piedra)',
        carbon:  'var(--carbon)',
        tinta:   'rgb(13 15 14 / <alpha-value>)',
        // Rampas de opacidad
        'tinta-04':  'var(--tinta-04)',
        'tinta-06':  'var(--tinta-06)',
        'tinta-10':  'var(--tinta-10)',
        'tinta-60':  'var(--tinta-60)',
        'blanco-05': 'var(--blanco-05)',
        'blanco-14': 'var(--blanco-14)',
        'blanco-60': 'var(--blanco-60)',
        // Acento
        brote:               'rgb(200 232 36 / <alpha-value>)',
        'brote-alto':        'var(--brote-alto)',
        'sobre-brote':       'var(--sobre-brote)',
        'sobre-brote-hover': 'var(--sobre-brote-hover)',
        // Iconografía y estados
        pizarra:          'var(--pizarra)',
        'pizarra-tenue':  'var(--pizarra-tenue)',
        jade:             'var(--jade)',
        'jade-tenue':     'var(--jade-tenue)',
        cinabrio:         'var(--cinabrio)',
        'cinabrio-tenue': 'var(--cinabrio-tenue)',

        // Tokens shadcn/ui (se usan en primitives aunque no en el sitio).
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))"
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))"
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))"
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))"
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))"
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))"
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))"
        }
      },
      fontFamily: {
        sans:    ['var(--ui)'],
        body:    ['var(--ui)'],
        display: ['var(--display)'],
        serif:   ['var(--serif)'],
      },
      fontSize: {
        'display':  ['4.5rem', { lineHeight: '1.1', letterSpacing: '-0.03em', fontWeight: '500' }],
        'headline': ['3rem',   { lineHeight: '1.2', letterSpacing: '-0.02em', fontWeight: '500' }],
        'title':    ['2rem',   { lineHeight: '1.3', letterSpacing: '-0.01em', fontWeight: '500' }],
        'body-lg':  ['1.25rem',{ lineHeight: '1.7', fontWeight: '400' }],
        'body':     ['1rem',   { lineHeight: '1.7', fontWeight: '400' }],
        'label':    ['0.75rem',{ lineHeight: '1.5', letterSpacing: '0.2em', fontWeight: '500' }],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '72px':  '72px',
        '40px':  '40px',
        '20px':  '20px',
        '140px': '140px',
        '96px':  '96px',
      },
      maxWidth: {
        'container': '1440px',
        'reading':   '920px',
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.6s ease-out forwards',
        'float':      'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up':   'accordion-up 0.2s ease-out',
      },
      keyframes: {
        fadeInUp: {
          '0%':   { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%':      { transform: 'translateY(-10px)' },
        },
        'accordion-down': {
          from: { height: '0' },
          to:   { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to:   { height: '0' },
        },
      },
      // Prosa del blog: sin sombras (kbd) y radios dentro del sistema.
      typography: {
        DEFAULT: {
          css: {
            kbd: { boxShadow: 'none', border: '1px solid var(--grafito)', borderRadius: 'var(--r-sm)' },
            pre: { borderRadius: 'var(--r-xl)' },
            img: { borderRadius: 'var(--r-xl)' },
            strong: { fontWeight: '500' },
            h1: { fontWeight: '500' },
            h2: { fontWeight: '500' },
            h3: { fontWeight: '500' },
            h4: { fontWeight: '500' },
            'h1 strong': { fontWeight: '500' },
            'h2 strong': { fontWeight: '500' },
            'h3 strong': { fontWeight: '500' },
            'h4 strong': { fontWeight: '500' },
            'th': { fontWeight: '500' },
            a: { fontWeight: '400', textDecoration: 'none' },
          },
        },
      },
      backgroundImage: {
        'gradient-radial':  'radial-gradient(var(--tw-gradient-stops))',
        'gradient-subtle':  'linear-gradient(135deg, var(--tw-gradient-stops))',
      },
    }
  },
  plugins: [require("tailwindcss-animate"), require("@tailwindcss/typography")],
}
