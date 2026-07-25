import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { SectionHeading } from '@/components/common/SectionHeading';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { restaurantConfig } from '@/config/restaurant';
import { signInSchema } from '@/schemas/authSchemas';
import { useAuth } from '@/state/auth';

type SignInValues = {
  email: string;
  password: string;
};

export function LoginPage() {
  const navigate = useNavigate();
  const signIn = useAuth((state) => state.signIn);
  const currentUser = useAuth((state) => state.currentUser);
  const hydrated = useAuth((state) => state.hydrated);
  const hydrate = useAuth((state) => state.hydrate);
  const [formStatus, setFormStatus] = useState<string | null>(null);
  useDocumentMeta(`Login | ${restaurantConfig.name}`, 'Sign in to your local Elegance account.');

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignInValues>({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  useEffect(() => {
    if (!hydrated) {
      hydrate();
    }
  }, [hydrate, hydrated]);

  useEffect(() => {
    if (currentUser) {
      navigate('/account', { replace: true });
    }
  }, [currentUser, navigate]);

  const onSubmit = handleSubmit(async (values) => {
    setFormStatus(null);
    const result = await signIn(values);
    if (result.ok) {
      navigate('/account');
      return;
    }
    setFormStatus(result.message);
  });

  return (
    <section className="section">
      <div className="container stack auth-shell">
        <SectionHeading
          eyebrow="Account"
          title="Sign in."
          description="Use the email and password you created on this device."
        />
        <form className="card form auth-card" onSubmit={onSubmit} noValidate aria-label="Sign in form">
          <div className="form__grid">
            <label className="field field--full">
              <span>Email address</span>
              <input {...register('email')} id="login-email" type="email" autoComplete="email" />
              {errors.email ? <small className="field__error">{errors.email.message}</small> : null}
            </label>
            <label className="field field--full">
              <span>Password</span>
              <input {...register('password')} id="login-password" type="password" autoComplete="current-password" />
              {errors.password ? <small className="field__error">{errors.password.message}</small> : null}
            </label>
          </div>
          {formStatus ? <p className="field__error">{formStatus}</p> : null}
          <div className="cluster">
            <button className="button button-primary" type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Signing in...' : 'Sign in'}
            </button>
            <Link className="button button-secondary" to="/signup">
              Create account
            </Link>
          </div>
        </form>
      </div>
    </section>
  );
}
