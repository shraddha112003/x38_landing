import Scene from "../Scene";
import SplitHeading from "../SplitHeading";

export default function Hero() {
  return (
    <Scene
      id="start"
      className="hero"
      outside={
        <div className="cue" aria-hidden="true">
          <b />
          Scroll to begin the journey
        </div>
      }
    >
      <div className="col">
        <div className="chap rise">X38 AI Labs</div>
        <SplitHeading as="h1">We build the intelligence behind what&apos;s next.</SplitHeading>
        <p className="lead rise" style={{ transitionDelay: ".35s" }}>
          An AI-first engineering lab. We design, build and scale AI systems, apps and software,
          from the first prototype to the product in your customer&apos;s hand. Then our AI markets
          it for you.
        </p>
        <div className="cta rise" style={{ transitionDelay: ".5s" }}>
          <a className="btn hot" href="#contact">
            Start a project
          </a>
          <a className="btn" href="#intelligence">
            Explore our services
          </a>
        </div>
      </div>
    </Scene>
  );
}
