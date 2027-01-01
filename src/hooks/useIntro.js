import { createContext, useContext } from 'react'

/** true once the cinematic intro has finished (or was skipped). */
export const IntroContext = createContext(true)
export const useIntro = () => useContext(IntroContext)
