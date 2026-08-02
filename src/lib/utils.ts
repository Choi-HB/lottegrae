import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const getNumberColor = (num: number) => {
  if (num <= 10) return 'bg-yellow-400 text-yellow-900 border-yellow-500';
  if (num <= 20) return 'bg-blue-400 text-white border-blue-500';
  if (num <= 30) return 'bg-red-400 text-white border-red-500';
  if (num <= 40) return 'bg-gray-500 text-white border-gray-600';
  return 'bg-green-500 text-white border-green-600';
};
