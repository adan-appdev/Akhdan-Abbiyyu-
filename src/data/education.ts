export type Education = {
  institution: string; level: string; major: string; years: string; description: string;
  placeholder?: boolean;
};

export const education: Education[] = [
  {
    institution: "SMKN 8 Malang",
    level: "Sekolah Menengah Kejuruan",
    major: "Rekayasa Perangkat Lunak (RPL)",
    years: "2024 - 2027", // isi tahun, mis. "20XX – 20XX"
    description: "Mempelajari pengembangan perangkat lunak di jurusan Rekayasa Perangkat Lunak.",
  },
  {
    institution: "SMPN 24 MALANG",
    level: "Sekolah Menengah Pertama", 
    major: "Mengikuti Eskul Basket", 
    years: "2022 - 2024",
    description: "Mempelajari mata pelajaran umum secara mendalam",
    placeholder: true,
  },

    {
    institution: "SDN Blimbing 1 Malang",
    level: "Sekolah Dasar", 
    major: "Mengikuti Eskul Futsal", 
    years: "2016 - 2022",
    description: "Mempelajari dasar dasar mata pelajaran umum.",
    placeholder: true,
  },
];
