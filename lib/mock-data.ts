export interface Provider {
  id: string
  name: string
  role: "doctor" | "psychologist" | "fitness"
  specialization: string
  experience: number
  rating: number
  reviewCount: number
  price: number
  avatar: string
  bio: string
  education: string[]
  languages: string[]
  availability: string[]
}

export const doctors: Provider[] = [
  {
    id: "1",
    name: "Dr. Malika Karimova",
    role: "doctor",
    specialization: "Ginekolog",
    experience: 12,
    rating: 4.9,
    reviewCount: 127,
    price: 150000,
    avatar: "/female-doctor-professional-white-coat.jpg",
    bio: "12 yillik tajribaga ega professional ginekolog. Ayollar salomatligi bo'yicha keng qamrovli xizmatlar.",
    education: ["Toshkent Tibbiyot Akademiyasi", "Rossiya Federal Tibbiyot Universiteti"],
    languages: ["O'zbek", "Rus", "Ingliz"],
    availability: ["Dushanba", "Seshanba", "Chorshanba", "Payshanba"],
  },
  {
    id: "2",
    name: "Dr. Nodira Rahimova",
    role: "doctor",
    specialization: "Endokrinolog",
    experience: 8,
    rating: 4.8,
    reviewCount: 89,
    price: 120000,
    avatar: "/female-doctor-professional-white-coat.jpg",
    bio: "Gormon muvozanati va metabolizm muammolari bo'yicha mutaxassis.",
    education: ["Toshkent Tibbiyot Akademiyasi", "Xalqaro Endokrinologiya Instituti"],
    languages: ["O'zbek", "Rus"],
    availability: ["Dushanba", "Chorshanba", "Juma", "Shanba"],
  },
  {
    id: "3",
    name: "Dr. Zilola Usmonova",
    role: "doctor",
    specialization: "Terapevt",
    experience: 15,
    rating: 4.9,
    reviewCount: 203,
    price: 100000,
    avatar: "/female-doctor-professional-white-coat.jpg",
    bio: "Umumiy sog'liqni saqlash va kasalliklarning oldini olish bo'yicha tajribali shifokor.",
    education: ["Toshkent Tibbiyot Akademiyasi", "Germaniya Klinik Tibbiyot Markazi"],
    languages: ["O'zbek", "Rus", "Nemis"],
    availability: ["Dushanba", "Seshanba", "Chorshanba", "Payshanba", "Juma"],
  },
]

export const psychologists: Provider[] = [
  {
    id: "4",
    name: "Sevara Rahimova",
    role: "psychologist",
    specialization: "Oilaviy psixolog",
    experience: 10,
    rating: 4.8,
    reviewCount: 156,
    price: 130000,
    avatar: "/female-psychologist-calm-office.jpg",
    bio: "Oila munosabatlari va shaxsiy rivojlanish bo'yicha professional psixolog.",
    education: ["Toshkent Davlat Universiteti Psixologiya", "Yevropa Psixoterapiya Instituti"],
    languages: ["O'zbek", "Rus", "Ingliz"],
    availability: ["Seshanba", "Chorshanba", "Payshanba", "Juma"],
  },
  {
    id: "5",
    name: "Gulnora Azimova",
    role: "psychologist",
    specialization: "Klinik psixolog",
    experience: 7,
    rating: 4.7,
    reviewCount: 98,
    price: 110000,
    avatar: "/female-psychologist-calm-office.jpg",
    bio: "Stress, tashvish va depressiya bilan kurashishda yordam beraman.",
    education: ["Toshkent Davlat Universiteti", "Rossiya Psixologiya Markazi"],
    languages: ["O'zbek", "Rus"],
    availability: ["Dushanba", "Seshanba", "Payshanba", "Shanba"],
  },
]

export const fitnessInstructors: Provider[] = [
  {
    id: "6",
    name: "Kamila Nurmatova",
    role: "fitness",
    specialization: "Yoga instruktori",
    experience: 6,
    rating: 4.9,
    reviewCount: 142,
    price: 80000,
    avatar: "/female-yoga-instructor-peaceful.jpg",
    bio: "Hatha va Vinyasa yoga bo'yicha sertifikatlangan instruktor.",
    education: ["Xalqaro Yoga Alyansi (RYT-200)", "Hindiston Yoga Akademiyasi"],
    languages: ["O'zbek", "Rus", "Ingliz"],
    availability: ["Dushanba", "Chorshanba", "Juma"],
  },
  {
    id: "7",
    name: "Aziza Salimova",
    role: "fitness",
    specialization: "Fitness treneri",
    experience: 5,
    rating: 4.8,
    reviewCount: 87,
    price: 70000,
    avatar: "/female-yoga-instructor-peaceful.jpg",
    bio: "Ayollar uchun maxsus jismoniy mashqlar dasturi.",
    education: ["Xalqaro Fitness Akademiyasi", "NASM Sertifikati"],
    languages: ["O'zbek", "Rus"],
    availability: ["Seshanba", "Payshanba", "Shanba"],
  },
]
