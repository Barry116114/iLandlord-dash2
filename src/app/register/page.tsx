'use client';

import type React from 'react';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function RegisterPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    name: '',
    businessName: '',
    email: '',
    password: '',
    confirmPassword: '',
    agree: false,
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (!form.name) newErrors.name = 'Full name is required';
    if (!form.businessName) newErrors.businessName = 'Business name is required';
    if (!form.email) newErrors.email = 'Email is required';
    if (!form.password) newErrors.password = 'Password is required';
    if (form.password !== form.confirmPassword) newErrors.confirmPassword = 'Passwords do not match';
    if (!form.agree) newErrors.agree = 'You must agree to the terms';
    return newErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
    } else {
      // Save pending registration data (for email verification)
      localStorage.setItem('pendingRegistration', JSON.stringify(form));

      // Save a simplified business profile for onboarding
      const profile = {
        name: form.businessName,
        email: form.email,
      };
      localStorage.setItem('businessProfile', JSON.stringify(profile));

      console.log(`Simulated email verification code for ${form.email}: 123456`);
      router.push('/verify-email');
    }
  };

  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-2">
      <div className="bg-gray-900 text-white flex flex-col justify-center items-start p-10">
        <h2 className="text-3xl font-bold mb-4">Manage your properties with ease</h2>
        <ul className="list-disc list-inside text-lg space-y-2">
          <li>Collect rents simply</li>
          <li>Sign leases simply</li>
          <li>Automate maintenance requests</li>
          <li>Automate tenant relationships</li>
        </ul>
      </div>

      <div className="flex flex-col justify-center items-center p-8 bg-white">
        <form onSubmit={handleSubmit} className="w-full max-w-md space-y-4">
          <h2 className="text-2xl font-bold">Create your iLandlord Business Account</h2>
          <p className="text-gray-600">Sign up to manage your rental properties</p>

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
            className="w-full p-2 border rounded"
          />
          {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}

          <input
            type="text"
            name="businessName"
            placeholder="Business Name"
            value={form.businessName}
            onChange={handleChange}
            className="w-full p-2 border rounded"
          />
          {errors.businessName && <p className="text-red-500 text-sm">{errors.businessName}</p>}

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            className="w-full p-2 border rounded"
          />
          {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            className="w-full p-2 border rounded"
          />
          {errors.password && <p className="text-red-500 text-sm">{errors.password}</p>}

          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={form.confirmPassword}
            onChange={handleChange}
            className="w-full p-2 border rounded"
          />
          {errors.confirmPassword && <p className="text-red-500 text-sm">{errors.confirmPassword}</p>}

          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              name="agree"
              checked={form.agree}
              onChange={handleChange}
            />
            <span>I agree to the Terms and Privacy Policy</span>
          </label>
          {errors.agree && <p className="text-red-500 text-sm">{errors.agree}</p>}

          <button type="submit" className="w-full bg-black text-white p-2 rounded">
            Create Account
          </button>

          <p className="text-sm text-center text-gray-600">
            Already have an account?{' '}
            <a href="/login" className="text-blue-500">Sign in</a>
          </p>
        </form>
      </div>
    </div>
  );
}
