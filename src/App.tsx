import Sidebar from './components/Sidebar';
import Header from './components/Header';
import AIAssistantCard from './components/AIAssistantCard';
import TotalSaleCard from './components/TotalSaleCard';
import DonutChartCard from './components/DonutChartCard';
import CreditRateCard from './components/CreditRateCard';
import RevenueTrendCard from './components/RevenueTrendCard';

export default function App() {
  return (
    <div
      className="min-h-screen flex items-center justify-center p-6"
      style={{ background: 'linear-gradient(135deg, #06091a 0%, #0a0f25 100%)' }}
    >
      {/* Dashboard shell */}
      <div
        className="w-full flex overflow-hidden"
        style={{
          maxWidth: 1100,
          height: 680,
          background: '#09112a',
          borderRadius: 24,
          border: '1px solid #151d35',
          boxShadow: '0 32px 80px rgba(0,0,0,0.6)',
        }}
      >
        <Sidebar />

        {/* Main content */}
        <div className="flex flex-col flex-1 min-w-0">
          <Header />

          {/* Content grid */}
          <div
            className="flex-1 min-h-0 p-4"
            style={{
              display: 'grid',
              gridTemplateColumns: '2fr 3fr 2fr',
              gridTemplateRows: '1fr 1fr',
              gridTemplateAreas: `
                "ai totalsale rightcol"
                "ai revenue   rightcol"
              `,
              gap: 12,
            }}
          >
            <div style={{ gridArea: 'ai' }}>
              <AIAssistantCard />
            </div>

            <div style={{ gridArea: 'totalsale' }}>
              <TotalSaleCard />
            </div>

            <div
              style={{
                gridArea: 'rightcol',
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
              }}
            >
              <DonutChartCard />
              <CreditRateCard />
            </div>

            <div style={{ gridArea: 'revenue' }}>
              <RevenueTrendCard />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
