/**
 * A page section (the hero is full screen; the rest fit their content). ScrollChrome adds the `on` class (reveal) and the
 * --r / --a CSS variables (parallax) to every `.scene` on the page.
 *
 * `outside` renders after `.inner`, pinned to the scene itself rather than moving with
 * the parallaxed content (used for the scroll cue and the footer).
 */
export default function Scene({ id, className = "", ghost, outside, children }) {
  return (
    <section id={id} className={`scene ${className}`.trim()}>
      {ghost && (
        <div className="ghost" aria-hidden="true">
          {ghost}
        </div>
      )}
      <div className="inner">{children}</div>
      {outside}
    </section>
  );
}
