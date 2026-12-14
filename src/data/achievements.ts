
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
    image: "/images/certificates/WhatsApp Image 2026-12-14 at 09.17.38.jpeg",
    title: "LKBB MASFEST",
    issuer: "22 November",
    year: 2025,
    description: "Juara 1 Utama",
  },

    {
    image: "/images/certificates/sertifikat-1.png",
    title: "LKBB ANTAREJA#2",
    issuer: "12 November",
    year: 2024,
    description: "Juara 2 Madya",
  },

    {
    image: "/images/certificates/sertifikat-3.jpg",
    title: "LKBB SURAWIRAJI",
    issuer: "11 Mei",
    year: 2025,
    description: "Juara 2 Bina",
  },

      {
    image: "/images/certificates/prestasi-1.png",
    title: "LKBB JURAGAN",
    issuer: "8 September",
    year: 2024,
    description: "Juara 3 Mula",
  },

        {
    image: "/images/certificates/sertifikat-2.png",
    title: "LKBB POLTEKAD",
    issuer: "4 Oktober",
    year: 2025,
    description: "Juara 1 Madya",
  },


        {
    image: "/images/certificates/prestasi-3.png",
    title: "LKBB PRASASTI",
    issuer: "19 Oktober",
    year: 2025,
    description: "Juara 3 Madya",
  },


];
