
import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";

export interface FilterOption {
  value: string;
  label: string;
}

interface InvestmentFiltersProps {
  searchLabel?: string;
  searchPlaceholder?: string;
  onSearchChange: (value: string) => void;
  
  categoryLabel?: string;
  categoryOptions: FilterOption[];
  onCategoryChange: (value: string) => void;
  
  hasSlider?: boolean;
  sliderLabel?: string;
  sliderMin?: number;
  sliderMax?: number;
  sliderStep?: number;
  sliderDefaultValue?: number;
  onSliderChange?: (value: number) => void;
  
  additionalFilters?: React.ReactNode;
  className?: string;
}

const InvestmentFilters = ({
  searchLabel = "Search",
  searchPlaceholder = "Search...",
  onSearchChange,
  
  categoryLabel = "Category",
  categoryOptions,
  onCategoryChange,
  
  hasSlider = false,
  sliderLabel = "Amount",
  sliderMin = 0,
  sliderMax = 1000,
  sliderStep = 10,
  sliderDefaultValue = 500,
  onSliderChange,
  
  additionalFilters,
  className
}: InvestmentFiltersProps) => {
  const [sliderValue, setSliderValue] = useState(sliderDefaultValue);
  
  const handleSliderChange = (value: number[]) => {
    const newValue = value[0];
    setSliderValue(newValue);
    if (onSliderChange) onSliderChange(newValue);
  };
  
  return (
    <Card className={`p-6 mb-6 ${className}`}>
      <CardContent className="p-0">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="text-sm font-medium mb-1 block">{searchLabel}</label>
            <Input
              type="text"
              placeholder={searchPlaceholder}
              onChange={(e) => onSearchChange(e.target.value)}
            />
          </div>
          
          <div>
            <label className="text-sm font-medium mb-1 block">{categoryLabel}</label>
            <Select defaultValue={categoryOptions[0]?.value} onValueChange={onCategoryChange}>
              <SelectTrigger>
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  {categoryOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>
          
          {hasSlider && (
            <div>
              <div className="flex justify-between mb-1">
                <label className="text-sm font-medium">{sliderLabel}</label>
                <span className="text-sm">${sliderValue}</span>
              </div>
              <Slider
                defaultValue={[sliderDefaultValue]}
                max={sliderMax}
                min={sliderMin}
                step={sliderStep}
                value={[sliderValue]}
                onValueChange={handleSliderChange}
              />
              <div className="flex justify-between mt-1 text-xs text-gray-500">
                <span>${sliderMin}</span>
                <span>${sliderMax}</span>
              </div>
            </div>
          )}
          
          {additionalFilters}
        </div>
      </CardContent>
    </Card>
  );
};

export default InvestmentFilters;
