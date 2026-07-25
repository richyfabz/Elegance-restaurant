import { useEffect, useState, type ComponentType } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';

type PageModule = Record<string, ComponentType>;
type PageModuleLoader = () => Promise<PageModule>;

const pageModules =
  import.meta.env.MODE === 'test'
    ? import.meta.glob('/src/pages/*.tsx', { eager: true })
    : import.meta.glob('/src/pages/*.tsx');

function createRoutePage(fileName: string, exportName: string) {
  const key = `/src/pages/${fileName}.tsx`;
  const entry = pageModules[key] as PageModule | PageModuleLoader | undefined;

  if (!entry) {
    throw new Error(`Missing page module for ${key}`);
  }

  if (typeof entry === 'function') {
    return function LoadablePage() {
      const [Page, setPage] = useState<ComponentType | null>(null);

      useEffect(() => {
        let active = true;

        entry().then((module) => {
          const LoadedPage = module[exportName];
          if (!LoadedPage) {
            throw new Error(`Missing export ${exportName} from ${key}`);
          }

          if (active) {
            setPage(() => LoadedPage);
          }
        });

        return () => {
          active = false;
        };
      }, []);

      if (!Page) {
        return (
          <div className="section">
            <div className="container">
              <p className="muted">Loading Elegance...</p>
            </div>
          </div>
        );
      }

      return <Page />;
    };
  }

  const Page = entry[exportName];

  if (!Page) {
    throw new Error(`Missing export ${exportName} from ${key}`);
  }

  return function EagerPage() {
    return <Page />;
  };
}

const HomePage = createRoutePage('HomePage', 'HomePage');
const MenuPage = createRoutePage('MenuPage', 'MenuPage');
const PreOrderPage = createRoutePage('PreOrderPage', 'PreOrderPage');
const ReservationsPage = createRoutePage('ReservationsPage', 'ReservationsPage');
const DeliveryPage = createRoutePage('DeliveryPage', 'DeliveryPage');
const AboutPage = createRoutePage('AboutPage', 'AboutPage');
const ContactPage = createRoutePage('ContactPage', 'ContactPage');
const PrivacyPage = createRoutePage('PrivacyPage', 'PrivacyPage');
const TermsPage = createRoutePage('TermsPage', 'TermsPage');
const OrderSuccessPage = createRoutePage('OrderSuccessPage', 'OrderSuccessPage');
const ReservationSuccessPage = createRoutePage('ReservationSuccessPage', 'ReservationSuccessPage');
const SignUpPage = createRoutePage('SignUpPage', 'SignUpPage');
const LoginPage = createRoutePage('LoginPage', 'LoginPage');
const AccountPage = createRoutePage('AccountPage', 'AccountPage');
const NotFoundPage = createRoutePage('NotFoundPage', 'NotFoundPage');

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/menu" element={<MenuPage />} />
      <Route path="/pre-order" element={<PreOrderPage />} />
      <Route path="/reservations" element={<ReservationsPage />} />
      <Route path="/delivery" element={<DeliveryPage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/privacy" element={<PrivacyPage />} />
      <Route path="/terms" element={<TermsPage />} />
      <Route path="/signup" element={<SignUpPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/account" element={<AccountPage />} />
      <Route path="/order-success" element={<OrderSuccessPage />} />
      <Route path="/reservation-success" element={<ReservationSuccessPage />} />
      <Route path="/home" element={<Navigate to="/" replace />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
