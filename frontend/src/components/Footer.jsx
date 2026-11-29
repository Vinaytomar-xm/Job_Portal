import { Link } from 'react-router-dom';

const CONSENT_KEY = 'jb_cookie_consent';

export default function Footer() {
  const reopenBanner = () => {
    localStorage.removeItem(CONSENT_KEY);
    window.location.reload();
  };

  return (
    <footer style={{ borderTop: '1px solid var(--border)', background: 'var(--bg-card)', padding: '40px 0 24px' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 32, marginBottom: 32 }}>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
              <div style={{ width: 30, height: 30, borderRadius: 8, background: 'linear-gradient(135deg, #6c63ff, #5eb3ff)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 14, color: '#fff' }}>J</div>
              <span style={{ fontWeight: 800, fontSize: 16, color: 'var(--text-1)' }}>JobBoard</span>
            </div>
            <p style={{ fontSize: 13, color: 'var(--text-3)', lineHeight: 1.7 }}>
              Connecting talent with opportunity. Find your dream job or your next great hire.
            </p>
          </div>

          <div>
            <h4 style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-1)', marginBottom: 12, textTransform: 'uppercase', letterSpacing: '0.8px' }}>For Candidates</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <FooterLink to="/jobs">Browse Jobs</FooterLink>
              <FooterLink to="/register">Create Account</FooterLink>
              <FooterLink to="/dashboard">My Applications</FooterLink>
            </div>
          </div>

          <div>
            <h4 style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-1)', marginBottom: 12, textTransform: 'uppercase', letterSpacing: '0.8px' }}>For Companies</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <FooterLink to="/company/register">Register Company</FooterLink>
              <FooterLink to="/company/post-job">Post a Job</FooterLink>
              <FooterLink to="/company/dashboard">Dashboard</FooterLink>
            </div>
          </div>

          <div>
            <h4 style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-1)', marginBottom: 12, textTransform: 'uppercase', letterSpacing: '0.8px' }}>Privacy & Legal</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <button onClick={reopenBanner} style={{ background: 'none', border: 'none', padding: 0, textAlign: 'left', fontSize: 13, color: 'var(--text-3)', cursor: 'pointer', fontFamily: 'inherit' }}>
                🍪 Cookie Preferences
              </button>
              <FooterLink to="/privacy-policy">Privacy Policy</FooterLink>
              <FooterLink to="/terms">Terms of Service</FooterLink>
            </div>
          </div>
        </div>

        <div style={{ borderTop: '1px solid var(--border)', paddingTop: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <p style={{ fontSize: 13, color: 'var(--text-3)' }}>© 2026 JobBoard · Built by Vinay Singh Tomar</p>
          <div style={{ display: 'flex', gap: 8 }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, background: 'rgba(67,217,162,0.1)', border: '1px solid rgba(67,217,162,0.25)', borderRadius: 99, padding: '3px 10px', fontSize: 11, color: 'var(--accent)', fontWeight: 600 }}>
              🔒 httpOnly JWT
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, background: 'rgba(108,99,255,0.1)', border: '1px solid rgba(108,99,255,0.25)', borderRadius: 99, padding: '3px 10px', fontSize: 11, color: 'var(--primary)', fontWeight: 600 }}>
              🇮🇳 DPDP Compliant
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterLink({ to, children }) {
  return (
    <Link to={to} style={{ fontSize: 13, color: 'var(--text-3)', textDecoration: 'none' }}>
      {children}
    </Link>
  );
}