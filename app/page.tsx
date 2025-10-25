const steps = [
  {
    title: "写真をアップロード",
    description: "長辺2000px以上のJPEGがおすすめ。スマホで撮影したお気に入りでも問題ありません。",
  },
  {
    title: "スタイルをリクエスト",
    description: "昭和レトロやイラスト風など、仕上げたいムードを選択。細かな要望はメモ欄に記入できます。",
  },
  {
    title: "プレビューをチェック",
    description: "AIが生成した案を共有。β期間中は無料でリテイク1回まで対応します。",
  },
  {
    title: "仕立ててお届け",
    description: "国内工房でプリント＆仕立て。検品後、最短3営業日でご指定住所に直送します。",
  },
];

export default function Page() {
  return (
    <main className="relative overflow-hidden">
      <section className="relative -mt-28 h-[min(92vh,760px)] min-h-[560px] overflow-hidden pt-28">
        <video
          className="absolute inset-0 h-full w-full object-cover"
          src="/hero.mp4"
          autoPlay
          muted
          loop
          playsInline
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/30 to-black/75" />
        <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-[#fef3ff]/25 blur-3xl animate-blob" />
        <div className="pointer-events-none absolute -bottom-56 right-1/4 h-96 w-96 rounded-full bg-[#c7d2ff]/25 blur-3xl animate-blob-fast" />
        <div className="relative z-10 mx-auto flex h-full max-w-4xl flex-col items-center justify-center gap-6 px-4 text-center text-white">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-5 py-2 text-xs uppercase tracking-[0.28em]">
            AI × 仕立ての新しいアトリエ
          </span>
          <div className="relative">
            <span className="pointer-events-none absolute -inset-7 rounded-full bg-white/10 blur-3xl" />
            <h1 className="relative text-4xl font-semibold uppercase tracking-[0.18em] text-white drop-shadow-[0_20px_35px_rgba(0,0,0,0.55)] md:text-5xl">
              <span className="relative inline-flex items-center gap-4">
                <span className="inline-flex h-2 w-12 rounded-full bg-gradient-to-r from-[#fde68a] via-white to-[#c7d2fe] opacity-80" />
                <span className="bg-gradient-to-r from-white via-[#f4f4ff] to-[#cbd5ff] bg-clip-text text-transparent">
                  memento atelier
                </span>
                <span className="inline-flex h-2 w-12 rounded-full bg-gradient-to-r from-[#c7d2fe] via-white to-[#fde68a] opacity-80" />
              </span>
            </h1>
          </div>
          <p className="max-w-2xl text-sm leading-relaxed text-white/85 md:text-base">
            家族写真・カップル写真・推し活ショットを、AIがあなた好みのスタイルに変換。<br />
            仕上げは職人が丁寧に仕立て、ポーチやTシャツ、額装にしてお届けします。
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-4">
            <a
              href="/beta"
              className="inline-flex items-center gap-3 rounded-full bg-white px-8 py-3 text-sm font-semibold text-gray-900 shadow-lg shadow-black/25 transition hover:translate-y-[-2px]"
            >
              β登録する（無料）
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-gray-900 text-xs text-white">
                →
              </span>
            </a>
          </div>
        </div>
      </section>

      <section id="flow" className="relative mx-auto max-w-6xl px-4 py-24">
        <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-32 bg-gradient-to-b from-transparent via-white/40 to-transparent" />
        <div className="relative overflow-hidden rounded-[3rem] border border-white/60 bg-white/85 shadow-2xl shadow-indigo-100/60 backdrop-blur">
          <div className="pointer-events-none absolute -top-36 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-[#e0e7ff]/40 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-44 left-10 h-80 w-80 rounded-full bg-[#fde68a]/30 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 right-16 h-64 w-64 rounded-full bg-[#bbf7d0]/30 blur-3xl" />
          <div className="relative px-8 py-16 md:px-14">
            <div className="flex flex-col items-center gap-4 text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-gray-200/80 bg-white/70 px-5 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-gray-600">
                Flow
              </span>
              <h2 className="text-2xl font-semibold text-gray-900 md:text-3xl">完成までのステップ</h2>
              <p className="max-w-2xl text-sm text-gray-600 md:text-base">
                すべてオンラインで完結。β登録者さまには専用チャットでスタイリストが伴走します。
              </p>
            </div>
            <div className="mt-12 grid gap-6 md:grid-cols-4">
              {steps.map((step, index) => (
                <div
                  key={step.title}
                  className="group relative overflow-hidden rounded-3xl border border-gray-200/70 bg-gradient-to-br from-white via-white to-[#f3f4ff] p-6 shadow-lg transition duration-500 hover:-translate-y-3 hover:border-gray-300 hover:shadow-2xl"
                >
                  <div className="pointer-events-none absolute -right-10 top-6 h-20 w-20 rounded-full bg-[#c7d2fe]/30 blur-2xl transition duration-500 group-hover:scale-125" />
                  <div className="pointer-events-none absolute -bottom-12 -left-6 h-24 w-24 rounded-full bg-[#fde68a]/25 blur-3xl transition duration-500 group-hover:translate-x-3 group-hover:translate-y-2" />
                  <div className="relative flex items-center justify-between text-xs uppercase tracking-[0.28em] text-gray-500">
                    Step {index + 1}
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-gray-900 text-sm font-semibold text-white shadow-inner shadow-black/30">
                      {index + 1}
                    </span>
                  </div>
                  <div className="relative mt-4 text-lg font-semibold text-gray-900">{step.title}</div>
                  <p className="relative mt-3 text-sm leading-relaxed text-gray-600">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
