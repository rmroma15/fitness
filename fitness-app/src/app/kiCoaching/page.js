import Header from '../components/Header';
import Footer from '../components/Footer';
import { useState } from 'react';

export default function KiCoachingPage() {
  const [ziel, setZiel] = useState('');
  const [level, setLevel] = useState('');
  const [zeit, setZeit] = useState('');
  const [antwort, setAntwort] = useState('');
  const [loading, setLoading] = useState(false);

  // Simulierte KI-Funktion (hier Demo, später API möglich)
  function handleCoaching() {
    setLoading(true);
    setAntwort('');
    setTimeout(() => {
      setAntwort(
        `Dein KI-Coaching-Plan:\n\n` +
        `Ziel: ${ziel || '–'}\n` +
        `Level: ${level || '–'}\n` +
        `Zeit: ${zeit || '–'}\n\n` +
        `Empfehlung: \n` +
        (ziel && ziel.toLowerCase().includes('muskeln')
          ? 'Fokus auf Krafttraining, progressive Überlastung und Regeneration.'
          : ziel && ziel.toLowerCase().includes('ausdauer')
          ? 'Intervalltraining, Cardio und aktive Erholung.'
          : ziel
          ? 'Abwechslungsreicher Mix aus Kraft, Ausdauer und Mobility.'
          : 'Bitte gib ein Ziel ein!')
      );
      setLoading(false);
    }, 1200);
  }

  return (
    <>
      <Header />
      <main style={{
        minHeight: '80vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(120deg, #f0fff6 0%, #f0f7ff 100%)',
        padding: '2.5rem 1rem 3rem 1rem',
      }}>
        <h1 style={{
          fontSize: '2.3rem',
          fontWeight: 900,
          color: '#27ae60',
          marginBottom: '1.2rem',
          letterSpacing: '1px',
        }}>
          KI-Coaching: Dein persönlicher Fitness-Guide
        </h1>
        <p style={{
          fontSize: '1.15rem',
          color: '#232323',
          maxWidth: '700px',
          textAlign: 'center',
          marginBottom: '2.2rem',
        }}>
          Erhalte individuelle Tipps und Empfehlungen von unserer KI – abgestimmt auf deine Ziele, dein Level und deine verfügbare Zeit!
        </p>
        <section style={{
          background: '#fff',
          borderRadius: '18px',
          boxShadow: '0 4px 24px #27ae6018',
          padding: '2.2rem 2rem',
          maxWidth: '520px',
          width: '100%',
          marginBottom: '2.5rem',
        }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
            <label style={{ fontWeight: 700, color: '#27ae60' }}>
              Ziel:
              <input
                type="text"
                value={ziel}
                onChange={e => setZiel(e.target.value)}
                placeholder="z.B. Muskeln aufbauen, Ausdauer verbessern..."
                style={{
                  width: '100%',
                  marginTop: '0.3rem',
                  padding: '0.7rem',
                  borderRadius: '8px',
                  border: '1px solid #c3cfe2',
                  fontSize: '1rem',
                }}
              />
            </label>
            <label style={{ fontWeight: 700, color: '#2980b9' }}>
              Level:
              <input
                type="text"
                value={level}
                onChange={e => setLevel(e.target.value)}
                placeholder="Anfänger, Fortgeschritten, Profi..."
                style={{
                  width: '100%',
                  marginTop: '0.3rem',
                  padding: '0.7rem',
                  borderRadius: '8px',
                  border: '1px solid #c3cfe2',
                  fontSize: '1rem',
                }}
              />
            </label>
            <label style={{ fontWeight: 700, color: '#e67e22' }}>
              Zeit pro Woche:
              <input
                type="text"
                value={zeit}
                onChange={e => setZeit(e.target.value)}
                placeholder="z.B. 3x 45 Minuten"
                style={{
                  width: '100%',
                  marginTop: '0.3rem',
                  padding: '0.7rem',
                  borderRadius: '8px',
                  border: '1px solid #c3cfe2',
                  fontSize: '1rem',
                }}
              />
            </label>
            <button
              onClick={handleCoaching}
              disabled={loading}
              style={{
                marginTop: '1.2rem',
                background: 'linear-gradient(90deg, #27ae60 0%, #2980b9 100%)',
                color: '#fff',
                fontWeight: 800,
                fontSize: '1.1rem',
                border: 'none',
                borderRadius: '10px',
                padding: '0.9rem 2.2rem',
                cursor: loading ? 'not-allowed' : 'pointer',
                boxShadow: '0 2px 8px #27ae6022',
                transition: 'background 0.2s',
              }}
            >
              {loading ? 'KI denkt ...' : 'Coaching starten'}
            </button>
          </div>
          {antwort && (
            <div style={{
              marginTop: '2rem',
              background: '#f0fff6',
              borderRadius: '10px',
              padding: '1.2rem',
              color: '#232323',
              fontSize: '1.08rem',
              boxShadow: '0 2px 8px #27ae6011',
              whiteSpace: 'pre-line',
            }}>
              {antwort}
            </div>
          )}
        </section>
      </main>
      <Footer />
    </>
  );
}
