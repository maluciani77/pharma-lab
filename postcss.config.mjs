// Tailwind 4 vía PostCSS: funciona igual con Turbopack (dev) y con webpack (build).
// Hostinger no puede correr Turbopack en el build, así que esta es la vía portable.
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};

export default config;
