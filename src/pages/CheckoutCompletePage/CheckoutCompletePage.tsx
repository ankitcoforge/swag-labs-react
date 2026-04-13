// SCRUM-22: Checkout Complete — Order Confirmation
import { useNavigate } from 'react-router-dom';
import { Header } from '@/components/Header';

export function CheckoutCompletePage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-light">
      <Header />

      <main className="max-w-xl mx-auto px-4 py-12 text-center">
        <div className="bg-white rounded-lg shadow-sm p-8 flex flex-col items-center gap-4">
          {/* Success checkmark */}
          <div className="w-20 h-20 rounded-full bg-secondary/10 flex items-center justify-center">
            <svg
              className="w-12 h-12 text-secondary"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>

          <h1 className="text-2xl font-bold text-gray-800">Thank you for your order!</h1>
          <p className="text-gray-500 text-sm">
            Your order has been dispatched, and will arrive just as fast as the pony can get
            there!
          </p>

          <button
            onClick={() => navigate('/inventory.html')}
            className="btn-primary mt-4"
          >
            Back Home
          </button>
        </div>
      </main>
    </div>
  );
}
