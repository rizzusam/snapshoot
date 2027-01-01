import { createContext, useContext } from 'react'

/** openVideo({ src, title, category, orientation }) opens the full-screen player. */
export const LightboxContext = createContext({ openVideo: () => {} })
export const useLightbox = () => useContext(LightboxContext)
