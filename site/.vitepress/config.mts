import { writeFileSync } from "node:fs";
import { join } from "node:path";

import { defineConfig } from "vitepress";
import { withMermaid } from "vitepress-plugin-mermaid";

import { buildPageSeo, renderLlmsTxt, SITE_URL } from "./seo.mjs";

export default withMermaid(
  defineConfig({
    title: "L1DDER",
    base: new URL(SITE_URL).pathname,
    cleanUrls: true,
    sitemap: { hostname: SITE_URL },
    head: [
      ["link", { rel: "icon", type: "image/svg+xml", href: "/l1dder/favicon.svg" }],
      ["link", { rel: "preconnect", href: "https://fonts.googleapis.com" }],
      ["link", { rel: "preconnect", href: "https://fonts.gstatic.com", crossorigin: "" }],
      [
        "link",
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&display=swap",
        },
      ],
    ],
    mermaid: {
      theme: "neutral",
      flowchart: {
        curve: "basis",
        htmlLabels: true,
      },
    },
    buildEnd(siteConfig) {
      writeFileSync(join(siteConfig.outDir, "llms.txt"), renderLlmsTxt(), "utf-8");
    },
    transformPageData(pageData) {
      const { title, description, head } = buildPageSeo(pageData.relativePath);
      pageData.title = title;
      pageData.titleTemplate = false;
      pageData.description = description;
      pageData.frontmatter.head = head;
    },
    locales: {
      root: {
        label: "Русский",
        lang: "ru",
        title: "L1DDER",
        themeConfig: {
          nav: [
            { text: "Главная", link: "/" },
            { text: "Быстрый старт", link: "/quickstart" },
            { text: "Потоки /l1-*", link: "/flows" },
            { text: "CLI и агенты", link: "/agents-cli" },
            { text: "Методология", link: "/methodology" },
            { text: "Шпаргалка", link: "/cheatsheet" },
          ],
          sidebar: [
            {
              text: "Путеводитель",
              items: [
                { text: "Обзор и главная схема", link: "/guide" },
                { text: "Быстрый старт", link: "/quickstart" },
                { text: "Разбор команд /l1-*", link: "/flows" },
                { text: "Шпаргалка и FAQ", link: "/cheatsheet" },
                { text: "Не видны слэш-команды", link: "/troubleshooting" },
              ],
            },
            {
              text: "Справочник",
              items: [
                { text: "ИИ-агенты и CLI", link: "/agents-cli" },
                { text: "Спецификация L1DDER", link: "/methodology" },
                { text: "Словарь терминов", link: "/glossary" },
              ],
            },
          ],
        },
      },
      en: {
        label: "English",
        lang: "en",
        link: "/en/",
        title: "L1DDER",
        themeConfig: {
          nav: [
            { text: "Home", link: "/en/" },
            { text: "Quickstart", link: "/en/quickstart" },
            { text: "Flows /l1-*", link: "/en/flows" },
            { text: "CLI & Agents", link: "/en/agents-cli" },
            { text: "Methodology", link: "/en/methodology" },
            { text: "Cheatsheet", link: "/en/cheatsheet" },
          ],
          sidebar: [
            {
              text: "Guide",
              items: [
                { text: "Overview & Visual Map", link: "/en/guide" },
                { text: "Quickstart", link: "/en/quickstart" },
                { text: "Deep Dive into /l1-*", link: "/en/flows" },
                { text: "Cheatsheet & FAQ", link: "/en/cheatsheet" },
                { text: "Slash Commands Not Showing", link: "/en/troubleshooting" },
              ],
            },
            {
              text: "Reference",
              items: [
                { text: "AI Agents & CLI", link: "/en/agents-cli" },
                { text: "Full Specification", link: "/en/methodology" },
                { text: "Glossary", link: "/en/glossary" },
              ],
            },
          ],
        },
      },
    },
    themeConfig: {
      logo: {
        light: "/logo-light.svg",
        dark: "/logo-dark.svg",
      },
      socialLinks: [{ icon: "github", link: "https://github.com/ledvanoff/l1dder" }],
      search: {
        provider: "local",
      },
    },
  }),
);
