/// <reference types="vite/client" />

// Vite's built-in client types cover .jpg, .png, .webp, .svg, .gif
// Adding .jpeg separately as it's not always included
declare module '*.jpeg' {
  const src: string;
  export default src;
}
