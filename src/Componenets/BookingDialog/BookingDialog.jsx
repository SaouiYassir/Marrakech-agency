import { useEffect, useMemo, useRef, useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import './BookingDialog.css';
import agency from '../../Config/Agency';

function getMinimumDateTime() {
  const now = new Date();
  const localNow = new Date(now.getTime() - now.getTimezoneOffset() * 60_000);
  return localNow.toISOString().slice(0, 16);
}

function BookingDialog({ car, onClose }) {
  const dialogRef = useRef(null);
  const [startDate, setStartDate] = useState('');
  const [durationDays, setDurationDays] = useState(1);
  const minimumDateTime = useMemo(() => getMinimumDateTime(), []);
  const totalPrice = car.price * durationDays;

  useEffect(() => {
    const dialog = dialogRef.current;
    document.body.classList.add('booking-dialog-open');

    if (dialog && !dialog.open) dialog.showModal();

    return () => {
      document.body.classList.remove('booking-dialog-open');
      if (dialog?.open) dialog.close();
    };
  }, []);

  const handleBackdropClick = (event) => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const bounds = dialog.getBoundingClientRect();
    const isOutside =
      event.clientX < bounds.left ||
      event.clientX > bounds.right ||
      event.clientY < bounds.top ||
      event.clientY > bounds.bottom;

    if (isOutside) onClose();
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!startDate) return;

    const formattedDate = new Date(startDate).toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

    const message = encodeURIComponent(
      `Bonjour ${agency.name}, je souhaite réserver :\n\n` +
      `Véhicule : ${car.name} (${car.category})\n` +
      `Prise en charge : ${formattedDate}\n` +
      `Durée : ${durationDays} jour${durationDays > 1 ? 's' : ''}\n` +
      `Estimation : ${totalPrice} MAD\n\n` +
      'Pouvez-vous me confirmer la disponibilité et les conditions ?',
    );

    window.open(
      `https://wa.me/${agency.whatsapp}?text=${message}`,
      '_blank',
      'noopener,noreferrer',
    );
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      className="booking-dialog"
      aria-labelledby="booking-dialog-title"
      aria-describedby="booking-dialog-description"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={handleBackdropClick}
    >
      <button
        type="button"
        className="booking-dialog__close"
        aria-label="Fermer la réservation"
        onClick={onClose}
        autoFocus
      >
        <X aria-hidden="true" />
      </button>

      <div className="booking-dialog__header">
        <p className="booking-dialog__eyebrow">Demande de disponibilité</p>
        <h2 id="booking-dialog-title">Configurer votre réservation</h2>
        <p id="booking-dialog-description">
          <strong>{car.name}</strong> à partir de {car.price} MAD par jour.
        </p>
      </div>

      <form className="booking-dialog__form" onSubmit={handleSubmit}>
        <div className="booking-dialog__field">
          <label htmlFor="pickup-date">Date et heure de prise en charge</label>
          <input
            id="pickup-date"
            type="datetime-local"
            min={minimumDateTime}
            value={startDate}
            onChange={(event) => setStartDate(event.target.value)}
            required
          />
        </div>

        <div className="booking-dialog__field">
          <label htmlFor="rental-duration">Nombre de jours</label>
          <input
            id="rental-duration"
            type="number"
            min="1"
            max="90"
            inputMode="numeric"
            value={durationDays}
            onChange={(event) => {
              const value = Number.parseInt(event.target.value, 10);
              setDurationDays(Number.isNaN(value) ? 1 : Math.min(90, Math.max(1, value)));
            }}
            required
          />
        </div>

        <div className="booking-dialog__total" aria-live="polite">
          <span>Estimation pour {durationDays} jour{durationDays > 1 ? 's' : ''}</span>
          <output htmlFor="rental-duration">{totalPrice} MAD</output>
        </div>

        <p className="booking-dialog__note">
          La disponibilité, la caution et le tarif final seront confirmés par notre équipe.
        </p>

        <button type="submit" className="booking-dialog__submit">
          <MessageCircle aria-hidden="true" />
          Continuer sur WhatsApp
          <span className="sr-only">, ouvre un nouvel onglet</span>
        </button>
      </form>
    </dialog>
  );
}

export default BookingDialog;
