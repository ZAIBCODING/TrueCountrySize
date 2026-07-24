/** @type {import("next").NextConfig} */

import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin();

const nextConfig = {
  reactCompiler: true,

  outputFileTracingIncludes: {
    "/*": ["./public/data/countries/**/*.json"],
  },
};

export default withNextIntl(nextConfig);
