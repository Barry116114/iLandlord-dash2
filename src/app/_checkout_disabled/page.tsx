'use client';

import React, { useState } from 'react';
import { useSearchParams } from 'next/navigation';

export default function CheckoutPage() {
  const searchParams = useSearchParams();
  const plan = searchParams.get('plan') || 'Unknown';
  const price = getPlanPrice(plan);

  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      setTimeout(() => {
        window.location.href = '/dashboard';
      }, 1500);
    }, 1500);
  }

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gray-50 p-6">
      <div className="max-w-md w-full bg-white rounded shadow p-6">
        <h1 className="text-2xl font-bold text-green-700 mb-4 text-center">
          Simulated Checkout
        </h1>

        {!isSuccess ? (
          <>
            <p className="text-gray-700 text-center mb-6">
              You are about to purchase the <strong>{plan}</strong> plan.
            </p>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                placeholder="Cardholder Name"
                defaultValue="John Doe"
                className="w-full border border-gray-300 rounded p-2"
                required
              />
              <input
                type="text"
                placeholder="Card Number"
                defaultValue="4242 4242 4242 4242"
                className="w-full border border-gray-300 rounded p-2"
                required
              />
              <div className="flex space-x-2">
                <input
                  type="text"
                  placeholder="MM/YY"
                  defaultValue="12/25"
                  className="w-1/2 border border-gray-300 rounded p-2"
                  required
                />
                <input
                  type="text"
                  placeholder="CVC"
                  defaultValue="123"
                  className="w-1/2 border border-gray-300 rounded p-2"
                  required
                />
              </div>
              <input
                type="email"
                placeholder="Billing Email"
                defaultValue="john@example.com"
                className="w-full border border-gray-300 rounded p-2"
                required
              />

              <button
                type="submit"
                disabled={isProcessing}
                className={`w-full py-2 rounded text-white ${
                  isProcessing ? 'bg-gray-500' : 'bg-green-600 hover:bg-green-700'
                }`}
              >
                {isProcessing ? 'Processing...' : `Pay ${price}`}
              </button>
            </form>
          </>
        ) : (
          <div className="text-center space-y-4">
            <h2 className="text-green-700 text-xl font-bold">
              Payment Successful!
            </h2>
            <p className="text-gray-700">
              Redirecting you to the dashboard...
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

// Dummy price mapping for display
function getPlanPrice(plan) {
  switch (plan) {
    case 'Premium':
      return '€19/mo';
    case 'Pro':
      return '€49/mo';
    case 'Enterprise':
      return 'Custom';
    default:
      return '€0';
  }
}

