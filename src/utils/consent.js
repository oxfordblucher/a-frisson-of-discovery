import { createContext } from "react";

const ConsentStatus = createContext(false)

const cookieCheck = (key) => {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

export function ConsentProvider({ children }) {
  const [state, setState] = useState(() => {
    return cookieCheck('afod-consent') === "yes"
  })
}