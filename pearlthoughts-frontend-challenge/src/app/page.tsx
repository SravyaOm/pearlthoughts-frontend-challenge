// src/app/page.tsx
'use client';
import { useState, useEffect } from 'react';
import DayView from '@/components/DayView';
import DoctorSelector from '@/components/DoctorSelector';
import { getAllDoctors } from '@/services/appointmentService';
import { useAppointments } from '@/hooks/useAppointments';

interface Doctor {
  id: number;
  name: string;
}

export default function Home() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [selectedDoctorId, setSelectedDoctorId] = useState<number>(1);
  const { appointments, isLoading } = useAppointments(selectedDoctorId);

  useEffect(() => {
    const fetchDoctors = async () => {
      const data = await getAllDoctors();
      if (data && (data as Doctor[]).length > 0) {
        setDoctors(data as Doctor[]);
        setSelectedDoctorId((data as Doctor[])[0].id);
      }
    };
    fetchDoctors();
  }, []);

  return (
    <main className="container mx-auto p-4 sm:p-8 flex flex-col h-screen">
      <h1 className="text-3xl font-bold mb-4">Doctor's Schedule</h1>
      <div className="max-w-md mb-4">
        <DoctorSelector
          doctors={doctors}
          selectedDoctorId={selectedDoctorId}
          onDoctorChange={setSelectedDoctorId}
          isLoading={isLoading}
        />
      </div>

      <div className="flex-1 overflow-y-auto">
        {isLoading ? (
          <div className="flex items-center justify-center h-full">
            <p className="text-gray-500">Loading appointments...</p>
          </div>
        ) : (
          <DayView appointments={appointments} />
        )}
      </div>
    </main>
  );
}