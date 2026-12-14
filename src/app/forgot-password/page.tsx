import type { Metadata } from "next";
import Image from "next/image";
import s from "../login/login.module.css";
import { ResetForm } from "./ResetForm";

export const metadata: Metadata = {
  title: "Forgot Password",
};

export default function ForgotPasswordPage() {
  return (
    <div className={s.page}>
      <Image src="/images/login-art.webp" alt="" fill priority sizes="100vw" className={s.art} />
      <header className={s.header}>
        <Image
          src="/images/ut-logo.webp"
          alt="United Tractors, member of Astra"
          width={250}
          height={50}
          priority
          className={s.utLogo}
        />
        <Image src="/images/moving-as-one.webp" alt="Moving as one" width={169} height={51} className={s.tagline} />
      </header>
      <main className={s.main}>
        <ResetForm />
      </main>
    </div>
  );
}
