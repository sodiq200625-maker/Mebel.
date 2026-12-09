    tailwind.config = {
      theme: {
        extend: {
          colors: {
            cream: {
              DEFAULT: 'rgb(var(--c-cream) / <alpha-value>)',
            },
            sand: {
              DEFAULT: 'rgb(var(--c-sand) / <alpha-value>)',
            },
            taupe: {
              DEFAULT: 'rgb(var(--c-taupe) / <alpha-value>)',
              muted: 'rgb(var(--c-taupe-muted) / <alpha-value>)',
            },
            terracotta: {
              DEFAULT: '#C86D51',
              hover: '#B55C41',
              soft: 'rgba(200, 109, 81, 0.12)'
            },
            olive: {
              DEFAULT: '#707A5E',
              hover: '#5D664D',
              soft: 'rgba(112, 122, 94, 0.12)'
            },
            charcoal: {
              DEFAULT: 'rgb(var(--c-charcoal) / <alpha-value>)',
              muted: 'rgb(var(--c-charcoal-muted) / <alpha-value>)',
              light: 'rgb(var(--c-charcoal-light) / <alpha-value>)'
            }
          },
          fontFamily: {
            serif: ['Cormorant Garamond', 'Playfair Display', 'Georgia', 'serif'],
            sans: ['Plus Jakarta Sans', 'Inter', '-apple-system', 'sans-serif'],
          },
          boxShadow: {
            'cozy': '0 10px 30px -10px rgba(43, 43, 43, 0.05), 0 4px 12px -2px rgba(43, 43, 43, 0.03)',
            'cozy-hover': '0 20px 40px -12px rgba(43, 43, 43, 0.1), 0 8px 20px -4px rgba(43, 43, 43, 0.04)',
            'drawer': '-10px 0 30px rgba(43, 43, 43, 0.08)',
          }
        }
      }
    }
