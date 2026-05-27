import type { ReactNode } from "react";

export const Icons: Record<string, ReactNode> = {
  cctv: (
    <svg className="w-10 h-10" viewBox="0 0 40 40" fill="none">
      <rect
        x="4"
        y="10"
        width="32"
        height="20"
        rx="3"
        stroke="currentColor"
        strokeWidth="2"
      />
      <circle cx="20" cy="20" r="5" stroke="currentColor" strokeWidth="2" />
      <circle cx="20" cy="20" r="2" fill="currentColor" />
      <rect
        x="17"
        y="30"
        width="6"
        height="4"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M8 10L6 4M14 10L12 4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  ),
  app: (
    <svg className="w-10 h-10" viewBox="0 0 40 40" fill="none">
      <rect
        x="8"
        y="4"
        width="24"
        height="32"
        rx="4"
        stroke="currentColor"
        strokeWidth="2"
      />
      <rect
        x="13"
        y="26"
        width="14"
        height="4"
        rx="1"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle cx="20" cy="12" r="3" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M18 12l-2 2M22 12l2 2"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  ),
  attendance: (
    <svg className="w-10 h-10" viewBox="0 0 40 40" fill="none">
      <circle cx="20" cy="20" r="16" stroke="currentColor" strokeWidth="2" />
      <path
        d="M12 20l5 5 11-11"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  alert: (
    <svg className="w-10 h-10" viewBox="0 0 40 40" fill="none">
      <path
        d="M20 6l16 28H4L20 6z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <line
        x1="20"
        y1="16"
        x2="20"
        y2="24"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <circle cx="20" cy="28" r="1.5" fill="currentColor" />
    </svg>
  ),
  chat: (
    <svg className="w-10 h-10" viewBox="0 0 40 40" fill="none">
      <path
        d="M6 6h28v20H12l-6 6V6z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <line
        x1="14"
        y1="14"
        x2="26"
        y2="14"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <line
        x1="14"
        y1="19"
        x2="22"
        y2="19"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  ),
  activity: (
    <svg className="w-10 h-10" viewBox="0 0 40 40" fill="none">
      <circle cx="20" cy="20" r="16" stroke="currentColor" strokeWidth="2" />
      <path
        d="M10 22c2-4 4-6 6-4s4 2 6-2 4-4 6 0l2 4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="14" cy="15" r="2" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  ),
  photo: (
    <svg className="w-10 h-10" viewBox="0 0 40 40" fill="none">
      <rect
        x="4"
        y="8"
        width="32"
        height="24"
        rx="3"
        stroke="currentColor"
        strokeWidth="2"
      />
      <circle cx="14" cy="18" r="4" stroke="currentColor" strokeWidth="2" />
      <path
        d="M4 28l8-8 6 6 4-4 8 8"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  meal: (
    <svg className="w-10 h-10" viewBox="0 0 40 40" fill="none">
      <path
        d="M10 6v14a10 10 0 0020 0V6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <line
        x1="20"
        y1="20"
        x2="20"
        y2="34"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <line
        x1="14"
        y1="34"
        x2="26"
        y2="34"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  ),
  sleep: (
    <svg className="w-10 h-10" viewBox="0 0 40 40" fill="none">
      <path
        d="M30 20A12 12 0 1118 8a10 10 0 0012 12z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  ),
  gps: (
    <svg className="w-10 h-10" viewBox="0 0 40 40" fill="none">
      <circle cx="20" cy="18" r="14" stroke="currentColor" strokeWidth="2" />
      <circle cx="20" cy="18" r="6" stroke="currentColor" strokeWidth="2" />
      <circle cx="20" cy="18" r="2" fill="currentColor" />
      <path
        d="M20 32v4M14 6l2 4M26 6l-2 4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="20" cy="18" r="0.5" fill="currentColor" />
    </svg>
  ),
  bus: (
    <svg className="w-10 h-10" viewBox="0 0 40 40" fill="none">
      <rect
        x="4"
        y="12"
        width="32"
        height="14"
        rx="3"
        stroke="currentColor"
        strokeWidth="2"
      />
      <rect
        x="8"
        y="8"
        width="10"
        height="4"
        rx="1"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle cx="12" cy="30" r="3" stroke="currentColor" strokeWidth="2" />
      <circle cx="28" cy="30" r="3" stroke="currentColor" strokeWidth="2" />
      <line
        x1="14"
        y1="26"
        x2="14"
        y2="27"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <line
        x1="26"
        y1="26"
        x2="26"
        y2="27"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  ),
  health: (
    <svg className="w-10 h-10" viewBox="0 0 40 40" fill="none">
      <rect
        x="6"
        y="10"
        width="28"
        height="20"
        rx="3"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M16 20h8M20 16v8"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  ),
  notice: (
    <svg className="w-10 h-10" viewBox="0 0 40 40" fill="none">
      <path
        d="M8 8l24 4v20l-24-4V8z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="24" r="3" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  ),
  language: (
    <svg className="w-10 h-10" viewBox="0 0 40 40" fill="none">
      <circle cx="20" cy="20" r="14" stroke="currentColor" strokeWidth="2" />
      <ellipse
        cx="20"
        cy="20"
        rx="8"
        ry="14"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <line
        x1="8"
        y1="16"
        x2="32"
        y2="16"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <line
        x1="8"
        y1="24"
        x2="32"
        y2="24"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle cx="20" cy="20" r="2" fill="currentColor" />
    </svg>
  ),
  offline: (
    <svg className="w-10 h-10" viewBox="0 0 40 40" fill="none">
      <path
        d="M6 6l28 28"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M20 12c6 0 10 4 12 6M12 18c-2 2-4 4-6 6M16 22c2-2 4-4 6-4s4 2 5 3"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="28" cy="30" r="2" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  ),
  shield: (
    <svg className="w-10 h-10" viewBox="0 0 40 40" fill="none">
      <path
        d="M20 4l14 6v12c0 8-6 14-14 16-8-2-14-8-14-16V10l14-6z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M16 20l3 3 6-6"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  phone: (
    <svg
      className="w-6 h-6"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <rect x="5" y="2" width="14" height="20" rx="2" />
      <line
        x1="12"
        y1="18"
        x2="12.01"
        y2="18"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  ),
  mail: (
    <svg
      className="w-6 h-6"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="M2 4l10 8 10-8" />
    </svg>
  ),
  location: (
    <svg
      className="w-6 h-6"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
      <circle cx="12" cy="9" r="3" />
    </svg>
  ),
  check: (
    <svg className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor">
      <path
        fillRule="evenodd"
        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
        clipRule="evenodd"
      />
    </svg>
  ),
  star: (
    <svg className="w-5 h-5 fill-current" viewBox="0 0 20 20">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  ),
  logo: (
    <svg className="w-5 h-5 text-white" viewBox="0 0 20 20" fill="currentColor">
      <path d="M10 2l8 4v4c0 5-3.5 10-8 12-4.5-2-8-7-8-12V6l8-4z" />
    </svg>
  ),
  hamburger: (
    <svg
      className="w-6 h-6"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" />
    </svg>
  ),
  close: (
    <svg
      className="w-6 h-6"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M6 18L18 6M6 6l12 12" strokeLinecap="round" />
    </svg>
  ),
  arrowRight: (
    <svg
      className="w-8 h-8"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  live: (
    <svg
      className="w-4 h-4 text-red-400"
      viewBox="0 0 16 16"
      fill="currentColor"
    >
      <circle cx="8" cy="8" r="3" />
      <circle
        cx="8"
        cy="8"
        r="5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
      />
    </svg>
  ),
  facebook: (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
      <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
    </svg>
  ),
  twitter: (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  ),
  instagram: (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  ),
};
