"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useState, type FormEvent } from "react";
import { findAccount } from "@/lib/auth";
import { requestPasswordReset } from "@/lib/store";
import s from "../login/login.module.css";

export function ResetForm() {
  const id = useId();
  const [username, setUsername] = useState("");
  const [error, setError] = useState("");
  const [sentFor, setSentFor] = useState<string | null>(null);
  const ready = username.trim() !== "";

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!ready) {
      setError("Enter your username.");
      return;
    }
    const account = findAccount(username);
    if (account) requestPasswordReset(account.username, account.name);
    // Same answer whether or not the account exists, so the page does not reveal who has one.
    setSentFor(username.trim());
  }

  return (
    <section className={s.card} aria-labelledby={`${id}-title`}>
      <h1 id={`${id}-title`} className="sr-only">
        Reset your UT ACE password
      </h1>
      <Image src="/images/ace-logo.svg" alt="UT ACE" width={293} height={85} className={s.logo} priority />

      {sentFor === null ? (
        <>
          <p className={s.description}>
            <b>Forgot your password?</b> Enter your username. Your site admin gets the request and contacts you with a new
            password.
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
                    placeholder="Your username"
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
            </div>
            <p className={s.message} role="alert" id={`${id}-error`}>
              {error}
            </p>
            <button type="submit" className={s.submit} data-ready={ready}>
              Send Request
            </button>
          </form>
          <Link href="/login" className={`${s.forgot} ${s.back}`}>
            Back to Log In
          </Link>
        </>
      ) : (
        <div className={s.done} role="status">
          <h2>Request sent</h2>
          <p>
            If <b>{sentFor}</b> is a UT ACE account, your site admin will contact you to set a new password.
          </p>
          <p className={s.doneNote}>In this prototype, the request shows up in the admin account&apos;s notifications.</p>
          <Link href="/login" className={`${s.submit} ${s.doneLink}`} data-ready="true">
            Back to Log In
          </Link>
        </div>
      )}
    </section>
  );
}
