'use client';

import React, { useState } from 'react';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      window.location.href = '/dashboard';
    }, 1500);
  }

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gray-50 p-6">
      <div className="max-w-md w-full bg-white rounded shadow p-6">
        <h1 className="text-2xl font-bold text-center mb-4 text-green-700">
          Contact Us
        </h1>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full border border-gray-300 rounded p-2"
              required
            />
            <input
              type="text"
              placeholder="Company Name"
              className="w-full border border-gray-300 rounded p-2"
            />
            <input
              type="email"
              placeholder="Email"
              className="w-full border border-gray-300 rounded p-2"
              required
            />
            <input
              type="tel"
              placeholder="Phone (optional)"
              className="w-full border border-gray-300 rounded p-2"
            />
            <textarea
              placeholder="How can we help you?"
              className="w-full border border-gray-300 rounded p-2"
              rows={4}
              required
            />
            <button
              type="submit"
              className="w-full py-2 rounded text-white bg-green-600 hover:bg-green-700"
            >
              Submit
            </button>
          </form>
        ) : (
          <div className="text-center space-y-4">
            <h2 className="text-green-700 text-xl font-bold">
              Thank you!
            </h2>
            <p className="text-gray-700">
              We’ll reach out to you shortly. Redirecting to dashboard...
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
