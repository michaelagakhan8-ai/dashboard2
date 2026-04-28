import { LayoutGrid, TrendingUp, Search, Calendar, Settings, LogOut, Zap } from 'lucide-react';

const navItems = [
  { icon: LayoutGrid, active: true },
  { icon: TrendingUp, active: false },
  { icon: Search, active: false },
  { icon: Calendar, active: false },
  { icon: Settings, active: false },
];

export default function Sidebar() {
  return (
    <div
      className="flex flex-col items-center py-5 gap-2 flex-shrink-0"
      style={{ width: 72, background: '#080d1e', borderRight: '1px solid #151d35' }}
    >
      {/* Logo */}
      <div
        className="flex items-center justify-center rounded-xl mb-4"
        style={{ width: 42, height: 42, background: 'linear-gradient(135deg, #3b6ef8, #1e43d4)' }}
      >
        <Zap size={20} color="#fff" fill="#fff" />
      </div>

      <div style={{ width: 28, height: 1, background: '#1a2540', margin: '4px 0 8px' }} />

      {/* Nav Icons */}
      <div className="flex flex-col items-center gap-1 flex-1">
        {navItems.map(({ icon: Icon, active }, i) => (
          <button
            key={i}
            className="flex items-center justify-center rounded-xl transition-all duration-200"
            style={{
              width: 42,
              height: 42,
              background: active ? 'rgba(59,110,248,0.18)' : 'transparent',
              color: active ? '#4d8fff' : '#3d4f72',
            }}
          >
            <Icon size={19} />
          </button>
        ))}
      </div>

      <div style={{ width: 28, height: 1, background: '#1a2540', margin: '8px 0 4px' }} />

      {/* Logout */}
      <button
        className="flex items-center justify-center rounded-xl"
        style={{ width: 42, height: 42, color: '#3d4f72' }}
      >
        <LogOut size={18} />
      </button>
    </div>
  );
}
