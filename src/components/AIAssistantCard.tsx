import ParticleHead from './ParticleHead';

export default function AIAssistantCard() {
  return (
    <div
      className="rounded-2xl flex flex-col h-full overflow-hidden relative"
      style={{ background: '#0d1530', border: '1px solid #1a2540' }}
    >
      <div className="px-6 pt-6 pb-2">
        <h2 className="text-white text-xl font-semibold">AI Assistant</h2>
      </div>

      {/* Particle head visualization */}
      <div className="flex-1 flex items-center justify-center px-4 min-h-0">
        <div className="w-full" style={{ maxWidth: 280, aspectRatio: '1/1' }}>
          <ParticleHead />
        </div>
      </div>

      {/* Try Now button */}
      <div className="flex justify-center pb-2">
        <button
          className="px-8 py-2 rounded-full text-white text-sm font-medium transition-all hover:brightness-110"
          style={{ background: 'linear-gradient(90deg, #3b7cf8, #00c8ff)' }}
        >
          Try Now
        </button>
      </div>

      {/* Description text */}
      <div className="px-6 pb-6 pt-3">
        <p className="text-white text-base leading-relaxed">
          Analyze product sales over last year.{' '}
          <span style={{ color: '#4d9fff' }}>Compare revenue, quality, sales and brand</span>
        </p>
      </div>
    </div>
  );
}
