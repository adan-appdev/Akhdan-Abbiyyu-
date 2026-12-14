
export type Achievement = {
  image: string;
  title: string;
  issuer: string;
  year: number;
  description: string;
};

/**
 * Taruh foto sertifikat asli di public/images/certificates/,
 * lalu tambahkan data sertifikat di bawah ini.
 */
export const achievements: Achievement[] = [
  {
    image: "/images/certificates/img12.jpg",
    title: "LKBB MASFEST",
    issuer: "AAAAAAA",
    year: 2025,
    description: "AAAAAAAAAA",
  },
];
