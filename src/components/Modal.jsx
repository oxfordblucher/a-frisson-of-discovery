export default function Modal({ message, actions }) {
  return (
    <div className="modal">
      <div className="modal-body">
        <p>{message}</p>
        <div className="btn-row">
          {actions.map((b) => (
            <button key={key} className="tile" onClick={() => b.function} disabled={isPending}>{ b.text }</button>
          ))}
          <button className="tile" onClick={() => startGame()} disabled={isPending}>Retry Current Pair</button>
          <button className="tile" onClick={() => startGame(true)} disabled={isPending}>Play Another</button>
        </div>
      </div>
    </div>
  )
}