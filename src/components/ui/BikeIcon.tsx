interface BikeIconProps {
  className?: string;
  size?: number;
}

const BikeIcon = ({ className = "", size = 80 }: BikeIconProps) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Left Wheel */}
      <circle cx="25" cy="65" r="18" stroke="currentColor" strokeWidth="4" fill="none" />
      <circle cx="25" cy="65" r="4" fill="currentColor" />
      
      {/* Right Wheel */}
      <circle cx="75" cy="65" r="18" stroke="currentColor" strokeWidth="4" fill="none" />
      <circle cx="75" cy="65" r="4" fill="currentColor" />
      
      {/* Frame */}
      <path
        d="M25 65 L45 40 L65 40 L75 65 M45 40 L45 65 L75 65 M45 65 L25 65"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      
      {/* Handlebars */}
      <path
        d="M60 30 Q65 25 70 30"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
      />
      <line x1="65" y1="30" x2="65" y2="40" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      
      {/* Seat */}
      <ellipse cx="42" cy="35" rx="8" ry="4" fill="currentColor" />
      <line x1="45" y1="35" x2="45" y2="40" stroke="currentColor" strokeWidth="4" />
      
      {/* Pedals */}
      <circle cx="45" cy="65" r="6" stroke="currentColor" strokeWidth="3" fill="none" />
      <line x1="45" y1="59" x2="45" y2="55" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <line x1="45" y1="71" x2="45" y2="75" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
};

export default BikeIcon;
