import type { NextConfig } from "next";

const repository = "https://github.com/SincerelyFaust/aftertone";

const nextConfig: NextConfig = {
  redirects: async () => [
    {
      source: "/github",
      destination: repository,
      permanent: true,
    },
    {
      source: "/download/android",
      destination: `${repository}/releases/latest/download/Aftertone.apk`,
      permanent: false,
    },
    {
      source: "/download/ios",
      destination: `${repository}/releases/latest/download/Aftertone.ipa`,
      permanent: false,
    },
  ],
};

export default nextConfig;
