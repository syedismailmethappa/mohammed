export default function GoogleButton({ label, onClick, disabled }) {
  return (
    <button type="button" className="google-button" onClick={onClick} disabled={disabled}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path fill="#4285F4" d="M21.35 12.2c0-.71-.06-1.22-.19-1.75H12v3.3h5.38a4.62 4.62 0 0 1-2 3.02l-.02.12 2.9 2.25.2.02c1.84-1.7 2.89-4.2 2.89-6.96z" />
        <path fill="#34A853" d="M12 21.75c2.66 0 4.89-.88 6.52-2.39l-3.1-2.39c-.83.58-1.95.98-3.42.98a5.92 5.92 0 0 1-5.6-4.09l-.11.01-3.03 2.35-.04.11A9.82 9.82 0 0 0 12 21.75z" />
        <path fill="#FBBC05" d="M5.92 13.86a6.1 6.1 0 0 1-.01-3.73v-.13L3.34 7.63l-.1.04A9.82 9.82 0 0 0 2.18 12c0 1.58.38 3.07 1.06 4.33l3.17-2.47z" />
        <path fill="#EB4335" d="M12 6.05c1.57 0 2.96.54 4.06 1.6l2.99-2.92A9.4 9.4 0 0 0 12 2.25a9.82 9.82 0 0 0-8.76 5.42l3.15 2.46A5.96 5.96 0 0 1 12 6.05z" />
      </svg>
      {label}
    </button>
  );
}
