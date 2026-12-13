// En JavaScript plano a propósito: el build de Hostinger no logra compilar
// next.config.ts, porque necesita el binario nativo de SWC y su glibc es anterior a 2.29.
/** @type {import("next").NextConfig} */
const nextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
};

export default nextConfig;
