"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { Button } from "@/components/ui/button";
import { LoginDto } from "@/lib/dto/login.dto";
import Field from "@/components/auth/Field";

const resolver = classValidatorResolver(LoginDto);

export default function LoginPage() {
  const { register, handleSubmit, formState: { errors } } = useForm<LoginDto>({
    resolver,
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = () => alert("Ready to send to backend");
  const social = () => alert("Social sign-in is not connected yet");

  return (
    <main className="grid h-dvh overflow-hidden bg-neutral-100 text-neutral-950 lg:grid-cols-[5fr_4fr] lg:grid-rows-1">
      {/* Photo panel, hidden on small screens. Put login.jpg in /public */}
      <section
        className="hidden flex-col justify-end gap-6 bg-neutral-950 bg-cover bg-top p-10 text-white lg:flex"
        style={{ backgroundImage: "linear-gradient(transparent 40%, #0a0a0a 75%), url(/auth_hero.jpg)" }}
      >
        <span className="h-0.5 w-6 bg-white" />
        <h2 className="font-sans text-5xl font-normal normal-case leading-tight">
          Witness the<br /><em className="font-semibold">Extraordinary.</em>
        </h2>
        <p className="max-w-md text-neutral-300">
          Tessera bridges the gap between digital security and physical wonder. Your gateway to the world&rsquo;s most coveted stages.
        </p>
        <p className="flex items-center gap-3 text-xs uppercase tracking-widest text-neutral-400">
          <span className="h-0.5 w-16 bg-white" /> Verified patrons only
        </p>
      </section>

      <section className="flex min-h-0 flex-col justify-between gap-3 overflow-y-auto px-6 py-4 sm:px-12">
        <Link href="/" className="flex items-center gap-3 font-bold">
          <span className="grid grid-cols-2 gap-0.5">
            {[0, 1, 2, 3].map((i) => <span key={i} className="size-2.5 bg-neutral-950" />)}
          </span>
          tessera
        </Link>

        <div className="mx-auto w-full max-w-md space-y-6">
          <div>
            <h1 className="font-sans text-2xl font-semibold normal-case tracking-tight">Identity Access</h1>
            <p className="text-neutral-500">Please authenticate with your private credentials.</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
            <Field label="Email Address" type="email" autoComplete="email" error={errors.email?.message} {...register("email")} />
            <div className="relative">
              <Field label="Security Passphrase" type="password" autoComplete="current-password" error={errors.password?.message} {...register("password")} />
              <Link href="/forget-password" className="absolute top-0 right-0 text-xs uppercase tracking-widest text-neutral-500 hover:text-neutral-950">
                Recover credentials?
              </Link>
            </div>
            <Button type="submit" className="h-10 w-full bg-neutral-950 text-white hover:bg-neutral-800">
              Authorize access
            </Button>
          </form>

          <div className="flex items-center gap-4 text-xs uppercase tracking-widest text-neutral-500">
            <span className="h-px flex-1 bg-neutral-300" />
            Alternative entry
            <span className="h-px flex-1 bg-neutral-300" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Button variant="outline" onClick={social}>Google</Button>
            <Button variant="outline" onClick={social}>Apple ID</Button>
          </div>

          <p className="text-center text-sm text-neutral-500">
            Not a member yet? <Link href="/register" className="font-semibold text-neutral-950 underline">Apply for membership</Link>
          </p>
        </div>

        <footer className="flex justify-between text-[10px] uppercase tracking-widest text-neutral-400">
          <span>Privacy protocol</span><span>Digital terms</span><span>Contact concierge</span>
        </footer>
      </section>
    </main>
  );
}