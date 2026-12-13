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
    return cookieCheck('afod-consent') === "yes"
  })

  const grantConsent = () => {
    localStorage.setItem('afod-consent', "yes")
  }

  const revokeConsent = () => {
    localStorage.setItem('afod-consent', "no")
    
    for (const [key, value] of Object.entries(localStorage)) {
      if (key.startsWith("afodh-")) {
        localStorage.removeItem(key)
      }
    }
  }

  return (
    <ConsentStatus.Provider value={{ ...consent, grantConsent, revokeConsent }}>
      {children}
    </ConsentStatus.Provider>
  )
}

export function useConsent() {
  return useContext(ConsentStatus)
}