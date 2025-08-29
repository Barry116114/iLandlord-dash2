'use client';
import React, { useState, useEffect } from 'react';

export default function Step0AreYouOwner() {
  const [selected, setSelected] = useState<string | null>(null);

  useEffect(() => {
    if (selected !== null) {
      localStorage.setItem('isOwner', selected === 'yes' ? 'true' : 'false');
    }
  }, [selected]);

  return (
    <div className="w-full max-w-xl mx-auto bg-white shadow-md rounded p-6 space-y-4 text-center">
      <h2 className="text-xl font-semibold">Are you the property owner?</h2>
      <p className="text-gray-600">This helps us tailor the setup process to your role.</p>
      <div className="flex justify-center space-x-4 mt-4">
        <button
          className={`px-6 py-2 rounded border ${selected === 'yes' ? 'bg-black text-white' : 'bg-gray-100'}`}
          onClick={() => setSelected('yes')}
        >
          Yes
        </button>
        <button
          className={`px-6 py-2 rounded border ${selected === 'no' ? 'bg-black text-white' : 'bg-gray-100'}`}
          onClick={() => setSelected('no')}
        >
          No
        </button>
      </div>
      {selected && <p className="text-sm text-gray-500 mt-4">Selection saved: {selected === 'yes' ? 'You are the owner' : 'You are not the owner'}</p>}
    </div>
  );
}
