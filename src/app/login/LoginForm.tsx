"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useId, useState, type FormEvent } from "react";
import { Icon } from "@/components/Icon";
import { demoAccounts, homeFor, signIn, useSession } from "@/lib/auth";
import s from "./login.module.css";

export function LoginForm() {
  const router = useRouter();
  const session = useSession();
  const id = useId();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState("");
  const [note, setNote] = useState("");

  useEffect(() => {
    if (session) router.replace(homeFor(session.role));
  }, [session, router]);

  const ready = username.trim() !== "" && password !== "";

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!ready) {
      setError("Enter your username and password.");
      return;
    }
    const next = signIn(username, password, remember);
    if (!next) {
      setError("Username or password is incorrect.");
      return;
    }
    router.replace(homeFor(next.role));
  }

  return (
    <section className={s.card} aria-labelledby={`${id}-title`}>
      <h1 id={`${id}-title`} className="sr-only">
        Log in to UT ACE
      </h1>
      <Image src="/images/ace-logo.svg" alt="UT ACE" width={293} height={85} className={s.logo} priority />
      <p className={s.description}>
        <b>Sistem Manajemen Karbon</b> berbasis <b><i>machine learning</i></b> yang dirancang untuk merevolusi
        efisiensi operasional alat berat sekaligus mendukung target nol emisi karbon.
      </p>

      <form className={s.form} onSubmit={onSubmit} noValidate data-ready={ready}>
        <div className={s.fields}>
          <div className={s.field}>
            <label htmlFor={`${id}-user`} className={s.label}>
              USERNAME
            </label>
            <div className={s.control}>
              <input
                id={`${id}-user`}
                name="username"
                autoComplete="username"
                placeholder="Masukan NISN untuk masuk ke aplikasi"
                value={username}
                onChange={(e) => {
                  setUsername(e.target.value);
                  setError("");
                }}
                aria-invalid={error !== ""}
                aria-describedby={error ? `${id}-error` : undefined}
              />
            </div>
          </div>
          <div className={s.field}>
            <label htmlFor={`${id}-pass`} className={s.label}>
              PASSWORD
            </label>
            <div className={`${s.control} ${s.controlPassword}`}>
              <input
                id={`${id}-pass`}
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                placeholder="Masukan NISN untuk masuk ke aplikasi"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError("");
                }}
                aria-invalid={error !== ""}
                aria-describedby={error ? `${id}-error` : undefined}
              />
              <button
                type="button"
                className={s.reveal}
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                aria-pressed={showPassword}
              >
                {showPassword ? (
                  <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden>
                    <path
                      d="M10 4.5c-4 0-7.1 2.6-8.3 5.5 1.2 2.9 4.3 5.5 8.3 5.5s7.1-2.6 8.3-5.5C17.1 7.1 14 4.5 10 4.5Zm0 9a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7Zm0-5.3a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6Z"
                      fill="#c4c4c4"
                    />
                  </svg>
                ) : (
                  <Icon name="eye-off" size={20} />
                )}
              </button>
            </div>
          </div>
        </div>

        <div className={s.row}>
          <label className={s.remember}>
            <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
            <span className={s.box} aria-hidden>
              {remember && <Icon name="checkbox" size={23} />}
            </span>
            Remember Me
          </label>
          <button
            type="button"
            className={s.forgot}
            onClick={() => setNote("Password reset is not part of this front-end prototype. Use a demo account below.")}
          >
            Forgot Password?
          </button>
        </div>

        <p className={s.message} role="alert" id={`${id}-error`}>
          {error || note}
        </p>

        <button type="submit" className={s.submit} data-ready={ready}>
          Log In
        </button>
      </form>

      <p className={s.demo}>
        Demo accounts:{" "}
        {demoAccounts.map((a, i) => (
          <span key={a.username}>
            {i > 0 && " · "}
            {a.role} <code>{a.username}</code> / <code>{a.password}</code>
          </span>
        ))}
      </p>
    </section>
  );
}
