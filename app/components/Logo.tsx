interface LogoProps {
  className?: string;
  size?: number;
}

export default function Logo({ className = "", size = 40 }: LogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Top-left block */}
      <path
        d="M15 10C15 6.68629 17.6863 4 21 4H35V38H15V10Z"
        fill="url(#gradient1)"
      />
      {/* Top block connecting to right */}
      <path
        d="M35 4H65V38H35V4Z"
        fill="url(#gradient1)"
      />
      {/* Top-right block with rounded corner */}
      <path
        d="M65 4H79C82.3137 4 85 6.68629 85 10V38H65V4Z"
        fill="url(#gradient2)"
      />
      {/* Right block */}
      <path
        d="M65 38H85V68H65V38Z"
        fill="url(#gradient2)"
      />
      {/* Bottom-right block with rounded corner */}
      <path
        d="M65 68H85V90C85 93.3137 82.3137 96 79 96H65V68Z"
        fill="url(#gradient2)"
      />
      {/* Bottom block */}
      <path
        d="M35 62H65V96H35V62Z"
        fill="url(#gradient2)"
      />
      {/* Bottom-left block with rounded corner */}
      <path
        d="M15 62H35V96H21C17.6863 96 15 93.3137 15 90V62Z"
        fill="url(#gradient1)"
      />
      {/* Left block */}
      <path
        d="M15 38H35V62H15V38Z"
        fill="url(#gradient1)"
      />
      
      {/* White cross cutout in center */}
      <rect x="35" y="38" width="30" height="24" fill="white" />
      
      <defs>
        <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#4BA3AC" />
          <stop offset="100%" stopColor="#3C949E" />
        </linearGradient>
        <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3C949E" />
          <stop offset="100%" stopColor="#5AAFB8" />
        </linearGradient>
      </defs>
    </svg>
  );
}

// Simplified inline SVG for use in components
export function LogoIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Medical cross shape with cutout */}
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M21 4C17.6863 4 15 6.68629 15 10V38V62V90C15 93.3137 17.6863 96 21 96H35H65H79C82.3137 96 85 93.3137 85 90V68V38V10C85 6.68629 82.3137 4 79 4H65H35H21ZM35 38V4H65V38H85V62H65V96H35V62H15V38H35Z"
        fill="url(#logoGrad)"
      />
      <defs>
        <linearGradient id="logoGrad" x1="15" y1="4" x2="85" y2="96" gradientUnits="userSpaceOnUse">
          <stop stopColor="#4BA3AC" />
          <stop offset="0.5" stopColor="#3C949E" />
          <stop offset="1" stopColor="#5AAFB8" />
        </linearGradient>
      </defs>
    </svg>
  );
}

