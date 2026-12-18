/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Static export: builds plain HTML/CSS/JS into the "out" folder.
  // Works on Cloudflare Pages, Netlify, GitHub Pages and Vercel.
  output: "export",
  images: { unoptimized: true },
};
export default nextConfig;
