"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { FormEvent, Suspense, useState } from "react";
import { createClient } from "@/lib/supabase/client";

function LoginForm() {
  const params = useSearchParams();
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [busy,setBusy] = useState(false);
  const [error,setError] = useState(params.get("message") || "");
  async function submit(e: FormEvent) {
    e.preventDefault(); setBusy(true); setError("");
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({email:email.trim().toLowerCase(),password});
    if (error) setError(error.message.includes("Email not confirmed") ? "Please verify your email before logging in." : "Email or password is incorrect.");
    else window.location.assign("/dashboard");
    setBusy(false);
  }
  return <section className="auth-card"><h1>Welcome back</h1><p className="sub">Log in to continue to your personal dashboard.</p>
    {error && <div className="notice error">{error}</div>}
    <form onSubmit={submit}>
      <label className="field"><span>Email address</span><input type="email" required autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com"/></label>
      <label className="field"><span>Password</span><input type="password" required autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Your password"/></label>
      <button className="btn full" disabled={busy}>{busy ? "Logging in..." : "Log in"}</button>
    </form><p className="auth-foot">New to Re-Prosociely? <Link href="/signup">Create an account</Link></p>
  </section>;
}
export default function LoginPage() {
  return <><header className="topbar"><Link className="brand" href="/">Re-<span>Prosociely</span></Link><nav className="nav"><Link href="/">Home</Link><Link href="/signup">Sign up</Link></nav></header><main className="auth-wrap"><Suspense fallback={<div className="auth-card">Loading...</div>}><LoginForm/></Suspense></main></>;
}
