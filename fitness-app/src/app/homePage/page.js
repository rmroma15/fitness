import Header from '../components/Header';
import Footer from '../components/Footer';

export default function HomePage() {
  return (
    <>
      <Header />
      <main style={{
        minHeight: '100vh',
        width: '100%',
        background: 'linear-gradient(135deg, #232323 0%, #555 100%)',
        fontFamily: 'sans-serif',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'flex-start',
        padding: '0',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Hero Section */}
        <section style={{
          width: '100%',
          maxWidth: '900px',
          margin: '0 auto',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '3rem 1rem 2rem 1rem',
          textAlign: 'center',
          zIndex: 1,
        }}>
          <h1 style={{ fontSize: '2.8rem', fontWeight: 'bold', color: '#fff', letterSpacing: '2px', marginBottom: '1.2rem', textShadow: '2px 2px 12px #e74c3c', lineHeight: 1.1 }}>
            <span style={{ color: '#e74c3c', fontSize: '3.2rem', verticalAlign: 'middle' }}>🏆</span> Willkommen bei FitnessApp KI <span style={{ color: '#e74c3c', fontSize: '2.2rem', verticalAlign: 'middle' }}>💡</span>
          </h1>
          <p style={{ fontSize: '1.25rem', color: '#fff', fontWeight: '500', marginBottom: '2.2rem', opacity: 0.92, textShadow: '1px 1px 8px #232323' }}>
            Entdecke kreative Wege, um fit zu werden, Spaß zu haben und Teil einer motivierenden Community zu sein. Lass dich inspirieren und starte jetzt durch!
          </p>
          <div style={{ display: 'flex', gap: '1.2rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '2.5rem' }}>
            <a href="/signupPage" style={{
              padding: '1.1rem 2.4rem',
              background: 'linear-gradient(90deg, #e74c3c 0%, #fff 100%)',
              color: '#232323',
              fontWeight: 'bold',
              fontSize: '1.2rem',
              borderRadius: '14px',
              textDecoration: 'none',
              boxShadow: '0 2px 8px #e74c3c22',
              transition: 'background 0.2s, color 0.2s',
              display: 'flex',
              alignItems: 'center',
              gap: '0.7rem',
            }}>
              <span style={{ fontSize: '1.5rem' }}>🚀</span> Join Now
            </a>
            <a href="/workoutsPage" style={{
              padding: '1.1rem 2.4rem',
              background: 'linear-gradient(90deg, #fff 0%, #e74c3c 100%)',
              color: '#e74c3c',
              fontWeight: 'bold',
              fontSize: '1.2rem',
              borderRadius: '14px',
              textDecoration: 'none',
              boxShadow: '0 2px 8px #e74c3c22',
              transition: 'background 0.2s, color 0.2s',
              display: 'flex',
              alignItems: 'center',
              gap: '0.7rem',
            }}>
              <span style={{ fontSize: '1.5rem' }}>💪</span> Start Training
            </a>
          </div>
        </section>
        {/* Community Section */}
        <section style={{
          width: '100%',
          maxWidth: '900px',
          margin: '0 auto 2.5rem auto',
          padding: '2.5rem 1.5rem',
          background: 'linear-gradient(90deg, #f5f7fa 0%, #c3cfe2 100%)',
          borderRadius: '22px',
          boxShadow: '0 4px 24px #e74c3c18',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '1.2rem',
        }}>
          <h2 style={{
            color: '#e74c3c',
            fontWeight: 800,
            fontSize: '2.1rem',
            marginBottom: '0.5rem',
            letterSpacing: '1px',
          }}>Community & Motivation</h2>
          <p style={{
            color: '#232323',
            fontSize: '1.18rem',
            textAlign: 'center',
            maxWidth: '700px',
            lineHeight: 1.7,
          }}>
            Gemeinsam mehr erreichen! In unserer Fitness-Community findest du Motivation, Austausch und Unterstützung. Teile deine Erfolge, nimm an Challenges teil und wachse mit anderen zusammen über dich hinaus. Egal ob Anfänger oder Profi – hier bist du Teil einer aktiven, inspirierenden Gemeinschaft.
          </p>
          <div style={{
            display: 'flex',
            gap: '2.5rem',
            flexWrap: 'wrap',
            justifyContent: 'center',
            marginTop: '1.2rem',
          }}>
            <div style={{
              background: '#fff',
              borderRadius: '12px',
              boxShadow: '0 2px 8px #e74c3c22',
              padding: '1.2rem 2rem',
              minWidth: '220px',
              textAlign: 'center',
            }}>
              <span style={{ fontSize: '2.1rem', color: '#e67e22' }}>🤝</span>
              <div style={{ fontWeight: 700, margin: '0.7rem 0 0.3rem 0', color: '#e67e22' }}>Austausch</div>
              <div style={{ color: '#232323b0', fontSize: '1rem' }}>Finde Trainingspartner, stelle Fragen und teile Tipps.</div>
            </div>
            <div style={{
              background: '#fff',
              borderRadius: '12px',
              boxShadow: '0 2px 8px #e74c3c22',
              padding: '1.2rem 2rem',
              minWidth: '220px',
              textAlign: 'center',
            }}>
              <span style={{ fontSize: '2.1rem', color: '#27ae60' }}>🏆</span>
              <div style={{ fontWeight: 700, margin: '0.7rem 0 0.3rem 0', color: '#27ae60' }}>Challenges</div>
              <div style={{ color: '#232323b0', fontSize: '1rem' }}>Nimm an Community-Challenges teil und feiere Erfolge gemeinsam.</div>
            </div>
            <div style={{
              background: '#fff',
              borderRadius: '12px',
              boxShadow: '0 2px 8px #e74c3c22',
              padding: '1.2rem 2rem',
              minWidth: '220px',
              textAlign: 'center',
            }}>
              <span style={{ fontSize: '2.1rem', color: '#2980b9' }}>💬</span>
              <div style={{ fontWeight: 700, margin: '0.7rem 0 0.3rem 0', color: '#2980b9' }}>Motivation</div>
              <div style={{ color: '#232323b0', fontSize: '1rem' }}>Erhalte und gib Motivation – gemeinsam bleibt ihr am Ball!</div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}