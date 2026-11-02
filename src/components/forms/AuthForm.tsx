"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Eye, EyeOff, LockKeyhole, ShieldAlert } from "lucide-react";
import { isValidEmail } from "@/lib/utils";
type FormMode = "login" | "register";
export function AuthForm({ mode }: { mode: FormMode }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [accepted, setAccepted] = useState(false);
  const [errors, setErrors] = useState<Record<string,string>>({});
  const [notice, setNotice] = useState("");
  const registering = mode === "register";
  const inputClass = "field mt-2";
  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: Record<string,string> = {};
    if (registering && name.trim().length<2) nextErrors.name="Please enter your full name.";
    if (!isValidEmail(email.trim())) nextErrors.email="Please enter a valid email address.";
    if (password.length<8) nextErrors.password="Password must be at least 8 characters.";
    if (registering && password!==confirm) nextErrors.confirm="Passwords do not match.";
    if (registering && !accepted) nextErrors.accepted="Please review and accept the demonstration terms.";
    setErrors(nextErrors);
    if (!Object.keys(nextErrors).length) setNotice("Inputs validated. This is a demonstration: no account was created, no login occurred, and your details were not transmitted or saved.");
    else setNotice("");
  }
  return <div className="mx-auto max-w-[520px] rounded-[26px] border border-[#345083] bg-[linear-gradient(145deg,#182950,#0d1837)] p-6 shadow-subtle sm:p-9"><div className="mb-7 flex size-12 items-center justify-center rounded-xl bg-cyan/10 text-cyan"><LockKeyhole size={24}/></div><h2 className="text-2xl font-extrabold">{registering ? "Create your account" : "Welcome back"}</h2><p className="mt-2 text-[13px] leading-6 text-quiet">{registering ? "Complete the form to preview the registration experience." : "Preview the sign-in flow with local-only form validation."}</p>
    <div className="my-6 flex items-start gap-2 rounded-xl border border-amber-300/25 bg-amber-200/5 p-3 text-[11px] leading-5 text-amber-100"><ShieldAlert size={16} className="mt-0.5 shrink-0"/> Demo form only. Please do not enter a real password or sensitive identity information.</div>
    <form onSubmit={submit} noValidate className="space-y-5">
      {registering && <div><label htmlFor="auth-name" className="text-[13px] font-semibold">Full name</label><input id="auth-name" autoComplete="name" className={inputClass} value={name} onChange={e=>setName(e.target.value)} aria-invalid={!!errors.name} aria-describedby={errors.name?"auth-name-error":undefined} placeholder="Your full name" required/><p id="auth-name-error" className="mt-1 text-xs text-rose-300">{errors.name}</p></div>}
      <div><label htmlFor="auth-email" className="text-[13px] font-semibold">Email address</label><input id="auth-email" type="email" autoComplete="email" className={inputClass} value={email} onChange={e=>setEmail(e.target.value)} aria-invalid={!!errors.email} aria-describedby={errors.email?"auth-email-error":undefined} placeholder="you@example.com" required/><p id="auth-email-error" className="mt-1 text-xs text-rose-300">{errors.email}</p></div>
      <div><label htmlFor="auth-password" className="text-[13px] font-semibold">{registering ? "Create a password" : "Password"}</label><div className="relative"><input id="auth-password" type={showPassword?"text":"password"} autoComplete={registering?"new-password":"current-password"} className={`${inputClass} pr-12`} value={password} onChange={e=>setPassword(e.target.value)} aria-invalid={!!errors.password} aria-describedby={errors.password?"auth-password-error":undefined} placeholder="At least 8 characters" required/><button type="button" onClick={()=>setShowPassword(v=>!v)} className="absolute right-3 top-1/2 flex size-9 -translate-y-[35%] items-center justify-center text-quiet hover:text-white" aria-label={showPassword?"Hide password":"Show password"}>{showPassword?<EyeOff size={18}/>:<Eye size={18}/>}</button></div><p id="auth-password-error" className="mt-1 text-xs text-rose-300">{errors.password}</p></div>
      {registering && <div><label htmlFor="auth-confirm" className="text-[13px] font-semibold">Confirm password</label><input id="auth-confirm" type="password" autoComplete="new-password" className={inputClass} value={confirm} onChange={e=>setConfirm(e.target.value)} aria-invalid={!!errors.confirm} aria-describedby={errors.confirm?"auth-confirm-error":undefined} placeholder="Repeat your password" required/><p id="auth-confirm-error" className="mt-1 text-xs text-rose-300">{errors.confirm}</p></div>}
      {registering && <label className="flex items-start gap-3 text-[12px] leading-6 text-quiet"><input type="checkbox" className="mt-1.5 accent-cyan" checked={accepted} onChange={e=>setAccepted(e.target.checked)} aria-invalid={!!errors.accepted}/>I have read the <Link href="/terms" className="text-cyan hover:underline">demonstration terms</Link> and <Link href="/privacy" className="text-cyan hover:underline">privacy information</Link>.</label>}
      {errors.accepted && <p role="alert" className="text-xs text-rose-300">{errors.accepted}</p>}
      <button type="submit" className="btn-primary w-full">{registering?"Validate Registration":"Validate Login"}<ArrowRight size={17}/></button>
      <p role="status" aria-live="polite" className="text-xs leading-6 text-cyan">{notice}</p>
    </form>
    <p className="mt-6 text-center text-[13px] text-quiet">{registering?"Already have an account?":"New to the platform?"} <Link className="font-bold text-cyan hover:underline" href={registering?"/login":"/register"}>{registering?"Log in":"Register"}</Link></p>
  </div>;
}
