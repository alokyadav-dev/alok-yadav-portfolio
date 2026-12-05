import { useState } from 'react';
import {
  FiCheck,
  FiCopy,
  FiExternalLink,
  FiFileText,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiPhone,
} from 'react-icons/fi';
import Button from '../../components/Button/Button';
import SectionHeading from '../../components/SectionHeading/SectionHeading';
import styles from './Contact.module.css';

const ICONS = {
  github: FiGithub,
  linkedin: FiLinkedin,
  email: FiMail,
  phone: FiPhone,
};

export function Contact({ contact, socials, identity, eyebrow = '05 / Contact' }) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const emailSocial = socials.find((s) => s.id === 'email');
  const hasRealEmail = Boolean(emailSocial?.url);

  return (
    <section id="contact" className="section" aria-labelledby="contact-heading">
      <div className="container">
        <div className={styles.panel}>
          <div className={styles.left}>
            <SectionHeading
              id="contact-heading"
              eyebrow={eyebrow}
              title={contact.heading}
              subtitle={contact.description}
            />

            {contact.isPlaceholder && (
              <p className="placeholder-note">
                Contact channels are placeholders — update src/data/portfolio.js
              </p>
            )}

            <div className={styles.actions}>
              {hasRealEmail && (
                <Button href={emailSocial.url} variant="primary" size="lg">
                  <FiMail size={17} aria-hidden="true" />
                  Send Email
                </Button>
              )}

              <Button
                type="button"
                onClick={handleCopyEmail}
                variant={hasRealEmail ? 'secondary' : 'primary'}
                size="lg"
              >
                {copied ? <FiCheck size={17} aria-hidden="true" /> : <FiCopy size={17} aria-hidden="true" />}
                {copied ? 'Email Copied' : 'Copy Email'}
              </Button>

              <Button href={identity.resumeUrl} target="_blank" variant="ghost" size="lg">
                <FiFileText size={17} aria-hidden="true" />
                View Resume
              </Button>
            </div>
          </div>

          <div className={styles.channelList} aria-label="Contact channels">
            {socials.map((item) => {
              const Icon = ICONS[item.id] || FiMail;
              const hasUrl = Boolean(item.url);

              if (hasUrl) {
                const isExternal = item.id !== 'email' && item.id !== 'phone';
                return (
                  <a
                    key={item.id}
                    href={item.url}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    className={styles.channelCard}
                  >
                    <div className={styles.channelIcon}>
                      <Icon size={18} aria-hidden="true" />
                    </div>
                    <div className={styles.channelInfo}>
                      <span className={styles.channelLabel}>{item.label}</span>
                      <span className={styles.channelHandle}>{item.handle}</span>
                    </div>
                    <FiExternalLink size={16} className={styles.channelArrow} aria-hidden="true" />
                  </a>
                );
              }

              return (
                <div key={item.id} className={`${styles.channelCard} ${styles.channelPending}`}>
                  <div className={styles.channelIcon}>
                    <Icon size={18} aria-hidden="true" />
                  </div>
                  <div className={styles.channelInfo}>
                    <span className={styles.channelLabel}>{item.label}</span>
                    <span className={styles.channelHandle}>{item.handle}</span>
                  </div>
                  <span className={styles.pendingTag}>Pending URL</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
