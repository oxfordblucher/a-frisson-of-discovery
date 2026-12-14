import { Cancel01Icon, Share08Icon, Refresh01Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"

export default function Table({slug, title, rows, columns, onDelete, onRetry, onShare}) {

  return (
    <table>
      {title && <caption>{title}</caption>}
      <thead>
        <tr>
          {columns.map((column) => (
            <th key={column}>{column}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {Object.entries(rows).flatMap(([key, values]) => {
          return values.map((run, i) => (
            <tr key={`${key}-${i}`}>
              <td data-title={columns[0]}><span><em>Start:</em> {key.split("|")[0]} <em>End:</em> {key.split("|")[1]}</span></td>
              <td data-title={columns[1]}><span>{run.path.length - 1}</span></td>
              <td data-title={columns[2]}><span>{run.path.join(", ")}</span></td>
              <td data-title={columns[3]}><span>{new Date(run.date).toLocaleString()}</span></td>
              <td data-title={columns[4]}><div className="actions"><button onClick={() => onDelete(slug, key, run.date)}><span>Delete</span><HugeiconsIcon icon={Cancel01Icon}/></button><button onClick={() => onRetry(slug, key)}><span>Retry</span><HugeiconsIcon icon={Refresh01Icon} /></button><button onClick={() => onShare(slug, run.path.join("|"))}><span>Share</span><HugeiconsIcon icon={Share08Icon} /></button></div></td>
            </tr>
          ))
        })}
      </tbody>
    </table>
  )
}