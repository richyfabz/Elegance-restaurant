import { zodResolver } from '@hookform/resolvers/zod';
import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { preOrderSchema } from '@/schemas/orderSchemas';
import type { PreOrderPayload } from '@/types/menu';
import { restaurantConfig } from '@/config/restaurant';
import { orderService } from '@/services/orderService';
import { useCart } from '@/state/cart';
import { getAvailableSlots, getBranch, isValidServiceTime } from '@/utils/restaurant';
import { isPastDate } from '@/utils/date';
import { currencyFormatter, getMenuItemById } from '@/data/menu';
import { openMailDraft } from '@/utils/email';

type PreOrderFormValues = Omit<PreOrderPayload, 'items' | 'summary'>;

export function PreOrderForm() {
  const navigate = useNavigate();
  const cart = useCart();
  const [submitting, setSubmitting] = useState(false);
  const [formStatus, setFormStatus] = useState<string | null>(null);
  const initialBranch = cart.branchId || restaurantConfig.locations[0]?.id || '';
  const {
    register,
    handleSubmit,
    watch,
    setError,
    formState: { errors },
  } = useForm<PreOrderFormValues>({
    resolver: zodResolver(preOrderSchema),
    defaultValues: {
      fullName: '',
      phone: '',
      email: '',
      orderMethod: cart.orderMethod,
      preferredDate: cart.preferredDate,
      preferredTime: cart.preferredTime,
      branchId: initialBranch,
      deliveryAddress: cart.deliveryAddress,
      landmark: cart.landmark,
      specialRequest: cart.specialInstructions,
      allergyNotice: '',
      preferredContactMethod: 'phone',
      consent: false,
    },
    shouldFocusError: true,
  });

  const orderMethod = watch('orderMethod');
  const branchId = watch('branchId');
  const preferredDate = watch('preferredDate');
  const selectedBranch = getBranch(branchId);

  const slots = useMemo(() => {
    if (!preferredDate || !branchId || isPastDate(preferredDate)) {
      return [];
    }
    return getAvailableSlots(branchId, new Date(`${preferredDate}T12:00:00`));
  }, [branchId, preferredDate]);

  const onSubmit = handleSubmit(async (values) => {
    if (values.preferredDate && isPastDate(values.preferredDate)) {
      setError('preferredDate', { type: 'validate', message: 'Choose today or a future date.' });
      return;
    }

    if (values.preferredDate && values.preferredTime && !isValidServiceTime(values.branchId, new Date(`${values.preferredDate}T12:00:00`), values.preferredTime)) {
      setError('preferredTime', { type: 'validate', message: 'This time is outside opening hours for the selected branch.' });
      return;
    }

    if (orderMethod === 'delivery' && !values.deliveryAddress?.trim()) {
      setError('deliveryAddress', { type: 'validate', message: 'Delivery address is required.' });
      return;
    }

    setSubmitting(true);
    setFormStatus(null);
    try {
      const orderLines = cart.lines
        .map((line) => {
          const item = getMenuItemById(line.itemId);
          return item ? `${item.name} x${line.quantity}` : `${line.itemId} x${line.quantity}`;
        })
        .filter(Boolean);
      openMailDraft({
        to: restaurantConfig.notificationEmail,
        subject: `Order request from ${values.fullName}`,
        body: [
          `Name: ${values.fullName}`,
          `Phone: ${values.phone}`,
          `Email: ${values.email}`,
          `Method: ${values.orderMethod}`,
          `Date: ${values.preferredDate}`,
          `Time: ${values.preferredTime}`,
          `Branch: ${selectedBranch?.name ?? values.branchId}`,
          `Address: ${values.deliveryAddress ?? 'N/A'}`,
          `Landmark: ${values.landmark ?? 'N/A'}`,
          `Special request: ${values.specialRequest ?? 'None'}`,
          `Allergy notice: ${values.allergyNotice ?? 'None'}`,
          `Items:`,
          ...orderLines,
          `Subtotal: ${currencyFormatter.format(cart.subtotal)}`,
          `Delivery fee: ${currencyFormatter.format(cart.deliveryFee)}`,
          `Total: ${currencyFormatter.format(cart.total)}`,
        ].join('\n'),
      });
      cart.hydrateFromForm({
        orderMethod: values.orderMethod,
        branchId: values.branchId,
        preferredDate: values.preferredDate,
        preferredTime: values.preferredTime,
        deliveryAddress: values.deliveryAddress ?? '',
        landmark: values.landmark ?? '',
        specialInstructions: values.specialRequest ?? '',
      });
      const result = await orderService.createPreOrder({
        ...values,
        items: cart.lines,
        summary: {
          subtotal: cart.subtotal,
          deliveryFee: cart.deliveryFee,
          total: cart.total,
        },
      });
      navigate('/order-success', { state: result });
    } catch {
      setFormStatus('We could not submit the request. Please try again.');
    } finally {
      setSubmitting(false);
    }
  });

  return (
    <form className="form card" aria-label="Pre-order form" onSubmit={onSubmit} noValidate>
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
        <fieldset className="field field--full">
          <legend>Order method</legend>
          <div className="cluster">
            <label className="toggle-radio"><input type="radio" value="pickup" {...register('orderMethod')} />Pickup</label>
            <label className="toggle-radio"><input type="radio" value="delivery" {...register('orderMethod')} />Delivery</label>
          </div>
        </fieldset>
        <label className="field">
          <span>Date</span>
          <input {...register('preferredDate')} type="date" min={new Date().toISOString().split('T')[0]} />
          {errors.preferredDate ? <small className="field__error">{errors.preferredDate.message}</small> : null}
        </label>
        <label className="field">
          <span>Time</span>
          <select {...register('preferredTime')}>
            <option value="">Choose a time</option>
            {slots.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
          {errors.preferredTime ? <small className="field__error">{errors.preferredTime.message}</small> : null}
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
        {orderMethod === 'delivery' ? (
          <>
            <label className="field field--full">
              <span>Delivery address</span>
              <textarea {...register('deliveryAddress')} rows={3} />
              {errors.deliveryAddress ? <small className="field__error">{errors.deliveryAddress.message}</small> : null}
            </label>
            <label className="field field--full">
              <span>Landmark</span>
              <input {...register('landmark')} />
            </label>
          </>
        ) : null}
        <label className="field field--full">
          <span>Special request</span>
          <textarea {...register('specialRequest')} rows={3} placeholder="Birthday setup, less pepper, takeaway packaging..." />
        </label>
        <label className="field field--full">
          <span>Allergy notice</span>
          <textarea {...register('allergyNotice')} rows={2} placeholder="Please list anything we should know." />
        </label>
        <label className="field">
          <span>Preferred contact method</span>
          <select {...register('preferredContactMethod')}>
            <option value="phone">Phone</option>
            <option value="whatsapp">WhatsApp</option>
            <option value="email">Email</option>
          </select>
        </label>
        <label className="field field--full field--check">
          <input type="checkbox" {...register('consent')} />
          <span>I understand this is a mocked pre-order request and final confirmation depends on the restaurant.</span>
          {errors.consent ? <small className="field__error">{errors.consent.message}</small> : null}
        </label>
      </div>
      <div className="summary card">
        <h2 className="summary__title">Order summary</h2>
        <p>{cart.lines.length} item(s)</p>
        <p>Subtotal: {currencyFormatter.format(cart.subtotal)}</p>
        <p>Delivery fee: {currencyFormatter.format(cart.deliveryFee)}</p>
        <strong>Total: {currencyFormatter.format(cart.total)}</strong>
      </div>
      {formStatus ? <p className="field__error">{formStatus}</p> : null}
      <div className="cluster">
        <button className="button button-primary" type="submit" disabled={submitting || cart.lines.length === 0}>
          {submitting ? 'Submitting...' : 'Submit pre-order request'}
        </button>
      </div>
      <p className="form__note muted">
        Requests are reviewed manually. Delivery fees, timing, and availability can change by branch and time slot.
      </p>
    </form>
  );
}
