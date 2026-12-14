export const contact = {
  /** Kode negara, hanya angka, tanpa +, spasi, atau strip. Contoh format: 62XXXXXXXXXXX */
  whatsappNumber: "https://wa.me/6282140794141",
  whatsappMessage: "Halo Akhdan, saya tertarik untuk berdiskusi mengenai project atau peluang kerja sama.",
  email: "akhdanabbiyyu2@gmail.com",
  github: "https://github.com/adan-appdev",
  linkedin: "https://www.linkedin.com/in/akhdan-abbiyyu-580a01314?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  instagram: "https://www.instagram.com/xdhanci?avpt=MWZqM284aHVtYzFrMg==",
};

export const whatsappUrl = () => {
  const n = contact.whatsappNumber.replace(/\D/g, "");
  return n ? `https://wa.me/${n}?text=${encodeURIComponent(contact.whatsappMessage)}` : "";
};
