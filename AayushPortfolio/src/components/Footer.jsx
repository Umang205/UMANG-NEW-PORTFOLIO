import { Mail, Github, Linkedin, Instagram, Send } from 'lucide-react';
import { motion } from 'framer-motion';

const Footer = () => {
  const socialLinks = [
    { icon: <Mail size={24} />, name: 'EMAIL', value: 'umangdadhich2005@gmail.com', href: 'mailto:umangdadhich2005@gmail.com' },
    { icon: <Github size={24} />, name: 'GITHUB', value: 'Umang205', href: 'https://github.com/Umang205' },
    { icon: <Linkedin size={24} />, name: 'LINKEDIN', value: 'umang-dadhich', href: 'https://linkedin.com/in/umang-dadhich/' },
    { icon: <Instagram size={24} />, name: 'INSTAGRAM', value: '@umang_dadhich', href: 'https://instagram.com/umang_dadhich' },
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
