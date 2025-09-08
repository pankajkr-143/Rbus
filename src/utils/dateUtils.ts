import { format, addDays, isAfter, isBefore, startOfDay } from 'date-fns';

export const formatDate = (date: Date, pattern: string = 'dd MMM yyyy') => {
  return format(date, pattern);
};

export const formatTime = (time: string) => {
  const [hours, minutes] = time.split(':');
  const hour = parseInt(hours);
  const ampm = hour >= 12 ? 'PM' : 'AM';
  const displayHour = hour % 12 || 12;
  return `${displayHour}:${minutes} ${ampm}`;
};

export const getDateRange = (startDate: Date, days: number = 7) => {
  const dates = [];
  for (let i = 0; i < days; i++) {
    dates.push(addDays(startDate, i));
  }
  return dates;
};

export const isDateValid = (date: Date) => {
  return isAfter(date, startOfDay(new Date())) || format(date, 'yyyy-MM-dd') === format(new Date(), 'yyyy-MM-dd');
};

export const calculateDuration = (departure: string, arrival: string) => {
  const [depHour, depMin] = departure.split(':').map(Number);
  const [arrHour, arrMin] = arrival.split(':').map(Number);
  
  let totalMinutes = (arrHour * 60 + arrMin) - (depHour * 60 + depMin);
  if (totalMinutes < 0) totalMinutes += 24 * 60; // Next day arrival
  
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  
  return `${hours}h ${minutes}m`;
};