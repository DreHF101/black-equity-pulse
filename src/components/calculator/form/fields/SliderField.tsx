
import React from 'react';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';

interface SliderFieldProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
  step: number;
  unit: string;
  color: 'green' | 'blue' | 'purple' | 'orange';
  leftLabel: string;
  rightLabel: string;
}

const SliderField = ({ 
  label, 
  value, 
  onChange, 
  min, 
  max, 
  step, 
  unit, 
  color, 
  leftLabel, 
  rightLabel 
}: SliderFieldProps) => {
  const colorClasses = {
    green: 'text-green-600',
    blue: 'text-blue-600',
    purple: 'text-purple-600',
    orange: 'text-orange-600',
  };

  return (
    <div className="space-y-3">
      <Label className="text-sm font-medium text-gray-700">
        {label}: <span className={`font-bold ${colorClasses[color]}`}>{value}{unit}</span>
      </Label>
      <Slider
        value={[value]}
        onValueChange={(newValue) => onChange(newValue[0])}
        max={max}
        min={min}
        step={step}
        className="w-full"
      />
      <div className="flex justify-between text-xs text-gray-500">
        <span>{leftLabel}</span>
        <span className={colorClasses[color]}>Current: {value}{unit}</span>
        <span>{rightLabel}</span>
      </div>
    </div>
  );
};

export default SliderField;
