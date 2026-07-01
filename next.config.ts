import type { NextConfig } from "next"

// GitHub Pages (project site) sirve la web bajo /zielo-web.
// Solo aplicamos basePath/assetPrefix dentro de GitHub Actions, para que
// en local (dev y build) todo funcione con normalidad, sin rutas rotas.
const isCI = process.env.GITHUB_ACTIONS === "true"
const repo = "zielo-web"

const nextConfig: NextConfig = {
  output: "export", // genera la carpeta out/ (static export)
  images: { unoptimized: true }, // next/image sin servidor de optimización
  trailingSlash: true, // rutas /pagina/ -> index.html (mejor para Pages)
  basePath: isCI ? `/${repo}` : undefined,
  assetPrefix: isCI ? `/${repo}/` : undefined,
}

export default nextConfig
