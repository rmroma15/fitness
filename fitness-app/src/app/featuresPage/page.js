import Header from '../components/Header';
import Footer from '../components/Footer';

export default function FeaturesPage() {
  return (
    <>
      <Header />
      <main style={{
        minHeight: '80vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'flex-start',
        fontFamily: 'sans-serif',
        background: 'linear-gradient(135deg, #232323 0%, #555 100%)',
        position: 'relative',
      }}>
        {/* Hero Section */}
        <div style={{
          width: '100%',
          maxWidth: '700px',
          margin: '2rem auto 2.5rem auto',
          textAlign: 'center',
          position: 'relative',
        }}>
          <span style={{ display: 'block', marginBottom: '1.2rem' }}>
            <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="40" cy="40" r="38" fill="#e74c3c22" stroke="#e74c3c" strokeWidth="2" />
              <path d="M20 32c0-6 7-12 20-12s20 6 20 12" stroke="#e74c3c" strokeWidth="2" fill="none" />
              <ellipse cx="40" cy="56" rx="16" ry="8" fill="#e74c3c" opacity="0.2" />
            </svg>
          </span>
          <h1 style={{ color: '#e74c3c', fontWeight: 'bold', fontSize: '2.5rem', marginBottom: '1.2rem', letterSpacing: '2px', textShadow: '2px 2px 8px #e74c3c44' }}>
            Features <span style={{ color: '#fff', fontSize: '1.5rem', fontWeight: 'normal' }}>🚀</span>
          </h1>
          <p style={{ marginBottom: '1.5rem', color: '#fff', fontSize: '1.15rem', opacity: 0.85 }}>
            Entdecke die innovativen Funktionen von FitnessApp KI, die dein Training revolutionieren!
          </p>
        </div>
        {/* Creative Features Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '2rem',
          justifyContent: 'center',
          width: '100%',
          maxWidth: '900px',
          margin: '0 auto',
        }}>
          {/* KI Trainingsplan */}
          <div style={{
            background: 'linear-gradient(90deg, #e74c3c 0%, #232323 100%)',
            color: '#fff',
            borderRadius: '18px',
            padding: '1.5rem',
            boxShadow: '0 4px 16px #e74c3c22',
            transition: 'transform 0.2s, box-shadow 0.2s',
            cursor: 'pointer',
            animation: 'pulse 2s infinite',
          }}>
            <h2 style={{ fontSize: '1.3rem', fontWeight: 'bold', marginBottom: '0.7rem', letterSpacing: '1px' }}>🤖 KI Trainingsplan</h2>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: '1.05rem', marginBottom: '0.7rem' }}>
              <li>Individuelle Workouts</li>
              <li>Automatische Anpassung</li>
              <li>Fortschritts-Tracking</li>
            </ul>
          </div>
          {/* Community Forum */}
          <div style={{
            background: 'linear-gradient(90deg, #232323 0%, #e74c3c 100%)',
            color: '#fff',
            borderRadius: '18px',
            padding: '1.5rem',
            boxShadow: '0 4px 16px #23232322',
            transition: 'transform 0.2s, box-shadow 0.2s',
            cursor: 'pointer',
            animation: 'pulse 2.2s infinite',
          }}>
            <h2 style={{ fontSize: '1.3rem', fontWeight: 'bold', marginBottom: '0.7rem', letterSpacing: '1px' }}>💬 Community Forum</h2>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: '1.05rem', marginBottom: '0.7rem' }}>
              <li>Erfahrungsaustausch</li>
              <li>Motivation & Tipps</li>
              <li>Challenges & Events</li>
            </ul>
          </div>
          {/* Fortschritts-Analyse */}
          <div style={{
            background: 'linear-gradient(90deg, #e74c3c 0%, #555 100%)',
            color: '#fff',
            borderRadius: '18px',
            padding: '1.5rem',
            boxShadow: '0 4px 16px #e74c3c22',
            transition: 'transform 0.2s, box-shadow 0.2s',
            cursor: 'pointer',
            animation: 'pulse 2.4s infinite',
          }}>
            <h2 style={{ fontSize: '1.3rem', fontWeight: 'bold', marginBottom: '0.7rem', letterSpacing: '1px' }}>📈 Fortschritts-Analyse</h2>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: '1.05rem', marginBottom: '0.7rem' }}>
              <li>Visualisierte Statistiken</li>
              <li>Individuelle Ziele</li>
              <li>Motivierende Auswertungen</li>
            </ul>
          </div>
          {/* KI Coaching */}
          <div style={{
            background: 'linear-gradient(90deg, #232323 0%, #e74c3c 100%)',
            color: '#fff',
            borderRadius: '18px',
            padding: '1.5rem',
            boxShadow: '0 4px 16px #23232322',
            transition: 'transform 0.2s, box-shadow 0.2s',
            cursor: 'pointer',
            animation: 'pulse 2.6s infinite',
          }}>
            <h2 style={{ fontSize: '1.3rem', fontWeight: 'bold', marginBottom: '0.7rem', letterSpacing: '1px' }}>🧑‍💻 KI Coaching</h2>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: '1.05rem', marginBottom: '0.7rem' }}>
              <li>Persönliche Beratung</li>
              <li>Live Q&A Sessions</li>
              <li>Motivations-Boost</li>
            </ul>
          </div>
        </div>
        <div style={{ marginTop: '2.5rem', color: '#fff', fontSize: '1.1rem', opacity: 0.85, textAlign: 'center' }}>
          Entdecke alle Features und bring dein Training auf das nächste Level!
        </div>
        <style>{`
          @keyframes pulse {
            0% { transform: scale(1); box-shadow: 0 4px 16px #e74c3c22; }
            50% { transform: scale(1.04); box-shadow: 0 8px 32px #e74c3c44; }
            100% { transform: scale(1); box-shadow: 0 4px 16px #e74c3c22; }
          }
          div[style*='cursor: pointer']:hover {
            transform: scale(1.06);
            box-shadow: 0 12px 32px #e74c3c66;
          }
        `}</style>
      </main>
      <Footer />
    </>
  );
}
