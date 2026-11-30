import Scene from "../Scene";
import SplitHeading from "../SplitHeading";
import ShowcaseGallery from "../showcase/ShowcaseGallery";
import { SHOWCASE } from "@/lib/content";

/** Sample designs: live previews that open in a popup player. */
export default function Showcase() {
  const { id, ghost, chapter, title, lead, samples } = SHOWCASE;
  return (
    <Scene id={id} ghost={ghost} className="showcase">
      <div className="col">
        <div className="chap rise">{chapter}</div>
        <SplitHeading>{title}</SplitHeading>
        <p className="lead rise" style={{ transitionDelay: ".3s" }}>
          {lead}
        </p>
      </div>
      <ShowcaseGallery samples={samples} />
    </Scene>
  );
}
