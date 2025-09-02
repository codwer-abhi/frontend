const GlassCard = ({ children, className = "", gradient = false, hover = true }: { children: React.ReactNode, className?: string, gradient?: boolean, hover?: boolean }) => (
  <div className={` 
    backdrop-blur-lg bg-white/10 border border-white/20 rounded-2xl p-6 
    shadow-xl transition-all duration-300 
    ${hover ? 'hover:bg-white/15 hover:border-white/30 hover:shadow-2xl hover:scale-105' : ''}
    ${gradient ? 'bg-gradient-to-br from-white/15 to-white/5' : ''}
    ${className}
  `}>
    {children}
  </div>
);

export default GlassCard;