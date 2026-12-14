export type Activity = {
  slug: string; title: string; category: string; date: string; location: string;
  cover: string; summary: string; description: string; goals: string; learnings: string[]; gallery: string[];
  placeholder?: boolean;
};

/** Tambah objek baru di sini; grid dan halaman detail dibuat otomatis. */
const slot = (n: number, category: string): Activity => ({
  slug: `kegiatan-${n}`, title: category, category, date: "", location: "", cover: "",
  summary: "Dokumentasi belum ditambahkan.", description: "", goals: "", learnings: [], gallery: [],
  placeholder: true,
});

export const activities: Activity[] = [
  slot(1, "Seminar teknologi"), slot(2, "Workshop"), slot(3, "Hackathon"), slot(4, "Kegiatan organisasi"),
  slot(5, "Kegiatan sekolah"), slot(6, "Praktik Kerja Lapangan"), slot(7, "Community events"), slot(8, "Kegiatan lainnya"),
];
