import Scene from "../Scene";
import SplitHeading from "../SplitHeading";
import { PILLARS } from "@/lib/content";

export default function About() {
  return (
    <Scene id="about" ghost="LAB">
      <div className="col">
        <div className="chap rise">Who we are</div>
        <SplitHeading>One lab, from idea to impact.</SplitHeading>
        <p className="lead rise" style={{ transitionDelay: ".3s" }}>
          X38 AI Labs brings AI engineers, product designers and full-stack developers under one
          roof. You bring the problem; we carry it the whole way: research, models, product, apps
          and the automation that keeps it running.
        </p>
        <div className="pillars">
          {PILLARS.map((p, i) => (
            <div key={p.title} className="pill rise" style={{ transitionDelay: `${0.45 + i * 0.15}s` }}>
              <strong>
                {p.title}
                <em>.</em>
              </strong>
              <span className="muted">{p.text}</span>
            </div>
          ))}
        </div>
      </div>
    </Scene>
  );
}
