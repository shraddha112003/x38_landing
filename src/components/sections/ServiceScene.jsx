import Scene from "../Scene";
import SplitHeading from "../SplitHeading";
import ServiceIcon from "../ServiceIcon";

/** One service chapter (Intelligence, Products, Platforms, Scale). Content comes from lib/content.js. */
export default function ServiceScene({ id, ghost, chapter, title, columns, services }) {
  return (
    <Scene id={id} ghost={ghost}>
      <div className="col">
        <div className="chap rise">{chapter}</div>
        <SplitHeading>{title}</SplitHeading>
        <div className={columns === 3 ? "grid three" : "grid"}>
          {services.map((s) => (
            <article key={s.title} className="card rise">
              <ServiceIcon name={s.icon} />
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </article>
          ))}
        </div>
      </div>
    </Scene>
  );
}
