import { skills } from '../../data';

export default function Skills() {
  return (
    <section id="skills">
      <h2>Technical skills</h2>
      <dl>
        {skills.map(([label, list]) => (
          <div key={label}><dt>{label}</dt><dd>{list}</dd></div>
        ))}
      </dl>
    </section>
  );
}
