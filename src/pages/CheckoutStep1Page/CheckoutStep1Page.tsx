// SCRUM-22: Checkout Step 1 — Shipping Information
import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '@/components/Header';

interface ShippingForm {
  firstName: string;
  lastName: string;
  postalCode: string;
}

interface FormErrors {
  firstName?: string;
  lastName?: string;
  postalCode?: string;
}

export function CheckoutStep1Page() {
  const navigate = useNavigate();
  const [form, setForm] = useState<ShippingForm>({
    firstName: '',
    lastName: '',
    postalCode: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});

  function validate(): boolean {
    const next: FormErrors = {};
    if (!form.firstName) next.firstName = 'First Name is required';
    if (!form.lastName) next.lastName = 'Last Name is required';
    if (!form.postalCode) next.postalCode = 'Postal Code is required';
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (validate()) {
      navigate('/checkout-step-two.html');
    }
  }

  return (
    <div className="min-h-screen bg-gray-light">
      <Header />

      <main className="max-w-xl mx-auto px-4 py-6">
        <h2 className="text-xl font-bold text-gray-800 mb-2">Checkout: Your Information</h2>
        <p className="text-gray-500 text-sm mb-6">Step 1 of 3</p>

        <form onSubmit={handleSubmit} noValidate className="bg-white rounded-lg shadow-sm p-6 space-y-4">
          {/* First Name */}
          <div>
            <input
              data-test="firstName"
              type="text"
              placeholder="First Name"
              value={form.firstName}
              onChange={(e) => setForm((f) => ({ ...f, firstName: e.target.value }))}
              className={`input-field ${errors.firstName ? 'border-primary' : ''}`}
              aria-label="First Name"
            />
            {errors.firstName && (
              <p className="text-primary text-xs mt-1">{errors.firstName}</p>
            )}
          </div>

          {/* Last Name */}
          <div>
            <input
              data-test="lastName"
              type="text"
              placeholder="Last Name"
              value={form.lastName}
              onChange={(e) => setForm((f) => ({ ...f, lastName: e.target.value }))}
              className={`input-field ${errors.lastName ? 'border-primary' : ''}`}
              aria-label="Last Name"
            />
            {errors.lastName && (
              <p className="text-primary text-xs mt-1">{errors.lastName}</p>
            )}
          </div>

          {/* Postal Code */}
          <div>
            <input
              data-test="postalCode"
              type="text"
              placeholder="Zip/Postal Code"
              value={form.postalCode}
              onChange={(e) => setForm((f) => ({ ...f, postalCode: e.target.value }))}
              className={`input-field ${errors.postalCode ? 'border-primary' : ''}`}
              aria-label="Postal Code"
            />
            {errors.postalCode && (
              <p className="text-primary text-xs mt-1">{errors.postalCode}</p>
            )}
          </div>

          <div className="flex justify-between pt-4">
            <button
              type="button"
              onClick={() => navigate('/cart.html')}
              className="btn-secondary"
            >
              Cancel
            </button>
            <button data-test="continue" type="submit" className="btn-primary">
              Continue
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}
