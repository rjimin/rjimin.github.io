import { LuArrowUpRight, LuBox, LuChevronDown, LuGhost, LuGrid3X3 } from 'react-icons/lu';
import { projects, archive } from '../../data';
import './Projects.scss';

const icons = { box: LuBox, ghost: LuGhost, cells: LuGrid3X3 };

export default function Projects() {
  return (
    <section id="projects">
      <h2>Selected projects</h2>
      <div className="cards">
        {projects.map(({ name, stack, description, link, action, icon }) => {
          const Icon = icons[icon];
          return (
            <a key={name} className="project" href={link}>
              <div className="stack"><Icon size={25} /> {stack}</div>
              <h3>{name}</h3>
              <p>{description}</p>
              <span className="text-link">{action} <LuArrowUpRight /></span>
            </a>
          );
        })}
      </div>
      <details>
        <summary>More projects <LuChevronDown /></summary>
        {archive.map(([name, description, href]) => (
          <a className="older" key={name} href={href}>
            <strong>{name}</strong><span>{description}</span><LuArrowUpRight />
          </a>
        ))}
      </details>
    </section>
  );
}
