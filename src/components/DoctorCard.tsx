import React from "react";
import { Doctor } from "../data/doctors";

type Props = {
  doctor: Doctor;
};

const DoctorCard: React.FC<Props> = ({ doctor }) => {
  return (
    <div className="bg-white rounded-xl shadow-md p-4 flex gap-4 items-center">
      <img
        src={doctor.profileImage}
        alt={doctor.name}
        className="w-20 h-20 rounded-full object-cover"
      />
      <div>
        <h3 className="text-xl font-bold">{doctor.name}</h3>
        <p className="text-gray-600">{doctor.specialization}</p>
        <p className={`mt-1 font-semibold ${doctor.isAvailable ? "text-green-600" : "text-red-500"}`}>
          {doctor.isAvailable ? "Available" : "Unavailable"}
        </p>
      </div>
    </div>
  );
};

export default DoctorCard;
