import Scene from "../Scene";
import SplitHeading from "../SplitHeading";
import { STEPS } from "@/lib/content";

export default function Journey() {
  return (
    <Scene id="journey" ghost="ROAD">
      <div className="chap rise">How we work</div>
      <SplitHeading>Every project is a journey we take together.</SplitHeading>
      <div className="steps">
        {STEPS.map((s) => (
          <div key={s.title} className="step rise">
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </div>
        ))}
      </div>
    </Scene>
  );
}
