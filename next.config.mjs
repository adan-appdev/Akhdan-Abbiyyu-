/** @type {import('next').NextConfig} */
import { existsSync } from "node:fs";

// logo dicek saat build/dev start, agar tidak ada request 404 bila belum ada
const hasLogo = existsSync("public/images/logo.png") ? "1" : "";

export default { env: { HAS_LOGO: hasLogo }, images: { formats: ["image/avif", "image/webp"] } };
