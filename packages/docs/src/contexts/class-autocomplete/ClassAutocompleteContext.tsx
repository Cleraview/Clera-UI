import { createContext, useContext } from 'react'

const ClassAutocompleteContext = createContext(true)

export const ClassAutocompleteProvider = ClassAutocompleteContext.Provider

export const useIsClassAutocompleteOn = () =>
  useContext(ClassAutocompleteContext)
