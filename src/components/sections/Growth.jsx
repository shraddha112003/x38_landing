import Scene from "../Scene";
import SplitHeading from "../SplitHeading";
import ServiceIcon from "../ServiceIcon";
import { GROWTH } from "@/lib/content";

/** Chapter five: AI Generative Studio creates and posts marketing for the products we build. */
export default function Growth() {
  const { id, ghost, chapter, title, lead, steps, platforms } = GROWTH;
  return (
    <Scene id={id} ghost={ghost}>
      <div className="col">
        <div className="chap rise">{chapter}</div>
        <SplitHeading>{title}</SplitHeading>
        <p className="lead rise" style={{ transitionDelay: ".3s" }}>
          {lead}
        </p>
        <div className="grid three">
          {steps.map((s) => (
            <article key={s.title} className="card rise">
              <ServiceIcon name={s.icon} />
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </article>
          ))}
        </div>
        <div className="tags rise" style={{ transitionDelay: ".7s" }}>
          <span className="tags-label">Posts to</span>
          {platforms.map((p) => (
            <span key={p} className="tag">
              {p}
            </span>
          ))}
          <span className="tag tag-more">and more</span>
        </div>
      </div>
    </Scene>
  );
}
