export type Education = {
  institution: string; level: string; major: string; years: string; description: string;
  placeholder?: boolean;
};

export const education: Education[] = [
  {
    institution: "SMKN 8 Malang",
    level: "Sekolah Menengah Kejuruan",
    major: "Rekayasa Perangkat Lunak (RPL)",
    years: "", // isi tahun, mis. "20XX – 20XX"
    description: "Mempelajari pengembangan perangkat lunak di jurusan Rekayasa Perangkat Lunak.",
  },
  {
    institution: "Pendidikan sebelumnya",
    level: "", major: "", years: "",
    description: "Belum diisi.",
    placeholder: true,
  },
];
