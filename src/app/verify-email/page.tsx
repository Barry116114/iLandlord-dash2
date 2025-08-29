'use client';

import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';

export default function VerifyEmailPage() {
  const router = useRouter();
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [email, setEmail] = useState('');

  useEffect(() => {
    const data = localStorage.getItem('pendingRegistration');
    if (data) {
      const parsed = JSON.parse(data);
      setEmail(parsed.email);
    }
  }, []);

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (code === '123456') {
      const user = localStorage.getItem('pendingRegistration');
      if (user) {
        const parsed = JSON.parse(user);
        parsed.verified = true;
        localStorage.setItem('user', JSON.stringify(parsed));
        localStorage.removeItem('pendingRegistration');
        router.push('/onboarding');
      }
    } else {
      setError('Incorrect code. Please try again.');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <form onSubmit={handleVerify} className="bg-white p-8 shadow-md rounded max-w-md w-full">
        <h2 className="text-xl font-semibold mb-4">Verify your email</h2>
        <p className="text-sm mb-4 text-gray-600">
          A verification code has been sent to <strong>{email}</strong>. Enter it below to complete your registration.
        </p>
        <input
          type="text"
          placeholder="Enter code (e.g. 123456)"
          className="w-full border rounded p-2 mb-3"
          value={code}
          onChange={(e) => setCode(e.target.value)}
        />
        {error && <p className="text-red-500 text-sm mb-3">{error}</p>}
        <button type="submit" className="w-full bg-black text-white py-2 rounded">Verify Email</button>
      </form>
    </div>
  );
}
