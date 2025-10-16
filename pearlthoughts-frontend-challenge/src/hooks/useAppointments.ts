// src/hooks/useAppointments.ts
import { useState, useEffect, useCallback } from 'react';
import { getAppointmentsByDoctorAndDate } from '@/services/appointmentService';

export const useAppointments = (doctorId: number) => {
  const [appointments, setAppointments] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchAppointments = useCallback(async () => {
    if (!doctorId) return;
    setIsLoading(true);
    const data = await getAppointmentsByDoctorAndDate(doctorId);
    setAppointments(data as any[]);
    setIsLoading(false);
  }, [doctorId]);

  useEffect(() => {
    fetchAppointments();
  }, [fetchAppointments]);

  return { appointments, isLoading };
};