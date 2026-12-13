import { useEffect, useState, useTransition } from "react"
import { useOutletContext } from "react-router"
import { GAMESTATES } from "../../utils/utils.js"
import { fetchTMDBData } from "./kb-script.js"
import Card from "../../components/Card.jsx"

export default function KevinBacon() {
  const baseState = {
    status: GAMESTATES.idle,
    actors: [],
    movies: [],
    current: null
  }
  const baseHud = {
    stats: [
      { label: "Start", value: "" },
      { label: "Links", value: "" }
    ]
  }

  const { setHud } = useOutletContext()
  const [gameState, setGameState] = useState()
  const [isPending, startTransition] = useTransition()

  const [error, setError] = useState(null)
  const [choices, setChoices] = useState(null)

  useEffect(() => {
    setHud(gameState)
  }, [])

  return (
    <>
      {gameState.status !== GAMESTATES.idle ?
        <div className="overflow-y">
          <div className="reading-panel-inner">
            <div>
              {choices.map((choice) => (
                <Card key={choice.id} title={choice.title ?? choice.title} image={choice.img} />
              ))}
            </div>
          </div>
        </div> :
        <div className="kb-start">
          <div className="btn-row">
            <button className="tile" onClick={() => {}} disabled={isPending}>Go!</button>
            <button className="tile" onClick={() => {}} disabled={isPending}>Re-roll</button>
          </div>
        </div>
      }
      {gameState.status === GAMESTATES.complete &&
        <div className="modal">
          <div className="modal-body">
            <p></p>
            <div className="btn-row">
              <button className="tile"></button>
              <button className="tile"></button>
            </div>
          </div>
        </div>
      }
    </>
  )
}