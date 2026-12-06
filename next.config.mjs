import path from "node:path";
import { fileURLToPath } from "node:url";

const dirname = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Next cannot read tsconfig paths with TypeScript 7, so the alias is set explicitly.
  webpack: (config) => {
    config.resolve.alias["@"] = path.join(dirname, "src");
    return config;
  },
};

export default nextConfig;
