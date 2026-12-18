import { LuArrowUp, LuArrowUpRight } from 'react-icons/lu';
import { profile } from '../../data';

export default function Contact() {
  return (
    <section id="contact">
      <h2>Contact</h2>
      <div className="contact-row">
        <a className="email" href={'mailto:' + profile.email}>{profile.email}<LuArrowUpRight /></a>
        <a href={profile.github}>GitHub <LuArrowUpRight /></a>
        <a href={profile.linkedin}>LinkedIn <LuArrowUpRight /></a>
        <a href="#about" aria-label="Back to top" className="icon"><LuArrowUp /></a>
      </div>
    </section>
  );
}
