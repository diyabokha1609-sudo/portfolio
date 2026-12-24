import { BrainCircuit, Cpu } from 'lucide-react';

/**
 * Clean, consistent vector icons for skills and learning technologies.
 */
export default function TechIcon({ iconKey, className = 'h-6 w-6' }) {
  switch (iconKey) {
    case 'html':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M4 3l1.45 16.2L12 21l6.55-1.8L20 3H4z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M16.2 7.4H7.9l.35 3.6h7.6l-.55 5.6L12 17.6l-3.3-1-.2-2.2"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'css':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M4 3l1.45 16.2L12 21l6.55-1.8L20 3H4z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M7.6 7.4h8.8l-.6 3.5H9.2m6.3 0l-.55 5.6L12 17.6l-3.2-.95-.2-2.1"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect
            x="3.5"
            y="3.5"
            width="17"
            height="17"
            rx="3.5"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path
            d="M11.2 10.5v4.6a1.9 1.9 0 01-3.3 1.3"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M17.2 11.4c-.35-.65-1-.9-1.75-.9-1 0-1.7.5-1.7 1.3 0 .85.75 1.15 1.7 1.4 1 .25 1.85.6 1.85 1.6 0 1.05-.9 1.65-2.05 1.65-.95 0-1.75-.35-2.15-1.1"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'python':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M11.9 3C8.5 3 8.7 4.45 8.7 4.45v2.3h3.35v.75H7.2C4.8 7.5 3 8.85 3 11.95s1.65 4.45 4.1 4.45h1.5v-2.15c0-1.5 1.25-2.75 2.75-2.75h3.35c1.1 0 2-.9 2-2V5.4C16.7 3.9 15.1 3 11.9 3z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M12.1 21c3.4 0 3.2-1.45 3.2-1.45v-2.3h-3.35v-.75h4.85c2.4 0 4.2-1.35 4.2-4.45s-1.65-4.45-4.1-4.45h-1.5v2.15c0 1.5-1.25 2.75-2.75 2.75H9.3c-1.1 0-2 .9-2 2v4.1c0 1.5 1.6 2.4 4.8 2.4z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle cx="10.4" cy="5.35" r="0.85" fill="currentColor" />
          <circle cx="13.6" cy="18.65" r="0.85" fill="currentColor" />
        </svg>
      );
    case 'sql':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <ellipse cx="12" cy="6.2" rx="7" ry="2.8" stroke="currentColor" strokeWidth="1.6" />
          <path
            d="M5 6.2v5.6c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8V6.2"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path
            d="M5 11.8v5.8c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8v-5.8"
            stroke="currentColor"
            strokeWidth="1.6"
          />
        </svg>
      );
    case 'ml':
      return <Cpu className={className} strokeWidth={1.6} aria-hidden="true" />;
    case 'ai':
    default:
      return <BrainCircuit className={className} strokeWidth={1.6} aria-hidden="true" />;
  }
}
