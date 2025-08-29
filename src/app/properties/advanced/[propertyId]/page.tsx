'use client';

import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Switch } from '@/components/ui/switch';

interface Property {
  id: string;
  owner: string;
  address: string;
  type?: string;
  bedrooms?: number;
  bathrooms?: number;
  floors?: number;
  area?: number;
  progress?: number;
  notes?: string;
  alarmCode?: string;
  accessCode?: string;
  keyCode?: string;
  carSpace?: string;
  ber?: string;
  lptPropertyId?: string;
  lptPin?: string;
  yearBuilt?: string;
  binLocation?: string;
  mprn?: string;
  gprn?: string;
  wprn?: string;
  facilities?: {
    lift?: boolean;
    dishwasher?: boolean;
    balcony?: boolean;
    pets?: boolean;
  };
  omcName?: string;
  blockMgmtCompany?: string;
  annualServiceCharge?: string;
  purchaseDate?: string;
  purchasePrice?: string;
  solicitor?: string;
  lender?: string;
  escapeMap?: boolean;
  fireBlanket?: boolean;
  extinguisher?: boolean;
  detectors?: boolean;
  windowRestrictors?: boolean;
}

export default function ManagePropertyPage() {
  const { propertyId } = useParams();
  const router = useRouter();
  const [property, setProperty] = useState<Property | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem('properties');
    if (stored && propertyId) {
      const all: Property[] = JSON.parse(stored);
      const found = all.find((p) => p.id === propertyId);
      if (found) setProperty(found);
    }
  }, [propertyId]);

  const handleChange = (field: keyof Property, value: any) => {
    setProperty(prev => prev ? { ...prev, [field]: value } : prev);
  };

  const handleFacilityChange = (field: keyof Property['facilities']) => (val: boolean) => {
    setProperty(prev => {
      if (!prev) return prev;
      return {
        ...prev,
        facilities: {
          ...prev.facilities,
          [field]: val
        }
      };
    });
  };

  const handleSave = () => {
    if (!property) return;
    const stored = localStorage.getItem('properties');
    if (!stored) return;
    const all: Property[] = JSON.parse(stored);
    const updated = all.map(p => p.id === property.id ? { ...property, progress: calculateProgress(property) } : p);
    localStorage.setItem('properties', JSON.stringify(updated));
    router.push('/properties');
  };

  const calculateProgress = (p: Property): number => {
    const fields = [
      p.owner, p.address, p.type, p.bedrooms, p.bathrooms, p.floors, p.area,
      p.alarmCode, p.accessCode, p.keyCode, p.carSpace, p.ber,
      p.lptPropertyId, p.lptPin, p.yearBuilt, p.binLocation,
      p.mprn, p.gprn, p.wprn, p.omcName, p.blockMgmtCompany, p.annualServiceCharge,
      p.purchaseDate, p.purchasePrice, p.solicitor, p.lender, p.notes
    ];
    const booleans = [
      p.facilities?.lift, p.facilities?.dishwasher, p.facilities?.balcony, p.facilities?.pets,
      p.escapeMap, p.fireBlanket, p.extinguisher, p.detectors, p.windowRestrictors
    ];
    const filled = fields.filter(Boolean).length + booleans.filter(Boolean).length;
    const total = fields.length + booleans.length;
    return Math.round((filled / total) * 100);
  };

  if (!property) {
    return (
      <div className="p-8">
        <h2 className="text-lg font-semibold">Property Not Found</h2>
        <p className="text-muted-foreground mt-2">Couldn’t find the property.</p>
        <Button onClick={() => router.push('/properties')} className="mt-4">Back to Properties</Button>
      </div>
    );
  }

  const progress = calculateProgress(property);

  return (
    <div className="max-w-5xl mx-auto py-10 space-y-8">
      <h1 className="text-2xl font-bold">Manage Property</h1>
      <div>
        <Label className="text-sm font-medium">Progress: {progress}%</Label>
        <Progress value={progress} className="mt-1 mb-4" />
      </div>

      {/* Quick Add */}
      <Card>
        <CardHeader><CardTitle>Quick Add</CardTitle></CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <InputWithLabel label="Owner" value={property.owner} onChange={val => handleChange('owner', val)} />
          <InputWithLabel label="Address" value={property.address} onChange={val => handleChange('address', val)} />
          <InputWithLabel label="Type" value={property.type || ''} onChange={val => handleChange('type', val)} />
          <InputWithLabel label="Bedrooms" value={property.bedrooms?.toString() || ''} onChange={val => handleChange('bedrooms', Number.parseInt(val))} />
          <InputWithLabel label="Bathrooms" value={property.bathrooms?.toString() || ''} onChange={val => handleChange('bathrooms', Number.parseInt(val))} />
          <InputWithLabel label="Floors" value={property.floors?.toString() || ''} onChange={val => handleChange('floors', Number.parseInt(val))} />
          <InputWithLabel label="Area (sqm)" value={property.area?.toString() || ''} onChange={val => handleChange('area', Number.parseInt(val))} />
        </CardContent>
      </Card>

      {/* Advanced Fields */}
      <Card>
        <CardHeader><CardTitle>Advanced Fields</CardTitle></CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          {[
            ['alarmCode', 'Alarm Code'],
            ['accessCode', 'Access Code'],
            ['keyCode', 'Key Code'],
            ['carSpace', 'Car Space'],
            ['ber', 'BER'],
            ['lptPropertyId', 'LPT Property ID'],
            ['lptPin', 'LPT PIN'],
            ['yearBuilt', 'Year Built'],
            ['binLocation', 'Bin Location'],
            ['mprn', 'MPRN'],
            ['gprn', 'GPRN'],
            ['wprn', 'WPRN'],
            ['omcName', 'OMC Name & Contact'],
            ['blockMgmtCompany', 'Block Management Company'],
            ['annualServiceCharge', 'Annual Service Charge'],
            ['purchaseDate', 'Purchase Date'],
            ['purchasePrice', 'Purchase Price'],
            ['solicitor', 'Purchasing Solicitor'],
            ['lender', 'Lender'],
          ].map(([key, label]) => (
            <InputWithLabel
              key={key}
              label={label}
              value={property[key as keyof Property]?.toString() || ''}
              onChange={val => handleChange(key as keyof Property, val)}
            />
          ))}
        </CardContent>
      </Card>

      {/* Facilities */}
      <Card>
        <CardHeader><CardTitle>Facilities</CardTitle></CardHeader>
        <CardContent className="grid grid-cols-2 gap-4 max-w-md">
          {['lift', 'dishwasher', 'balcony', 'pets'].map(key => (
            <div className="flex items-center gap-2" key={key}>
              <Switch checked={property.facilities?.[key as keyof Property['facilities']]} onCheckedChange={handleFacilityChange(key as any)} />
              <Label>{key.charAt(0).toUpperCase() + key.slice(1)}</Label>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Rental Requirements */}
      <Card>
        <CardHeader><CardTitle>Rental Requirements</CardTitle></CardHeader>
        <CardContent className="grid grid-cols-2 gap-4 max-w-md">
          {['escapeMap', 'fireBlanket', 'extinguisher', 'detectors', 'windowRestrictors'].map(key => (
            <div className="flex items-center gap-2" key={key}>
              <Switch checked={property[key as keyof Property]} onCheckedChange={val => handleChange(key as keyof Property, val)} />
              <Label>{key.replace(/([A-Z])/g, ' $1')}</Label>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Notes */}
      <Card>
        <CardHeader><CardTitle>Notes</CardTitle></CardHeader>
        <CardContent>
          <Textarea value={property.notes || ''} onChange={e => handleChange('notes', e.target.value)} />
        </CardContent>
      </Card>

      {/* Buttons */}
      <div className="flex justify-between pt-4">
        <Button variant="outline" onClick={() => router.push('/properties')}>Cancel</Button>
        <Button onClick={handleSave}>Save Changes</Button>
      </div>
    </div>
  );
}

function InputWithLabel({ label, value, onChange }: { label: string; value: string; onChange: (val: string) => void }) {
  return (
    <div>
      <Label>{label}</Label>
      <Input value={value} onChange={e => onChange(e.target.value)} />
    </div>
  );
}
