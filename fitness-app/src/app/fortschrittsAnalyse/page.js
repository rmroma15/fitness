import Header from '../components/Header';
import Footer from '../components/Footer';

export default function FortschrittsAnalysePage() {
  return (
    <>
      <Header />
      <main style={{
        minHeight: '80vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(120deg, #fdf6e3 0%, #e0eafc 100%)',
        padding: '2.5rem 1rem 3rem 1rem',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Hero Section */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          marginBottom: '2.2rem',
        }}>
          <div style={{
            width: '90px',
            height: '90px',
            borderRadius: '50%',
            background: 'radial-gradient(circle at 60% 40%, #27ae60 0%, #2980b9 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 32px #27ae6055',
            marginBottom: '1.1rem',
            animation: 'pulse 2.2s infinite',
          }}>
            <span style={{ fontSize: '2.8rem', color: '#fff', filter: 'drop-shadow(0 2px 8px #27ae6088)' }}>📈</span>
          </div>
          <h1 style={{
            fontSize: '2.3rem',
            fontWeight: 900,
            color: '#2980b9',
            marginBottom: '0.7rem',
            letterSpacing: '1px',
            textShadow: '2px 2px 12px #fff8',
          }}>
            Fortschritts-Analyse
          </h1>
          <p style={{
            fontSize: '1.15rem',
            color: '#232323',
            maxWidth: '700px',
            textAlign: 'center',
            marginBottom: '0.5rem',
          }}>
            Verfolge deinen Fitnessweg mit smarten Analysen! Sieh auf einen Blick, wie du dich entwickelst, entdecke Trends und lass dich von deinen Erfolgen motivieren.
          </p>
        </div>
        {/* Creative Progress Cards */}
        <div style={{
          display: 'flex',
          gap: '2.5rem',
          flexWrap: 'wrap',
          justifyContent: 'center',
          marginBottom: '2.5rem',
        }}>
          <div style={{
            background: '#fff',
            borderRadius: '14px',
            boxShadow: '0 2px 8px #27ae6022',
            padding: '1.5rem 2rem',
            minWidth: '220px',
            textAlign: 'center',
          }}>
            <span style={{ fontSize: '2.1rem', color: '#e67e22' }}>🏅</span>
            <div style={{ fontWeight: 700, margin: '0.7rem 0 0.3rem 0', color: '#e67e22' }}>Meilensteine</div>
            <div style={{ color: '#232323b0', fontSize: '1rem' }}>Feiere deine Erfolge und erreichte Ziele mit digitalen Badges!</div>
          </div>
          <div style={{
            background: '#fff',
            borderRadius: '14px',
            boxShadow: '0 2px 8px #27ae6022',
            padding: '1.5rem 2rem',
            minWidth: '220px',
            textAlign: 'center',
          }}>
            <span style={{ fontSize: '2.1rem', color: '#e74c3c' }}>📊</span>
            <div style={{ fontWeight: 700, margin: '0.7rem 0 0.3rem 0', color: '#e74c3c' }}>Trends</div>
            <div style={{ color: '#232323b0', fontSize: '1rem' }}>Erkenne Fortschritte und Muster in deinen Trainingsdaten.</div>
          </div>
          <div style={{
            background: '#fff',
            borderRadius: '14px',
            boxShadow: '0 2px 8px #27ae6022',
            padding: '1.5rem 2rem',
            minWidth: '220px',
            textAlign: 'center',
          }}>
            <span style={{ fontSize: '2.1rem', color: '#27ae60' }}>💡</span>
            <div style={{ fontWeight: 700, margin: '0.7rem 0 0.3rem 0', color: '#27ae60' }}>Motivation</div>
            <div style={{ color: '#232323b0', fontSize: '1rem' }}>Lass dich von deinem Fortschritt inspirieren und bleib am Ball!</div>
          </div>
        </div>
        {/* Creative Call to Action */}
        <div style={{
          background: 'linear-gradient(90deg, #e0eafc 0%, #c3cfe2 100%)',
          borderRadius: '14px',
          padding: '1.5rem 2rem',
          boxShadow: '0 2px 8px #2980b922',
          maxWidth: '520px',
          width: '100%',
          textAlign: 'center',
        }}>
          <span style={{ fontSize: '2.2rem', color: '#2980b9', animation: 'spin 3s linear infinite' }}>🚀</span>
          <div style={{ fontWeight: 700, color: '#2980b9', margin: '0.7rem 0 0.3rem 0' }}>
            Starte deine Analyse!
          </div>
          <div style={{ color: '#232323b0', fontSize: '1.08rem' }}>
            Lade deine Trainingsdaten hoch oder gib sie ein – und entdecke, wie weit du schon gekommen bist!
          </div>
        </div>
        {/* CSS Keyframes for Animation */}
        <style>{`
          @keyframes pulse {
            0% { box-shadow: 0 0 32px #27ae6055, 0 0 0 0 #27ae6011; }
            70% { box-shadow: 0 0 32px #27ae6055, 0 0 0 18px #27ae6011; }
            100% { box-shadow: 0 0 32px #27ae6055, 0 0 0 0 #27ae6011; }
          }
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </main>
      <Footer />
    </>
  );
}
