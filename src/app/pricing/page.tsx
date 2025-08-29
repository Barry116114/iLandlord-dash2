'use client';

import React from 'react';
import Link from 'next/link';

export default function PricingPage() {
  return (
    <div className="max-w-5xl mx-auto py-12 px-4">
      <h1 className="text-3xl font-bold text-center mb-4">
        Choose the plan that fits your portfolio
      </h1>
      <p className="text-center text-gray-600 mb-12">
        Start free. Upgrade any time as your property business grows.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Free Plan */}
        <PricingCard
          title="Free"
          price="€0"
          description="Perfect for small landlords starting out."
          features={[
            "Up to 3 Properties",
            "Basic Owner/Tenant tracking",
            "View lease details",
            "Local storage only",
          ]}
          buttonLabel="Start Free"
        />

        {/* Premium Plan */}
        <PricingCard
          title="Premium"
          price="€19/mo"
          description="For growing landlords who need advanced tools."
          features={[
            "Unlimited Properties",
            "Advanced owner/tenant views",
            "Reminders & tasks",
            "Data exports",
          ]}
          highlight
          buttonLabel="Upgrade Now"
        />

        {/* Pro Plan */}
        <PricingCard
          title="Pro"
          price="€49/mo"
          description="Best for property managers handling multiple owners."
          features={[
            "All Premium features",
            "Document vault",
            "Owner/Tenant portals",
            "Priority support",
          ]}
          buttonLabel="Upgrade Now"
        />

        {/* Enterprise Plan */}
        <PricingCard
          title="Enterprise"
          price="Custom"
          description="Tailored solutions for large-scale management."
          features={[
            "Custom integrations",
            "Dedicated onboarding",
            "Unlimited users",
            "Enterprise support",
          ]}
          buttonLabel="Contact Us"
        />
      </div>
    </div>
  );
}

function PricingCard({
  title,
  price,
  description,
  features,
  buttonLabel,
  highlight,
}) {
  const isFree = buttonLabel === "Start Free";
  const isEnterprise = title === "Enterprise";

  // Generate checkout URL for paid plans
  const checkoutUrl = `/checkout?plan=${encodeURIComponent(title)}`;

  return (
    <div
      className={`border rounded-lg p-6 flex flex-col justify-between
        ${highlight ? 'border-blue-600 shadow-lg' : 'border-gray-300'}`}
    >
      <div>
        <h3 className="text-xl font-bold mb-2">
          {title}
        </h3>
        <p className="text-2xl font-semibold mb-4">
          {price}
        </p>
        <p className="text-gray-600 mb-4">{description}</p>
        <ul className="text-gray-700 mb-6 space-y-2">
          {features.map((f, i) => (
            <li key={i} className="flex items-center">
              ✓ <span className="ml-2">{f}</span>
            </li>
          ))}
        </ul>
      </div>

      {isFree ? (
        <Link href="/dashboard">
          <button
            className="w-full py-2 rounded text-white bg-gray-800 hover:bg-opacity-80"
          >
            {buttonLabel}
          </button>
        </Link>
      ) : isEnterprise ? (
        <Link href="/contact">
          <button
            className="w-full py-2 rounded text-white bg-gray-800 hover:bg-opacity-80"
          >
            {buttonLabel}
          </button>
        </Link>
      ) : (
        <Link href={checkoutUrl}>
          <button
            className={`w-full py-2 rounded text-white 
              ${highlight ? 'bg-blue-600' : 'bg-gray-800'} 
              hover:bg-opacity-80`}
          >
            {buttonLabel}
          </button>
        </Link>
      )}
    </div>
  );
}
