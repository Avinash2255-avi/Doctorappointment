import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';

interface Doctor {
  id: number;
  name: string;
  specialization: string;
  image: string;
  available: boolean;
}

const doctorsData: Doctor[] = [
  {
    id: 1,
    name: 'Dr. Ayesha Verma',
    specialization: 'Cardiologist',
    image: 'https://via.placeholder.com/150',
    available: true,
  },
  {
    id: 2,
    name: 'Dr. Ravi Kumar',
    specialization: 'Dermatologist',
    image: 'https://via.placeholder.com/150',
    available: false,
  },
  {
    id: 3,
    name: 'Dr. Meena Iyer',
    specialization: 'Pediatrician',
    image: 'https://via.placeholder.com/150',
    available: true,
  },
];

const DoctorProfilePage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const doctor = doctorsData.find((doc) => doc.id === Number(id));

  if (!doctor) {
    return <p className="text-center text-red-500 mt-10">Doctor not found.</p>;
  }

  return (
    <div className="max-w-md mx-auto p-6">
      <img
        src={doctor.image}
        alt={doctor.name}
        className="w-32 h-32 rounded-full mx-auto"
      />
      <h1 className="text-2xl font-bold text-center mt-4">{doctor.name}</h1>
      <p className="text-center text-gray-600">{doctor.specialization}</p>
      <p
        className={`text-center mt-2 font-medium ${
          doctor.available ? 'text-green-600' : 'text-red-500'
        }`}
      >
        {doctor.available ? 'Available' : 'Unavailable'}
      </p>
      <div className="text-center mt-6">
        <button
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          onClick={() => navigate(`/book/${doctor.id}`)}
        >
          Book Appointment
        </button>
      </div>
    </div>
  );
};

export default DoctorProfilePage;
