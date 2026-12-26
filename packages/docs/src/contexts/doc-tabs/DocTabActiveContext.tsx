import { createContext, useContext } from 'react'

const DocTabActiveContext = createContext(true)

export const DocTabActiveProvider = DocTabActiveContext.Provider

export const useDocTabActive = () => useContext(DocTabActiveContext)
