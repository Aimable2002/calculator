import { evaluate } from 'mathjs';

export const map_col = [
  ['AC', '+/-', '%', '/'],
  ['7', '8', '9', '*'],
  ['4', '5', '6', '-'],
  ['1', '2', '3', '+'],
  ['0', '.', '=']
];

const helper = (prev: string, value: string): string => {
  const operators = ['+', '-', '*', '/'];
  const lastChar = prev.slice(-1);

  if (prev === '0' && !operators.includes(value) && value !== '.') {
    return value;
  }

  if (operators.includes(lastChar) && operators.includes(value)) {
    return prev.slice(0, -1) + value;
  }

  return prev + value;
};

export const Calculations = (value: string, setDisplay: (val: any) => void) => {
  if (value === 'AC') {
    return setDisplay('0');
  }

  if (value === '=') {
    return setDisplay(prev => {
      try {
        const result = evaluate(prev);
        return result.toString();
      } catch (err) {
        return 'Error';
      }
    });
  }

  if (value === '+/-') {
    return setDisplay(prev => {
      if (typeof prev === 'string' && prev.startsWith('-')) {
        return prev.slice(1);
      } else if (prev !== '0') {
        return '-' + prev;
      }
      return prev;
    });
  }

  if (value === '%') {
    return setDisplay(prev => {
      try {
        const result = evaluate(`${prev} / 100`);
        return result.toString();
      } catch {
        return 'Error';
      }
    });
  }

  setDisplay(prev => helper(prev, value));
};
