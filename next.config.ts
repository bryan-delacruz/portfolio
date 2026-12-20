import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // AVIF primero: las capturas de proyectos pesan bastante menos que en WebP.
    formats: ["image/avif", "image/webp"],
  },
  // Incluye los PDFs privados del CV en el bundle serverless de /[lang] sin exponerlos en /public.
  outputFileTracingIncludes: {
    "/[lang]": ["./private/cv/**/*"],
  },
  experimental: {
    // El layout raíz vive en app/[lang], así que el 404 de URLs sin ruta se define en app/global-not-found.tsx.
    globalNotFound: true,
  },
};

export default nextConfig;
