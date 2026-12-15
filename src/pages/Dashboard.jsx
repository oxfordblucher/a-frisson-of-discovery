import Sidebar from '../components/Sidebar';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { useConsent } from '../providers/ConsentProvider';
import { gamesList } from '../games/games';
import Table from '../components/Table';
import Modal from '../components/Modal';
import { encodeUrl } from '../utils/utils';

export default function Dashboard() {
  const [pendingDelete, setPendingDelete] = useState(null)
  const slugs = Object.keys(gamesList)
  const { consent, grantConsent, revokeConsent } = useConsent()
  const navigate = useNavigate()
  const [history, setHistory] = useState(() => {
    if (consent !== "yes") return null
    const hsObj = {}
    const keys = Object.keys(localStorage).filter(x => x.startsWith("afod:game:"))

    for (let i = 0; i < keys.length; i++) {
      const gameSlug = keys[i].split(":").at(-1)
      if (slugs.includes(gameSlug)) {
        hsObj[gameSlug] = JSON.parse(localStorage.getItem(keys[i]))
        console.log(hsObj[gameSlug])
      }
    }
    console.log(hsObj)
    return hsObj
  })

  useEffect(() => {
    if (consent === "no") {
      const timer = setTimeout(() => {
        navigate("/")
      }, 5000)

      return () => clearTimeout(timer)
    }
  }, [consent, navigate])

  const denyClick = () => {
    revokeConsent()
    navigate("/")
  }

  const onDelete = (slug, key, date) => {
    setPendingDelete({game: slug, param: key, date: date})
  }

  const onRetry = (slug, key) => {
    const encoded = encodeUrl(key)
    navigate(`/games/${slug}?pair=${encodeURIComponent(encoded)}`)
  }

  const onShare = async(slug, path) => {
    const encoded = encodeUrl(path)
    const url = `${window.location.origin}${import.meta.env.BASE_URL}games/${slug}?challenge=${encodeURIComponent(encoded)}`
    await navigator.clipboard.writeText(url)
  }

  const confirmDelete = () => {
    const {game, param, date} = pendingDelete
    const history = history[game]

    const runs = history.games[param].filter(run => run.date !== date)
    const { [key]: _removed, ...otherKeys } = history.games
    const games = runs.length ? {...history.games, [key]: runs} : otherKeys
    const updatedGame = { ...history, games }
    localStorage.setItem(`afod:game:${game}`, updatedGame)
  }

  return (
    <>
      <Sidebar shown={false} />
      <div className="dashboard overflow-y" style={{ flex: 1 }}>
        {consent === null && <p>Please accept the use of trackers in order to enable this feature.</p>}
        {consent === "no" && <p>Redirecting in 5 seconds if not accepted</p>}
        {consent !== "yes" && <div className="" >
          <button onClick={grantConsent}>Accept</button>
          <button onClick={denyClick}>Deny</button>
        </div>}
        {consent === "yes" && <div className="history-tables">
          {Object.entries(history).map(([slug, data]) => (
            <Table key={slug} slug={slug} title={data.name} rows={data.games} columns={["Game", "Score", "Route", "Date", 'Actions']} onDelete={onDelete} onRetry={onRetry} onShare={onShare} />
          ))}
        </div>}
      </div>
      {pendingDelete && <Modal message="Please confirm this action." actions={[
        {text: "Delete", func: () => onDelete()}
      ]} /> }
    </>
  )
}