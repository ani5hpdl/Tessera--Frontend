"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { Button } from "@/components/ui/button";
import { ResetPasswordDto } from "@/lib/dto/reset-password.dto";
import Field from "@/components/auth/Field";

const resolver = classValidatorResolver(ResetPasswordDto);

export default function ResetPasswordPage() {
  const { register, handleSubmit, formState: { errors } } = useForm<ResetPasswordDto>({
    resolver,
    defaultValues: { password: "", confirmPassword: "" },
  });

  // Later: send the token from the email link along with the new password
  const onSubmit = () => alert("Ready to send to backend");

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
          <div>
            <h1 className="font-sans text-2xl font-semibold normal-case tracking-tight">Set a New Passphrase</h1>
            <p className="text-neutral-500">Use at least 8 characters, with a capital letter and a number.</p>
          </div>
          <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
            <Field label="New Passphrase" type="password" autoComplete="new-password" error={errors.password?.message} {...register("password")} />
            <Field label="Confirm Passphrase" type="password" autoComplete="new-password" error={errors.confirmPassword?.message} {...register("confirmPassword")} />
            <Button type="submit" className="h-10 w-full bg-neutral-950 text-white hover:bg-neutral-800">
              Update passphrase
            </Button>
          </form>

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