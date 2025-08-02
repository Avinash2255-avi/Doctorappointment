

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SearchBar from '../components/SearchBar';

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
    image: 'https://via.placeholder.com/100',
    available: true,
  },
  {
    id: 2,
    name: 'Dr. Ravi Kumar',
    specialization: 'Dermatologist',
    image: 'https://via.placeholder.com/100',
    available: false,
  },
  {
    id: 3,
    name: 'Dr. Meena Iyer',
    specialization: 'Pediatrician',
    image: 'https://via.placeholder.com/100',
    available: true,
  },
];

const LandingPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const filteredDoctors = doctorsData.filter(
    (doctor) =>
      doctor.name.toLowerCase().includes(query.toLowerCase()) ||
      doctor.specialization.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-center mb-6">Find a Doctor</h1>

      <div className="max-w-md mx-auto">
        <SearchBar query={query} onChange={setQuery} />
      </div>

      <div className="grid gap-6 mt-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {filteredDoctors.map((doctor) => (
          <div
            key={doctor.id}
            onClick={() => navigate(`/doctor/${doctor.id}`)}
            className="cursor-pointer p-4 border rounded-lg shadow hover:shadow-lg hover:bg-gray-50 transition duration-200"
          >
            <img
              src={doctor.image}
              alt={doctor.name}
              className="w-24 h-24 mx-auto rounded-full mb-4"
            />
            <h2 className="text-xl font-semibold text-center">{doctor.name}</h2>
            <p className="text-center text-gray-600">{doctor.specialization}</p>
            <p
              className={`text-center mt-2 font-medium ${
                doctor.available ? 'text-green-600' : 'text-red-500'
              }`}
            >
              {doctor.available ? 'Available' : 'Unavailable'}
            </p>
          </div>
        ))}
      </div>

      {filteredDoctors.length === 0 && (
        <p className="text-center mt-10 text-gray-500">No doctors found.</p>
      )}
    </div>
  );
};

export default LandingPage;
