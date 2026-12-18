import { LuArrowDown, LuMail } from 'react-icons/lu';
import { FaGithub, FaLinkedin } from 'react-icons/fa6';
import { profile } from '../../data';
import Pathfinder from './Pathfinder';
import './Introduction.scss';

export default function Introduction() {
  return (
    <section id="about" aria-label="About">
      <div className="intro">
        <div className="eyebrow">Software engineer</div>
        <h1>Jimin Ryu<span>.</span></h1>
        <p>I build C++ software at <strong>Ericsson</strong>. I’m interested in how robots can use world models to revise a plan when an object moves differently than predicted.</p>
        <div className="actions">
          <a className="primary" href="#research">Explore research <LuArrowDown size={18} /></a>
          <a href={profile.github} className="icon" aria-label="GitHub"><FaGithub /></a>
          <a href={profile.linkedin} className="icon" aria-label="LinkedIn"><FaLinkedin /></a>
          <a href={'mailto:' + profile.email} className="icon" aria-label="Email Jimin Ryu"><LuMail /></a>
        </div>
      </div>
      <Pathfinder />
    </section>
  );
}
