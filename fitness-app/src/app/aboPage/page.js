import Header from '../components/Header';
import Footer from '../components/Footer';

export default function AboPage() {
  return (
    <>
      <Header />
      <main style={{
        minHeight: '80vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: 'sans-serif',
        background: 'linear-gradient(135deg, #232323 0%, #555 100%)',
      }}>
        <div style={{
          background: '#fff',
          borderRadius: '20px',
          boxShadow: '0 6px 32px rgba(50,50,50,0.15)',
          padding: '2.5rem 2rem',
          minWidth: '320px',
          maxWidth: '500px',
          textAlign: 'center',
        }}>
          <h1 style={{ color: '#e74c3c', fontWeight: 'bold', fontSize: '2.2rem', marginBottom: '1.2rem' }}>Abo & Preise</h1>
          <p style={{ marginBottom: '1.5rem', color: '#232323', fontSize: '1.1rem', opacity: 0.85 }}>
            Wähle das passende FitnessApp KI-Abo für dich und starte direkt durch!
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div style={{
              background: 'linear-gradient(90deg, #e74c3c 0%, #232323 100%)',
              color: '#fff',
              borderRadius: '14px',
              padding: '1.2rem',
              boxShadow: '0 2px 12px #e74c3c22',
            }}>
              <h2 style={{ fontSize: '1.3rem', fontWeight: 'bold', marginBottom: '0.7rem' }}>Basic</h2>
              <div style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>€9,99/Monat</div>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: '1rem', marginBottom: '0.7rem' }}>
                <li>✔️ Zugang zu allen Workouts</li>
                <li>✔️ KI-Trainingsplan</li>
                <li>✔️ Community-Forum</li>
              </ul>
              <button style={{
                padding: '0.7rem 1.5rem',
                borderRadius: '8px',
                border: 'none',
                background: '#fff',
                color: '#e74c3c',
                fontWeight: 'bold',
                fontSize: '1rem',
                cursor: 'pointer',
                boxShadow: '0 2px 8px #e74c3c22',
                transition: 'background 0.2s, color 0.2s',
              }}>Jetzt starten</button>
            </div>
            <div style={{
              background: 'linear-gradient(90deg, #232323 0%, #e74c3c 100%)',
              color: '#fff',
              borderRadius: '14px',
              padding: '1.2rem',
              boxShadow: '0 2px 12px #23232322',
            }}>
              <h2 style={{ fontSize: '1.3rem', fontWeight: 'bold', marginBottom: '0.7rem' }}>Pro</h2>
              <div style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>€19,99/Monat</div>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: '1rem', marginBottom: '0.7rem' }}>
                <li>✔️ Alles aus Basic</li>
                <li>✔️ Persönliche KI-Coaching-Session</li>
                <li>✔️ Fortschritts-Analyse</li>
                <li>✔️ Exklusive Challenges</li>
              </ul>
              <button style={{
                padding: '0.7rem 1.5rem',
                borderRadius: '8px',
                border: 'none',
                background: '#fff',
                color: '#232323',
                fontWeight: 'bold',
                fontSize: '1rem',
                cursor: 'pointer',
                boxShadow: '0 2px 8px #23232322',
                transition: 'background 0.2s, color 0.2s',
              }}>Pro wählen</button>
            </div>
          </div>
          <div style={{ marginTop: '2rem', color: '#232323', fontSize: '1rem', opacity: 0.8 }}>
            Monatlich kündbar. Keine versteckten Kosten.
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
