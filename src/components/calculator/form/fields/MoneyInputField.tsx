
import React from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface MoneyInputFieldProps {
  id: string;
  label: string;
  value: number;
  onChange: (value: number) => void;
  placeholder?: string;
  helpText?: string;
  step?: string;
}

const MoneyInputField = ({ 
  id, 
  label, 
  value, 
  onChange, 
  placeholder, 
  helpText,
  step = "1"
}: MoneyInputFieldProps) => {
  return (
    <div className="space-y-3">
      <Label htmlFor={id} className="text-sm font-medium text-gray-700">
        {label}
      </Label>
      <Input
        id={id}
        type="number"
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        min="0"
        step={step}
        className="border-gray-300 focus:border-green-500 focus:ring-green-200"
        placeholder={placeholder}
      />
      {helpText && (
        <p className="text-xs text-gray-500">
          {helpText}
        </p>
      )}
    </div>
  );
};

export default MoneyInputField;
