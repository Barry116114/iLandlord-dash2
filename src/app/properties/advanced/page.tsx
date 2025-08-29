'use client';
import { useState, useEffect } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Progress } from '@/components/ui/progress';

export default function AdvancedPropertySetupPage() {
  const [isClient, setIsClient] = useState(false);
  const [form, setForm] = useState({
    owner: '',
    address: '',
    propertyType: '',
    bedrooms: '',
    bathrooms: '',
    floors: '',
    area: '',
    alarmCode: '',
    accessCode: '',
    keyCode: '',
    carSpace: '',
    ber: '',
    lptPropertyId: '',
    lptPin: '',
    yearBuilt: '',
    binLocation: '',
    mprn: '',
    gprn: '',
    wprn: '',
    facilities: {
      lift: false,
      dishwasher: false,
      balcony: false,
      pets: false,
    },
    omcName: '',
    blockMgmtCompany: '',
    annualServiceCharge: '',
    purchaseDate: '',
    purchasePrice: '',
    solicitor: '',
    lender: '',
    proofOfOwnership: null,
    otherDocs: [],
    rentalReq: {
      escapeMap: false,
      fireBlanket: false,
      extinguisher: false,
      detectors: false,
      windowRestrictors: false,
    },
    photoFiles: [],
    notes: '',
  });

  // Client-side only mounting
  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!isClient) return;

    try {
      const cached = localStorage.getItem('quickAddData');
      if (cached) {
        const data = JSON.parse(cached);
        setForm(prev => ({
          ...prev,
          owner: data.owner || '',
          address: data.address || '',
          propertyType: data.propertyType || '',
          bedrooms: data.bedrooms || '',
          bathrooms: data.bathrooms || '',
          floors: data.floors || '',
          area: data.area || ''
        }));
      }
    } catch (error) {
      console.error('Error loading quick add data:', error);
    }
  }, [isClient]);

  const handleChange = (field: string, value: string) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const handleNestedChange = (section: string, field: string, value: any) => {
    setForm(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value,
      },
    }));
  };

  const handleSubmit = () => {
    if (!isClient) return;

    try {
      // Save to localStorage or handle form submission
      localStorage.setItem('advancedPropertyData', JSON.stringify(form));
      console.log('Saved:', form);
    } catch (error) {
      console.error('Error saving property data:', error);
    }
  };

  const filled = Object.values(form).filter(v => typeof v === 'string' && v).length;
  const total = 29;
  const progress = Math.round((filled / total) * 100);

  // Don't render until client-side hydration is complete
  if (!isClient) {
    return (
      <div className="max-w-4xl mx-auto py-10">
        <h1 className="text-2xl font-bold">Loading...</h1>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-10 space-y-6">
      <h1 className="text-2xl font-bold">
        Manage Property
        <span className="block text-base text-muted-foreground font-normal mt-1">
          {form.address || 'New Property Setup'}
        </span>
      </h1>

      <div>
        <Label className="text-sm font-medium">Progress: {progress}%</Label>
        <Progress value={progress} className="mt-1 mb-4" />
      </div>

      {/* Quick Add Summary */}
      <Card>
        <CardHeader><CardTitle>Quick Add Summary</CardTitle></CardHeader>
        <CardContent className="grid grid-cols-2 gap-4">
          <InputField label="Owner" value={form.owner} onChange={val => handleChange('owner', val)} />
          <InputField label="Address" value={form.address} onChange={val => handleChange('address', val)} />
          <InputField label="Property Type" value={form.propertyType} onChange={val => handleChange('propertyType', val)} />
          <InputField label="Bedrooms" value={form.bedrooms} onChange={val => handleChange('bedrooms', val)} />
          <InputField label="Bathrooms" value={form.bathrooms} onChange={val => handleChange('bathrooms', val)} />
          <InputField label="Floor(s)" value={form.floors} onChange={val => handleChange('floors', val)} />
          <InputField label="Area (sqm)" value={form.area} onChange={val => handleChange('area', val)} />
        </CardContent>
      </Card>

      {/* Access */}
      <Card>
        <CardHeader><CardTitle>Access</CardTitle></CardHeader>
        <CardContent className="grid gap-4">
          <InputField label="Alarm Codes" value={form.alarmCode} onChange={val => handleChange('alarmCode', val)} />
          <InputField label="Access Codes" value={form.accessCode} onChange={val => handleChange('accessCode', val)} />
          <InputField label="Key Codes" value={form.keyCode} onChange={val => handleChange('keyCode', val)} />
        </CardContent>
      </Card>

      {/* Property Details */}
      <Card>
        <CardHeader><CardTitle>Property Details</CardTitle></CardHeader>
        <CardContent className="grid gap-4">
          <InputField label="Car Space" value={form.carSpace} onChange={val => handleChange('carSpace', val)} />
          <InputField label="BER" value={form.ber} onChange={val => handleChange('ber', val)} />
          <InputField label="LPT Property ID" value={form.lptPropertyId} onChange={val => handleChange('lptPropertyId', val)} />
          <InputField label="LPT PIN" value={form.lptPin} onChange={val => handleChange('lptPin', val)} />
          <InputField label="Year Built" value={form.yearBuilt} onChange={val => handleChange('yearBuilt', val)} />
          <InputField label="Bin Location" value={form.binLocation} onChange={val => handleChange('binLocation', val)} />
        </CardContent>
      </Card>

      {/* Utilities */}
      <Card>
        <CardHeader><CardTitle>Utilities</CardTitle></CardHeader>
        <CardContent className="grid gap-4">
          <InputField label="MPRN (Electricity)" value={form.mprn} onChange={val => handleChange('mprn', val)} />
          <InputField label="GPRN (Gas)" value={form.gprn} onChange={val => handleChange('gprn', val)} />
          <InputField label="WPRN (Water)" value={form.wprn} onChange={val => handleChange('wprn', val)} />
        </CardContent>
      </Card>

      {/* Facilities */}
      <Card>
        <CardHeader><CardTitle>Facilities</CardTitle></CardHeader>
        <CardContent className="grid gap-4">
          <CheckboxField label="Lift" checked={form.facilities.lift} onChange={val => handleNestedChange('facilities', 'lift', val)} />
          <CheckboxField label="Dishwasher" checked={form.facilities.dishwasher} onChange={val => handleNestedChange('facilities', 'dishwasher', val)} />
          <CheckboxField label="Balcony / Garden" checked={form.facilities.balcony} onChange={val => handleNestedChange('facilities', 'balcony', val)} />
          <CheckboxField label="Pets Allowed" checked={form.facilities.pets} onChange={val => handleNestedChange('facilities', 'pets', val)} />
        </CardContent>
      </Card>

      {/* OMC */}
      <Card>
        <CardHeader><CardTitle>OMC</CardTitle></CardHeader>
        <CardContent className="grid gap-4">
          <InputField label="OMC Name & Contact" value={form.omcName} onChange={val => handleChange('omcName', val)} />
          <InputField label="Block Management Company" value={form.blockMgmtCompany} onChange={val => handleChange('blockMgmtCompany', val)} />
          <InputField label="Annual Service Charge" value={form.annualServiceCharge} onChange={val => handleChange('annualServiceCharge', val)} />
        </CardContent>
      </Card>

      {/* Purchase */}
      <Card>
        <CardHeader><CardTitle>Purchase</CardTitle></CardHeader>
        <CardContent className="grid gap-4">
          <InputField label="Purchase Date" value={form.purchaseDate} onChange={val => handleChange('purchaseDate', val)} />
          <InputField label="Purchase Price" value={form.purchasePrice} onChange={val => handleChange('purchasePrice', val)} />
          <InputField label="Purchasing Solicitor" value={form.solicitor} onChange={val => handleChange('solicitor', val)} />
          <InputField label="Lender" value={form.lender} onChange={val => handleChange('lender', val)} />
        </CardContent>
      </Card>

      {/* Rental Requirements */}
      <Card>
        <CardHeader><CardTitle>Rental Requirements</CardTitle></CardHeader>
        <CardContent className="grid gap-4">
          <CheckboxField label="Escape Map" checked={form.rentalReq.escapeMap} onChange={val => handleNestedChange('rentalReq', 'escapeMap', val)} />
          <CheckboxField label="Fire Blanket" checked={form.rentalReq.fireBlanket} onChange={val => handleNestedChange('rentalReq', 'fireBlanket', val)} />
          <CheckboxField label="Extinguisher" checked={form.rentalReq.extinguisher} onChange={val => handleNestedChange('rentalReq', 'extinguisher', val)} />
          <CheckboxField label="Detectors" checked={form.rentalReq.detectors} onChange={val => handleNestedChange('rentalReq', 'detectors', val)} />
          <CheckboxField label="Window Restrictors" checked={form.rentalReq.windowRestrictors} onChange={val => handleNestedChange('rentalReq', 'windowRestrictors', val)} />
        </CardContent>
      </Card>

      {/* Notes */}
      <Card>
        <CardHeader><CardTitle>Notes</CardTitle></CardHeader>
        <CardContent className="grid gap-4">
          <Label>Additional Notes</Label>
          <Textarea value={form.notes} onChange={e => handleChange('notes', e.target.value)} />
        </CardContent>
      </Card>

      <div className="flex justify-end pt-4">
        <Button onClick={handleSubmit}>Save Property</Button>
      </div>
    </div>
  );
}

interface InputFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
}

function InputField({ label, value, onChange }: InputFieldProps) {
  return (
    <div>
      <Label>{label}</Label>
      <Input value={value} onChange={e => onChange(e.target.value)} />
    </div>
  );
}

interface CheckboxFieldProps {
  label: string;
  checked: boolean;
  onChange: (value: boolean) => void;
}

function CheckboxField({ label, checked, onChange }: CheckboxFieldProps) {
  return (
    <div className="flex items-center gap-2">
      <Switch checked={checked} onCheckedChange={onChange} />
      <Label>{label}</Label>
    </div>
  );
}
