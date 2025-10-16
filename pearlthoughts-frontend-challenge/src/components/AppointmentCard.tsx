// src/components/AppointmentCard.tsx
import { cn } from '@/lib/utils';

interface Appointment {
  patientName: string;
  start: string;
  end: string;
  type: string;
}

interface AppointmentCardProps {
  appointment: Appointment;
  style: React.CSSProperties;
}

// This helper function ensures Tailwind sees the full class names
const getAppointmentStyles = (type: string) => {
  switch (type) {
    case 'New Patient':
      return 'bg-blue-200 border-blue-400 text-blue-800';
    case 'Follow-up':
      return 'bg-green-200 border-green-400 text-green-800';
    case 'Check-up':
      return 'bg-purple-200 border-purple-400 text-purple-800';
    default:
      return 'bg-gray-200 border-gray-400 text-gray-800';
  }
};

const AppointmentCard: React.FC<AppointmentCardProps> = ({ appointment, style }) => {
  const startTime = new Date(appointment.start).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
  const endTime = new Date(appointment.end).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });

  return (
    <div
      style={style}
      className={cn(
        'absolute w-auto p-2 rounded-lg border overflow-hidden',
        getAppointmentStyles(appointment.type) // Use the new helper function
      )}
    >
      <p className="font-bold text-sm">{appointment.patientName}</p>
      <p className="text-xs">{startTime} - {endTime}</p>
      <p className="text-xs italic">{appointment.type}</p>
    </div>
  );
};

export default AppointmentCard;