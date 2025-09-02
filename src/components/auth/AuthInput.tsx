interface Props {
  type: string;
  placeholder: string;
  name: string;
}

export default function AuthInput({ type, placeholder, name }: Props) {
  return (
    <input
      type={type}
      name={name}
      placeholder={placeholder}
      className="w-full px-4 py-3 mb-4 rounded-xl bg-white/20 text-gray-900 border border-white/40 shadow-[0_2px_8px_0_rgba(120,80,180,0.08)] backdrop-blur-md focus:outline-none focus:ring-2 focus:ring-[#764ba2] placeholder:text-gray-500"
      style={{
        background: 'rgba(255,255,255,0.18)',
        boxShadow: '0 2px 8px 0 rgba(120,80,180,0.08)',
        border: '1.5px solid rgba(255,255,255,0.35)',
        color: '#2d1a3a',
      }}
      required
    />
  );
}
