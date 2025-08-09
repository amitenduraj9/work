export type ConversionCategory = "Length" | "Mass" | "Volume" | "Temperature";

const conversionFactors: Record<Exclude<ConversionCategory, "Temperature">, Record<string, number>> = {
  Length: {
    meters: 1,
    kilometers: 1000,
    miles: 1609.34,
    feet: 0.3048,
    inches: 0.0254,
    centimeters: 0.01,
  },
  Mass: {
    grams: 1,
    kilograms: 1000,
    pounds: 453.592,
    ounces: 28.3495,
  },
  Volume: {
    liters: 1,
    milliliters: 0.001,
    gallons: 3.78541,
    pints: 0.473176,
  },
};

export const conversionOptions = {
  Length: [
    { label: "Meters", value: "meters" },
    { label: "Kilometers", value: "kilometers" },
    { label: "Miles", value: "miles" },
    { label: "Feet", value: "feet" },
    { label: "Inches", value: "inches" },
    { label: "Centimeters", value: "centimeters" },
  ],
  Mass: [
    { label: "Grams", value: "grams" },
    { label: "Kilograms", value: "kilograms" },
    { label: "Pounds", value: "pounds" },
    { label: "Ounces", value: "ounces" },
  ],
  Volume: [
    { label: "Liters", value: "liters" },
    { label: "Milliliters", value: "milliliters" },
    { label: "Gallons (US)", value: "gallons" },
    { label: "Pints (US)", value: "pints" },
  ],
  Temperature: [
    { label: "Celsius", value: "celsius" },
    { label: "Fahrenheit", value: "fahrenheit" },
    { label: "Kelvin", value: "kelvin" },
  ]
};

export const convertUnits = (value: number, fromUnit: string, toUnit: string, category: Exclude<ConversionCategory, "Temperature">): number => {
  if (isNaN(value)) return 0;
  const fromFactor = conversionFactors[category][fromUnit];
  const toFactor = conversionFactors[category][toUnit];
  const valueInBase = value * fromFactor;
  const result = valueInBase / toFactor;
  return parseFloat(result.toPrecision(10));
};

export const convertTemperature = (value: number, fromUnit: 'celsius' | 'fahrenheit' | 'kelvin') => {
  if (isNaN(value)) return { celsius: 0, fahrenheit: 32, kelvin: 273.15 };
  
  let celsius, fahrenheit, kelvin;

  switch (fromUnit) {
    case 'celsius':
      celsius = value;
      fahrenheit = (celsius * 9 / 5) + 32;
      kelvin = celsius + 273.15;
      break;
    case 'fahrenheit':
      fahrenheit = value;
      celsius = (fahrenheit - 32) * 5 / 9;
      kelvin = celsius + 273.15;
      break;
    case 'kelvin':
      kelvin = value;
      celsius = kelvin - 273.15;
      fahrenheit = (celsius * 9 / 5) + 32;
      break;
  }
  
  return {
    celsius: parseFloat(celsius.toPrecision(10)),
    fahrenheit: parseFloat(fahrenheit.toPrecision(10)),
    kelvin: parseFloat(kelvin.toPrecision(10)),
  };
};
