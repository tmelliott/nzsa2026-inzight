/// <reference types="vite/client" />

declare module "reveal.js/plugin/notes/notes.esm.js" {
  const plugin: () => import("reveal.js").PluginFunction;
  export default plugin;
}

declare module "*.jpg" {
  const src: string;
  export default src;
}

declare module "*.svg" {
  const src: string;
  export default src;
}
