import { defineUserConfig } from "vuepress";

import theme from "./theme.js";

export default defineUserConfig({
  base: "/",

  lang: "zh-CN",
  title: "神马笔记",
  description: "文档记录",

  // 使用 1.2KB 的 SVG 作为站点图标, 避免浏览器默认拉取 66KB 的 /favicon.ico
  head: [["link", { rel: "icon", type: "image/svg+xml", href: "/logo.svg" }]],

  theme,

  // 和 PWA 一起启用
  // shouldPrefetch: false,
});
