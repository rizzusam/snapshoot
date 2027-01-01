/**
 * Resolves a public file path ('/videos/x.mp4') against the build's base URL,
 * so the site works at the domain root and in previews served from a sub-path.
 */
export const asset = (p) =>
  typeof p === 'string' && p.startsWith('/') && !p.startsWith('//')
    ? `${import.meta.env.BASE_URL}${p.slice(1)}`
    : p

export default asset
