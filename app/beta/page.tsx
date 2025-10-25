"use client";
import { useState } from "react";

export default function Beta() {
  const [loading,setLoading]=useState(false);
  const [done,setDone]=useState(false);
  async function onSubmit(e:React.FormEvent<HTMLFormElement>){
    e.preventDefault(); setLoading(true);
    const fd = new FormData(e.currentTarget);
    const res = await fetch("/api/beta",{method:"POST", body:fd});
    setLoading(false); setDone(res.ok);
  }
  return (
    <main className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="text-2xl md:text-3xl font-semibold">β登録（通知のみ / 無料）</h1>
      <p className="mt-2 text-gray-700">開始時期：11月上旬。登録者から順にご案内。いつでも解除可。</p>
      {done ? (
        <div className="mt-6 rounded-2xl bg-green-50 border border-green-200 p-4">登録を受け付けました。開始時にメールします。</div>
      ) : (
        <form onSubmit={onSubmit} className="mt-6 space-y-4">
          <div>
            <label className="block text-sm">メールアドレス</label>
            <input required name="email" type="email" className="mt-1 w-full rounded-xl border px-4 py-3" placeholder="you@example.com" />
          </div>
          <div>
            <label className="block text-sm">用途（任意）</label>
            <select name="usecase" className="mt-1 w-full rounded-xl border px-4 py-3">
              <option value="">未選択</option>
              <option>家族写真</option><option>カップル記念</option><option>インテリア</option>
            </select>
          </div>
          <button disabled={loading} className="rounded-xl bg-gray-700 px-6 py-3 text-white">{loading?"送信中...":"登録する"}</button>
          <p className="text-xs text-gray-500">著名人・他者作品・成人向けは不可。権利にご注意ください。</p>
        </form>
      )}
    </main>
  );
}
