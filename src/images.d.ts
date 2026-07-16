// Vite's built-in types (vite/client) only declare lowercase image
// extensions (*.jpg, *.jpeg, ...). Some photo assets use uppercase
// extensions, and TypeScript's wildcard module matching is case-sensitive,
// so declare the uppercase variants here too.
declare module '*.JPG' {
  const src: string;
  export default src;
}

declare module '*.JPEG' {
  const src: string;
  export default src;
}
