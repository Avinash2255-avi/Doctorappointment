export type Doctor = {
  id: number;
  name: string;
  specialization: string;
  profileImage: string;
  isAvailable: boolean;
};

export const doctors: Doctor[] = [
  {
    id: 1,
    name: "Dr. Aisha Khan",
    specialization: "Cardiologist",
    profileImage: "https://randomuser.me/api/portraits/women/44.jpg",
    isAvailable: true,
  },
  {
    id: 2,
    name: "Dr. Ravi Verma",
    specialization: "Dermatologist",
    profileImage: "https://randomuser.me/api/portraits/men/46.jpg",
    isAvailable: false,
  },
  {
    id: 3,
    name: "Dr. Sneha Patel",
    specialization: "Neurologist",
    profileImage: "https://randomuser.me/api/portraits/women/47.jpg",
    isAvailable: true,
  },
];
