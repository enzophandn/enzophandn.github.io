/** @type {import('next').NextConfig} */

import type { NextConfig } from "next";

let assetPrefix = process.env.assetPrefix ? process.env.AssetPrefix : "./";


const nextConfig: NextConfig = {
  /* config options here */
  output: "export",
  assetPrefix: assetPrefix,
};

export default nextConfig;
