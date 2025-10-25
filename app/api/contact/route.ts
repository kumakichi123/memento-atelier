import { NextRequest } from "next/server";
import { notify } from "@/lib/mailer";

export const runtime = "edge";

export async function POST(req: NextRequest){
  const form = await req.formData();
  const email = String(form.get("email")||"").trim();
  const message = String(form.get("message")||"");
  if(!email || !message) return new Response("bad", {status:400});
  const esc = (s:string)=>s.replace(/[<>&]/g, c=>({"<":"&lt;",">":"&gt;","&":"&amp;"}[c] as string));
  const html = `
    <p>お問い合わせが届きました。</p>
    <ul>
      <li>from: ${email}</li>
      <li>message:</li>
    </ul>
    <pre>${esc(message)}</pre>`;
  await notify(process.env.OWNER_EMAIL!, "【お問い合わせ】新規", html);
  return new Response("ok");
}
