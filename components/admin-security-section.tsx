"use client";

import { useState, type FormEvent } from "react";
import { portalErrorText, portalRequest } from "../lib/portal-client";
import { useLocale } from "./locale-provider";

/** Administrators change their own password here; the customer account pages are closed. */
export function AdminSecuritySection() {
  const { locale } = useLocale();
  const zh = locale === "zh";
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [confirm, setConfirm] = useState("");
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);
  const [changed, setChanged] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    setChanged(false);
    if (next !== confirm) {
      setProblem(zh ? "兩次輸入的密碼不一致。" : "The passwords do not match.");
      return;
    }
    if (next.length < 12) {
      setProblem(zh ? "新密碼至少需要 12 個字元。" : "Use at least 12 characters for the new password.");
      return;
    }
    setProblem(null);
    setBusy(true);
    try {
      await portalRequest("/password", {
        method: "POST",
        body: JSON.stringify({ currentPassword: current, newPassword: next }),
      });
      setCurrent("");
      setNext("");
      setConfirm("");
      setChanged(true);
    } catch (error) {
      setProblem(portalErrorText(error, locale));
    } finally {
      setBusy(false);
    }
  }

  const fields = [
    { label: zh ? "目前密碼" : "Current password", autoComplete: "current-password", value: current, set: setCurrent },
    { label: zh ? "新密碼" : "New password", autoComplete: "new-password", value: next, set: setNext },
    { label: zh ? "確認新密碼" : "Confirm new password", autoComplete: "new-password", value: confirm, set: setConfirm },
  ];
  return (
    <section className="portal-panel">
      <p className="portal-muted">
        {zh ? "變更後，其他裝置上的登入會被登出。" : "Changing your password signs out your other devices."}
      </p>
      <form className="portal-credit-form" onSubmit={submit}>
        {fields.map((field) => (
          <label className="portal-field" key={field.label}>
            {field.label}
            <input
              type="password"
              autoComplete={field.autoComplete}
              value={field.value}
              maxLength={128}
              required
              disabled={busy}
              onChange={(event) => field.set(event.target.value)}
            />
          </label>
        ))}
        {problem && <p className="portal-error" role="alert">{problem}</p>}
        {changed && (
          <p className="portal-note" role="status">
            {zh ? "密碼已更新。其他裝置的登入已登出。" : "Password updated. Other devices were signed out."}
          </p>
        )}
        <div className="portal-actions">
          <button className="portal-button" disabled={busy || !current || !next || !confirm}>
            {busy ? (zh ? "處理中…" : "Please wait…") : zh ? "更新密碼" : "Update password"}
          </button>
        </div>
      </form>
    </section>
  );
}
