import { Calendar, MessageCircle, Bell } from 'lucide-react';

export default function Header() {
  return (
    <div
      className="flex items-center justify-between px-6 py-4 flex-shrink-0"
      style={{ borderBottom: '1px solid #151d35' }}
    >
      <h1 className="text-white font-semibold text-xl tracking-wide">Product Sales Dashboard</h1>

      <div className="flex items-center gap-3">
        {[Calendar, MessageCircle, Bell].map((Icon, i) => (
          <button
            key={i}
            className="flex items-center justify-center rounded-xl transition-all"
            style={{
              width: 40,
              height: 40,
              background: '#0f1835',
              border: '1px solid #1a2540',
              color: '#8892aa',
            }}
          >
            <Icon size={17} />
          </button>
        ))}
        <div
          className="rounded-full overflow-hidden ml-1"
          style={{ width: 40, height: 40, border: '2px solid #1e3060' }}
        >
          <img
            src="https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop"
            alt="avatar"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </div>
  );
}
