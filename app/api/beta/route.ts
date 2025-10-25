import { NextRequest } from "next/server";
import { notify } from "@/lib/mailer";

export const runtime = "edge";

export async function POST(req: NextRequest){
  const form = await req.formData();
  const email = String(form.get("email")||"").trim();
  const usecase = String(form.get("usecase")||"");
  if(!email) return new Response("bad", {status:400});
  const html = `
    <p>β登録が届きました。</p>
    <ul>
      <li>email: ${email}</li>
      <li>usecase: ${usecase}</li>
      <li>from: ${process.env.SITE_URL}</li>
    </ul>`;
  await notify(process.env.OWNER_EMAIL!, "【β登録】新規", html);
  return new Response("ok");
}
