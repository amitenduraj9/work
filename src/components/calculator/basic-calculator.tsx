"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Plus, Minus, X, Divide, Percent, SquareRadical, Eraser } from 'lucide-react';

const CalculatorButton = ({
  onClick,
  children,
  className,
  variant = 'secondary',
}: {
  onClick: () => void;
  children: React.ReactNode;
  className?: string;
  variant?: 'primary' | 'secondary' | 'ghost' | 'destructive' | 'outline' | 'link' | 'accent';
}) => {
  const variantClasses = {
    primary: 'bg-primary text-primary-foreground hover:bg-primary/90',
    secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
    accent: 'bg-accent text-accent-foreground hover:bg-accent/90',
    ghost: 'bg-muted/50 hover:bg-muted',
  };
  
  return (
    <Button
      onClick={onClick}
      className={`h-16 text-2xl font-bold transition-all duration-150 ease-in-out transform active:scale-95 rounded-lg shadow-md hover:shadow-lg ${variantClasses[variant]} ${className}`}
    >
      {children}
    </Button>
  );
};


export default function BasicCalculator() {
  const [displayValue, setDisplayValue] = useState('0');
  const [firstOperand, setFirstOperand] = useState<null | number>(null);
  const [operator, setOperator] = useState<null | string>(null);
  const [waitingForSecondOperand, setWaitingForSecondOperand] = useState(false);
  const [angleMode, setAngleMode] = useState<'deg' | 'rad'>('deg');

  const inputDigit = (digit: string) => {
    if (waitingForSecondOperand) {
      setDisplayValue(digit);
      setWaitingForSecondOperand(false);
    } else {
      setDisplayValue(displayValue === '0' ? digit : displayValue + digit);
    }
  };

  const inputDecimal = () => {
    if (waitingForSecondOperand) {
      setDisplayValue('0.');
      setWaitingForSecondOperand(false);
      return;
    }
    if (!displayValue.includes('.')) {
      setDisplayValue(displayValue + '.');
    }
  };

  const clearLastEntry = () => {
    if (displayValue.length > 1) {
      setDisplayValue(displayValue.slice(0, -1));
    } else {
      setDisplayValue('0');
    }
  };

  const clearAll = () => {
    setDisplayValue('0');
    setFirstOperand(null);
    setOperator(null);
    setWaitingForSecondOperand(false);
  };

  const performOperation = (nextOperator: string) => {
    const inputValue = parseFloat(displayValue);

    if (operator && waitingForSecondOperand) {
      setOperator(nextOperator);
      return;
    }

    if (firstOperand === null) {
      setFirstOperand(inputValue);
    } else if (operator) {
      const result = calculate(firstOperand, inputValue, operator);
      const resultString = String(parseFloat(result.toPrecision(15)));
      setDisplayValue(resultString);
      setFirstOperand(result);
    }

    setWaitingForSecondOperand(true);
    setOperator(nextOperator);
  };
  
  const calculate = (first: number, second: number, op: string): number => {
    switch (op) {
      case '+': return first + second;
      case '-': return first - second;
      case '*': return first * second;
      case '/': return first / second;
      case '^': return Math.pow(first, second);
      default: return second;
    }
  };

  const handleEquals = () => {
    if (operator && firstOperand !== null) {
      const inputValue = parseFloat(displayValue);
      const result = calculate(firstOperand, inputValue, operator);
      const resultString = String(parseFloat(result.toPrecision(15)));
      setDisplayValue(resultString);
      setFirstOperand(null);
      setOperator(null);
      setWaitingForSecondOperand(true);
    }
  };
  
  const handleUnaryOperation = (operation: string) => {
    const value = parseFloat(displayValue);
    let result = 0;
    const toRad = (deg: number) => deg * (Math.PI / 180);

    switch (operation) {
      case 'sin': result = angleMode === 'deg' ? Math.sin(toRad(value)) : Math.sin(value); break;
      case 'cos': result = angleMode === 'deg' ? Math.cos(toRad(value)) : Math.cos(value); break;
      case 'tan': result = angleMode === 'deg' ? Math.tan(toRad(value)) : Math.tan(value); break;
      case 'ln': result = Math.log(value); break;
      case 'log': result = Math.log10(value); break;
      case 'sqrt': result = Math.sqrt(value); break;
      case '%': result = value / 100; break;
      case '+/-': result = value * -1; break;
    }
    setDisplayValue(String(parseFloat(result.toPrecision(15))));
    setWaitingForSecondOperand(true);
  };


  return (
    <div className="space-y-4">
      <div className="bg-muted p-4 rounded-lg text-right shadow-inner">
        <div className="text-4xl font-mono text-foreground break-all" style={{ minHeight: '52px' }}>{displayValue}</div>
        <div className="flex justify-between items-center mt-1">
          <Badge variant="outline">{operator ? `${firstOperand} ${operator}` : ' '}</Badge>
          <Badge variant="secondary" className="cursor-pointer" onClick={() => setAngleMode(angleMode === 'deg' ? 'rad' : 'deg')}>
            {angleMode.toUpperCase()}
          </Badge>
        </div>
      </div>
      <div className="grid grid-cols-5 gap-2">
        {/* Scientific Functions */}
        <CalculatorButton onClick={() => handleUnaryOperation('sin')} variant="ghost">sin</CalculatorButton>
        <CalculatorButton onClick={() => handleUnaryOperation('cos')} variant="ghost">cos</CalculatorButton>
        <CalculatorButton onClick={() => handleUnaryOperation('tan')} variant="ghost">tan</CalculatorButton>
        <CalculatorButton onClick={() => performOperation('^')} variant="accent">xʸ</CalculatorButton>
        <CalculatorButton onClick={clearAll} variant="destructive">C</CalculatorButton>

        <CalculatorButton onClick={() => handleUnaryOperation('ln')} variant="ghost">ln</CalculatorButton>
        <CalculatorButton onClick={() => handleUnaryOperation('log')} variant="ghost">log</CalculatorButton>
        <CalculatorButton onClick={() => handleUnaryOperation('sqrt')} variant="accent"><SquareRadical size={24}/></CalculatorButton>
        <CalculatorButton onClick={() => handleUnaryOperation('%')} variant="accent"><Percent size={24}/></CalculatorButton>
        <CalculatorButton onClick={clearLastEntry} variant="destructive"><Eraser size={24} /></CalculatorButton>
        
        {/* Numpad */}
        <CalculatorButton onClick={() => inputDigit('7')} >7</CalculatorButton>
        <CalculatorButton onClick={() => inputDigit('8')} >8</CalculatorButton>
        <CalculatorButton onClick={() => inputDigit('9')} >9</CalculatorButton>
        <CalculatorButton onClick={() => performOperation('/')} variant="accent"><Divide size={24}/></CalculatorButton>
        <div className="col-span-1 row-span-3">
          <CalculatorButton onClick={handleEquals} variant="primary" className="h-full"> = </CalculatorButton>
        </div>
        
        <CalculatorButton onClick={() => inputDigit('4')} >4</CalculatorButton>
        <CalculatorButton onClick={() => inputDigit('5')} >5</CalculatorButton>
        <CalculatorButton onClick={() => inputDigit('6')} >6</CalculatorButton>
        <CalculatorButton onClick={() => performOperation('*')} variant="accent"><X size={24}/></CalculatorButton>
        
        <CalculatorButton onClick={() => inputDigit('1')} >1</CalculatorButton>
        <CalculatorButton onClick={() => inputDigit('2')} >2</CalculatorButton>
        <CalculatorButton onClick={() => inputDigit('3')} >3</CalculatorButton>
        <CalculatorButton onClick={() => performOperation('-')} variant="accent"><Minus size={24}/></CalculatorButton>

        <CalculatorButton onClick={() => handleUnaryOperation('+/-')} variant="accent">+/-</CalculatorButton>
        <CalculatorButton onClick={() => inputDigit('0')} >0</CalculatorButton>
        <CalculatorButton onClick={inputDecimal} >.</CalculatorButton>
        <CalculatorButton onClick={() => performOperation('+')} variant="accent"><Plus size={24}/></CalculatorButton>
      </div>
    </div>
  );
}
