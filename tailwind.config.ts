import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Paleta oficial do Manual + Tema Escuro das capturas
        bordo: '#540B1B',        // Fundo do Hero e da secção "Seu horário, sem complicação"
        terra: '#1C0E0A',        // Fundo principal da página, modal e guia de cuidados
        'terra-card': '#26140E', // Superfície dos cards e caixas do guia
        areia: '#F4DEC6',        // Textos principais, títulos e contornos claros
        'areia-suave': 'rgba(244, 222, 198, 0.72)', // Subtítulos e textos secundários
        fogo: '#F35B25',         // Botões CTA principais, números 01-04 e destaques
        liberdade: '#0B4F37',    // Selos "Material incluso" e dias livres no calendário
      },
      fontFamily: {
        display: ['var(--font-cormorant)', 'Georgia', 'serif'],
        sans: ['var(--font-montserrat)', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        boutique: '1.25rem',
        modal: '1.5rem',
      },
    },
  },
  plugins: [],
};

export default config;