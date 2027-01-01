/** Remembers media URLs that failed to load so they are never requested twice. */
const failed = new Set()
export const hasFailed = (src) => !src || failed.has(src)
export const markFailed = (src) => src && failed.add(src)
