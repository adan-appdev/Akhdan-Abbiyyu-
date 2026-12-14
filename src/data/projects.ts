
export type CategoryId = "web" | "mobile" | "graphic" | "video";

export type Project = {
  slug: string;
  title: string;
  categoryId: CategoryId;
  category: string;
  thumbnail: string;
  coverImage: string;
  gallery: string[];
  shortDescription: string;
  overview: string;
  background: string;
  goals: string;
  role: string;
  features: string[];
  technologies: string[];
  liveUrl: string;
  githubUrl: string;
  videoUrl?: string;
  placeholder?: boolean;
};

export const categories: {
  id: CategoryId;
  title: string;
  description: string;
}[] = [
  {
    id: "web",
    title: "Web Development",
    description:
      "Exploring ideas and building digital experiences through modern web technologies.",
  },
  {
    id: "mobile",
    title: "Mobile App Development",
    description:
      "Creating intuitive and functional mobile experiences.",
  },
  {
    id: "graphic",
    title: "Graphic Design",
    description:
      "Visualizing ideas through creative and meaningful designs.",
  },
  {
    id: "video",
    title: "Video Editing",
    description:
      "Bringing stories to life through visual storytelling and motion.",
  },
];

const empty = {
  thumbnail: "",
  coverImage: "",
  gallery: [] as string[],
  shortDescription: "",
  overview: "",
  background: "",
  goals: "",
  role: "",
  features: [] as string[],
  technologies: [] as string[],
  liveUrl: "",
  githubUrl: "",
};

const slot = (
  categoryId: CategoryId,
  category: string,
  title: string,
  slug: string
): Project => ({
  ...empty,
  slug,
  title,
  categoryId,
  category,
  placeholder: true,
});

// ==========================================
// GRAPHIC DESIGN PROJECTS
// ==========================================

const graphicLinks = [
  "https://www.instagram.com/p/DgzOQISk4KS/?utm_source=ig_web_copy_link&cnvx=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
  "https://www.instagram.com/p/DgiAfl-kzXP/?utm_source=ig_web_copy_link&lqvp=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
  "https://www.instagram.com/p/DgQeIsXE-qZ/?utm_source=ig_web_copy_link&gwpx=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
  "https://www.instagram.com/p/DgUf9vzkwDr/?utm_source=ig_web_copy_link&cnvx=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
  "https://www.instagram.com/p/Dgojm2tE17j/?utm_source=ig_web_copy_link&evlk=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
  "https://www.instagram.com/p/DgHgnsOk6X7/?utm_source=ig_web_copy_link&hvrq=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
  "https://www.instagram.com/p/Df17wTpH2O-/?utm_source=ig_web_copy_link&cnvx=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
  "https://www.instagram.com/p/Dfw67xsn1Bi/?utm_source=ig_web_copy_link&avpt=MzRlODBiNWFlZA==",
  "https://www.instagram.com/p/DfjD29XnxMm/?utm_source=ig_web_copy_link&hvrq=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
  "https://www.instagram.com/p/DeuKM-ME7kP/?utm_source=ig_web_copy_link&avpt=MzRlODBiNWFlZA==",
  "https://www.instagram.com/p/DejsnZUE0mb/?utm_source=ig_web_copy_link&avpt=MzRlODBiNWFlZA==",
  "https://www.instagram.com/p/DeO4SfbE_Wl/?utm_source=ig_web_copy_link&dmpr=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
  "https://www.instagram.com/p/DeGSycPE-g0/?utm_source=ig_web_copy_link&cnvx=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
  "https://www.instagram.com/p/Ddd-hGJkyPL/?utm_source=ig_web_copy_link&dmpr=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
  "https://www.instagram.com/p/Dcz4ULKE53I/?utm_source=ig_web_copy_link&hvrq=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
  "https://www.instagram.com/p/DcxrPryE6No/?utm_source=ig_web_copy_link&cnvx=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
];

const graphicProjects: Project[] = graphicLinks.map(
  (liveUrl, index) => {
    const number = index + 1;
    const image = `/images/projects/graphic-design/designgraphics-${number}.png`;

    return {
      ...empty,
      slug: `design-graphics-${String(number).padStart(2, "0")}`,
      title: `Design Graphics ${String(number).padStart(2, "0")}`,
      categoryId: "graphic",
      category: "Graphic Design",

      thumbnail: image,
      coverImage: image,

      shortDescription: `Graphic design project ${number}.`,

      overview:
        "A creative graphic design project showcasing visual communication and design exploration.",

      background:
        "Created as part of a collection of graphic design works.",

      goals:
        "Presenting visual ideas through an engaging and meaningful design.",

      role: "Graphic Design",

      features: [],
      technologies: [],

      liveUrl,
      githubUrl: "",
    };
  }
);


// ==========================================
// VIDEO EDITING PROJECTS
// ==========================================


// ==========================================
// VIDEO EDITING PROJECTS
// ==========================================

const videoLinks = [
  "https://www.instagram.com/reel/Dgy4e-LzskU/?utm_source=ig_web_copy_link&lqvp=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
  "https://www.instagram.com/reel/DgbgI_kTC49/?utm_source=ig_web_copy_link&jplx=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
  "https://www.instagram.com/reel/Dflr3iQsrBJ/?utm_source=ig_web_copy_link&fqnt=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
  "https://www.instagram.com/reel/Df18uN1scbO/?utm_source=ig_web_copy_link&knvt=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
  "https://www.instagram.com/reel/DgHehIzTZnW/?utm_source=ig_web_copy_link&gwpx=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
  "https://www.instagram.com/reel/DeL7Gl-Ts0C/?utm_source=ig_web_copy_link",
  "https://www.instagram.com/reel/Ddn2tTXzhT4/?utm_source=ig_web_copy_link&avpt=MzRlODBiNWFlZA==",
];

const videoProjects: Project[] = videoLinks.map(
  (liveUrl, index) => {
    const number = index + 1;

    const video = `/images/projects/video-editing/editingvid-${number}.mp4`;
    const thumbnail = `/images/projects/video-editing/thum-${number}.png`;

    return {
      ...empty,

      slug: `video-editing-${String(number).padStart(2, "0")}`,
      title: `Video Editing ${String(number).padStart(2, "0")}`,

      categoryId: "video",
      category: "Video Editing",

      thumbnail,
      coverImage: thumbnail,

      shortDescription: `Video editing project ${number}.`,

      overview:
        "A video editing project showcasing visual storytelling, editing techniques, and creative presentation.",

      background:
        "Created as part of a collection of video editing works.",

      goals:
        "Presenting stories and visual content through engaging video editing.",

      role: "Video Editing",

      features: [],
      technologies: [],

      videoUrl: video,
      liveUrl,
      githubUrl: "",
    };
  }
);





// ==========================================
// ALL PROJECTS
// ==========================================

export const projects: Project[] = [
  // ==========================================
  // WEB DEVELOPMENT
  // ==========================================

  // 1. SMART URBAN
  {
    ...empty,
    slug: "smart-urban",
    title: "Smart Urban",
    categoryId: "web",
    category: "Web Development",

    thumbnail: "/images/projects/web/SmartUrban.png",
    coverImage: "/images/projects/web/SmartUrban.png",

    shortDescription:
      "Platform digital untuk pelaporan dan pemantauan permasalahan fasilitas umum di Kota Malang.",

    overview:
      "Smart Urban merupakan platform digital yang menghubungkan masyarakat, petugas, dan pemerintah dalam proses pelaporan permasalahan fasilitas umum. Platform ini dirancang untuk menciptakan proses pengaduan yang lebih transparan, terstruktur, dan mudah dipantau.",

    background:
      "Berawal dari permasalahan masyarakat yang sering mengalami kesulitan dalam menyampaikan laporan kerusakan fasilitas umum serta kurangnya kepastian mengenai tindak lanjut laporan yang telah disampaikan.",

    goals:
      "Membangun sistem pelaporan fasilitas umum yang mempermudah masyarakat menyampaikan aduan sekaligus membantu petugas dan pemerintah mengelola serta memantau laporan secara lebih efektif.",

    role: "Web Development",

    features: [],
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
    ],

    liveUrl: "https://smarturban.vercel.app/",
    githubUrl: "",
  },

  // 2. MAGANG-ERS
  {
    ...empty,
    slug: "magang-ers",
    title: "Magang-Ers",
    categoryId: "web",
    category: "Web Development",

    thumbnail: "/images/projects/web/Magang-Ers.png",
    coverImage: "/images/projects/web/Magang-Ers.png",

    shortDescription:
      "Platform informasi dan kesempatan magang yang membantu mahasiswa mempersiapkan diri memasuki dunia kerja.",

    overview:
      "Magang-Ers merupakan platform digital yang dirancang untuk menghubungkan mahasiswa dengan kesempatan magang. Website ini menyediakan informasi program magang, panduan peserta, serta sarana komunikasi untuk membantu pengguna memperoleh informasi yang dibutuhkan.",

    background:
      "Dibuat untuk membantu mahasiswa memperoleh akses informasi mengenai program magang serta memahami berbagai tahapan dan ketentuan yang perlu dipersiapkan sebelum mengikuti kegiatan magang.",

    goals:
      "Mempermudah mahasiswa dalam memperoleh informasi magang, memahami panduan pelaksanaan, dan mendapatkan pengalaman yang dapat mendukung kesiapan mereka menghadapi dunia kerja.",

    role: "Web Development",

    features: [],
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "Vercel",
    ],

    liveUrl: "https://we-magangers.vercel.app/",
    githubUrl: "",
  },

  // 3. BENDAHAREASY
  {
    ...empty,
    slug: "bendahareasy",
    title: "Bendahareasy",
    categoryId: "web",
    category: "Web Development",

    thumbnail: "/images/projects/web/Bendahareasy.png",
    coverImage: "/images/projects/web/Bendahareasy.png",

    shortDescription:
      "Website pengelolaan kas kelas untuk membantu bendahara mengatur dan memantau keuangan kelas.",

    overview:
      "Bendahareasy merupakan website yang berfokus pada pengelolaan keuangan kelas. Platform ini dirancang untuk membantu bendahara dalam mengelola administrasi kas kelas agar pencatatan keuangan menjadi lebih terorganisir.",

    background:
      "Pengelolaan kas kelas membutuhkan pencatatan yang teratur agar pemasukan, pengeluaran, dan kondisi keuangan kelas dapat diketahui dengan lebih mudah. Bendahareasy dikembangkan sebagai solusi digital untuk mendukung kebutuhan tersebut.",

    goals:
      "Membantu proses pengelolaan kas kelas menjadi lebih praktis, terstruktur, dan mudah dipantau serta mendukung transparansi informasi keuangan kelas.",

    role: "Web Development",

    features: [],
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "Vercel",
    ],

    liveUrl: "https://bendahara-sage.vercel.app/",
    githubUrl: "https://github.com/adan-appdev/bendahara",
  },

  // 4. TRAVORRIS
  {
    ...empty,
    slug: "travorris",
    title: "Travorris",
    categoryId: "web",
    category: "Web Development",

    thumbnail: "/images/projects/web/Traforris.png",
    coverImage: "/images/projects/web/Traforris.png",

    shortDescription:
      "Website eksplorasi wisata yang memperkenalkan berbagai destinasi menarik di Indonesia.",

    overview:
      "Travorris merupakan website bertema pariwisata yang dirancang untuk memperkenalkan keindahan dan keberagaman destinasi wisata Indonesia. Website ini menghadirkan pengalaman digital bagi pengguna untuk menjelajahi berbagai pilihan tempat wisata.",

    background:
      "Indonesia memiliki beragam destinasi wisata dengan keunikan dan daya tarik masing-masing. Travorris dikembangkan sebagai media digital untuk membantu pengguna mengenal dan menemukan inspirasi destinasi wisata.",

    goals:
      "Menghadirkan platform eksplorasi wisata yang informatif dan menarik secara visual serta membantu pengguna menemukan inspirasi perjalanan di berbagai daerah Indonesia.",

    role: "Web Development",

    features: [],
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
    ],

    liveUrl: "https://traveling-for-touris-54eq.vercel.app/",
    githubUrl: "https://github.com/adan-appdev/Mind_Ease",
  },

  // ==========================================
  // MOBILE APP DEVELOPMENT
  // ==========================================

  // MINDEASE
  {
    ...empty,
    slug: "MindEase",
    title: "MindEase",
    categoryId: "mobile",
    category: "App Mobile",

    thumbnail: "/images/projects/mobile/MindEase.png",
    coverImage: "/images/projects/mobile/MindEase.png",

    shortDescription:
      "Aplikasi curhat untuk kalian yang tidak punya tempat cerita",

    overview:
      "MindEase merupakan aplikasi untuk mencurahkan isi hati atau keluh kesah seseorang yang tidak memiliki siapapun untuk bercerita, serta untuk mengatur mood pengguna dan mendengarkan musik yang disarankan sesuai dengan mood peserta.",

    background:
      "Banyak remaja yang stress karena tidak punya tempat cerita dan berakhir melakukan tindakan yang tidak benar",

    goals:
      "Menghadirkan platform untuk remaja bisa bercerita sehari hari serta membahas masalah yang ada di kehidupan sehari hari",

    role: "App Development",

    features: [],
    technologies: [
      "Flutter",
      "Dart",
      "Gemini API",
      "Supabase",
      "MP3 API",
    ],

    liveUrl: "",
    githubUrl: "https://github.com/adan-appdev/Mind_Ease",
  },

  slot(
    "mobile",
    "Mobile App Development",
    "Project aplikasi lainnya",
    "mobile-slot"
  ),

  // ==========================================
  // GRAPHIC DESIGN
  // ==========================================

  ...graphicProjects,

  // ==========================================
  // VIDEO EDITING
  // ==========================================

  ...videoProjects,
  

];

// ==========================================
// PROJECT HELPERS
// ==========================================

export const getProject = (slug: string) =>
  projects.find(
    (project) => project.slug === slug && !project.placeholder
  );

export const realProjects = projects.filter(
  (project) => !project.placeholder
);
