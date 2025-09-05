import Header from '../components/Header';
import Footer from '../components/Footer';

export default function KontaktPage() {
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
        position: 'relative',
      }}>
        <div style={{
          background: '#fff',
          borderRadius: '24px',
          boxShadow: '0 8px 32px rgba(50,50,50,0.15)',
          padding: '2.5rem 2rem',
          minWidth: '320px',
          maxWidth: '420px',
          textAlign: 'center',
          border: '6px solid',
          borderImage: 'linear-gradient(90deg, #e74c3c 0%, #232323 100%) 1',
          position: 'relative',
          overflow: 'hidden',
        }}>
          <span style={{ display: 'block', marginBottom: '1.2rem' }}>
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="24" cy="24" r="22" fill="#e74c3c22" stroke="#e74c3c" strokeWidth="2" />
              <path d="M12 18c0-3.3 3.6-6 8-6s8 2.7 8 6" stroke="#e74c3c" strokeWidth="2" fill="none" />
              <ellipse cx="24" cy="30" rx="8" ry="4" fill="#e74c3c" opacity="0.2" />
            </svg>
          </span>
          <h1 style={{ color: '#e74c3c', fontWeight: 'bold', fontSize: '2.3rem', marginBottom: '1.2rem', letterSpacing: '2px', textShadow: '2px 2px 8px #e74c3c44' }}>
            Schreib uns! <span style={{ color: '#232323', fontSize: '1.3rem', fontWeight: 'normal' }}>💬</span>
          </h1>
          <p style={{ marginBottom: '1.2rem', color: '#232323', fontSize: '1.1rem', opacity: 0.85 }}>
            Du hast Fragen, Feedback oder möchtest mit uns in Kontakt treten? Nutze das Formular unten oder schreibe uns direkt eine E-Mail.
          </p>
          <form>
            <input
              type="text"
              placeholder="Dein Name"
              style={{
                width: '100%',
                padding: '0.7rem',
                marginBottom: '1rem',
                borderRadius: '10px',
                border: '1.5px solid #e74c3c',
                fontSize: '1rem',
                outline: 'none',
                background: '#f5f5f5',
                color: '#232323',
                boxShadow: '0 2px 8px #e74c3c11',
              }}
            />
            <input
              type="email"
              placeholder="E-Mail Adresse"
              style={{
                width: '100%',
                padding: '0.7rem',
                marginBottom: '1rem',
                borderRadius: '10px',
                border: '1.5px solid #e74c3c',
                fontSize: '1rem',
                outline: 'none',
                background: '#f5f5f5',
                color: '#232323',
                boxShadow: '0 2px 8px #e74c3c11',
              }}
            />
            <textarea
              placeholder="Deine Nachricht"
              rows={5}
              style={{
                width: '100%',
                padding: '0.7rem',
                marginBottom: '1.5rem',
                borderRadius: '10px',
                border: '1.5px solid #e74c3c',
                fontSize: '1rem',
                outline: 'none',
                background: '#f5f5f5',
                color: '#232323',
                resize: 'vertical',
                boxShadow: '0 2px 8px #e74c3c11',
              }}
            />
            <button
              type="submit"
              style={{
                width: '100%',
                padding: '0.8rem',
                background: 'linear-gradient(90deg, #e74c3c 0%, #232323 100%)',
                color: '#fff',
                border: 'none',
                borderRadius: '10px',
                fontWeight: 'bold',
                fontSize: '1.1rem',
                cursor: 'pointer',
                boxShadow: '0 2px 8px #e74c3c22',
                transition: 'background 0.3s, transform 0.2s',
                animation: 'pulse 1.5s infinite',
              }}
            >
              Nachricht senden
            </button>
          </form>
          <div style={{ marginTop: '2rem', color: '#232323', fontSize: '1rem', opacity: 0.8 }}>
            Oder direkt per E-Mail: <a href="mailto:info@fitnessapp.de" style={{ color: '#e74c3c', textDecoration: 'none', fontWeight: 'bold' }}>info@fitnessapp.de</a>
          </div>
        </div>
        <style>{`
          @keyframes pulse {
            0% { transform: scale(1); box-shadow: 0 2px 8px #e74c3c22; }
            50% { transform: scale(1.04); box-shadow: 0 4px 16px #e74c3c44; }
            100% { transform: scale(1); box-shadow: 0 2px 8px #e74c3c22; }
          }
        `}</style>
      </main>
      <Footer />
    </>
  );
}
