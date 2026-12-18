import createMDX from "@next/mdx"

//NOTE: not importing rehype-slug directly

const withMDX = createMDX({
  extension: /\.mdx?$/,
  options: {
    rehypePlugins: ["rehype-slug"]
  }
})

const isProd = process.env.NODE_ENV === "production"

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  pageExtensions: ["js", "jsx", "ts", "tsx", "md", "mdx"],
  typescript: {
    tsconfigPath: isProd ? "tsconfig.build.json" : "tsconfig.json"
  }
}

export default withMDX(nextConfig)
