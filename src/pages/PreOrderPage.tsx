import { SectionHeading } from '@/components/common/SectionHeading';
import { PreOrderForm } from '@/components/forms/PreOrderForm';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { restaurantConfig } from '@/config/restaurant';
import { useCart } from '@/state/cart';

export function PreOrderPage() {
  const cart = useCart();
  useDocumentMeta(`Pre-order | ${restaurantConfig.name}`, 'Place a pickup or delivery pre-order with special instructions.');

  return (
    <section className="section">
      <div className="container stack">
        <SectionHeading
          eyebrow="Pre-order"
          title="Complete your order request."
          description="Pick pickup or delivery, choose a branch and time, and leave helpful instructions before submission."
        />
        <div className="grid-two">
          <div className="stack">
            <div className="summary card">
              <h2 className="summary__title">Cart at a glance</h2>
              <p>{cart.itemCount} item(s)</p>
              <p>Subtotal: {cart.formattedSubtotal}</p>
              <p>Delivery fee: {cart.formattedDeliveryFee}</p>
              <strong>Total: {cart.formattedTotal}</strong>
            </div>
            <div className="card note-card">
              <p className="eyebrow">What happens next</p>
              <div className="stack note-card__list">
                <p className="muted">We review your request and check branch availability before confirming anything.</p>
                <p className="muted">If you choose delivery, your request also opens an email draft for {restaurantConfig.notificationEmail}.</p>
              </div>
            </div>
          </div>
          <PreOrderForm />
        </div>
      </div>
    </section>
  );
}
