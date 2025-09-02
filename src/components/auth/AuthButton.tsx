interface ButtonProps {
  label: string;
  onClick?: () => void;
}

export default function AuthButton({ label, onClick }: ButtonProps) {
  return (
    <button
      type="submit"
      onClick={onClick}
      className="w-full py-3 mt-2 rounded-2xl text-lg font-semibold text-white bg-white/20 border border-white/40 shadow-[8px_8px_24px_#cbb7e2,_-8px_-8px_24px_#fff] backdrop-blur-md transition-all duration-200
        hover:shadow-[0_0_16px_4px_#f093fb,8px_8px_24px_#cbb7e2,-8px_-8px_24px_#fff] hover:bg-white/30 active:scale-95 focus:outline-none focus:ring-2 focus:ring-[#f093fb]"
      style={{
        background: 'rgba(255,255,255,0.18)',
        boxShadow: '8px 8px 24px #cbb7e2, -8px -8px 24px #fff',
        border: '1.5px solid rgba(255,255,255,0.35)',
        color: '#fff',
        textShadow: '0 1px 8px #764ba2',
      }}
    >
      {label}
    </button>
  );
}
