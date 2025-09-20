import type { SVGProps } from "react";

export function AppLogo(props: SVGProps<SVGSVGElement>) {
  return (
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
      <path d="M12 2L12 22" />
      <path d="M22 12L2 12" />
      <path d="M12 2C15.31 2 18 4.69 18 8C18 11.31 15.31 14 12 14C8.69 14 6 11.31 6 8C6 4.69 8.69 2 12 2Z" fill="currentColor" stroke="none" opacity="0.2" />
       <path d="M12,2A6,6 0 0,1 18,8C18,12 14,14 12,22C10,14 6,12 6,8A6,6 0 0,1 12,2" fill="currentColor" stroke="none" />
    </svg>
  );
}
