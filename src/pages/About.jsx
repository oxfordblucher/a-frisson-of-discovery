import Sidebar from "../components/Sidebar";
import { acknowledgments } from "../assets/credits";
import StretchLink from "../components/StretchLink";

export default function About() {
  const parsedLinks = acknowledgments.map((entry) => {
    const isExternal = entry.link.match(/^(https?:\/\/|tel:|mailto:)/)
    return { ...entry, isExternal }
  })

  return (
    <>
      <Sidebar shown={false} />
      <div className="container">
        <h1>The Creation of AFoD</h1>
        <p>was aided by the preexistence/use of the following:</p>
        <dl>
          {parsedLinks.map((entry) => (
            <StretchLink key={entry.name} name={entry.name} link={entry.link} external={entry.isExternal} blurb={entry.blurb} />
          ))}
        </dl>
        <div className="disclaimer">
          <h3>Disclaimers</h3>
          <p>We are not endorsed by any of the services/groups listed above.</p>
          <p>This website was produced as an educational exercise for a <a href="https://launchcode.org" target="_blank" rel="noopen noreferrer">Launchcode</a> program. Any and all commercial purpose is purely simulated for proof of concept.</p>
        </div>
      </div>
    </>
  )
}