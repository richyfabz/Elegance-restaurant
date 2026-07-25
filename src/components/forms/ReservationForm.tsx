import { zodResolver } from '@hookform/resolvers/zod';
import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { restaurantConfig } from '@/config/restaurant';
import { reservationSchema } from '@/schemas/orderSchemas';
import { reservationService } from '@/services/orderService';
import { getReservationDateBounds, isReservationDateTimeAllowed, isReservationYear } from '@/utils/date';
import { getAvailableSlots, getBranch, getServiceHours } from '@/utils/restaurant';
import { openMailDraft } from '@/utils/email';

const reservationContactPhone = '+2348032309013';

type ReservationFormValues = {
  fullName: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  guests: number;
  seatingPreference: string;
  occasion: string;
  otherOccasionDetails?: string;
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
  const { minDate, maxDate } = getReservationDateBounds();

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
      occasion: 'No special occasion',
      otherOccasionDetails: '',
      branchId: restaurantConfig.locations[0]?.id || '',
      accessibilityNeeds: '',
      specialRequest: '',
      allergyInformation: '',
      consent: false,
    },
  });

  const branchId = watch('branchId');
  const date = watch('date');
  const time = watch('time');
  const guests = watch('guests');
  const occasion = watch('occasion');
  const accessibilityNeeds = watch('accessibilityNeeds') ?? '';
  const specialRequest = watch('specialRequest') ?? '';
  const allergyInformation = watch('allergyInformation') ?? '';
  const selectedBranch = getBranch(branchId);
  const selectedDate = date && isReservationYear(date) ? new Date(`${date}T12:00:00`) : null;
  const serviceHours = selectedDate ? getServiceHours(branchId, selectedDate) : null;

  const slots = useMemo(() => {
    if (!date || !isReservationYear(date)) {
      return [];
    }
    return getAvailableSlots(branchId, new Date(`${date}T12:00:00`)).filter((slot) => isReservationDateTimeAllowed(date, slot));
  }, [branchId, date]);

  const suggestedSlots = useMemo(() => slots.slice(0, Math.min(slots.length, guests > 8 ? 6 : 8)), [guests, slots]);
  const accessibilityCount = accessibilityNeeds.length;
  const specialRequestCount = specialRequest.length;
  const allergyInformationCount = allergyInformation.length;

  const onSubmit = handleSubmit(async (values) => {
    if (!isReservationDateTimeAllowed(values.date, values.time)) {
      setError('time', {
        type: 'validate',
        message: 'Choose a time within the restaurant hours and the 48-hour reservation window.',
      });
      return;
    }

    if (values.occasion === 'Other' && !values.otherOccasionDetails?.trim()) {
      setError('otherOccasionDetails', { type: 'validate', message: 'Tell us a little more about the occasion.' });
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
          `Other occasion details: ${values.otherOccasionDetails ?? 'N/A'}`,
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
          <input {...register('date')} type="date" min={minDate} max={maxDate} />
          {errors.date ? <small className="field__error">{errors.date.message}</small> : null}
        </label>
        <label className="field">
          <span>Time</span>
          <input
            {...register('time')}
            type="time"
            step={900}
            min={serviceHours?.open}
            max={serviceHours?.close}
            aria-describedby="reservation-time-help"
          />
          {errors.time ? <small className="field__error">{errors.time.message}</small> : null}
          <small id="reservation-time-help" className="field__help">
            Choose any time in 15-minute steps. Opening hours vary by branch and day.
          </small>
        </label>
        <label className="field">
          <span>Guests</span>
          <input {...register('guests', { valueAsNumber: true })} type="number" min={1} max={50} inputMode="numeric" />
          {errors.guests ? <small className="field__error">{errors.guests.message}</small> : null}
          {guests > 20 ? <small className="field__help">Larger groups are welcome online up to 50 guests; if the table needs extra coordination, the restaurant team can follow up.</small> : null}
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
          <select {...register('occasion')}>
            <option>No special occasion</option>
            <option>Birthday</option>
            <option>Anniversary</option>
            <option>Date night</option>
            <option>Business meal</option>
            <option>Family gathering</option>
            <option>Celebration</option>
            <option>Other</option>
          </select>
        </label>
        {occasion === 'Other' ? (
          <label className="field field--full">
            <span>Tell us more about the occasion</span>
            <input {...register('otherOccasionDetails')} maxLength={80} placeholder="Optional extra details" />
            {errors.otherOccasionDetails ? <small className="field__error">{errors.otherOccasionDetails.message}</small> : null}
          </label>
        ) : null}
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
          <textarea {...register('accessibilityNeeds')} rows={2} maxLength={100} aria-describedby="accessibility-needs-counter" />
          <small id="accessibility-needs-counter" className="field__help">
            {accessibilityCount} / 100
          </small>
          {errors.accessibilityNeeds ? <small className="field__error">{errors.accessibilityNeeds.message}</small> : null}
        </label>
        <label className="field field--full">
          <span>Special request</span>
          <textarea {...register('specialRequest')} rows={3} maxLength={50} aria-describedby="special-request-counter" />
          <small id="special-request-counter" className="field__help">
            {specialRequestCount} / 50
          </small>
          {errors.specialRequest ? <small className="field__error">{errors.specialRequest.message}</small> : null}
        </label>
        <label className="field field--full">
          <span>Allergy information</span>
          <textarea {...register('allergyInformation')} rows={2} maxLength={50} aria-describedby="allergy-information-counter" />
          <small id="allergy-information-counter" className="field__help">
            {allergyInformationCount} / 50
          </small>
          {errors.allergyInformation ? <small className="field__error">{errors.allergyInformation.message}</small> : null}
        </label>
        <label className="field field--check field--full">
          <input type="checkbox" {...register('consent')} />
          <span>I understand this is a reservation request, not a confirmed booking.</span>
          {errors.consent ? <small className="field__error">{errors.consent.message}</small> : null}
        </label>
      </div>
      <div className="summary card">
        <h2 className="summary__title">Available times</h2>
        {suggestedSlots.length > 0 ? (
          <div className="cluster">
            {suggestedSlots.map((slot) => (
              <span key={slot} className="pill">
                {slot}
              </span>
            ))}
          </div>
        ) : (
          <p className="muted">Choose a date to see available slots.</p>
        )}
        {date && time && !isReservationDateTimeAllowed(date, time) ? (
          <p className="field__error">Your selected time falls outside the 48-hour booking window or the branch opening hours.</p>
        ) : null}
        {date && !isReservationYear(date) ? <p className="field__error">Reservations are restricted to 2026.</p> : null}
      </div>
      {formStatus ? <p className="field__error">{formStatus}</p> : null}
      <div className="cluster">
        <button className="button button-primary" type="submit" disabled={submitting}>
          {submitting ? 'Submitting...' : 'Submit reservation request'}
        </button>
      </div>
      <p className="form__note muted">
        If a slot is unavailable, we will show nearby times and the restaurant contact number: <a href={`tel:${reservationContactPhone}`}>{reservationContactPhone}</a>
      </p>
    </form>
  );
}
