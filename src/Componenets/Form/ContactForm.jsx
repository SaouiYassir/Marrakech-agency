import { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import './ContactForm.css';
import agency from '../../Config/Agency';

const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
const isEmailConfigured = Boolean(serviceId && templateId && publicKey);

const STATUS_MESSAGES = {
  pending: 'Envoi en cours…',
  success: 'Votre message a bien été envoyé. Nous vous répondrons rapidement.',
  fallback: 'WhatsApp s’est ouvert avec votre demande préremplie. Vérifiez le message avant de l’envoyer.',
  error: 'Le message n’a pas pu être envoyé. Réessayez ou contactez-nous par téléphone ou WhatsApp.',
};

function ContactForm() {
  const formRef = useRef(null);
  const [status, setStatus] = useState('idle');

  const sendEmail = async (event) => {
    event.preventDefault();
    setStatus('pending');

    try {
      if (!isEmailConfigured) {
        const formData = new FormData(formRef.current);
        const message = encodeURIComponent(
          `Bonjour ${agency.name}, je souhaite recevoir un devis.\n\n` +
          `Nom : ${formData.get('from_name')}\n` +
          `E-mail : ${formData.get('from_email')}\n` +
          `Demande : ${formData.get('message')}`,
        );

        window.open(
          `https://wa.me/${agency.whatsapp}?text=${message}`,
          '_blank',
          'noopener,noreferrer',
        );
        setStatus('fallback');
        return;
      }

      await emailjs.sendForm(serviceId, templateId, formRef.current, publicKey);
      formRef.current?.reset();
      setStatus('success');
    } catch (error) {
      console.error('Unable to send the contact form:', error);
      setStatus('error');
    }
  };

  return (
    <form
      className="contact-form"
      ref={formRef}
      onSubmit={sendEmail}
      aria-busy={status === 'pending'}
    >
      <div className="contact-form__field">
        <label htmlFor="from_name">Nom complet</label>
        <input
          id="from_name"
          type="text"
          name="from_name"
          autoComplete="name"
          placeholder="Votre nom"
          minLength="2"
          maxLength="100"
          required
        />
      </div>

      <div className="contact-form__field">
        <label htmlFor="from_email">Adresse e-mail</label>
        <input
          id="from_email"
          type="email"
          name="from_email"
          autoComplete="email"
          inputMode="email"
          placeholder="vous@exemple.com"
          maxLength="160"
          required
        />
      </div>

      <div className="contact-form__field">
        <label htmlFor="message">Votre demande</label>
        <textarea
          id="message"
          name="message"
          placeholder="Dates, véhicule souhaité, lieu de livraison…"
          minLength="10"
          maxLength="2000"
          required
        />
        <p className="contact-form__hint">N’incluez pas de numéro de carte bancaire ni de document d’identité.</p>
      </div>

      <input type="hidden" name="time" value={new Date().toLocaleString('fr-FR')} />

      <button type="submit" disabled={status === 'pending'} className="contact-form__submit">
        {status === 'pending'
          ? 'Préparation en cours…'
          : isEmailConfigured
            ? 'Envoyer le message'
            : 'Continuer sur WhatsApp'}
      </button>

      {status !== 'idle' && (
        <p
          className={`contact-form__status contact-form__status--${status}`}
          role={status === 'error' ? 'alert' : 'status'}
          aria-live={status === 'error' ? 'assertive' : 'polite'}
        >
          {STATUS_MESSAGES[status]}
        </p>
      )}
    </form>
  );
}

export default ContactForm;
