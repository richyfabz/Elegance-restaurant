import { fireEvent, render, screen, within, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, beforeEach, vi } from 'vitest';
import { App } from '@/App';
import { CartProvider } from '@/state/cart';
import { menuItems } from '@/data/menu';
import { useAuth } from '@/state/auth';
import { reservationSchema } from '@/schemas/orderSchemas';
import { hashPassword } from '@/utils/auth';

function renderApp(route = '/') {
  return render(
    <MemoryRouter initialEntries={[route]} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <CartProvider>
        <App />
      </CartProvider>
    </MemoryRouter>,
  );
}

beforeEach(() => {
  window.localStorage.clear();
  useAuth.setState({ users: [], currentUser: null, hydrated: true });
});

describe('Elegance app', () => {
  it('renders the homepage hero and primary actions', () => {
    renderApp('/');
    return screen.findByRole('heading', { name: /nigerian food, plated with quiet confidence/i }).then((heading) => {
      expect(heading).toBeInTheDocument();
      expect(screen.getByRole('link', { name: /explore menu/i })).toBeInTheDocument();
      expect(screen.getByRole('link', { name: /reserve a table/i })).toBeInTheDocument();
      expect(screen.getByText(/demo testimonial/i)).toBeInTheDocument();
    });
  });

  it('lets a visitor create an account', async () => {
    const user = userEvent.setup();
    renderApp('/signup');

    const signUpForm = await screen.findByRole('form', { name: /create account form/i });
    await user.type(within(signUpForm).getByLabelText(/full name/i) as HTMLInputElement, 'Ada Okonkwo');
    await user.type(within(signUpForm).getByLabelText(/email address/i) as HTMLInputElement, 'ada@example.com');
    await user.type(within(signUpForm).getByLabelText(/^password$/i) as HTMLInputElement, 'password123');
    await user.type(within(signUpForm).getByLabelText(/confirm password/i) as HTMLInputElement, 'password123');
    await user.click(within(signUpForm).getByRole('button', { name: /create account/i }));

    expect(await screen.findByRole('heading', { name: /welcome back, ada okonkwo/i })).toBeInTheDocument();
    expect(JSON.parse(window.localStorage.getItem('elegance-users-v1') ?? '[]')).toHaveLength(1);
  });

  it('lets a returning visitor sign in', async () => {
    const user = userEvent.setup();
    const account = {
      name: 'Ada Okonkwo',
      email: 'ada@example.com',
      passwordHash: hashPassword({ email: 'ada@example.com', password: 'password123' }),
      createdAt: new Date('2026-07-24T18:00:00.000Z').toISOString(),
    };
    window.localStorage.setItem('elegance-users-v1', JSON.stringify([account]));
    window.localStorage.removeItem('elegance-session-v1');
    useAuth.setState({ users: [account], currentUser: null, hydrated: true });

    renderApp('/login');

    const signInForm = await screen.findByRole('form', { name: /sign in form/i });
    await user.type(within(signInForm).getByLabelText(/email address/i) as HTMLInputElement, 'ada@example.com');
    const signInPassword = signInForm.querySelector<HTMLInputElement>('input[name="password"]');
    if (!signInPassword) {
      throw new Error('Expected a password input in the sign-in form');
    }
    await user.type(signInPassword, 'password123');
    await user.click(within(signInForm).getByRole('button', { name: /sign in/i }));

    expect(await screen.findByRole('heading', { name: /welcome back, ada okonkwo/i })).toBeInTheDocument();
  });

  it('opens and closes the mobile navigation', async () => {
    const user = userEvent.setup();
    renderApp('/');

    await user.click(screen.getByRole('button', { name: /open menu/i }));
    expect(screen.getByRole('dialog', { name: /mobile navigation/i })).toBeInTheDocument();

    await user.keyboard('{Escape}');
    await waitFor(() => {
      expect(screen.queryByRole('dialog', { name: /mobile navigation/i })).not.toBeInTheDocument();
    });
  });

  it('opens the desktop navigation dropdown', async () => {
    const user = userEvent.setup();
    renderApp('/');

    await user.hover(screen.getByRole('button', { name: /explore/i }));
    expect(screen.getByRole('menu', { name: /primary navigation/i })).toBeInTheDocument();
    expect(screen.getByRole('menuitem', { name: /home/i })).toBeInTheDocument();
  });

  it('filters menu items and opens the detail modal', async () => {
    const user = userEvent.setup();
    renderApp('/menu');

    await user.type(screen.getByPlaceholderText(/search dishes/i), 'gizzard');
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(1);

    await user.click(screen.getByRole('button', { name: /view gizzard shawarma wrap/i }));
    expect(screen.getByRole('dialog')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /close item details backdrop/i }));
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });
  });

  it('shares a product link with the Web Share API and a clipboard fallback', async () => {
    const user = userEvent.setup();
    const shareMock = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(window.navigator, 'share', { configurable: true, value: shareMock });
    renderApp('/menu');

    await user.click(screen.getByRole('button', { name: /view gizzard shawarma wrap/i }));
    await user.click(screen.getByRole('button', { name: /share product/i }));

    await waitFor(() => {
      expect(shareMock).toHaveBeenCalled();
    });

    expect(screen.getByText(/share sheet opened/i)).toBeInTheDocument();

    const clipboardMock = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(window.navigator, 'share', { configurable: true, value: undefined });
    Object.defineProperty(window.navigator, 'clipboard', { configurable: true, value: { writeText: clipboardMock } });

    await user.click(screen.getByRole('button', { name: /share product/i }));

    await waitFor(() => {
      expect(clipboardMock).toHaveBeenCalled();
    });
  });

  it('adds items to the cart and preserves them in local storage', async () => {
    const user = userEvent.setup();
    renderApp('/menu');

    const addButton = screen.getAllByRole('button', { name: /^add$/i })[0];
    if (!addButton) {
      throw new Error('Expected an add button');
    }
    await user.click(addButton);
    await user.click(screen.getByRole('button', { name: /open cart with 1 items/i }));

    const cartDrawer = screen.getByRole('dialog', { name: /your order/i });
    expect(within(cartDrawer).getByText(menuItems[0]!.name)).toBeInTheDocument();
    expect(JSON.parse(window.localStorage.getItem('elegance-cart-v1') ?? '{}').lines).toHaveLength(1);
  });

  it('shows pre-order validation and submits the mocked request', async () => {
    const user = userEvent.setup();
    window.localStorage.setItem(
      'elegance-cart-v1',
      JSON.stringify({
        lines: [{ itemId: 'nigerian-jollof', quantity: 1 }],
        orderMethod: 'pickup',
        branchId: 'victoria-island',
        preferredDate: '',
        preferredTime: '',
        deliveryAddress: '',
        landmark: '',
        specialInstructions: '',
      }),
    );

    renderApp('/pre-order');

    await user.click(screen.getByRole('button', { name: /submit pre-order request/i }));
    expect(await screen.findByText(/enter your full name/i)).toBeInTheDocument();

    const preOrderForm = screen.getByRole('form', { name: /pre-order form/i });
    await user.type(within(preOrderForm).getByLabelText(/full name/i) as HTMLInputElement, 'Ada Okonkwo');
    await user.type(within(preOrderForm).getByLabelText(/phone number/i) as HTMLInputElement, '+234 801 234 5678');
    await user.type(within(preOrderForm).getByLabelText(/email address/i) as HTMLInputElement, 'ada@example.com');
    const tomorrow = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
    fireEvent.change(within(preOrderForm).getByLabelText(/date/i), { target: { value: tomorrow } });
    fireEvent.change(within(preOrderForm).getByLabelText(/time/i), { target: { value: '12:00' } });
    await user.click(within(preOrderForm).getByLabelText(/i understand this is a mocked pre-order request/i));
    await user.click(screen.getByRole('button', { name: /submit pre-order request/i }));

    await waitFor(
      () => {
        expect(screen.getByText(/reference:/i)).toBeInTheDocument();
      },
      { timeout: 10000 },
    );
  });

  it('shows reservation validation and submits the mocked request', async () => {
    const user = userEvent.setup();
    renderApp('/reservations');

    await user.click(screen.getByRole('button', { name: /submit reservation request/i }));
    expect(await screen.findByText(/enter your full name/i)).toBeInTheDocument();

    const reservationForm = screen.getByRole('form', { name: /reservation form/i });
    await user.type(within(reservationForm).getByLabelText(/full name/i) as HTMLInputElement, 'Bola Adeyemi');
    await user.type(within(reservationForm).getByLabelText(/phone number/i) as HTMLInputElement, '+234 803 111 2222');
    await user.type(within(reservationForm).getByLabelText(/email address/i) as HTMLInputElement, 'bola@example.com');
    const tomorrow = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
    fireEvent.change(within(reservationForm).getByLabelText(/date/i), { target: { value: tomorrow } });
    fireEvent.change(within(reservationForm).getByLabelText(/time/i), { target: { value: '12:00' } });
    await user.clear(within(reservationForm).getByLabelText(/guests/i) as HTMLInputElement);
    await user.type(within(reservationForm).getByLabelText(/guests/i) as HTMLInputElement, '4');
    await user.click(within(reservationForm).getByLabelText(/i understand this is a reservation request/i));
    await user.click(screen.getByRole('button', { name: /submit reservation request/i }));

    await waitFor(
      () => {
        expect(screen.getByRole('heading', { name: /your reservation request has been received/i })).toBeInTheDocument();
      },
      { timeout: 10000 },
    );
  }, 10000);

  it('shows the reservation counters and contact guidance', () => {
    renderApp('/reservations');

    const reservationForm = screen.getByRole('form', { name: /reservation form/i });
    expect(within(reservationForm).getByText('0 / 100')).toBeInTheDocument();
    expect(within(reservationForm).getAllByText('0 / 50')).toHaveLength(2);
    expect(screen.getByRole('link', { name: '+2348032309013' })).toHaveAttribute('href', 'tel:+2348032309013');
    expect(within(reservationForm).queryByText(/\+234 000 000 0000/)).not.toBeInTheDocument();
  });

  it('enforces the updated reservation schema limits', () => {
    const reservationDate = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
    const baseReservation = {
      fullName: 'Bola Adeyemi',
      phone: '+234 803 111 2222',
      email: 'bola@example.com',
      date: reservationDate,
      time: '12:00',
      guests: 50,
      seatingPreference: 'Indoor',
      occasion: 'No special occasion',
      otherOccasionDetails: '',
      branchId: 'victoria-island',
      accessibilityNeeds: 'Wheelchair access and step-free seating',
      specialRequest: 'Birthday dessert plate',
      allergyInformation: 'No peanuts',
      consent: true,
    };

    expect(
      reservationSchema.safeParse({
        ...baseReservation,
        accessibilityNeeds: 'a'.repeat(100),
        specialRequest: 'b'.repeat(50),
        allergyInformation: 'c'.repeat(50),
      }).success,
    ).toBe(true);

    expect(
      reservationSchema.safeParse({
        ...baseReservation,
        guests: 51,
        accessibilityNeeds: 'a'.repeat(101),
        specialRequest: 'b'.repeat(51),
        allergyInformation: 'c'.repeat(51),
      }).success,
    ).toBe(false);
  });

  it('renders the 404 page', () => {
    renderApp('/missing-page');
    return screen.findByRole('heading', { name: /we could not find that page/i }).then((heading) => {
      expect(heading).toBeInTheDocument();
    });
  });
});
