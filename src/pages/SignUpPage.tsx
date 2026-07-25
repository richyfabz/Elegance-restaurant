import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { SectionHeading } from '@/components/common/SectionHeading';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { restaurantConfig } from '@/config/restaurant';
import { signUpSchema } from '@/schemas/authSchemas';
import { useAuth } from '@/state/auth';

type SignUpValues = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
};

export function SignUpPage() {
  const navigate = useNavigate();
  const signUp = useAuth((state) => state.signUp);
  const currentUser = useAuth((state) => state.currentUser);
  const hydrated = useAuth((state) => state.hydrated);
  const hydrate = useAuth((state) => state.hydrate);
  const [formStatus, setFormStatus] = useState<string | null>(null);
  useDocumentMeta(`Create account | ${restaurantConfig.name}`, 'Create a local account for faster checkout and saved contact details.');

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignUpValues>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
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
    const result = await signUp(values);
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
          title="Create your account."
          description="Accounts are stored locally in this browser so you can sign in again on the same device."
        />
        <form className="card form auth-card" onSubmit={onSubmit} noValidate aria-label="Create account form">
          <div className="form__grid">
            <label className="field field--full">
              <span>Full name</span>
              <input {...register('name')} id="signup-name" autoComplete="name" />
              {errors.name ? <small className="field__error">{errors.name.message}</small> : null}
            </label>
            <label className="field field--full">
              <span>Email address</span>
              <input {...register('email')} id="signup-email" type="email" autoComplete="email" />
              {errors.email ? <small className="field__error">{errors.email.message}</small> : null}
            </label>
            <label className="field">
              <span>Password</span>
              <input {...register('password')} id="signup-password" type="password" autoComplete="new-password" />
              {errors.password ? <small className="field__error">{errors.password.message}</small> : null}
            </label>
            <label className="field">
              <span>Confirm password</span>
              <input {...register('confirmPassword')} id="signup-confirm-password" type="password" autoComplete="new-password" />
              {errors.confirmPassword ? <small className="field__error">{errors.confirmPassword.message}</small> : null}
            </label>
          </div>
          {formStatus ? <p className="field__error">{formStatus}</p> : null}
          <div className="cluster">
            <button className="button button-primary" type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Creating...' : 'Create account'}
            </button>
            <Link className="button button-secondary" to="/login">
              I already have an account
            </Link>
          </div>
        </form>
      </div>
    </section>
  );
}
