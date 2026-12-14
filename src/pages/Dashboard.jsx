import Sidebar from '../components/Sidebar';
import { useEffect } from 'react';
import { useNavigate } from 'react-router';
import { useConsent } from '../providers/ConsentProvider';

export default function Dashboard() {
  const { consent, grantConsent } = useConsent()
  const navigate = useNavigate()

  useEffect(() => {
    if (consent === "no") {
      const timer = setTimeout(() => {
        navigate("/")
      }, 5000)

      return () => clearTimeout(timer)
    }
  }, [consent, navigate])

  return (
    <>
      <Sidebar shown={false} />
      <div style={{flex:1}}>
        {consent === null && <p>Please accept the use of trackers in order to enable this feature.</p>}
        {consent === "no" && <p>Redirecting in 5 seconds if not accepted</p>}
        {consent !== "yes" && <div className="" >
          <button onClick={grantConsent}>Accept</button>
        </div>}
        {consent === "yes" && <div>

        </div>}
      </div>
    </>
  )
}