"use client";
import { useState } from "react";

export default function Contact(){
  const [loading,setLoading]=useState(false);
  const [done,setDone]=useState(false);
  async function onSubmit(e:React.FormEvent<HTMLFormElement>){
    e.preventDefault(); setLoading(true);
    const fd = new FormData(e.currentTarget);
    const res = await fetch("/api/contact",{method:"POST", body:fd});
    setLoading(false); setDone(res.ok);
  }
  return (
    <main className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="text-2xl md:text-3xl font-semibold">お問い合わせ</h1>
      {done ? (
        <div className="mt-6 rounded-2xl bg-green-50 border border-green-200 p-4">送信しました。返信までお待ちください。</div>
      ) : (
        <form onSubmit={onSubmit} className="mt-6 space-y-4">
          <div>
            <label className="block text-sm">メールアドレス</label>
            <input required name="email" type="email" className="mt-1 w-full rounded-xl border px-4 py-3" />
          </div>
          <div>
            <label className="block text-sm">内容</label>
            <textarea required name="message" rows={6} className="mt-1 w-full rounded-xl border px-4 py-3" />
          </div>
          <button disabled={loading} className="rounded-xl bg-gray-700 px-6 py-3 text-white">{loading?"送信中...":"送信"}</button>
        </form>
      )}
    </main>
  );
}
