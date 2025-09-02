// /src/components/GlassCardStatic.jsx:
"use client";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: React.MouseEventHandler<HTMLDivElement>;
}

const GlassCard: React.FC<GlassCardProps> = ({
  children,
  className = "",
  onClick,
}) => {
  return (
    <div
      className={`relative backdrop-blur-lg border border-white/30 rounded-2xl shadow-xl overflow-hidden transition-all duration-300 ease-out hover:shadow-2xl ${className}`}
      onClick={onClick}
    >
      {/* Sliding shine effect */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent transform transition-transform duration-700"
        style={{ width: "100px" }}
      />
      {/* Floating elements for depth */}
      <div className="absolute top-3 right-3 w-16 h-16 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full blur-xl" />
      <div className="absolute bottom-3 left-3 w-12 h-12 bg-gradient-to-br from-pink-400/20 to-orange-400/20 rounded-full blur-xl" />
      {/* Content */}
      <div className="relative z-10">{children}</div>
    </div>
  );
};

export default GlassCard;