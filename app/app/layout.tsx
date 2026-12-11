import "./globals.css";
export const metadata = { title: "e-SPKL", description: "Sistem Surat Lembur" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
