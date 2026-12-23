"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { API_PLATFORM_COPY, API_PLATFORM_LINKS } from "../lib/api-platform";
import {
  portalErrorText,
  portalRequest,
  safeAccountReturn,
  type PortalUser,
} from "../lib/portal-client";
import { useLocale } from "./locale-provider";

/** Sign-in for administrators. Customers have their accounts on the AI API platform. */
export function AuthForm() {
  const { locale } = useLocale();
  const zh = locale === "zh";
  const platform = API_PLATFORM_COPY[zh ? "zh-Hant" : "en"];
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<unknown>(null);
  const [signedIn, setSignedIn] = useState<PortalUser | null>(null);
  const controller = useRef<AbortController | null>(null);
  const inFlight = useRef(false);
  const [returnPath, setReturnPath] = useState("/admin");

  useEffect(() => {
    // Read optional return navigation only after hydration.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setReturnPath(
      safeAccountReturn(
        new URLSearchParams(window.location.search).get("next"),
      ),
    );
    return () => controller.current?.abort();
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current) return;
    inFlight.current = true;
    setError(null);
    setBusy(true);
    const abort = new AbortController();
    controller.current = abort;
    try {
      const result = await portalRequest<{ user: PortalUser }>("/auth/login", {
        method: "POST",
        signal: abort.signal,
        body: JSON.stringify({ email: email.trim(), password }),
      });
      setPassword("");
      setSignedIn(result.user);
    } catch (cause) {
      if (!abort.signal.aborted) setError(cause);
    } finally {
      inFlight.current = false;
      if (!abort.signal.aborted) setBusy(false);
    }
  }

  return (
    <main
      id="main-content"
      className="platform-page portal-page portal-auth-page"
    >
      <section className="portal-auth-story">
        <h1>{zh ? "管理後台" : "Administration"}</h1>
        <p>
          {zh
            ? "這個登入頁只供 Power Champion 管理員使用。要使用模型、建立 API 金鑰或管理帳戶，請前往 AI API 平台。"
            : "This sign-in is for Power Champion administrators. To use models, create API keys or manage your account, go to the AI API platform."}
        </p>
        <a href={API_PLATFORM_LINKS.home}>{platform.open}</a>
      </section>
      <section
        className="portal-panel portal-auth-card"
        aria-labelledby="auth-title"
      >
        <h2 id="auth-title">{zh ? "管理員登入" : "Administrator sign-in"}</h2>
        {signedIn ? (
          <div className="portal-auth-success" role="status">
            <p>
              {zh
                ? `已登入為 ${signedIn.email}。`
                : `You are signed in as ${signedIn.email}.`}
            </p>
            {signedIn.role === "admin" ? (
              <Link className="portal-button" href={returnPath}>
                {zh ? "開啟管理後台" : "Open administration"}
              </Link>
            ) : (
              <>
                <p>
                  {zh
                    ? "這個帳號沒有管理後台權限。"
                    : "This account does not have administration permissions."}
                </p>
                <a className="portal-button" href={API_PLATFORM_LINKS.home}>
                  {platform.open}
                </a>
              </>
            )}
          </div>
        ) : (
          <>
            <form onSubmit={submit} className="portal-form">
              <label className="portal-field">
                {zh ? "電子郵件" : "Email"}
                <input
                  type="email"
                  autoComplete="email"
                  value={email}
                  maxLength={254}
                  required
                  disabled={busy}
                  onChange={(event) => setEmail(event.target.value)}
                />
              </label>
              <label className="portal-field">
                {zh ? "密碼" : "Password"}
                <input
                  type="password"
                  autoComplete="current-password"
                  value={password}
                  maxLength={128}
                  required
                  disabled={busy}
                  onChange={(event) => setPassword(event.target.value)}
                />
              </label>
              {error !== null && (
                <p className="portal-error" role="alert">
                  {portalErrorText(error, locale)}
                </p>
              )}
              <button
                className="portal-button"
                type="submit"
                disabled={busy || !email.trim() || !password}
              >
                {busy
                  ? zh
                    ? "處理中…"
                    : "Please wait…"
                  : zh
                    ? "登入"
                    : "Sign in"}
              </button>
            </form>
            <p className="portal-hint">
              {zh ? "無法登入？" : "Trouble signing in?"}{" "}
              <a href="mailto:info@powerchampion.org">
                {zh ? "聯絡我們" : "Contact us"}
              </a>
            </p>
          </>
        )}
      </section>
    </main>
  );
}
