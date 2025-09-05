export default function Footer() {
  return (
    <footer style={{
      width: '100%',
      background: 'linear-gradient(90deg, #232323 0%, #e74c3c 100%)',
      color: '#fff',
      padding: '2.5rem 0 1.2rem 0',
      fontSize: '1rem',
      marginTop: '2rem',
    }}>
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: '3rem',
        maxWidth: '900px',
        margin: '0 auto 2rem auto',
      }}>
        {/* Über uns */}
        <div>
          <h3 style={{ fontWeight: 'bold', marginBottom: '0.7rem' }}>Über uns</h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            <li><a href="#team" style={footerLink}>Team</a></li>
            <li><a href="#mission" style={footerLink}>Mission</a></li>
          </ul>
        </div>
        {/* Hilfe */}
        <div>
          <h3 style={{ fontWeight: 'bold', marginBottom: '0.7rem' }}>Hilfe</h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            <li><a href="#faq" style={footerLink}>FAQ</a></li>
            <li><a href="#kontakt" style={footerLink}>Kontakt</a></li>
            <li><a href="#datenschutz" style={footerLink}>Datenschutz</a></li>
            <li><a href="#agb" style={footerLink}>AGB</a></li>
          </ul>
        </div>
        {/* Social Media */}
        <div>
          <h3 style={{ fontWeight: 'bold', marginBottom: '0.7rem' }}>Social Media</h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            <li><a href="https://instagram.com" target="_blank" rel="noopener" style={footerLink}>Instagram</a></li>
            <li><a href="https://linkedin.com" target="_blank" rel="noopener" style={footerLink}>LinkedIn</a></li>
            <li><a href="https://tiktok.com" target="_blank" rel="noopener" style={footerLink}>TikTok</a></li>
          </ul>
        </div>
      </div>
      {/* Newsletter */}
      <form style={{ textAlign: 'center', marginBottom: '1.2rem' }}>
        <label htmlFor="newsletter-email" style={{ marginRight: '0.7rem' }}>Newsletter:</label>
        <input
          id="newsletter-email"
          type="email"
          placeholder="E-Mail Adresse"
          style={{
            padding: '0.5rem 1rem',
            borderRadius: '6px',
            border: 'none',
            marginRight: '0.7rem',
            fontSize: '1rem',
          }}
        />
        <button type="submit" style={{
          padding: '0.5rem 1.2rem',
          borderRadius: '6px',
          border: 'none',
          background: '#e74c3c',
          color: '#fff',
          fontWeight: 'bold',
          fontSize: '1rem',
          cursor: 'pointer',
        }}>Anmelden</button>
      </form>
      <div style={{ textAlign: 'center', fontSize: '0.95rem', color: '#fff', opacity: 0.8 }}>
        © 2025 FitnessApp KI – Alle Rechte vorbehalten
      </div>
    </footer>
  );
}

const footerLink = {
  color: '#fff',
  textDecoration: 'none',
  opacity: 0.85,
  fontSize: '1rem',
  marginBottom: '0.5rem',
  display: 'inline-block',
  transition: 'opacity 0.2s',
};