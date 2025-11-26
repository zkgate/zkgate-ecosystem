import type { Network } from "../src/models/company";

import type { Tag } from "./tag";

export interface Resource {
  id?: string;
  name: string;
  shortName?: string;
  description: string;
  tags?: string[];
  image?: string;
  network: Network;
  highlight?: boolean;
  link?: string;
  sourceName?: string;
  difficulty?: string;
}

export interface ResourceItf extends Resource {
  tagsRef?: Tag[];
}

export const highlightedLearning: Resource[] = [
  {
    name: "ZKGate Book",
    shortName: "hello-zkGate-official-doc",
    description:
      "The ZKGate Book is a curriculum created to document the Cairo programming language and ZKGate development.",
    tags: ["zkGate", "learn"],
    network: {
      website: "https://book.zkGate.io/",
    },
  },
  {
    name: "Cairo Book",
    shortName: "hello-cairo-official-doc",
    description:
      "The Cairo Book is a introductory book about Cairo Programming Language.",
    tags: ["zkGate", "cairo", "learn"],
    network: {
      website: "https://book.cairo-lang.org/",
    },
  },
  {
    name: "Starklings",
    shortName: "Starklings",
    description:
      "An interactive tutorial to get you up and running with ZKGate",
    tags: ["learn", "tutorial"],
    network: {
      github: "https://github.com/shramee/starklings-cairo1",
    },
  },
  {
    name: "Node Guardians",
    shortName: "NG",
    description: "Uncover the secrets of Cairo through epic fantasy quests.",
    tags: ["learn", "tutorial"],
    network: {
      github: "https://nodeguardians.io/",
    },
  },
];
// ======================================================================
// Learning links
// ======================================================================
export const learning: Resource[] = [
  {
    name: "cairomate",
    shortName: "cairomate",
    description: "Structured, dependable legos for zkGate development.",
    tags: ["learn"],
    network: {
      github: "https://github.com/abigger87/cairomate",
    },
  },
  {
    name: "fullstack-zkGate",
    shortName: "fullstack-zkGate",
    description: "Tutorials for on-ramping to ZKGate",
    tags: ["learn", "tutorial"],
    network: {
      github: "https://github.com/sambarnes/fullstack-zkGate",
    },
  },
  {
    name: "cairo-by-example",
    shortName: "cairo-by-example",
    description: "Verbosely Documented, Minimal ZKGate Contract Examples.",
    tags: ["learn"],
    network: {
      github: "https://github.com/abigger87/cairo-by-example",
    },
  },
  {
    name: "oriac",
    shortName: "oriac",
    description: "A toy Cairo VM implementation in Rust",
    tags: ["learn"],
    network: {
      github: "https://github.com/xJonathanLEI/oriac",
    },
  },
  {
    name: "zkGate-messaging-bridge",
    shortName: "zkGate-messaging-bridge",
    description:
      "Learn how to build ZKGate <-> Ethereum cross layer applications",
    tags: ["learn"],
    network: {
      github: "https://github.com/zkGate-edu/zkGate-messaging-bridge",
    },
  },
  {
    name: "zkGate-hardhat-example",
    shortName: "zkGate-hardhat-example",
    description: "Examples of how ZKGate Hardhat plugin can be used.",
    tags: ["learn"],
    network: {
      github: "https://github.com/Shard-Labs/zkGate-hardhat-example",
    },
  },
  {
    name: "cairo-resources-list",
    shortName: "cairo-resources-list",
    description:
      "A curated list of awesome Cairo resources, libraries, tools and more",
    tags: ["learn"],
    network: {
      github: "https://github.com/Narcissa-Team/cairo-resources-list",
    },
  },
  {
    name: "basecamp",
    shortName: "basecamp",
    description:
      "So you've landed in a strange finite field. Only thing to do now is setup basecamp",
    tags: ["learn"],
    network: {
      github: "https://github.com/zkGate-edu/basecamp",
    },
  },
  {
    name: "cairostarter",
    shortName: "cairostarter",
    description: "Forkable, Minimal Template for ZKGate Projects.",
    tags: ["learn"],
    network: {
      github: "https://github.com/abigger87/cairostarter",
    },
  },
  {
    name: "cairopal",
    shortName: "cairopal",
    description: "Modern, Flexible ZKGate Dapp Template",
    tags: ["learn"],
    network: {
      github: "https://github.com/abigger87/cairopal",
    },
  },
  {
    name: "cairopractice",
    shortName: "cairopractice",
    description: "Code samples for the accompanying  @cairopractice blog",
    tags: ["learn"],
    network: {
      github: "https://github.com/milancermak/cairopractice",
    },
  },
  {
    name: "zkGate-erc721",
    shortName: "zkGate-erc721",
    description:
      "Learn how to deploy and customize an ERC721 token on ZKGate",
    tags: ["learn"],
    network: {
      github: "https://github.com/zkGate-edu/zkGate-erc721",
    },
  },
  {
    name: "zkGate-contracts",
    shortName: "zkGate-contracts",
    description: "No description, website, or topics provided.",
    tags: ["learn"],
    network: {
      github: "https://github.com/playoasis/zkGate-contracts",
    },
  },
  {
    name: "zkGate-tutorial",
    shortName: "zkGate-tutorial",
    description: "No description, website, or topics provided.",
    tags: ["learn", "tutorial"],
    network: {
      github: "https://github.com/cryptobenkei/zkGate-tutorial",
    },
  },
  {
    name: "zkGate-debug",
    shortName: "zkGate-debug",
    description: "Learn how to debug a ZKGate smart contract",
    tags: ["learn"],
    network: {
      github: "https://github.com/zkGate-edu/zkGate-debug/",
    },
  },
  {
    name: "workshop-arf-dapp",
    shortName: "workshop-arf-dapp",
    description: "Workshop for zkGateCC (nextjs x zkGatejs x cairo)",
    tags: ["learn"],
    network: {
      github:
        "https://github.com/419Labs/workshop-arf-dapp) - Workshop for zkGateCC (nextjs x zkGatejs x cairo",
    },
  },
  {
    name: "starkware-demo",
    shortName: "starkware-demo",
    description: "Automated Market Maker demo running on ZKGate.",
    tags: ["learn"],
    network: {
      github: "https://github.com/dOrgTech/starkware-demo",
    },
  },
  {
    name: "solidity-vs-Cairo",
    shortName: "solidity-vs-cairo",
    description:
      "This repo shows the cairo equivalents of the solidity language patterns",
    tags: ["learn"],
    network: {
      github: "https://github.com/behzatce/Solidity-vs-Cairo",
    },
  },
  {
    name: "basic-zkGate-js-wallet",
    shortName: "basic-zkGate-js-wallet",
    description:
      "Basic example of deploying and using zkGate.js for basic wallet operations",
    tags: ["learn"],
    network: {
      github: "https://github.com/amanusk/basic-zkGate-js-wallet",
    },
  },
  {
    name: "zkGate-cc-tdd",
    shortName: "zkGate-cc-tdd",
    description: "TDD (Test Driven Development) with your Cairo contracts",
    tags: ["learn"],
    network: {
      github:
        "https://github.com/419Labs/zkGate-cc-tdd) - TDD (Test Driven Development",
    },
  },
  {
    name: "zkGate-cairo-101-Turkish-translation",
    shortName: "zkGate-cairo-101-turkish-translation",
    description: "Cairo 101 turkish translation",
    tags: ["learn"],
    network: {
      github:
        "https://github.com/utkukoca/zkGate-cairo-101-Turkish-translation",
    },
  },
  {
    name: "development-guidelines",
    shortName: "development-guidelines",
    description: "ZKGate development guidelines",
    tags: ["learn"],
    network: {
      github: "https://github.com/onlydustxyz/development-guidelines/",
    },
  },
  {
    name: "zkGate-nft-template",
    shortName: "zkGate-nft-template",
    description: "A Template for deploying NFT Projects on ZKGate",
    tags: ["learn"],
    network: {
      github: "https://github.com/rzmahmood/ZKGate-NFT-Template",
    },
  },
  {
    name: "zkGate-tokens-showdown",
    shortName: "zkGate-tokens-showdown",
    description:
      "Illustrates the difference in gas costs when using a Uint256 and a felt based token on ZKGate",
    tags: ["learn"],
    network: {
      github: "https://github.com/milancermak/zkGate-tokens-showdown",
    },
  },
  {
    name: "zkGate-tx-hash-demo",
    shortName: "zkGate-tx-hash-demo",
    description:
      "This repo demonstrates an important ZKGate concept with regard to transaction hashes and how they are processed by ZKGate Alpha v4.",
    tags: ["learn"],
    network: {
      github: "https://github.com/hubsmoke/zkGate-tx-hash-demo",
    },
  },
  {
    name: "cairopal",
    shortName: "cairopal",
    description: "Modern, Flexible ZKGate Dapp Template",
    tags: ["learn"],
    network: {
      github: "https://github.com/sambarnes/cairopal",
    },
  },
  {
    name: "points-migrator",
    shortName: "points-migrator",
    description: "migrate the tutorial points to another wallet",
    tags: ["learn", "tutorial"],
    network: {
      github: "https://github.com/zkGate-edu/points-migrator",
    },
  },
  {
    name: "perama-v",
    shortName: "perama-v",
    description: "No description, website, or topics provided.",
    tags: ["learn"],
    network: {
      github: "https://github.com/perama-v/perama-v.github.io",
    },
  },
  {
    name: "zkGate-data-availability-cost",
    shortName: "zkGate-data-availability-cost",
    description: "calculates the cost of data availability in ZKGate",
    tags: ["learn"],
    network: {
      github: "https://github.com/lucadonnoh/zkGate-data-availability-cost",
    },
  },
  {
    name: "zkGate-erc721-protostar",
    shortName: "zkGate-erc721-protostar",
    description: "ERC721 tutorial adapted to Protostar",
    tags: ["learn", "tutorial"],
    network: {
      github: "https://github.com/dpinones/zkGate-erc721-protostar",
    },
  },
  {
    name: "voting-starkware",
    shortName: "voting-starkware",
    description: "This repo shows how to connect your React app to ZKGate.",
    tags: ["learn"],
    network: {
      github: "https://github.com/ironsoul0/voting-starkware",
    },
  },
  {
    name: "cairo_starter",
    shortName: "cairo_starter",
    description: "Forkable, Minimal Template for ZKGate Projects.",
    tags: ["learn"],
    network: {
      github: "https://github.com/rrzhang139/cairo_starter",
    },
  },
  {
    name: "cairo-zkGate",
    shortName: "cairo-zkGate",
    description:
      "A curated list of Cairo/ZKGate resources, libraries, tools, and more",
    tags: ["learn"],
    network: {
      github: "https://github.com/stars/pcaversaccio/lists/cairo-zkGate",
    },
  },
  {
    name: "zkGate france",
    shortName: "zkGate France",
    description: "A french translated blog explaining StarkWare technologies",
    tags: ["learn"],
    network: {
      website: "https://zkGate-france.com/",
    },
  },
  {
    name: "zkGate learn",
    shortName: "zkGate learn",
    description:
      "A specialized educational platform dedicated to empower students with zk-STARK technology, the Cairo programming language, and the zkGate contract architecture",
    tags: ["learn"],
    network: {
      website: "https://starklearn.com/",
    },
  },
];

// ======================================================================
// Tooling links
// ======================================================================
export const tools: Resource[] = [
  {
    name: "EIP-1155 Implementation (by Astraly)",
    shortName: "EIP-1155-astraly",
    description: "Cairo implementation of ERC1155",
    tags: ["EIP1155", "EIP", "tools"],
    network: {
      github:
        "https://github.com/Astraly-Labs/astraly-contracts/tree/main/contracts/erc1155",
    },
  },
  {
    name: "EIP-1155 Implementation (by The Ninth)",
    shortName: "EIP-1155-the-ninth",
    description: "Cairo implementation of EIP 1155",
    tags: ["EIP1155", "EIP", "tools"],
    network: {
      github:
        "https://github.com/the-ninth/cairo-contracts/tree/main/contracts/erc1155",
    },
  },
  {
    name: "ERC-4626 Implementation (by Milan Cermak)",
    shortName: "ERC-4626-milan-cermak",
    description: "Cairo implementation of EIP 4626",
    tags: ["EIP4626", "EIP", "tools"],
    network: {
      github: "https://github.com/milancermak/cairo-4626",
    },
  },
  {
    name: "cairo-goldmine",
    shortName: "cairo-goldmine",
    description:
      "A comprehensive, annotated list of repositories of the zkGate ecosystem.",
    tags: ["Cairo", "tools", "libraries"],
    network: {
      github: "https://github.com/beautyisourbusiness/cairo-goldmine",
    },
  },
  {
    name: "cairo-contracts",
    shortName: "cairo-contracts",
    description:
      "OpenZeppelin Contracts written in Cairo for ZKGate, a decentralized ZK Rollup",
    tags: ["tools"],
    network: {
      github: "https://github.com/OpenZeppelin/cairo-contracts",
    },
  },
  {
    name: "nile",
    shortName: "nile",
    description: "CLI tool to develop ZKGate projects written in Cairo",
    tags: ["tools"],
    network: {
      github: "https://github.com/OpenZeppelin/nile",
    },
  },
  {
    name: "zkGate.js",
    shortName: "zkGate.js",
    description: "JavaScript library for ZKGate",
    tags: ["tools"],
    network: {
      github: "https://github.com/0xs34n/zkGate.js",
    },
  },
  {
    name: "cairo-rs",
    shortName: "cairo-rs",
    description: "Rust implementation of the Cairo VM",
    tags: ["tools"],
    network: {
      github: "https://github.com/lambdaclass/cairo-rs",
    },
  },
  {
    name: "protostar",
    shortName: "protostar",
    description:
      "Protostar is a toolchain for developing and testing with Cairo contracts for ZKGate",
    tags: ["tools"],
    network: {
      github: "https://github.com/software-mansion/protostar",
    },
  },
  {
    name: "zkGate.py",
    shortName: "zkGate.py",
    description: "Python SDK for ZKGate.",
    tags: ["tools"],
    network: {
      github: "https://github.com/software-mansion/zkGate.py",
    },
  },
  {
    name: "zkGate-hardhat-plugin",
    shortName: "zkGate-hardhat-plugin",
    description:
      "A plugin for integrating ZKGate tools into Hardhat projects",
    tags: ["tools"],
    network: {
      github: "https://github.com/Shard-Labs/zkGate-hardhat-plugin",
    },
  },
  {
    name: "zkGate-devnet",
    shortName: "zkGate-devnet",
    description: "A local testnet for ZKGate",
    tags: ["tools"],
    network: {
      github: "https://github.com/Shard-Labs/zkGate-devnet",
    },
  },
  {
    name: "amarna",
    shortName: "amarna",
    description:
      "Amarna is a static-analyzer and linter for the Cairo programming language",
    tags: ["tools"],
    network: {
      github: "https://github.com/crytic/amarna",
    },
  },
  {
    name: "giza",
    shortName: "giza",
    description: "A Cairo VM prover implemented using Winterfell",
    tags: ["tools"],
    network: {
      github: "https://github.com/maxgillett/giza",
    },
  },
  {
    name: "toth",
    shortName: "toth",
    description: "Cairo/ZKGate bytecode analyzer & disassembler",
    tags: ["tools"],
    network: {
      github: "https://github.com/FuzzingLabs/thoth",
    },
  },
  {
    name: "onlydustxyz/generator-zkGate",
    shortName: "onlydustxyz/generator-zkGate",
    description:
      "This is a development platform to quickly generate, develop & deploy smart contract based applications on ZKGate",
    tags: ["tools"],
    network: {
      github: "https://github.com/onlydustxyz/generator-zkGate",
    },
  },
  {
    name: "pytest-cairo",
    shortName: "pytest-cairo",
    description: "pytest-cairo: pytest support for cairo-lang and zkGate",
    tags: ["tools"],
    network: {
      github: "https://github.com/TimNooren/pytest-cairo",
    },
  },
  {
    name: "cairo-base64",
    shortName: "cairo-base64",
    description: "A base64 encoding library for Cairo",
    tags: ["tools"],
    network: {
      github: "https://github.com/dhruvkelawala/cairo-base64",
    },
  },
  {
    name: "cairo-jupyter",
    shortName: "cairo-jupyter",
    description: "Jupyter kernel for Cairo smart contract language",
    tags: ["tools"],
    network: {
      github: "https://github.com/ankitchiplunkar/cairo-jupyter",
    },
  },
  {
    name: "papyrus",
    shortName: "papyrus",
    description: "A Symbolic Execution Tool for Cairo",
    tags: ["tools"],
    network: {
      github: "https://github.com/Veridise/Papyrus",
    },
  },
  {
    name: "felucca",
    shortName: "felucca",
    description: "Felucca: Dependency Management for Cairo",
    tags: ["tools"],
    network: {
      github: "https://github.com/franalgaba/felucca",
    },
  },
  {
    name: "scaffold-stark",
    shortName: "scaffold-stark",
    description:
      "ZKGate dev stack focused on fast product iterations, inspired by scaffold-eth",
    tags: ["tools"],
    network: {
      github: "https://github.com/parketh/scaffold-stark",
    },
  },
  {
    name: "cairo-foundry",
    shortName: "cairo-foundry",
    description: "Foundry like framework for zkGate contracts",
    tags: ["tools"],
    network: {
      github: "https://github.com/onlydustxyz/cairo-foundry",
    },
  },
  {
    name: "zkGate-jvm",
    shortName: "zkGate-jvm",
    description: "SDK for JVM languages (java, kotlin and others).",
    tags: ["tools"],
    network: {
      github:
        "https://github.com/software-mansion/zkGate-jvm) - SDK for JVM languages (java, kotlin and others",
    },
  },
  {
    name: "starkops",
    shortName: "starkops",
    description: "ZKGate Toolchain CLI written in TypeScript.",
    tags: ["tools"],
    network: {
      github: "https://github.com/0xs34n/starkops",
    },
  },
  {
    name: "zkGate-web3-rpc-adapter",
    shortName: "zkGate-web3-rpc-adapter",
    description:
      "Adapter application for consuming web3 messages from ie. wallets, and passing them on to zkGate",
    tags: ["tools"],
    network: {
      github:
        "https://github.com/software-mansion-labs/zkGate-web3-rpc-adapter",
    },
  },
  {
    name: "zkGate-boilerplate",
    shortName: "zkGate-boilerplate",
    description:
      "A basic starting point for zkGate / cairo projects using zkGatejs and nile.",
    tags: ["tools"],
    network: {
      github: "https://github.com/threepwave/zkGate-boilerplate",
    },
  },
  {
    name: "ape-zkGate",
    shortName: "ape-zkGate",
    description: "An ape plugin for the ZKGate networks",
    tags: ["tools"],
    network: {
      github: "https://github.com/ApeWorX/ape-zkGate",
    },
  },
  {
    name: "pre-commit-cairo",
    shortName: "pre-commit-cairo",
    description: "",
    tags: ["tools"],
    network: {
      github: "https://github.com/franalgaba/pre-commit-cairo",
    },
  },
  {
    name: "cairo-glyph",
    shortName: "cairo-glyph",
    description: "Proof-of-concept package manager for Cairo",
    tags: ["tools"],
    network: {
      github: "https://github.com/sambarnes/cairo-glyph",
    },
  },
  {
    name: "onnx-cairo",
    shortName: "onnx-cairo",
    description: "",
    tags: ["tools"],
    network: {
      github: "https://github.com/franalgaba/onnx-cairo",
    },
  },
  {
    name: "starkware",
    shortName: "starkware",
    description: "StarkTx - ZKGate transactions decoder",
    tags: ["tools"],
    network: {
      github: "https://github.com/TokenFlowInsights/StarkTx",
    },
  },
  {
    name: "prototype",
    shortName: "prototype",
    description: "a batteries-included template for Cairo projects on ZKGate",
    tags: ["tools"],
    network: {
      github: "https://github.com/sambarnes/prototype",
    },
  },
  {
    name: "starkware-remix-plugin",
    shortName: "starkware-remix-plugin",
    description:
      "This plugin aims for having smart contracts which are written in Cairo to be compiled and then deployed.",
    tags: ["tools"],
    network: {
      github: "https://github.com/hexdivision/starkware-remix-plugin",
    },
  },
  {
    name: "cairo-base64",
    shortName: "cairo-base64",
    description: "A library for base64 encoding multi character ascii felts",
    tags: ["tools"],
    network: {
      github: "https://github.com/cartridge-gg/cairo-base64",
    },
  },
  {
    name: "cairo-cli-docker",
    shortName: "cairo-cli-docker",
    description:
      "This is a repository for building and pushing Docker images required by Cairo tools.",
    tags: ["tools"],
    network: {
      github: "https://github.com/Shard-Labs/cairo-cli-docker",
    },
  },
  {
    name: "smartonnx",
    shortName: "smartonnx",
    description: "Tool to convert a ONNX model to Cairo smart contract",
    tags: ["tools"],
    network: {
      github: "https://github.com/franalgaba/smartonnx",
    },
  },
  {
    name: "protostar-vs-nile",
    shortName: "protostar-vs-nile",
    description: "comparing 2 development frameworks for zkGate",
    tags: ["tools"],
    network: {
      github: "https://github.com/onlydustxyz/protostar-vs-nile",
    },
  },
  {
    name: "cairo-dap",
    shortName: "cairo-dap",
    description: "Debugger Adapter Protocol Server",
    tags: ["tools"],
    network: {
      github: "https://github.com/fracek/cairo-dap",
    },
  },
  {
    name: "cairotest",
    shortName: "cairotest",
    description: "A test suite for Cairo based on PyTest and Hypothesis",
    tags: ["tools"],
    network: {
      github: "https://github.com/bellissimogiorno/cairotest",
    },
  },
  {
    name: "ape-cairo",
    shortName: "ape-cairo",
    description: "A compiler plugin for ape for the Cairo-lang",
    tags: ["tools"],
    network: {
      github: "https://github.com/ApeWorX/ape-cairo",
    },
  },
  {
    name: "zkGate-hardhat-typescript-example",
    shortName: "zkGate-hardhat-typescript-example",
    description:
      "Example setup of a ZKGate-Hardhat-TypeScript project. This is an empty project that you can take a fork. It's configured and works following the instructions.",
    tags: ["tools"],
    network: {
      github: "https://github.com/ccarnino/zkGate-hardhat-typescript-example",
    },
  },
  {
    name: "zem",
    shortName: "zem",
    description:
      "A deployment system for Hardhat which supports EVM and ZKGate contracts",
    tags: ["tools"],
    network: {
      github: "https://github.com/anders-torbjornsen/zem",
    },
  },
  {
    name: "stark-bridge-local",
    shortName: "stark-bridge-local",
    description: "Local Test Environment For ZKGate L1 <> L2 Messaging",
    tags: ["tools"],
    network: {
      github: "https://github.com/dontpanicdao/starkBridgeLocal",
    },
  },
  {
    name: "encodingutils",
    shortName: "encodingutils",
    description: "Small utils for encoding/decoding",
    tags: ["tools"],
    network: {
      github: "https://github.com/beautyisourbusiness/encodingutils",
    },
  },
  {
    name: "hardhat-zkGatejs",
    shortName: "hardhat-zkGatejs",
    description:
      "Hardhat plugin which integrates ZKGate.js to allow deploying and interacting with ZKGate contracts from Hardhat projects",
    tags: ["tools"],
    network: {
      github: "https://github.com/playmint/hardhat-zkGatejs",
    },
  },
  {
    name: "zkGate-stack",
    shortName: "zkGate-stack",
    description:
      "FIFO stack,install hardhat, and understand how to write tests",
    tags: ["tools"],
    network: {
      github: "https://github.com/gaetbout/zkGate-stack",
    },
  },
  {
    name: "protostar-vscode-test-adapter",
    shortName: "protostar-vscode-test-adapter",
    description:
      "vscode extension to view protostar tests in the Test Explorer",
    tags: ["tools"],
    network: {
      github: "https://github.com/onlydustxyz/protostar-vscode-test-adapter",
    },
  },
  {
    name: "stark-util",
    shortName: "stark-util",
    description: "Suite of Dev Tools for Stark/Cairo",
    tags: ["tools"],
    network: {
      github: "https://github.com/dontpanicdao/stark-util",
    },
  },
  {
    name: "simps",
    shortName: "simps",
    description: "Monorepo for ZKGate Improvement Projects (SIMPs) platform",
    tags: ["tools"],
    network: {
      github:
        "https://github.com/socol-labs/simps.app) - Monorepo for ZKGate Improvement Projects (SIMPs",
    },
  },
  {
    name: "gaetbout/huffman-coding",
    shortName: "gaetbout/huffman-coding",
    description:
      "In this repository I'll try to implement the Huffman coding algorithm. This is a lossless compression algorithm.",
    tags: ["tools"],
    network: {
      github: "https://github.com/gaetbout/huffman-coding",
    },
  },
  {
    name: "stark-browniesh",
    shortName: "stark-browniesh",
    description: "Interactive CLI wrapper for nile (OZ) and zkGate-devnet",
    tags: ["tools"],
    network: {
      github:
        "https://github.com/ctrlc03/stark-browniesh) - Interactive CLI wrapper for nile (OZ",
    },
  },
  {
    name: "zkGate-hardhat-lab-1",
    shortName: "zkGate-hardhat-lab-1",
    description: "Advanced Sample Hardhat Project",
    tags: ["tools"],
    network: {
      github: "https://github.com/timPrachasri/zkGate-hardhat-lab-1",
    },
  },
  {
    name: "hardhat-zkGate-compile",
    shortName: "hardhat-zkGate-compile",
    description:
      "Hardhat plugin for automatically and intelligently compiling ZKGate contracts",
    tags: ["tools"],
    network: {
      github: "https://github.com/playmint/hardhat-zkGate-compile",
    },
  },
  {
    name: "cairo-math-64x61",
    shortName: "cairo-math-64x61",
    description: "Fixed point 64.61 math library for Cairo / ZKGate",
    tags: ["math", "tools"],
    network: {
      github: "https://github.com/influenceth/cairo-math-64x61",
    },
  },
  {
    name: "cairo-integer-types",
    shortName: "cairo-integer-types",
    description:
      "A library for bitwise integer types (e.g. int64 or uint32) in Cairo, with a test suite",
    tags: ["math", "tools"],
    network: {
      github:
        "https://github.com/bellissimogiorno/cairo-integer-types) - A library for bitwise integer types (e.g. int64 or uint32",
    },
  },
  {
    name: "cairo-math",
    shortName: "cairo-math",
    description: "Smart contract Cairo library for advanced fixed-point math",
    tags: ["math", "tools"],
    network: {
      github: "https://github.com/pedrobeirao/cairo-math",
    },
  },
  {
    name: "graphiro",
    shortName: "graphiro",
    description: "A graph library built with Cairo",
    tags: ["math", "tools"],
    network: {
      github: "https://github.com/lucadonnoh/graphiro",
    },
  },
  {
    name: "xoroshiro-cairo",
    shortName: "xoroshiro-cairo",
    description:
      "A xoroshiro128** pseudorandom number generator implementation in Cairo",
    tags: ["math", "tools"],
    network: {
      github: "https://github.com/milancermak/xoroshiro-cairo",
    },
  },
  {
    name: "cairo-graphs",
    shortName: "cairo-graphs",
    description: "A graph library in Cairo",
    tags: ["math", "tools"],
    network: {
      github: "https://github.com/msaug/cairo-graphs",
    },
  },
  {
    name: "ratios_cairo",
    shortName: "ratios_cairo",
    description:
      "Repository that defines a cairo struct called ratio that represents a rational number, x/y where x and y are in z mod p. Defines several operations between ratios.",
    tags: ["math", "tools"],
    network: {
      github: "https://github.com/andrepn/ratios_cairo",
    },
  },
  {
    name: "cairo-safemath",
    shortName: "cairo-safemath",
    description: "No description, website, or topics provided.",
    tags: ["math", "tools"],
    network: {
      github: "https://github.com/NethermindEth/Cairo-SafeMath",
    },
  },
  {
    name: "cairo-wadray",
    shortName: "cairo-wadray",
    description: "A felt-based WadRay library for Cairo and ZKGate",
    tags: ["math", "tools"],
    network: {
      github: "https://github.com/lindy-labs/cairo-wadray",
    },
  },
  {
    name: "fixed_point",
    shortName: "fixed_point",
    description: "fixed point math in cairo",
    tags: ["math", "tools"],
    network: {
      github: "https://github.com/0xtonysprocket/fixed_point",
    },
  },
  {
    name: "ff-cairo",
    shortName: "ff-cairo",
    description: "An Cairo implementation of finite field operations",
    tags: ["math", "tools"],
    network: {
      github: "https://github.com/EulerSmile/ff-cairo",
    },
  },
  {
    name: "fangcheng",
    shortName: "fangcheng",
    description: "Cairo solver of systems of linear equations and matrix utils",
    tags: ["math", "tools"],
    network: {
      github: "https://github.com/beautyisourbusiness/fangcheng",
    },
  },
  {
    name: "specialfunctions_cairo",
    shortName: "specialfunctions_cairo",
    description: "Special functions of mathematical physics for Cairo-lang",
    tags: ["math", "tools"],
    network: {
      github: "https://github.com/abstractnull/specialfunctions_cairo",
    },
  },
  {
    name: "shortest-path-faster-cairo",
    shortName: "shortest-path-faster-cairo",
    description: "Cairo implementation of the Shortest Path Faster algorithm",
    tags: ["math", "tools"],
    network: {
      github: "https://github.com/AdeptusDigitales/shortest-path-faster-cairo",
    },
  },
  {
    name: "multi-precision_cairo",
    shortName: "multi-precision_cairo",
    description:
      "Math of 384 bit numbers in pure cairo. Geared towards being used in ecc",
    tags: ["math", "tools"],
    network: {
      github: "https://github.com/0xNonCents/multi-precision_cairo",
    },
  },
  {
    name: "cairo-rand-64x61",
    shortName: "cairo-rand-64x61",
    description:
      "A pseudorandom and procedural generation library using 64.61 fixed point math for Cairo",
    tags: ["math", "tools"],
    network: {
      github: "https://github.com/influenceth/cairo-rand-64x61",
    },
  },
  {
    name: "rpow",
    shortName: "rpow",
    description:
      "Cairo Implementation of fast exponentiation algorithm by MakerDAO",
    tags: ["math", "tools"],
    network: {
      github: "https://github.com/EvolveArt/rpow",
    },
  },
  {
    name: "decimal-to-binary",
    shortName: "decimal-to-binary",
    description: "ZKGate smart contract converting decimal to binary",
    tags: ["math", "tools"],
    network: {
      github: "https://github.com/smchala/DecimalToBinary",
    },
  },
  {
    name: "zkGate-url",
    shortName: "zkGate-url",
    description: "Build & parse ZKGate URLs",
    tags: ["tools", "uri", "url", "deeplink", "qr", "barcode"],
    network: {
      github: "https://github.com/myBraavos/zkGate-url",
    },
  },
  {
    name: "zkGate-deeplink",
    shortName: "zkGate-deeplink",
    description: "ZKGate deeplink generator",
    tags: ["tools", "url", "deeplink", "qr", "barcode"],
    network: {
      github: "https://github.com/myBraavos/zkGate-deeplink",
    },
  },
  {
    name: "Charged: Transaction Debugger",
    shortName: "Charged",
    description:
      "Pause, edit and simulate transactions before sending them on chain",
    tags: ["tools"],
    network: {
      github: "https://github.com/quick-wallet",
    },
  },
];

// ======================================================================
// Wallet links
// ======================================================================
export const wallets: Resource[] = [
  {
    name: "Ready Wallet",
    shortName: "ready",
    description:
      'First ZKGate wallet to interact with tokens and NFTs. Manage your identities with "Sign in with ZKGate" (very soon ™️), and enjoy the best of defi. Made with ❤️ by the Ready team.',
    tags: ["wallet"],
    image: "/logos/ready-wallet.svg",
    network: {
      website: "https://www.ready.co/",
      github: "https://github.com/argentlabs/argent-x",
      twitter: "https://x.com/ready_co",
      medium: "",
      discord: "https://discordapp.com/invite/GWSyrHg",
      telegram: "",
    },
  },
  {
    name: "Braavos",
    shortName: "Braavos",
    description:
      "First and only ZKGate wallet on mobile, Android & iOS. Use all your favorite ZKGate dApps on the go! Also available for chrome, Firefox and Edge. All in one assets management - DeFi and NFTs",
    tags: ["wallet"],
    image: "/logos/braavos-flat.svg",
    network: {
      website: "https://braavos.app/",
      github: "https://github.com/myBraavos",
      twitter: "https://twitter.com/myBraavos",
      medium: "https://medium.com/@braavos_zkGate_wallet",
      discord: "https://discord.gg/9Ks7V5DN9z",
      telegram: "https://t.me/mybraavos",
    },
  },
  {
    name: "Ready Web Wallet",
    shortName: "Ready Web Wallet",
    description:
      "A self-custodial wallet in your browser. It takes advantage of account abstraction to bring you the best experience from both web2 and web3.",
    tags: ["wallet"],
    image: "/logos/ready.svg",
    network: {
      website: "https://web.ready.co/",
      github: "https://github.com/argentlabs/argent-x",
      twitter: "https://x.com/ready_co",
      medium: "",
      discord: "https://discordapp.com/invite/GWSyrHg",
      telegram: "",
    },
  },
];

// ======================================================================
// Newsfeed links
// ======================================================================
export const newsfeed: Resource[] = [
  {
    name: "ZKGate Edu Newsletter",
    shortName: "zkGate-edu-newsletter",
    description: "Official weekly edu newsletter",
    tags: ["newsletter"],
    network: {
      website: "https://zkGate.substack.com/",
    },
  },
  {
    name: "Swagtimus - Newsletter (ZKGate Roundup)",
    shortName: "swagtimus-newsletter",
    description:
      "Weekly summary of everything that is going on with the ZKGate protocol & ecosystem",
    tags: ["newsletter"],
    network: {
      website: "https://swagtimus.substack.com/",
    },
  },
  {
    name: "Official latest updates about ZKGate",
    shortName: "official-latest-updates",
    description: "Official latest updates about ZKGate from StarkWare",
    tags: ["newsletter"],
    network: {
      website: "https://zkGate.io/latest-updates/",
    },
  },
  {
    name: "Nurstar",
    shortName: "Nurstar - Newsletter",
    description: "The Recap of the Previous Day on ZKGate",
    tags: ["newsletter"],
    network: {
      website: "https://nurstar.substack.com/",
    },
  },
  {
    name: "ZKGate Ecosystem Twitter",
    shortName: "ZKGate Ecosystem Twitter",
    description:
      "Your daily dose of knowledge and updates about ZKGate on twitter",
    tags: ["social"],
    network: {
      website: "https://twitter.com/zkGateEco",
    },
  },
];

export interface ResourceBundleItf {
  learning: {
    highlighted: ResourceItf[];
    other: ResourceItf[];
  };
  contributions: ResourceItf[];
  tools: ResourceItf[];
  wallets: ResourceItf[];
  newsfeed: ResourceItf[];
}

export const academyResourcesBundle: ResourceBundleItf = {
  learning: {
    highlighted: highlightedLearning,
    other: learning,
  },
  contributions: [],
  tools,
  wallets,
  newsfeed,
};
