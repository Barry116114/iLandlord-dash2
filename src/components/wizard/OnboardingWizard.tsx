'use client';

import React, { useState, useEffect } from 'react';
import Step1AddProperty from './steps/Step1AddProperty';
import Step2AddLease from './steps/Step2AddLease';
import Step3AddTenant from './steps/Step3AddTenant';
import Step4AddOwner from './steps/Step4AddOwner';

export default function OnboardingWizard() {
  const [currentStep, setCurrentStep] = useState(0);
  const [steps, setSteps] = useState<{ title: string; component: JSX.Element }[]>([]);

  useEffect(() => {
    const isOwner =
      typeof window !== 'undefined' &&
      localStorage.getItem('isOwner') === 'true';

    const baseSteps = [
      { title: 'Add Owner', component: <Step4AddOwner /> },
      { title: 'Add Property', component: <Step1AddProperty /> },
      { title: 'Add Lease', component: <Step2AddLease /> },
      { title: 'Add Tenant', component: <Step3AddTenant /> },
    ];

    const fullSteps = [
      ...baseSteps,
      {
        title: 'Finish',
        component: (
          <div className="p-6 text-center space-y-4">
            <h2 className="text-2xl font-bold text-green-700">
              Welcome to iLandlord! 🎉
            </h2>
            <p className="text-gray-700">
              Your account has been set up and you’re ready to start managing your properties with ease.
            </p>
            <ul className="text-gray-700 list-disc list-inside space-y-2">
              <li>Track rent payments and expenses</li>
              <li>Manage tenant relationships</li>
              <li>Handle maintenance requests</li>
              <li>Generate financial reports and insights</li>
            </ul>
            <p className="text-gray-700">
              Explore your dashboard to begin streamlining your property management today!
            </p>
          </div>
        ),
      },
    ];

    setSteps(fullSteps);
  }, []);

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  // ✅ UPDATED HERE:
  const handleSkip = () => {
    window.location.href = '/pricing';
  };

  if (steps.length === 0) return null;

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col justify-center items-center p-6">
      <div className="w-full max-w-3xl bg-white shadow rounded p-6 space-y-6">
        <h1 className="text-2xl font-bold text-center">
          Step {currentStep + 1} of {steps.length}: {steps[currentStep].title}
        </h1>
        <div>{steps[currentStep].component}</div>
        <div className="flex justify-between mt-6">
          <button onClick={handleSkip} className="text-gray-500 underline">
            Skip
          </button>
          <div className="space-x-4">
            {currentStep > 0 && (
              <button
                onClick={handleBack}
                className="bg-gray-300 px-4 py-2 rounded"
              >
                Back
              </button>
            )}
            {currentStep < steps.length - 1 ? (
              <button
                onClick={handleNext}
                className="bg-black text-white px-4 py-2 rounded"
              >
                Next
              </button>
            ) : (
              <button
                onClick={handleSkip}
                className="bg-green-600 text-white px-4 py-2 rounded"
              >
                Finish
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
