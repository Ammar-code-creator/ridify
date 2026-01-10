import mainLogo from "@/assets/icons/main-logo.png";

interface BikeIconProps {
  className?: string;
  size?: number;
}

const BikeIcon = ({ className = "", size = 80 }: BikeIconProps) => {
  return (
    <img
      src={mainLogo}
      alt="Ridify Logo"
      width={size}
      height={size}
      className={className}
      style={{ objectFit: "contain" }}
    />
  );
};

export default BikeIcon;
