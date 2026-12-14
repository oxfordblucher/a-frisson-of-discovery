import { createContext, useState, useContext } from "react";

const ConsentStatus = createContext(false)

const cookieCheck = (key) => {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

export function ConsentProvider({ children }) {
  const [consent, setConsent] = useState(() => {
    return cookieCheck('afod-consent')
  })

  const grantConsent = () => {
    setConsent("yes")
    localStorage.setItem('afod-consent', "yes")
  }

  const revokeConsent = () => {
    setConsent(false)
    for (const key of Object.keys(localStorage)) {
      if (key.startsWith("afod-")) {
        localStorage.removeItem(key)
      }
    }
    localStorage.setItem('afod-consent', "no")
  }

  return (
    <ConsentStatus.Provider value={{ consent, grantConsent, revokeConsent }}>
      {children}
    </ConsentStatus.Provider>
  )
}

export function useConsent() {
  return useContext(ConsentStatus)
}