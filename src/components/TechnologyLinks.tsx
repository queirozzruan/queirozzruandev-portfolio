import { technologies } from '../technologies'
import type { TechnologyName } from '../technologies'

export default function TechnologyLinks({ names }: { names: readonly TechnologyName[] }) {
  return (
    <ul className="technology-links">
      {names.map((name) => (
        <li key={name}>
          <a
            className="inline-profile"
            href={technologies[name].docs}
            target="_blank"
            rel="noreferrer"
          >
            <img
              src={import.meta.env.BASE_URL + 'icons/' + technologies[name].icon}
              alt=""
              width="14"
              height="14"
            />
            <span>{name}</span>
          </a>
        </li>
      ))}
    </ul>
  )
}
