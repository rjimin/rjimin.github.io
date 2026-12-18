import { roles, outreach } from '../../data';

function Role({ entry: { company, title, dates, text } }) {
  return (
    <article className="role">
      <div><h3>{company}</h3><span>{dates}</span></div>
      <div><strong>{title}</strong><p>{text}</p></div>
    </article>
  );
}

export default function Experience() {
  return (
    <section id="experience">
      <h2>Experience</h2>
      {roles.map(role => <Role key={role.company} entry={role} />)}
    </section>
  );
}

export function AcademicOutreach() {
  return (
    <section id="outreach">
      <h2>Academic Outreach</h2>
      <Role entry={outreach} />
    </section>
  );
}
