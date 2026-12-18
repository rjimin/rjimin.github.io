import { useRef, useState } from 'react';
import { LuArrowUpRight, LuCirclePlay, LuColumns3, LuX } from 'react-icons/lu';
import headset from './headset.svg';
import baseline from './scene-84052-astar.png';
import zeroShot from './scene-84052-zero.png';
import fewShot from './scene-84052-few.png';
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

// Dissertation §§4.3–4.5. Each condition uses the same 39 navigation tasks.
const results = [
  { input: 'Floor plan image', zero: 0, few: 0 },
  { input: 'Object geometry', zero: 12, few: 10 },
];

function Results() {
  return (
    <figure className="art results">
      <table>
        <caption>Valid paths <span>GPT-4o</span></caption>
        <thead>
          <tr><th scope="col">Input</th><th scope="col">Zero-shot</th><th scope="col">Few-shot</th></tr>
        </thead>
        <tbody>
          {results.map(({ input, zero, few }) => (
            <tr key={input}>
              <th scope="row">{input}</th>
              {[zero, few].map((count, i) => (
                <td key={i}>
                  <strong>{count}</strong> / 39
                  <span className="bar" aria-hidden="true"><i style={{ width: count / 39 * 100 + '%' }} /></span>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}

// Original plots from Appendix C, figures C.9–C.11, with object geometry as input.
const plots = [
  { label: 'A*', image: baseline, alt: 'A* takes a diagonal path from 19 to 33, clear of object 18.' },
  { label: 'Zero-shot', image: zeroShot, alt: 'The zero-shot route from 19 to 33 crosses object 18.' },
  { label: 'Few-shot', image: fewShot, alt: 'The few-shot route also crosses object 18 before turning toward 33.' },
];

function Comparison() {
  const dialog = useRef(null);
  const [selected, setSelected] = useState(null);
  return (
    <>
      <button className="text-link" type="button" aria-haspopup="dialog" onClick={() => dialog.current.showModal()}>
        <LuColumns3 aria-hidden="true" />View comparison
      </button>
      <dialog ref={dialog} className="comparison" aria-labelledby="comparison-title" onClose={() => setSelected(null)}>
        <div className="demo-header">
          <span id="comparison-title">Path comparison · Scene 84052</span>
          <button className="icon" type="button" aria-label="Close comparison" onClick={() => dialog.current.close()}>
            <LuX aria-hidden="true" />
          </button>
        </div>
        <p>Follow the dark green route from 19 to 33. A* avoids object 18. Both GPT-4o routes pass through it, even with explicit object geometry.</p>
        <div className="plot-options" role="group" aria-label="Select a path plot">
          {plots.map(({ label }, i) => (
            <button type="button" key={label} aria-pressed={(selected ?? 0) === i}
              onClick={() => setSelected(i)}>{label}</button>
          ))}
        </div>
        <div className={selected === null ? 'plots' : 'plots enlarged'}>
          {plots.map(({ label, image, alt }, i) => (
            <figure key={label} className={(selected ?? 0) === i ? 'selected' : ''}>
              <figcaption>{label}</figcaption>
              <img src={image} alt={alt} width="545" height="836" loading="lazy" />
              <button type="button" aria-label={selected === null ? 'Enlarge ' + label : 'Show all plots'}
                onClick={() => setSelected(selected === null ? i : null)} />
            </figure>
          ))}
        </div>
        <div className="plot-source">
          <span>Appendix C · Figures C.9–C.11</span>
          <a className="text-link" href="/bridging_the_gap.pdf#page=47">Open in dissertation <LuArrowUpRight /></a>
        </div>
      </dialog>
    </>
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
          <p>I compared GPT-4o with A* on 39 tasks across four indoor scenes. GPT-4o found valid paths only when given explicit object geometry. With examples, GPT-4o left fewer responses unfinished, yet the number of collision-free paths to the goal fell from 12 to 10.</p>
          <div className="links">
            <a className="text-link" href="/bridging_the_gap.pdf">Read dissertation <LuArrowUpRight /></a>
            <Comparison />
          </div>
        </div>
      </article>
    </section>
  );
}
