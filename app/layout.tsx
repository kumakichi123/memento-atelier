import "./globals.css";

export const metadata = {
  title: process.env.SITE_NAME || "memento atelier",
  description: "写真→AI変換→プリント β登録LP",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body className="min-h-screen bg-[#F4F1FA] text-[#111]">
        <header className="fixed inset-x-0 top-0 z-50 border-b border-white/50 bg-[#F4F1FA]/85 backdrop-blur">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5">
            <a href="/" className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-[#E9D5FF] via-[#FDE1FF] to-[#C7D2FE]" />
              <div className="text-lg font-semibold tracking-widest">memento atelier</div>
            </a>
            <nav className="flex gap-4 text-sm">
              <a href="/beta" className="rounded-full bg-gray-700 px-4 py-2 text-white">β登録</a>
              <a href="/contact" className="px-3 py-2 text-gray-700 transition hover:text-gray-900">お問い合わせ</a>
              <a href="/terms" className="px-3 py-2 text-gray-700 transition hover:text-gray-900">利用規約</a>
            </nav>
          </div>
        </header>
        <div className="pt-28">
          {children}
        </div>
        <footer className="mx-auto max-w-6xl px-4 py-10 text-sm text-gray-600">
          <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
            <div>© {new Date().getFullYear()} {process.env.SITE_NAME}</div>
            <div className="flex gap-4">
              <a href="/terms" className="hover:underline">利用規約</a>
              <a href="/contact" className="hover:underline">お問い合わせ</a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
