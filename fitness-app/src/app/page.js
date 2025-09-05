import Header from './components/Header';

export default function Home() {
  return (
    <>
      <Header />
      <main
        style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #232323 0%, #555 100%)',
          fontFamily: 'sans-serif',
          flexDirection: 'column',
        }}
      >
        <div
          style={{
            background: '#fff',
            borderRadius: '20px',
            boxShadow: '0 6px 32px rgba(50,50,50,0.15)',
            padding: '2.5rem 2rem',
            minWidth: '320px',
            maxWidth: '700px',
            textAlign: 'center',
            marginBottom: '2.5rem',
          }}
        >
          <h1 style={{ color: '#e74c3c', fontWeight: 'bold', fontSize: '2.2rem', marginBottom: '1.2rem' }}>
            Willkommen bei FitnessApp KI
          </h1>
          <p style={{ color: '#232323', fontSize: '1.15rem', marginBottom: '1.5rem', opacity: 0.85 }}>
            Dein smarter Begleiter für Sport, Gesundheit und Motivation.
          </p>
          <ul style={{
            listStyle: 'none',
            padding: 0,
            marginBottom: '2rem',
            color: '#555',
            fontSize: '1rem',
            textAlign: 'left',
          }}>
            <li style={{ color: '#e74c3c' }}>✔️ Kraft, Ausdauer, Beweglichkeit & Balance</li>
            <li style={{ color: '#232323' }}>✔️ Trainingspläne für Anfänger & Profis</li>
            <li style={{ color: '#e74c3c' }}>✔️ Fortschritts-Tracking & Motivation</li>
            <li style={{ color: '#232323' }}>✔️ Tipps zu Ernährung, Regeneration & Mindset</li>
          </ul>
          <section style={{ marginTop: '2rem', textAlign: 'left' }}>
            <h2 style={{ color: '#232323', fontSize: '1.5rem', marginBottom: '1rem' }}>Warum Fitness?</h2>
            <div style={{ marginBottom: '1.2rem', color: '#e74c3c' }}>
              <strong>Gesundheit:</strong> Regelmäßiges Training stärkt Herz, Kreislauf und Immunsystem.
            </div>
            <div style={{ marginBottom: '1.2rem', color: '#232323' }}>
              <strong>Wohlbefinden:</strong> Bewegung fördert Glückshormone und baut Stress ab.
            </div>
            <div style={{ marginBottom: '1.2rem', color: '#e74c3c' }}>
              <strong>Selbstbewusstsein:</strong> Ziele erreichen und Fortschritte sehen motiviert und stärkt das Selbstvertrauen.
            </div>
            <div style={{ marginBottom: '1.2rem', color: '#232323' }}>
              <strong>Tipps:</strong> Starte langsam, bleib dran, achte auf Regeneration und Ernährung.
            </div>
          </section>
        </div>
        {/* Creative Photo Section */}
        <section style={{
          width: '100%',
          maxWidth: '900px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '2rem',
          margin: '0 auto 2.5rem auto',
        }}>
          <div style={{ borderRadius: '18px', overflow: 'hidden', boxShadow: '0 4px 16px #e74c3c22' }}>
            <img src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=600&q=80" alt="Sport Motivation" style={{ width: '100%', height: '220px', objectFit: 'cover' }} />
          </div>
          <div style={{ borderRadius: '18px', overflow: 'hidden', boxShadow: '0 4px 16px #e74c3c22' }}>
            <img src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80" alt="Gesundheit Ernährung" style={{ width: '100%', height: '220px', objectFit: 'cover' }} />
          </div>
          <div style={{ borderRadius: '18px', overflow: 'hidden', boxShadow: '0 4px 16px #e74c3c22' }}>
            <img src="https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=600&q=80" alt="Fitness Lifestyle" style={{ width: '100%', height: '220px', objectFit: 'cover' }} />
          </div>
        </section>
      </main>
    </>
  );
}
