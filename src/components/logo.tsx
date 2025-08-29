import type React from "react";

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const Logo: React.FC<LogoProps> = ({ className = "", size = "md" }) => {
  const sizes = {
    sm: "h-6",
    md: "h-8",
    lg: "h-12",
  };

  return (
    <div className={`flex items-center ${className}`}>
      <div className="relative">
        <svg
          viewBox="0 0 120 80"
          className={`${sizes[size]} text-primary`}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* House/Building icon */}
          <path
            d="M60 10L15 40H25V70H95V40H105L60 10Z"
            stroke="currentColor"
            strokeWidth="4"
            fill="none"
          />
          {/* Window */}
          <rect x="40" y="50" width="15" height="15" fill="currentColor" opacity="0.2" />
          <rect x="65" y="50" width="15" height="15" fill="currentColor" opacity="0.2" />
          {/* Door */}
          <rect x="52.5" y="50" width="15" height="20" fill="currentColor" opacity="0.3" />
          {/* Chart/Graph bars */}
          <rect x="30" y="30" width="5" height="10" fill="currentColor" />
          <rect x="40" y="25" width="5" height="15" fill="currentColor" />
          <rect x="50" y="20" width="5" height="20" fill="currentColor" />
        </svg>
      </div>
      <div className="ml-2 font-bold">
        <div className="text-lg">iLandlord</div>
        <div className="text-xs text-muted-foreground">Simple Property Management</div>
      </div>
    </div>
  );
};
