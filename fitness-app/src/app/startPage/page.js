export default function Page() {
	return (
	       <main style={{
		       minHeight: '100vh',
		       display: 'flex',
		       flexDirection: 'column',
		       alignItems: 'center',
		       justifyContent: 'center',
		       fontFamily: 'sans-serif',
		       padding: '2rem',
		       background: 'linear-gradient(135deg, #232323 0%, #555 100%)',
	       }}>
	       <span style={{ display: 'inline-block', width: '90px', height: '90px', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: 'rotate(-10deg)' }}>
		       <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
			       <circle cx="40" cy="40" r="38" fill="#fff" stroke="#e74c3c" strokeWidth="2" />
			       <path d="M40 60 C36 56 16 38 28 24 C34 16 46 20 40 32 C34 20 54 16 62 24 C74 38 44 56 40 60 Z" fill="#e74c3c" stroke="#232323" strokeWidth="2" />
		       </svg>
	       </span>
	       <div style={{
		       background: '#fff',
		       borderRadius: '16px',
		       boxShadow: '0 4px 24px rgba(50,50,50,0.10)',
		       padding: '2.5rem 2rem',
		       maxWidth: '480px',
		       textAlign: 'center',
		       zIndex: 2,
	       }}>
	       <span style={{ display: 'inline-block', width: '70px', height: '70px', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: 'rotate(-25deg)', marginBottom: '1.5rem' }}>
		       <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
			       <path d="M30 52 C28 50 10 35 18 25 C23 18 32 22 30 30 C28 22 37 18 42 25 C50 35 32 50 30 52 Z" fill="#e74c3c" stroke="#232323" strokeWidth="2"/>
			       <ellipse cx="30" cy="38" rx="10" ry="6" fill="#fff" opacity="0.2" />
		       </svg>
	       </span>
	       <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#232323', textShadow: '2px 2px 8px #e74c3c' }}>
		       FitnessApp <span style={{ color: '#e74c3c' }}>KI</span>
	       </h1>
	       <p style={{ fontSize: '1.2rem', color: '#232323', marginBottom: '1.5rem' }}>
		       Entfalte dein Potenzial mit KI-gestützten, personalisierten Trainingsplänen.<br />
		       Erhalte Workouts, die auf deine Ziele, Erfahrung und deinen Zeitplan zugeschnitten sind.
	       </p>
			   <ul style={{
							   listStyle: 'none',
							   padding: 0,
							   marginBottom: '2rem',
							   color: '#232323',
							   fontSize: '1rem',
							   textAlign: 'left',
			   }}>
							   <li style={{ color: '#e74c3c' }}>✔️ Intelligente Trainings-Empfehlungen</li>
							   <li style={{ color: '#232323' }}>✔️ Fortschritts-Tracking & Analysen</li>
							   <li style={{ color: '#e74c3c' }}>✔️ Anpassbare Pläne für jedes Level</li>
			   </ul>

	       <section style={{ marginTop: '2rem', textAlign: 'left' }}>
		       <h2 style={{ color: '#232323', fontSize: '1.5rem', marginBottom: '1rem' }}>Trainingsarten</h2>
		       <div style={{ marginBottom: '1.2rem', color: '#e74c3c' }}>
			       <strong>Krafttraining:</strong> Verbessert Muskelkraft und -masse. Beispiele: Hanteltraining, Eigengewichtsübungen, Geräte.
		       </div>
		       <div style={{ marginBottom: '1.2rem', color: '#232323' }}>
			       <strong>Ausdauertraining:</strong> Fördert Herz-Kreislauf und Fettverbrennung. Beispiele: Laufen, Radfahren, Schwimmen, HIIT.
		       </div>
		       <div style={{ marginBottom: '1.2rem', color: '#e74c3c' }}>
			       <strong>Beweglichkeitstraining:</strong> Erhöht Flexibilität und Mobilität. Beispiele: Yoga, Dehnübungen, Pilates.
		       </div>
		       <div style={{ marginBottom: '1.2rem', color: '#232323' }}>
			       <strong>Koordination & Balance:</strong> Verbessert Körperkontrolle und Stabilität. Beispiele: Balance-Übungen, funktionelles Training.
		       </div>
	       </section>
	       <a
		       href="/"
		       style={{
			       display: 'inline-block',
			       padding: '0.9rem 2.2rem',
			       background: 'linear-gradient(90deg, #e74c3c 0%, #232323 100%)',
			       color: '#fff',
			       borderRadius: '10px',
			       textDecoration: 'none',
			       fontWeight: 'bold',
			       fontSize: '1.1rem',
			       boxShadow: '0 2px 8px rgba(50,50,50,0.10)',
			       transition: 'background 0.2s',
		       }}
	       >
		       Starte jetzt
	       </a>
		       </div>
	       </main>
	);
}