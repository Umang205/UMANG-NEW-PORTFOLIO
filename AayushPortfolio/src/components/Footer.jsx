import { Mail, Send } from 'lucide-react';
import { motion } from 'framer-motion';

const GithubIcon = ({ size }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
  </svg>
);

const LinkedinIcon = ({ size }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

const InstagramIcon = ({ size }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

const Footer = () => {
  const socialLinks = [
    { icon: <Mail size={24} />, name: 'EMAIL', value: 'umangdadhich2005@gmail.com', href: 'mailto:umangdadhich2005@gmail.com' },
    { icon: <GithubIcon size={24} />, name: 'GITHUB', value: 'Umang205', href: 'https://github.com/Umang205' },
    { icon: <LinkedinIcon size={24} />, name: 'LINKEDIN', value: 'umang-dadhich', href: 'https://linkedin.com/in/umang-dadhich/' },
    { icon: <InstagramIcon size={24} />, name: 'INSTAGRAM', value: '@umang_dadhich', href: 'https://instagram.com/umang_dadhich' },
  ];

  return (
    <footer id="contact" style={{ position: 'relative', zIndex: 10, marginTop: '8rem', borderTop: '1px solid rgba(255,255,255,0.05)', background: 'linear-gradient(180deg, #050505 0%, #0a0a0a 100%)' }}>
      <div className="section-container" style={{ paddingTop: '6rem', paddingBottom: '4rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'start' }}>
          
          {/* Left Column: Info & Social Boxes */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 style={{ fontSize: 'clamp(3rem, 6vw, 4.5rem)', fontWeight: 800, lineHeight: 1, marginBottom: '0.5rem', letterSpacing: '-2px' }}>
              LET'S <span style={{ color: '#2563eb', textShadow: '0 0 20px rgba(37, 99, 235, 0.3)' }}>CONNECT</span>
            </h2>
            <div style={{ width: '80px', height: '6px', background: '#2563eb', borderRadius: '3px', marginBottom: '2.5rem', boxShadow: '0 0 15px rgba(37, 99, 235, 0.5)' }}></div>
            
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', maxWidth: '500px', marginBottom: '3.5rem', lineHeight: '1.6' }}>
              Have a project in mind or just want to say hi? My inbox is always open.
            </p>

            {/* Social Boxes Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -5, borderColor: '#2563eb', background: 'rgba(37, 99, 235, 0.05)' }}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    padding: '1.5rem',
                    borderRadius: '24px',
                    background: 'rgba(255, 255, 255, 0.03)',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    transition: 'all 0.3s ease',
                    textDecoration: 'none'
                  }}
                >
                  <div style={{ 
                    width: '45px', 
                    height: '45px', 
                    borderRadius: '12px', 
                    background: 'rgba(37, 99, 235, 0.1)', 
                    display: 'flex', 
                    justifyContent: 'center', 
                    alignItems: 'center',
                    color: '#2563eb',
                    marginBottom: '1.5rem'
                  }}>
                    {social.icon}
                  </div>
                  <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-secondary)', letterSpacing: '1px', marginBottom: '0.4rem' }}>
                    {social.name}
                  </span>
                  {/* We omit the value for a cleaner look like the image, or we can keep it. The image shows labels like EMAIL, GITHUB etc. */}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{
              background: 'rgba(255, 255, 255, 0.02)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              borderRadius: '40px',
              padding: '3rem',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
            }}
          >
            <form style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-secondary)', letterSpacing: '1px', marginBottom: '0.8rem', textTransform: 'uppercase' }}>
                  Full Name
                </label>
                <input 
                  type="text" 
                  placeholder="John Doe" 
                  style={{
                    width: '100%',
                    padding: '1.2rem',
                    borderRadius: '16px',
                    background: 'rgba(255, 255, 255, 0.03)',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    color: 'var(--text-primary)',
                    fontSize: '1rem',
                    outline: 'none',
                    transition: 'border-color 0.3s'
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#2563eb'}
                  onBlur={(e) => e.target.style.borderColor = 'rgba(255, 255, 255, 0.08)'}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-secondary)', letterSpacing: '1px', marginBottom: '0.8rem', textTransform: 'uppercase' }}>
                  Email Address
                </label>
                <input 
                  type="email" 
                  placeholder="john@example.com" 
                  style={{
                    width: '100%',
                    padding: '1.2rem',
                    borderRadius: '16px',
                    background: 'rgba(255, 255, 255, 0.03)',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    color: 'var(--text-primary)',
                    fontSize: '1rem',
                    outline: 'none',
                    transition: 'border-color 0.3s'
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#2563eb'}
                  onBlur={(e) => e.target.style.borderColor = 'rgba(255, 255, 255, 0.08)'}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-secondary)', letterSpacing: '1px', marginBottom: '0.8rem', textTransform: 'uppercase' }}>
                  Your Message
                </label>
                <textarea 
                  rows="4"
                  placeholder="Tell me about your project..." 
                  style={{
                    width: '100%',
                    padding: '1.2rem',
                    borderRadius: '16px',
                    background: 'rgba(255, 255, 255, 0.03)',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    color: 'var(--text-primary)',
                    fontSize: '1rem',
                    outline: 'none',
                    resize: 'none',
                    transition: 'border-color 0.3s'
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#2563eb'}
                  onBlur={(e) => e.target.style.borderColor = 'rgba(255, 255, 255, 0.08)'}
                ></textarea>
              </div>

              <motion.button
                whileHover={{ scale: 1.02, boxShadow: '0 10px 20px rgba(37, 99, 235, 0.3)' }}
                whileTap={{ scale: 0.98 }}
                style={{
                  padding: '1.2rem',
                  borderRadius: '16px',
                  background: '#2563eb',
                  color: 'white',
                  border: 'none',
                  fontSize: '1rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  gap: '0.8rem',
                  marginTop: '1rem'
                }}
              >
                SEND MESSAGE <Send size={20} />
              </motion.button>
            </form>
          </motion.div>
        </div>

        {/* Bottom Footer */}
        <div style={{ marginTop: '6rem', paddingTop: '2rem', borderTop: '1px solid rgba(255, 255, 255, 0.05)', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            © {new Date().getFullYear()} Umang Dadhich. Designed to inspire.
          </p>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <a href="#hero" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', transition: 'color 0.3s' }} onMouseOver={(e) => e.target.style.color = '#2563eb'} onMouseOut={(e) => e.target.style.color = 'var(--text-secondary)'}>Back to top</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
