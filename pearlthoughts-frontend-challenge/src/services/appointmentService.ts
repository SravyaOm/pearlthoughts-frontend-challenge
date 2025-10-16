// src/services/appointmentService.ts
import { doctors } from '@/data/doctors';
import { appointments } from '@/data/appointments';

// Simulate an API call
const fakeApiCall = (data: any) => new Promise(resolve => setTimeout(() => resolve(data), 500));

export const getAllDoctors = async () => {
  return fakeApiCall(doctors);
};

export const getAppointmentsByDoctorAndDate = async (doctorId: number) => {
  const doctorAppointments = appointments.filter(appt => appt.doctorId === doctorId);
  return fakeApiCall(doctorAppointments);
};