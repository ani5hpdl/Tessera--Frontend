"use client";

import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { Button } from "@/components/ui/button";
import { ForgetPasswordDto } from "@/lib/dto/forget-password.dto";
import Field from "@/components/auth/Field";

const resolver = classValidatorResolver(ForgetPasswordDto);

export default function ForgetPasswordPage() {
  const { register, handleSubmit, formState: { errors } } = useForm<ForgetPasswordDto>({
    resolver,
    defaultValues: { email: "" },
  });

  // Holds the submitted email. Empty means the form is still showing.
  const [sentTo, setSentTo] = useState("");

  const onSubmit = ({ email }: ForgetPasswordDto) => {
    alert("Ready to send to backend");
    setSentTo(email);
  };

  return (
    <main className="grid h-dvh overflow-hidden bg-neutral-100 text-neutral-950 lg:grid-cols-[5fr_4fr] lg:grid-rows-1">
      {/* Photo panel, hidden on small screens. Same photo as the login page */}
      <section
        className="hidden flex-col justify-end gap-6 bg-neutral-950 bg-cover bg-top p-10 text-white lg:flex"
        style={{ backgroundImage: "linear-gradient(transparent 40%, #0a0a0a 75%), url(/auth_hero.jpg)" }}
      >
        <span className="h-0.5 w-6 bg-white" />
        <h2 className="font-sans text-5xl font-normal normal-case leading-tight">
          Return to your<br /><em className="font-semibold">Seat.</em>
        </h2>
        <p className="max-w-md text-neutral-300">
          A forgotten passphrase should not keep you from the evening. We will help you back in.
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
          {sentTo ? (
            <>
              <div role="status" className="space-y-2">
                <h1 className="font-sans text-2xl font-semibold normal-case tracking-tight">Check your email</h1>
                <p className="text-neutral-500">
                  If an account exists for <b className="break-all text-neutral-950">{sentTo}</b>, you will receive a reset link.
                </p>
              </div>
              <Button variant="outline" className="h-10 w-full" onClick={() => setSentTo("")}>
                Use a different email
              </Button>
            </>
          ) : (
            <>
              <div>
                <h1 className="font-sans text-2xl font-semibold normal-case tracking-tight">Recover Credentials</h1>
                <p className="text-neutral-500">Enter your email and we will send you a reset link.</p>
              </div>
              <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
                <Field label="Email Address" type="email" autoComplete="email" error={errors.email?.message} {...register("email")} />
                <Button type="submit" className="h-10 w-full bg-neutral-950 text-white hover:bg-neutral-800">
                  Send reset link
                </Button>
              </form>
            </>
          )}

          <p className="text-center text-sm text-neutral-500">
            <Link href="/login" className="font-semibold text-neutral-950 underline">Back to identity access</Link>
          </p>
        </div>

        <footer className="flex justify-between text-[10px] uppercase tracking-widest text-neutral-400">
          <span>Privacy protocol</span><span>Digital terms</span><span>Contact concierge</span>
        </footer>
      </section>
    </main>
  );
}