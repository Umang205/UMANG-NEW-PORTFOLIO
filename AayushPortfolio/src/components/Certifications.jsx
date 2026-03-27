import { motion } from 'framer-motion';

import { Award } from 'lucide-react';

// Importing new PDF assets
import compNetwork from '../assets/FUNDAMENTAL TO COMPUTER NETWORK.pdf';
import googleBits from '../assets/GOOGLE BITS AND BYTES.pdf';
import ibmHardware from '../assets/IBM CERIFICATE INTRODUCTUTION TO HADWARE AND SYSTEM DEGIN.pdf';
import packetSwitching from '../assets/PACKET SWITHICG AND ALGORITHM.pdf';
import peerToPeer from '../assets/PEER TO PEER.pdf';
import tataCert from '../assets/TATA_CERICFICATEwG_ifobHAoMjQs9s6bKS_699d6534c359bad2654701d1_1771924905533.pdf';
import tcpIpAdvance from '../assets/TCP IP ADVANCE.pdf';
import ucCert from '../assets/UC-fa338882-8e86-4b45-a498-28c2908eece4.pdf';
import umangInnotech from '../assets/Umang innoteck.pdf';
import buildGenApps from '../assets/build gentrative apps with no code.pdf';
import udemyAI from '../assets/udemy ai essiential for beginners.pdf';
import cppCert from '../assets/C++programming.jpg';

const certificates = [
  { p: compNetwork, title: "Fundamental to Computer Network" },
  { p: googleBits, title: "Google Bits and Bytes" },
  { p: ibmHardware, title: "IBM Hardware & System Design" },
  { p: packetSwitching, title: "Packet Switching & Algorithm" },
  { p: peerToPeer, title: "Peer-to-Peer Networks" },
  { p: tataCert, title: "Tata Certificate" },
  { p: tcpIpAdvance, title: "TCP IP Advance" },
  { p: ucCert, title: "UC Certificate" },
  { p: umangInnotech, title: "Umang Innoteck Internship" },
  { p: buildGenApps, title: "Build Generative Apps Without Code" },
  { p: udemyAI, title: "Udemy AI Essential for Beginners" },
  { p: cppCert, title: "C++ Programming" },
];

const Certifications = () => {
  return (
    <section id="certifications" className="section-container" style={{ minHeight: '80vh', paddingTop: '8rem', paddingBottom: '8rem' }}>
      <div className="section-title-wrapper">
        <h2 className="section-title">Professional <span className="text-neon">Credentials</span></h2>
        <p style={{ marginTop: '1.5rem', color: 'var(--text-secondary)', fontSize: '1.2rem', maxWidth: '700px', margin: '1.5rem auto 0 auto' }}>
          Industry-recognized certifications and ongoing technical learning.
        </p>
      </div>

      <style>{`
        .cert-container {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 2rem;
          margin-top: 3rem;
        }
        .cert-card {
          flex: 1 1 280px;
          max-width: 320px;
        }
      `}</style>
      <div className="cert-container">
        {certificates.map((cert, index) => (
          <motion.a
            key={index}
            href={cert.p}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ y: -10, boxShadow: '0 15px 30px rgba(57, 255, 20, 0.2)' }}
            className="glass-pane cert-card"
            style={{
              padding: '1.5rem',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textDecoration: 'none',
              cursor: 'pointer',
              overflow: 'hidden',
              border: '1px solid rgba(57, 255, 20, 0.1)'
            }}
          >
            <div style={{
              width: '100%',
              aspectRatio: '4/3',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              background: 'rgba(57, 255, 20, 0.05)',
              borderRadius: '8px',
              marginBottom: '1.5rem',
              transition: 'background 0.3s ease',
              overflow: 'hidden'
            }}
              onMouseOver={(e) => e.currentTarget.style.background = 'rgba(57, 255, 20, 0.15)'}
              onMouseOut={(e) => e.currentTarget.style.background = 'rgba(57, 255, 20, 0.05)'}
            >
              {cert.p.match(/\.(jpg|jpeg|png)$/i) ? (
                <img 
                  src={cert.p} 
                  alt={cert.title} 
                  style={{ width: '100%', height: '100%', objectFit: 'contain' }} 
                />
              ) : (
                <iframe
                  src={`${cert.p}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`}
                  title={cert.title}
                  style={{ width: '100%', height: '100%', border: 'none', pointerEvents: 'none' }}
                />
              )}
            </div>
            <h3 style={{ fontSize: '1.1rem', color: 'var(--text-primary)', textAlign: 'center', fontWeight: '600', lineHeight: '1.4' }}>
              {cert.title}
            </h3>
          </motion.a>
        ))}
      </div>
    </section>
  );
};

export default Certifications;
