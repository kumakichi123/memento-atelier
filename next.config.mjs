// next.config.mjs
import { dirname } from "path";
import { fileURLToPath } from "url";
const __dirname = dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  // 親ディレクトリのlockfile誤検知を防ぐ
  turbopack: { root: __dirname },
};
export default nextConfig;
