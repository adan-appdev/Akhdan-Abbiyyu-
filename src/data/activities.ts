
export type Activity = {
  slug: string;
  title: string;
  category: string;
  date: string;
  location: string;
  cover: string;
  summary: string;
  description: string;
  goals: string;
  learnings: string[];
  gallery: string[];
  placeholder?: boolean;
};

/** Data kegiatan portfolio */
export const activities: Activity[] = [
  {
    slug: "seminar-teknologi",
    title: "Seminar Teknologi",
    category: "Seminar teknologi",
    date: "",
    location: "",
    cover: "/images/activities/Seminar.png",
    summary: "Dokumentasi kegiatan seminar teknologi.",
    description: "Mengikuti kegiatan seminar yang membahas perkembangan teknologi dan wawasan baru di bidang teknologi informasi.",
    goals: "Menambah wawasan dan pemahaman mengenai perkembangan teknologi.",
    learnings: [],
    gallery: [
      "/images/activities/Seminar.png",
    ],
  },

  {
    slug: "workshop",
    title: "Workshop",
    category: "Workshop",
    date: "",
    location: "",
    cover: "/images/activities/workshop.jpg",
    summary: "Dokumentasi kegiatan workshop.",
    description: "Mengikuti kegiatan workshop untuk menambah pengalaman dan mengembangkan keterampilan melalui pembelajaran secara langsung.",
    goals: "Meningkatkan keterampilan dan mendapatkan pengalaman praktis.",
    learnings: [],
    gallery: [
      "/images/activities/workshop.jpg",
    ],
  },

  {
    slug: "hackathon",
    title: "Hackathon",
    category: "Hackathon",
    date: "",
    location: "",
    cover: "/images/activities/hackaton.JPG",
    summary: "Dokumentasi kegiatan hackathon.",
    description: "Berpartisipasi dalam kegiatan hackathon yang berfokus pada pengembangan ide dan solusi berbasis teknologi.",
    goals: "Mengembangkan kemampuan problem solving, kreativitas, dan kerja sama tim.",
    learnings: [],
    gallery: [
      "/images/activities/hackaton.JPG",
    ],
  },

  {
    slug: "kegiatan-organisasi",
    title: "Kegiatan Organisasi",
    category: "Kegiatan organisasi",
    date: "",
    location: "",
    cover: "/images/activities/Organisasi.jpg",
    summary: "Dokumentasi kegiatan organisasi.",
    description: "Mengikuti kegiatan organisasi sebagai bagian dari pengalaman berorganisasi, bekerja sama, dan berkontribusi dalam berbagai kegiatan.",
    goals: "Melatih kepemimpinan, komunikasi, kedisiplinan, dan tanggung jawab.",
    learnings: [],
    gallery: [
      "/images/activities/Organisasi.jpg",
    ],
  },

  {
    slug: "kegiatan-sekolah",
    title: "Kegiatan Sekolah",
    category: "Kegiatan sekolah",
    date: "",
    location: "",
    cover: "",
    summary: "Dokumentasi kegiatan belum ditambahkan.",
    description: "",
    goals: "",
    learnings: [],
    gallery: [],
    placeholder: true,
  },

  {
    slug: "praktik-kerja-lapangan",
    title: "Praktik Kerja Lapangan",
    category: "Praktik Kerja Lapangan",
    date: "",
    location: "MICRODATA - PT Microdata Solusi Indonesia",
    cover: "/images/activities/praktikkerjalapangan.jpg",
    summary: "Dokumentasi pengalaman Praktik Kerja Lapangan.",
    description: "Melaksanakan Praktik Kerja Lapangan di MICRODATA sebagai kesempatan untuk mengenal dunia kerja secara langsung, khususnya dalam bidang teknologi informasi dan pengembangan perangkat lunak.",
    goals: "Menerapkan ilmu yang diperoleh di sekolah, meningkatkan keterampilan, serta memperoleh pengalaman di lingkungan kerja profesional.",
    learnings: [
      "Mengenal lingkungan dan budaya kerja profesional.",
      "Melatih kedisiplinan dan tanggung jawab.",
      "Mengembangkan keterampilan di bidang teknologi informasi.",
      "Belajar bekerja sama dan berkomunikasi dalam tim.",
    ],
    gallery: [
      "/images/activities/praktikkerjalapangan.jpg",
    ],
  },

  {
    slug: "community-events",
    title: "Community Events",
    category: "Community events",
    date: "",
    location: "",
    cover: "",
    summary: "Dokumentasi kegiatan belum ditambahkan.",
    description: "",
    goals: "",
    learnings: [],
    gallery: [],
    placeholder: true,
  },

  {
    slug: "kegiatan-lainnya",
    title: "Kegiatan Lainnya",
    category: "Kegiatan lainnya",
    date: "",
    location: "",
    cover: "",
    summary: "Dokumentasi kegiatan belum ditambahkan.",
    description: "",
    goals: "",
    learnings: [],
    gallery: [],
    placeholder: true,
  },
];
