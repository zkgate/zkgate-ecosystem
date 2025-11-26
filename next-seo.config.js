/** @type {import('next-seo').DefaultSeoProps} */
const defaultSEOConfig = {
  title: "ZKGate Ecosystem | Privacy Hub for Layer 2 Builders",
  titleTemplate: "%s",
  defaultTitle: "ZKGate Ecosystem - Privacy Infrastructure for the Modular L2 Stack",
  description:
    "Discover ZKGate — the privacy-first modular Layer 2 ecosystem. Explore modules, teams, tools, SDKs, metrics, and everything around zero-knowledge infrastructure.",
  canonical: "https://zkgate.tech",

  openGraph: {
    url: "https://zkgate.tech",
    title: "ZKGate Ecosystem - Privacy Hub for Layer 2",
    description:
      "Explore the full ZKGate ecosystem: private pools, zkWallet, zkDEX, zkLaunchpad, zkTerminal, and the unified zkSDK for Web3 builders.",
    images: [
      {
        url: "https://zkgate.tech/logo.png", // đổi thành ảnh og thật của bạn
        alt: "ZKGate Ecosystem Preview",
      },
    ],
    site_name: "ZKGate Ecosystem",
  },

  twitter: {
    cardType: "summary_large_image",
    site: "@zkgate", // đổi thành X/Twitter của dự án nếu có
  },
};

export default defaultSEOConfig;
