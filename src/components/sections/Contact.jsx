import Scene from "../Scene";
import SplitHeading from "../SplitHeading";
import ContactForm from "./ContactForm";
import CurrentYear from "../CurrentYear";
import { CONTACT_CHANNELS } from "@/lib/content";

const CHANNEL_ICONS = {
  phone: (
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
  ),
  office: (
    <>
      <path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  whatsapp: (
    <>
      <path d="M3.5 20.5l1.3-4.2A8.5 8.5 0 1 1 8 19.4z" />
      <path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1.2-1.6-2-1-1 .9a5 5 0 0 1-2.6-2.6l.9-1-1-2z" />
    </>
  ),
  instagram: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r=".6" />
    </>
  ),
};

export default function Contact() {
  return (
    <Scene
      id="contact"
      className="contact"
      outside={
        <footer className="site-footer">
          © <CurrentYear /> X38 AI Labs
        </footer>
      }
    >
      <ContactForm />

      <div className="touch">
        <div className="chap rise">Your next chapter</div>
        <SplitHeading>Get in touch.</SplitHeading>
        <p className="lead rise" style={{ transitionDelay: ".3s" }}>
          Have an idea, a product or a question? Send us a message, or reach us directly on any
          channel below. We reply within one business day.
        </p>
        <div className="channels">
          {CONTACT_CHANNELS.map((c, i) => {
            const ext = c.external ? { target: "_blank", rel: "noopener noreferrer" } : {};
            const style = { transitionDelay: `${0.45 + i * 0.08}s` };
            const icon = (
              <span className="channel-ic">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  {CHANNEL_ICONS[c.kind]}
                </svg>
              </span>
            );

            // One link: the whole card is clickable.
            if (c.links.length === 1) {
              return (
                <a key={c.kind} className="channel rise" href={c.links[0].href} style={style} {...ext}>
                  {icon}
                  <span className="channel-text">
                    <small>{c.label}</small>
                    <b>{c.links[0].value}</b>
                  </span>
                </a>
              );
            }

            // Several links (e.g. two numbers): each one is clickable on its own.
            return (
              <div key={c.kind} className="channel multi rise" style={style}>
                {icon}
                <span className="channel-text">
                  <small>{c.label}</small>
                  {c.links.map((l) => (
                    <a key={l.href} className="channel-link" href={l.href} aria-label={`${c.label} ${l.value}`} {...ext}>
                      {l.value}
                    </a>
                  ))}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </Scene>
  );
}
