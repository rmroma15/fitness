export default function Header() {
  return (
    <>
      <header style={{
        background: 'linear-gradient(90deg, #e74c3c 0%, #232323 100%)',
        borderRadius: '32px',
        boxShadow: '0 8px 32px #e74c3c33',
        width: '100%',
        margin: '2rem 0 2.5rem 0',
        padding: '2.5rem 3rem',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        maxWidth: 'none',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '2rem', marginBottom: '1.5rem' }}>
          <span style={{ display: 'inline-block', width: '90px', height: '90px', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: 'rotate(-10deg)' }}>
            <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="40" cy="40" r="38" fill="#fff" stroke="#e74c3c" strokeWidth="2" />
              <path d="M40 60 C36 56 16 38 28 24 C34 16 46 20 40 32 C34 20 54 16 62 24 C74 38 44 56 40 60 Z" fill="#e74c3c" stroke="#232323" strokeWidth="2" />
            </svg>
          </span>
          <span style={{ fontSize: '2.7rem', fontWeight: 'bold', color: '#fff', letterSpacing: '3px', fontFamily: 'sans-serif', textShadow: '2px 2px 12px #e74c3c' }}>
            FitnessApp <span style={{ color: '#232323', fontWeight: 'bold' }}>KI</span>
          </span>
        </div>
        <nav style={{ display: 'flex', gap: '2.2rem', marginBottom: '0.5rem', alignItems: 'center', justifyContent: 'center' }}>
          <a href="/" style={navBtn}>Home</a>
          <a href="/featuresPage" style={navBtn}>Features</a>
          <a href="/workoutsPage" style={navBtn}>Workouts</a>
          <a href="/aboPage" style={navBtn}>Abo</a>
          <a href="/kontaktPage" style={navBtn}>Kontakt</a>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <a href="/loginPage" style={iconBtn} title="Anmelden">
              {/* Login Icon: User silhouette */}
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="8" r="4" fill="#fff" />
                <path d="M4 20c0-3.3 3.6-6 8-6s8 2.7 8 6" stroke="#e74c3c" strokeWidth="2" fill="none" />
              </svg>
            </a>
            <span style={{ color: '#fff', fontSize: '0.95rem', marginTop: '0.2rem', fontWeight: 'bold', letterSpacing: '1px' }}>Login</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <a href="/signupPage" style={iconBtn} title="Registrieren">
              {/* SignUp Icon: User with plus */}
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="8" r="4" fill="#fff" />
                <path d="M4 20c0-3.3 3.6-6 8-6s8 2.7 8 6" stroke="#e74c3c" strokeWidth="2" fill="none" />
                <g>
                  <circle cx="19" cy="5" r="2" fill="#e74c3c" />
                  <rect x="18.25" y="3.25" width="1.5" height="3.5" rx="0.75" fill="#fff" />
                  <rect x="17.25" y="4.25" width="3.5" height="1.5" rx="0.75" fill="#fff" />
                </g>
              </svg>
            </a>
            <span style={{ color: '#fff', fontSize: '0.95rem', marginTop: '0.2rem', fontWeight: 'bold', letterSpacing: '1px' }}>Sign Up</span>
          </div>
        </nav>
      </header>
      <style>{`
        @media (max-width: 900px) {
          header {
            padding: 1.2rem !important;
            border-radius: 18px !important;
          }
          nav {
            gap: 1.2rem !important;
          }
          span[style*='font-size: 2.7rem'] {
            font-size: 1.7rem !important;
          }
        }
        @media (max-width: 600px) {
          header {
            padding: 0.5rem !important;
            border-radius: 10px !important;
          }
          nav {
            flex-direction: column !important;
            gap: 0.7rem !important;
          }
          span[style*='font-size: 2.7rem'] {
            font-size: 1.1rem !important;
          }
        }
      `}</style>
    </>
  );
}

const navBtn = {
  color: '#fff',
  textDecoration: 'none',
  fontWeight: 'bold',
  fontSize: '1.25rem',
  borderRadius: '10px',
  padding: '0.5rem 1.5rem',
  background: 'linear-gradient(90deg, #e74c3c 0%, #232323 100%)',
  transition: 'background 0.2s, color 0.2s',
  boxShadow: '0 2px 8px #e74c3c22',
};

const iconBtn = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '48px',
  height: '48px',
  borderRadius: '50%',
  background: 'rgba(232,76,60,0.18)',
  border: 'none',
  marginLeft: '1rem',
  transition: 'background 0.2s',
};
