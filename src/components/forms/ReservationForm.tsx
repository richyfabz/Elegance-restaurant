import { zodResolver } from '@hookform/resolvers/zod';
import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { reservationSchema } from '@/schemas/orderSchemas';
import { restaurantConfig } from '@/config/restaurant';
import { reservationService } from '@/services/orderService';
import { getAvailableSlots, getBranch, getServiceHours, isValidServiceTime } from '@/utils/restaurant';
import { isPastDate } from '@/utils/date';
import { openMailDraft } from '@/utils/email';

type ReservationFormValues = {
  fullName: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  guests: number;
  seatingPreference: string;
  occasion: string;
  branchId: string;
  accessibilityNeeds?: string;
  specialRequest?: string;
  allergyInformation?: string;
  consent: boolean;
};

export function ReservationForm() {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [formStatus, setFormStatus] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    watch,
    setError,
    formState: { errors },
  } = useForm<ReservationFormValues>({
    resolver: zodResolver(reservationSchema),
    defaultValues: {
      fullName: '',
      phone: '',
      email: '',
      date: '',
      time: '',
      guests: 2,
      seatingPreference: 'Indoor',
      occasion: 'General dining',
      branchId: restaurantConfig.locations[0]?.id || '',
      accessibilityNeeds: '',
      specialRequest: '',
      allergyInformation: '',
      consent: false,
    },
  });

  const branchId = watch('branchId');
  const date = watch('date');
  const guests = watch('guests');
  const selectedBranch = getBranch(branchId);

  const slots = useMemo(() => {
    if (!date || isPastDate(date)) {
      return [];
    }
    return getAvailableSlots(branchId, new Date(`${date}T12:00:00`));
  }, [branchId, date]);

  const serviceHours = useMemo(() => {
    if (!date || isPastDate(date)) {
      return null;
    }
    return getServiceHours(branchId, new Date(`${date}T12:00:00`));
  }, [branchId, date]);

  const suggestedSlots = useMemo(() => slots.slice(0, Math.min(slots.length, guests > 8 ? 3 : 5)), [guests, slots]);

  const onSubmit = handleSubmit(async (values) => {
    if (isPastDate(values.date)) {
      setError('date', { type: 'validate', message: 'Choose today or a future date.' });
      return;
    }
    if (!isValidServiceTime(values.branchId, new Date(`${values.date}T12:00:00`), values.time)) {
      setError('time', { type: 'validate', message: 'Choose a time within opening hours for the selected branch.' });
      return;
    }
    setSubmitting(true);
    setFormStatus(null);
    try {
      openMailDraft({
        to: restaurantConfig.notificationEmail,
        subject: `Reservation request from ${values.fullName}`,
        body: [
          `Name: ${values.fullName}`,
          `Phone: ${values.phone}`,
          `Email: ${values.email}`,
          `Date: ${values.date}`,
          `Time: ${values.time}`,
          `Guests: ${values.guests}`,
          `Seating preference: ${values.seatingPreference}`,
          `Occasion: ${values.occasion}`,
          `Branch: ${selectedBranch?.name ?? values.branchId}`,
          `Accessibility needs: ${values.accessibilityNeeds ?? 'None'}`,
          `Special request: ${values.specialRequest ?? 'None'}`,
          `Allergy information: ${values.allergyInformation ?? 'None'}`,
        ].join('\n'),
      });
      const result = await reservationService.createReservation(values);
      navigate('/reservation-success', { state: result });
    } catch {
      setFormStatus('We could not submit the reservation request. Please try again.');
    } finally {
      setSubmitting(false);
    }
  });

  return (
    <form className="form card" aria-label="Reservation form" onSubmit={onSubmit} noValidate>
      <div className="form__grid">
        <label className="field">
          <span>Full name</span>
          <input {...register('fullName')} autoComplete="name" />
          {errors.fullName ? <small className="field__error">{errors.fullName.message}</small> : null}
        </label>
        <label className="field">
          <span>Phone number</span>
          <input {...register('phone')} autoComplete="tel" />
          {errors.phone ? <small className="field__error">{errors.phone.message}</small> : null}
        </label>
        <label className="field field--full">
          <span>Email address</span>
          <input {...register('email')} type="email" autoComplete="email" />
          {errors.email ? <small className="field__error">{errors.email.message}</small> : null}
        </label>
        <label className="field">
          <span>Date</span>
          <input {...register('date')} type="date" min={new Date().toISOString().split('T')[0]} />
          {errors.date ? <small className="field__error">{errors.date.message}</small> : null}
        </label>
        <label className="field">
          <span>Time</span>
          <input
            {...register('time')}
            type="time"
            step={300}
            min={serviceHours?.open}
            max={serviceHours?.close}
            placeholder="18:45"
          />
          <small className="field__help">Type any time that works for you within opening hours.</small>
          {errors.time ? <small className="field__error">{errors.time.message}</small> : null}
        </label>
        <label className="field">
          <span>Guests</span>
          <input {...register('guests', { valueAsNumber: true })} type="number" min={1} max={20} />
          {errors.guests ? <small className="field__error">{errors.guests.message}</small> : null}
        </label>
        <label className="field">
          <span>Seating preference</span>
          <select {...register('seatingPreference')}>
            <option>Indoor</option>
            <option>Window</option>
            <option>Courtyard</option>
            <option>Private corner</option>
          </select>
        </label>
        <label className="field">
          <span>Occasion</span>
          <input {...register('occasion')} placeholder="Birthday, anniversary, casual dinner..." />
        </label>
        <label className="field field--full">
          <span>Branch</span>
          <select {...register('branchId')}>
            {restaurantConfig.locations.map((location) => (
              <option key={location.id} value={location.id}>
                {location.name} - {location.city}
              </option>
            ))}
          </select>
          <small className="field__help">{selectedBranch?.address ?? 'Branch details are configured centrally.'}</small>
        </label>
        <label className="field field--full">
          <span>Accessibility needs</span>
          <textarea {...register('accessibilityNeeds')} rows={2} />
        </label>
        <label className="field field--full">
          <span>Special request</span>
          <textarea {...register('specialRequest')} rows={3} />
        </label>
        <label className="field field--full">
          <span>Allergy information</span>
          <textarea {...register('allergyInformation')} rows={2} />
        </label>
        <label className="field field--check field--full">
          <input type="checkbox" {...register('consent')} />
          <span>I understand this is a reservation request, not a confirmed booking.</span>
          {errors.consent ? <small className="field__error">{errors.consent.message}</small> : null}
        </label>
      </div>
      <div className="summary card">
        <h2 className="summary__title">Suggested times</h2>
        {suggestedSlots.length > 0 ? (
          <div className="cluster">
            {suggestedSlots.map((slot) => (
              <span key={slot} className="pill">
                {slot}
              </span>
            ))}
          </div>
        ) : (
          <p className="muted">Choose a date to see suggested times.</p>
        )}
      </div>
      {formStatus ? <p className="field__error">{formStatus}</p> : null}
      <div className="cluster">
        <button className="button button-primary" type="submit" disabled={submitting}>
          {submitting ? 'Submitting...' : 'Submit reservation request'}
        </button>
      </div>
      <p className="form__note muted">
        If your chosen time is outside opening hours, we will ask you to adjust it instead of dropping your details.
      </p>
    </form>
  );
}
