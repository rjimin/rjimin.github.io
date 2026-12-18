import { LuChevronDown } from 'react-icons/lu';
import { roles, earlierRoles } from '../../data';

export default function Experience() {
  return (
    <section id="experience">
      <h2>Experience</h2>
      {roles.map(({ company, title, dates, text }) => (
        <article className="role" key={company}>
          <div><h3>{company}</h3><span>{dates}</span></div>
          <div><strong>{title}</strong><p>{text}</p></div>
        </article>
      ))}
      <details>
        <summary>Earlier experience <LuChevronDown /></summary>
        <ul className="earlier">
          {earlierRoles.map(([title, company, year]) => (
            <li key={company}><strong>{title}</strong> · {company} · {year}</li>
          ))}
        </ul>
      </details>
    </section>
  );
}
