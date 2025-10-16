// src/components/DayView.tsx
import AppointmentCard from './AppointmentCard';

interface Appointment {
  id: number;
  patientName: string;
  start: string;
  end: string;
  type: string;
}

interface DayViewProps {
  appointments: Appointment[];
}

const DayView: React.FC<DayViewProps> = ({ appointments }) => {
  const hours = Array.from({ length: 11 }, (_, i) => i + 8); // 8 AM to 6 PM (18:00)
  const hourHeightRem = 6; // Corresponds to h-24 in Tailwind

  const getPositionAndHeight = (start: string, end: string) => {
    const startTime = new Date(start);
    const endTime = new Date(end);

    const startMinutes = (startTime.getHours() - 8) * 60 + startTime.getMinutes();
    const endMinutes = (endTime.getHours() - 8) * 60 + endTime.getMinutes();
    const durationMinutes = Math.max(15, endMinutes - startMinutes); // Ensure a minimum height

    // Total minutes in our view (8am to 6pm is 10 hours = 600 minutes)
    const top = (startMinutes / 600) * 100;
    const height = (durationMinutes / 600) * 100;

    return { top: `${top}%`, height: `${height}%` };
  };

  return (
    <div className="flex flex-1">
      {/* Time column */}
      <div className="flex flex-col text-sm text-gray-500 text-right pr-4">
        {hours.map(hour => (
          <div key={hour} style={{ height: `${hourHeightRem}rem` }} className="relative">
            <span className="absolute -top-2">{hour}:00</span>
          </div>
        ))}
      </div>

      {/* Appointments grid area */}
      <div
        className="relative w-full border-l border-gray-200"
        style={{
          height: `${hours.length * hourHeightRem}rem`,
          backgroundImage: `linear-gradient(to bottom, #e5e7eb 1px, transparent 1px)`,
          backgroundSize: `100% ${hourHeightRem}rem`,
        }}
      >
        {appointments.map(appointment => {
          const { top, height } = getPositionAndHeight(appointment.start, appointment.end);
          return (
            <AppointmentCard
              key={appointment.id}
              appointment={appointment}
              style={{ top, height, left: '0.5rem', right: '0.5rem' }}
            />
          );
        })}
      </div>
    </div>
  );
};

export default DayView;