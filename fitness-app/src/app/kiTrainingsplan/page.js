import Header from '../components/Header';
import Footer from '../components/Footer';

export default function KiTrainingsplanPage() {
  return (
    <>
      <Header />
      <main style={{
        minHeight: '80vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(120deg, #fff6f0 0%, #f0f7ff 100%)', // sanfter, harmonischer Verlauf
        padding: '2.5rem 1rem 3rem 1rem',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Animated KI Icon & Hero */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          marginBottom: '2.2rem',
          position: 'relative',
        }}>
          <div style={{
            width: '90px',
            height: '90px',
            borderRadius: '50%',
            background: 'radial-gradient(circle at 60% 40%, #e74c3c 0%, #e67e22 100%)', // rot-orange
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 32px #e67e2255',
            animation: 'pulse 2.2s infinite',
            marginBottom: '1.1rem',
          }}>
            <span style={{ fontSize: '2.8rem', color: '#fff', filter: 'drop-shadow(0 2px 8px #e67e2288)' }}>🤖</span>
          </div>
          <h1 style={{
            fontSize: '2.5rem',
            fontWeight: 900,
            color: '#e74c3c', // rot
            marginBottom: '0.7rem',
            letterSpacing: '1px',
            textShadow: '2px 2px 12px #fff8',
          }}>
            KI-Trainingsplan: Dein smarter Coach
          </h1>
          <p style={{
            fontSize: '1.2rem',
            color: '#232323',
            maxWidth: '700px',
            textAlign: 'center',
            marginBottom: '0.5rem',
          }}>
            Lass künstliche Intelligenz deinen Trainingsplan individuell gestalten! Gib deine Ziele, dein Fitnesslevel und verfügbare Zeit ein – unser KI-Coach erstellt dir einen kreativen, abwechslungsreichen und effektiven Plan.
          </p>
        </div>
        {/* Stepper for Plan Creation */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          marginBottom: '2.5rem',
        }}>
          <div style={{
            display: 'flex',
            gap: '2.5rem',
            marginBottom: '1.2rem',
            flexWrap: 'wrap',
            justifyContent: 'center',
          }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{
                width: '48px',
                height: '48px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #e67e22 0%, #e74c3c 100%)', // orange-rot
                color: '#fff',
                fontWeight: 800,
                fontSize: '1.5rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 0.5rem auto',
                boxShadow: '0 2px 8px #e67e2255',
              }}>1</div>
              <div style={{ fontWeight: 700, color: '#e67e22' }}>Ziel wählen</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{
                width: '48px',
                height: '48px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #27ae60 0%, #2980b9 100%)', // grün-blau
                color: '#fff',
                fontWeight: 800,
                fontSize: '1.5rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 0.5rem auto',
                boxShadow: '0 2px 8px #27ae6055',
              }}>2</div>
              <div style={{ fontWeight: 700, color: '#27ae60' }}>Level angeben</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{
                width: '48px',
                height: '48px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #2980b9 0%, #8e44ad 100%)', // blau-violett
                color: '#fff',
                fontWeight: 800,
                fontSize: '1.5rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 0.5rem auto',
                boxShadow: '0 2px 8px #2980b955',
              }}>3</div>
              <div style={{ fontWeight: 700, color: '#2980b9' }}>Zeit wählen</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{
                width: '48px',
                height: '48px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #8e44ad 0%, #e74c3c 100%)', // violett-rot
                color: '#fff',
                fontWeight: 800,
                fontSize: '1.5rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 0.5rem auto',
                boxShadow: '0 2px 8px #8e44ad55',
              }}>4</div>
              <div style={{ fontWeight: 700, color: '#8e44ad' }}>Plan erhalten</div>
            </div>
          </div>
          <div style={{ color: '#232323b0', fontSize: '1.08rem', textAlign: 'center', maxWidth: '600px' }}>
            In nur vier Schritten zu deinem individuellen KI-Trainingsplan – einfach, schnell und kreativ!
          </div>
        </div>
        {/* Example Plan Section */}
        <section style={{
          background: '#fff',
          borderRadius: '18px',
          boxShadow: '0 4px 24px #e67e2218', // orange
          padding: '2.2rem 2rem',
          maxWidth: '520px',
          width: '100%',
          marginBottom: '2.5rem',
        }}>
          <h2 style={{ color: '#2980b9', fontWeight: 800, fontSize: '1.3rem', marginBottom: '1.1rem' }}>
            Beispiel für einen KI-generierten Trainingsplan
          </h2>
          <ul style={{ color: '#232323', fontSize: '1.08rem', lineHeight: 1.7, paddingLeft: '1.2rem' }}>
            <li><b>Montag:</b> 30 Min. Cardio (Laufen, Radfahren oder Seilspringen)</li>
            <li><b>Dienstag:</b> Ganzkörper-Krafttraining (KI passt die Übungen an dein Level an)</li>
            <li><b>Mittwoch:</b> Mobility & Stretching (individuell auf deine Schwachstellen abgestimmt)</li>
            <li><b>Donnerstag:</b> Intervalltraining (HIIT, Tabata – KI wählt die Intensität)</li>
            <li><b>Freitag:</b> Core & Balance (Planks, Yoga, Stabilitätsübungen)</li>
            <li><b>Wochenende:</b> Aktive Erholung (Spaziergang, lockeres Schwimmen, Freizeit-Sport)</li>
          </ul>
        </section>
        {/* KI-Tipp Section */}
        <div style={{
          background: 'linear-gradient(90deg, #f0f7ff 0%, #fff6f0 100%)', // harmonischer Verlauf
          borderRadius: '14px',
          padding: '1.5rem 2rem',
          boxShadow: '0 2px 8px #8e44ad22', // violett
          maxWidth: '520px',
          width: '100%',
          textAlign: 'center',
        }}>
          <span style={{ fontSize: '2.2rem', color: '#e67e22', animation: 'spin 3s linear infinite' }}>🤖</span>
          <div style={{ fontWeight: 700, color: '#e67e22', margin: '0.7rem 0 0.3rem 0' }}>
            KI-Tipp:
          </div>
          <div style={{ color: '#232323b0', fontSize: '1.08rem' }}>
            Passe deinen Plan regelmäßig an – die KI lernt mit jedem Feedback und macht dein Training immer smarter!
          </div>
        </div>
        {/* CSS Keyframes for Animation */}
        <style>{`
          @keyframes pulse {
            0% { box-shadow: 0 0 32px #e67e2255, 0 0 0 0 #e67e2211; }
            70% { box-shadow: 0 0 32px #e67e2255, 0 0 0 18px #e67e2211; }
            100% { box-shadow: 0 0 32px #e67e2255, 0 0 0 0 #e67e2211; }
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
