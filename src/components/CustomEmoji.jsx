export default function CustomEmoji({ name = "sparkle", className = "w-4 h-4 inline-block align-middle" }) {
  switch (name) {
    case "heart":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="ce-heart" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ff8fb8" />
              <stop offset="100%" stopColor="#e11d74" />
            </linearGradient>
          </defs>
          <path
            d="M12 20.6c-.4 0-.8-.15-1.1-.43C6.1 15.8 3 12.95 3 9.2 3 6.3 5.25 4 8.1 4c1.6 0 3.1.76 3.9 1.95C12.8 4.76 14.3 4 15.9 4 18.75 4 21 6.3 21 9.2c0 3.75-3.1 6.6-7.9 10.97-.3.28-.7.43-1.1.43Z"
            fill="url(#ce-heart)"
          />
          <ellipse cx="8" cy="7.5" rx="1.6" ry="0.9" transform="rotate(-25 8 7.5)" fill="#fff" fillOpacity="0.65" />
        </svg>
      );
    case "sparkle":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="ce-spark" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fde047" />
              <stop offset="55%" stopColor="#f472b6" />
              <stop offset="100%" stopColor="#a855f7" />
            </linearGradient>
          </defs>
          <path
            d="M12 2l2.1 6.4L20.5 10.5l-6.4 2.1L12 19l-2.1-6.4L3.5 10.5l6.4-2.1L12 2Z"
            fill="url(#ce-spark)"
          />
          <circle cx="19" cy="5" r="1.5" fill="#fbbf24" />
          <circle cx="5.5" cy="18.5" r="1.2" fill="#f472b6" />
        </svg>
      );
    case "store":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="4" y="8" width="16" height="12" rx="3.5" fill="#fbcfe8" stroke="#e11d74" strokeWidth="1.6" />
          <path d="M8.5 8V6.5a3.5 3.5 0 0 1 7 0V8" fill="none" stroke="#e11d74" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="9.5" cy="13.5" r="1" fill="#e11d74" />
          <circle cx="14.5" cy="13.5" r="1" fill="#e11d74" />
          <path d="M10.5 15.8c.8.8 2.2.8 3 0" fill="none" stroke="#e11d74" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case "phone":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="6" y="2.5" width="12" height="19" rx="3.5" fill="#ede9fe" stroke="#7c3aed" strokeWidth="1.6" />
          <rect x="8.5" y="5.5" width="7" height="11" rx="1.5" fill="#fff" />
          <circle cx="12" cy="19" r="1" fill="#7c3aed" />
          <path d="M12 9.5l.7 1.4 1.5.2-1.1 1 .3 1.5-1.4-.7-1.4.7.3-1.5-1.1-1 1.5-.2.7-1.4Z" fill="#f472b6" />
        </svg>
      );
    case "rocket":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M14.5 3.5c3.5 0 6 2.5 6 6 0 4.5-4.2 8.2-8.5 9.5l-4-4c1.3-4.3 5-11.5 6.5-11.5Z" fill="#f472b6" />
          <circle cx="15" cy="9" r="2" fill="#fff" />
          <path d="M7.5 15.5L5 19l3.5-2.5" fill="#fbbf24" />
        </svg>
      );
    case "mail":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="3" y="5.5" width="18" height="13" rx="3" fill="#fce7f3" stroke="#e11d74" strokeWidth="1.6" />
          <path d="M4.5 7l7.5 5.5L19.5 7" fill="none" stroke="#e11d74" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="12" cy="12.5" r="2.2" fill="#e11d74" />
        </svg>
      );
    case "flower":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="6.5" r="3" fill="#f9a8d4" />
          <circle cx="17.2" cy="10.3" r="3" fill="#f9a8d4" />
          <circle cx="15.2" cy="16.3" r="3" fill="#f9a8d4" />
          <circle cx="8.8" cy="16.3" r="3" fill="#f9a8d4" />
          <circle cx="6.8" cy="10.3" r="3" fill="#f9a8d4" />
          <circle cx="12" cy="12" r="2.6" fill="#fde047" />
        </svg>
      );
    case "crown":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            d="M3.5 17.5L5 8l4.5 4L12 6l2.5 6L19 8l1.5 9.5h-17Z"
            fill="#fbbf24"
            stroke="#d97706"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="13.5" r="1.2" fill="#e11d74" />
        </svg>
      );
    case "star":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            d="M12 3l2.6 5.4 5.9.9-4.3 4.2 1 5.9L12 16.6l-5.2 2.8 1-5.9-4.3-4.2 5.9-.9L12 3Z"
            fill="#fbbf24"
            stroke="#f59e0b"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
        </svg>
      );
    default:
      return null;
  }
}
