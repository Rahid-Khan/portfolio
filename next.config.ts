import type { NextConfig } from "next";
import { portfolio } from "./lib/data";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/Rahid_Khan_CV.pdf",
        destination: portfolio.resume.pdfUrl,
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
