"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { isBannedPassword } from "@/lib/bannedPasswords";

const AVATARS = [
  "🎮", "🕹️", "👾", "🎯", "🏆", "⚔️",
  "🛡️", "🧙", "🐉", "🚀", "🌟", "🎲",
];

type LoginFormProps = {
  signupEnabled: boolean;
};

export default function LoginForm({ signupEnabled }: LoginFormProps) {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [avatar, setAvatar] = useState("🎮");
  const [inviteCode, setInviteCode] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (mode === "signup" && !signupEnabled) {
      setError("Signup is not available");
      return;
    }

    if (mode === "signup" && password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    if (mode === "signup" && password.length < 12) {
      setError("Password must be at least 12 characters");
      return;
    }
    if (mode === "signup" && isBannedPassword(password)) {
      setError("Password is too common. Please choose a more unique password.");
      return;
    }

    setLoading(true);

    const endpoint =
      mode === "login" ? "/api/auth/login" : "/api/auth/signup";
    const body =
      mode === "login"
        ? { name, password }
        : { name, password, avatar, inviteCode };

    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    if (res.ok) {
      router.push("/");
      router.refresh();
    } else {
      const data = await res.json();
      setError(data.error || `${mode === "login" ? "Login" : "Sign up"} failed`);
    }
    setLoading(false);
  }

  function switchMode() {
    if (!signupEnabled) {
      return;
    }

    setMode(mode === "login" ? "signup" : "login");
    setError("");
    setConfirmPassword("");
    setInviteCode("");
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--color-bg)]">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <span className="text-5xl block mb-3">🎮</span>
          <h1 className="text-2xl font-bold">Game Club</h1>
          <p className="text-sm text-[var(--color-text-muted)] mt-1">
            {mode === "login" ? "Sign in to continue" : "Create your account"}
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl p-6"
        >
          {error && (
            <div className="bg-[var(--color-danger)]/10 border border-[var(--color-danger)]/30 text-[var(--color-danger)] text-sm rounded-lg px-3 py-2 mb-4">
              {error}
            </div>
          )}

          <div className="mb-4">
            <label className="block text-sm text-[var(--color-text-muted)] mb-1">
              Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              autoFocus
              className="w-full bg-[var(--color-bg)] border border-[var(--color-border)] rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[var(--color-primary)]"
              placeholder="Enter your name"
            />
          </div>

          <div className={mode === "signup" ? "mb-4" : "mb-2"}>
            <label className="block text-sm text-[var(--color-text-muted)] mb-1">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full bg-[var(--color-bg)] border border-[var(--color-border)] rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[var(--color-primary)]"
              placeholder="Enter your password"
            />
          </div>

          {mode === "login" && (
            <div className="mb-6 text-right">
              <Link
                href="/forgot-password"
                aria-label="Reset your password"
                className="text-sm text-[var(--color-primary)] hover:underline"
              >
                Forgot password?
              </Link>
            </div>
          )}

          {mode === "signup" && (
            <>
              <div className="mb-4">
                <label className="block text-sm text-[var(--color-text-muted)] mb-1">
                  Confirm Password
                </label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  className="w-full bg-[var(--color-bg)] border border-[var(--color-border)] rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[var(--color-primary)]"
                  placeholder="Confirm your password"
                />
              </div>

              <div className="mb-6">
                <label className="block text-sm text-[var(--color-text-muted)] mb-1">
                  Avatar
                </label>
                <div className="flex flex-wrap gap-2">
                  {AVATARS.map((a) => (
                    <button
                      key={a}
                      type="button"
                      onClick={() => setAvatar(a)}
                      className={`text-2xl p-1.5 rounded-lg transition-colors ${
                        avatar === a
                          ? "bg-[var(--color-primary)]/20 ring-2 ring-[var(--color-primary)]"
                          : "hover:bg-[var(--color-surface-hover)]"
                      }`}
                    >
                      {a}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm text-[var(--color-text-muted)] mb-1">
                  Invite Code
                </label>
                <input
                  type="text"
                  value={inviteCode}
                  onChange={(e) => setInviteCode(e.target.value)}
                  required
                  className="w-full bg-[var(--color-bg)] border border-[var(--color-border)] rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[var(--color-primary)]"
                  placeholder="Enter your invite code"
                />
              </div>
            </>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white text-sm rounded-lg font-medium transition-colors disabled:opacity-50"
          >
            {loading
              ? mode === "login"
                ? "Signing in..."
                : "Creating account..."
              : mode === "login"
                ? "Sign In"
                : "Create Account"}
          </button>

          {signupEnabled && (
            <div className="mt-4 text-center">
              <button
                type="button"
                onClick={switchMode}
                className="text-sm text-[var(--color-primary)] hover:underline"
              >
                {mode === "login"
                  ? "Don't have an account? Sign up"
                  : "Already have an account? Sign in"}
              </button>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
