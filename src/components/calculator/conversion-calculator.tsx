"use client"

import { useState, useEffect } from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { conversionOptions, convertUnits, convertTemperature, ConversionCategory } from "@/lib/conversions";

type Unit = {
  label: string;
  value: string;
};

const UnitConverter = ({ category }: { category: ConversionCategory }) => {
  const options = conversionOptions[category];
  const [fromUnit, setFromUnit] = useState(options[0].value);
  const [toUnit, setToUnit] = useState(options[1].value);
  const [fromValue, setFromValue] = useState("1");
  const [toValue, setToValue] = useState("");

  useEffect(() => {
    const result = convertUnits(parseFloat(fromValue) || 0, fromUnit, toUnit, category);
    setToValue(result.toString());
  }, [fromValue, fromUnit, toUnit, category]);
  
  const handleFromValueChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFromValue(e.target.value);
  };
  
  const handleToValueChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setToValue(val);
    const result = convertUnits(parseFloat(val) || 0, toUnit, fromUnit, category);
    setFromValue(result.toString());
  };


  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor={`from-unit-${category}`}>From</Label>
          <Select value={fromUnit} onValueChange={setFromUnit}>
            <SelectTrigger id={`from-unit-${category}`}>
              <SelectValue placeholder="Select unit" />
            </SelectTrigger>
            <SelectContent>
              {options.map((unit: Unit) => (
                <SelectItem key={unit.value} value={unit.value}>{unit.label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Input value={fromValue} onChange={handleFromValueChange} type="number" />
        </div>
        <div className="space-y-2">
          <Label htmlFor={`to-unit-${category}`}>To</Label>
          <Select value={toUnit} onValueChange={setToUnit}>
            <SelectTrigger id={`to-unit-${category}`}>
              <SelectValue placeholder="Select unit" />
            </SelectTrigger>
            <SelectContent>
              {options.map((unit: Unit) => (
                <SelectItem key={unit.value} value={unit.value}>{unit.label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Input value={toValue} onChange={handleToValueChange} type="number" />
        </div>
      </div>
    </div>
  );
};

const TemperatureConverter = () => {
    const [values, setValues] = useState({ celsius: '0', fahrenheit: '32', kelvin: '273.15' });

    const handleTempChange = (value: string, fromUnit: 'celsius' | 'fahrenheit' | 'kelvin') => {
        const numValue = parseFloat(value) || 0;
        if (isNaN(numValue) && value !== "" && value !== "-") {
            return;
        }

        const newValues = convertTemperature(numValue, fromUnit);
        setValues({
            celsius: value === "" && fromUnit !== 'celsius' ? values.celsius : newValues.celsius.toString(),
            fahrenheit: value === "" && fromUnit !== 'fahrenheit' ? values.fahrenheit : newValues.fahrenheit.toString(),
            kelvin: value === "" && fromUnit !== 'kelvin' ? values.kelvin : newValues.kelvin.toString(),
            [fromUnit]: value,
        });
    };

    return (
        <div className="space-y-4">
            <div className="space-y-2">
                <Label>Celsius (°C)</Label>
                <Input value={values.celsius} onChange={(e) => handleTempChange(e.target.value, 'celsius')} type="number"/>
            </div>
            <div className="space-y-2">
                <Label>Fahrenheit (°F)</Label>
                <Input value={values.fahrenheit} onChange={(e) => handleTempChange(e.target.value, 'fahrenheit')} type="number"/>
            </div>
            <div className="space-y-2">
                <Label>Kelvin (K)</Label>
                <Input value={values.kelvin} onChange={(e) => handleTempChange(e.target.value, 'kelvin')} type="number"/>
            </div>
        </div>
    );
};

export default function ConversionCalculator() {
  const [conversionType, setConversionType] = useState<ConversionCategory>("Length");

  const renderConverter = () => {
    if (conversionType === "Temperature") {
      return <TemperatureConverter />;
    }
    return <UnitConverter category={conversionType} />;
  }

  return (
    <div className="space-y-4">
      <Select value={conversionType} onValueChange={(val) => setConversionType(val as ConversionCategory)}>
        <SelectTrigger>
          <SelectValue placeholder="Select conversion type" />
        </SelectTrigger>
        <SelectContent>
          {Object.keys(conversionOptions).map(cat => (
             <SelectItem key={cat} value={cat}>{cat}</SelectItem>
          ))}
        </SelectContent>
      </Select>
      <div className="p-4 border rounded-lg bg-muted/50 min-h-[200px]">
        {renderConverter()}
      </div>
    </div>
  );
}
