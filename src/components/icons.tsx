import type { SVGProps } from 'react';

export const Icons = {
  logo: (props: SVGProps<SVGSVGElement>) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 2L12 8" />
      <path d="M12 16L12 22" />
      <path d="M18.36 6.64L15.54 9.46" />
      <path d="M8.46 14.54L5.64 17.36" />
      <path d="M22 12L16 12" />
      <path d="M8 12L2 12" />
      <path d="M17.36 17.36L14.54 14.54" />
      <path d="M9.46 9.46L6.64 6.64" />
      <circle cx="12" cy="12" r="2" fill="currentColor" />
    </svg>
  ),
};
