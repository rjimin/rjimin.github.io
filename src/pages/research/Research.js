import { useRef } from 'react';
import { LuArrowUpRight, LuCirclePlay, LuX } from 'react-icons/lu';
import headset from './headset.svg';
import './Research.scss';

function Demo() {
  const dialog = useRef(null);
  return (
    <>
      <button className="text-link" onClick={() => dialog.current.showModal()} type="button">
        <LuCirclePlay aria-hidden="true" />Watch demo
      </button>
      <dialog ref={dialog} aria-label="Virtual walking study demo"
        onClose={() => dialog.current.querySelector('video').pause()}>
        <div className="demo-header">
          Virtual walking environment
          <button type="button" className="icon" aria-label="Close video" onClick={() => dialog.current.close()}><LuX /></button>
        </div>
        <video controls playsInline preload="none" aria-label="First-person walkthrough of the Unity test environment"
          src="/vr-walking.mp4" />
        <p>A first-person view of the Unity scene used to study walking in virtual reality.</p>
      </dialog>
    </>
  );
}

function Results() {
  return (
    <figure className="art results" aria-label="GPT-4o zero-shot results">
      <figcaption>Valid paths <span>Zero-shot</span></figcaption>
      {[['Floor plan image', 0], ['Object geometry', 12]].map(([label, count]) => (
        <div key={label}>
          <div className="metric">{label}<strong>{count} / 39</strong></div>
          <div className="trials" aria-hidden="true">
            {Array.from({ length: 39 }, (_, i) => <i className={i < count ? 'valid' : ''} key={i} />)}
          </div>
        </div>
      ))}
    </figure>
  );
}

export default function Research() {
  return (
    <section id="research">
      <h2>Research &amp; publications</h2>
      <article>
        <div className="art"><img src={headset} alt="" /></div>
        <div>
          <div className="kicker"><span>ISMAR 2025</span>Peer-reviewed paper</div>
          <h3>Do Vibrotactile-Rendered Virtual Walking Sensations Reduce VR Cybersickness?</h3>
          <p className="authors">Jaewan Lim, Sooyeon Choi, <strong>Jimin Ryu</strong>, Taeyoon Lee, Jiyoung Park and Yongjae Yoo</p>
          <p>I integrated a headset, a haptic vest and an omnidirectional treadmill in Unity. Across two experiments with 80 participants, people who received vibrotactile feedback reported less cybersickness.</p>
          <div className="links">
            <a className="text-link" href="https://doi.org/10.1109/ISMAR67309.2025.00097">Read paper <LuArrowUpRight /></a>
            <Demo />
          </div>
        </div>
      </article>
      <article>
        <Results />
        <div>
          <div className="kicker"><span>University of Bristol</span>Dissertation · 2025</div>
          <h3>Indoor path planning with GPT-4o and A*</h3>
          <p>Can a model plan a route from a floor plan alone? I built an A* baseline and tested GPT-4o on 39 tasks across four scenes. Without examples, it found 12 valid paths given explicit object geometry and none given floor plan images alone.</p>
          <div className="links">
            <a className="text-link" href="/bridging_the_gap.pdf">Read dissertation <LuArrowUpRight /></a>
          </div>
        </div>
      </article>
    </section>
  );
}
