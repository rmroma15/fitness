import Header from '../components/Header';
import Footer from '../components/Footer';

export default function SignUpPage() {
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
          borderRadius: '16px',
          boxShadow: '0 4px 24px rgba(50,50,50,0.10)',
          padding: '2.5rem 2rem',
          minWidth: '320px',
          maxWidth: '350px',
          textAlign: 'center',
        }}>
          <h1 style={{ color: '#e74c3c', fontWeight: 'bold', fontSize: '2rem', marginBottom: '1.5rem' }}>Registrieren</h1>
          <form>
            <input
              type="text"
              placeholder="Benutzername"
              style={{
                width: '100%',
                padding: '0.7rem',
                marginBottom: '1rem',
                borderRadius: '8px',
                border: '1px solid #232323',
                fontSize: '1rem',
                outline: 'none',
                background: '#f5f5f5',
                color: '#232323',
              }}
            />
            <input
              type="email"
              placeholder="E-Mail"
              style={{
                width: '100%',
                padding: '0.7rem',
                marginBottom: '1rem',
                borderRadius: '8px',
                border: '1px solid #232323',
                fontSize: '1rem',
                outline: 'none',
                background: '#f5f5f5',
                color: '#232323',
              }}
            />
            <input
              type="password"
              placeholder="Passwort"
              style={{
                width: '100%',
                padding: '0.7rem',
                marginBottom: '1.5rem',
                borderRadius: '8px',
                border: '1px solid #232323',
                fontSize: '1rem',
                outline: 'none',
                background: '#f5f5f5',
                color: '#232323',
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
                borderRadius: '8px',
                fontWeight: 'bold',
                fontSize: '1.1rem',
                cursor: 'pointer',
                boxShadow: '0 2px 8px rgba(50,50,50,0.10)',
                transition: 'background 0.2s',
              }}
            >
              Registrieren
            </button>
          </form>
        </div>
      </main>
      <Footer />
    </>
  );
}

