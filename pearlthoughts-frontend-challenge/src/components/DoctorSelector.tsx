// src/components/DoctorSelector.tsx
interface Doctor {
  id: number;
  name: string;
}

interface DoctorSelectorProps {
  doctors: Doctor[];
  selectedDoctorId: number;
  onDoctorChange: (id: number) => void;
  isLoading: boolean;
}

const DoctorSelector: React.FC<DoctorSelectorProps> = ({ doctors, selectedDoctorId, onDoctorChange, isLoading }) => {
  return (
    <div className="mb-6">
      <label htmlFor="doctor-select" className="block text-sm font-medium text-gray-700 mb-2">
        Select a Doctor
      </label>
      <select
        id="doctor-select"
        value={selectedDoctorId}
        onChange={(e) => onDoctorChange(Number(e.target.value))}
        disabled={isLoading}
        className="block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
      >
        {doctors.map(doctor => (
          <option key={doctor.id} value={doctor.id}>
            {doctor.name}
          </option>
        ))}
      </select>
    </div>
  );
};

export default DoctorSelector;