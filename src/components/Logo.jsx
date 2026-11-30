export default function Logo() {
  return (
    <a className="logo" href="#start" aria-label="X38 AI Labs home">
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <circle cx="16" cy="16" r="14.5" fill="none" stroke="#eeebe5" strokeOpacity=".35" />
        <path d="M9 9l14 14M23 9L9 23" stroke="#eeebe5" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="16" cy="16" r="3.2" fill="#ff5a36" />
      </svg>
      X38 <small>AI Labs</small>
    </a>
  );
}
