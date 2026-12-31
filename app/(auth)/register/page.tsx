"use client";

import Link from "next/link";
import { Controller, useForm } from "react-hook-form";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { RegisterDto } from "@/lib/dto/register.dto";
import Field from "@/components/auth/Field";

const resolver = classValidatorResolver(RegisterDto);

export default function RegisterPage() {
  const { register, control, handleSubmit, formState: { errors } } = useForm<RegisterDto>({
    resolver,
    defaultValues: { firstName: "", surname: "", email: "", phone: "", password: "", acceptTerms: false },
  });

  const onSubmit = () => alert("Ready to send to backend");
  const social = () => alert("Social sign-in is not connected yet");

  return (
    <main className="grid h-dvh overflow-hidden lg:grid-rows-1 bg-neutral-100 text-neutral-950 lg:grid-cols-[5fr_4fr]">
      {/* Photo panel, hidden on small screens. Put register.jpg in /public */}
      <section
        className="hidden flex-col justify-end gap-6 bg-neutral-950 bg-cover bg-top p-10 text-white lg:flex"
        style={{ backgroundImage: "linear-gradient(transparent 40%, #0a0a0a 75%), url(/auth_hero.jpg)" }}
      >
        <h2 className="font-sans text-5xl font-normal normal-case leading-tight">
          Cultivate your<br /><em className="font-semibold">Legacy.</em>
        </h2>
        <p className="max-w-md text-neutral-300">
          Become part of a select network of patrons. Every ticket is a piece of history, every event an unforgettable chapter.
        </p>
        <p className="flex items-center gap-2 text-xs uppercase tracking-widest text-neutral-400">
          <span className="size-1.5 bg-emerald-500" /> Live membership protocol active
        </p>
      </section>

      <section className="flex min-h-0 flex-col justify-between gap-3 overflow-y-auto px-6 py-4 sm:px-12">
        <Link href="/" className="flex items-center gap-3 font-bold">
          <span className="grid grid-cols-2 gap-0.5">
            {[0, 1, 2, 3].map((i) => <span key={i} className="size-2.5 bg-neutral-950" />)}
          </span>
          tessera
        </Link>

        <div className="mx-auto w-full max-w-md space-y-3 [@media(min-height:850px)]:space-y-6">
          <div>
            <h1 className="font-sans text-2xl font-semibold normal-case tracking-tight">Request Membership</h1>
            <p className="text-neutral-500">Join the world&rsquo;s most exclusive ticketing platform.</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-3 [@media(min-height:850px)]:space-y-5">
            <div className="grid gap-3 sm:grid-cols-2">
              <Field label="Legal First Name" error={errors.firstName?.message} {...register("firstName")} />
              <Field label="Surname" error={errors.surname?.message} {...register("surname")} />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <Field label="Email Address" type="email" error={errors.email?.message} {...register("email")} />
              <Field label="Phone Number" type="tel" autoComplete="tel" error={errors.phone?.message} {...register("phone")} />
            </div>
            <Field label="Access Passphrase" type="password" error={errors.password?.message} {...register("password")} />

            <div>
              <label className="flex items-center gap-3 text-xs text-neutral-500">
                {/* Not a native input, so Controller connects it to the form */}
                <Controller
                  name="acceptTerms"
                  control={control}
                  render={({ field }) => (
                    <Checkbox className="border-neutral-400" checked={field.value} onCheckedChange={field.onChange} />
                  )}
                />
                <span>I agree to the <b>Membership Charter</b> and <b>Privacy Policy</b> protocols.</span>
              </label>
              {errors.acceptTerms && <p role="alert" className="mt-1 text-xs text-red-700">{errors.acceptTerms.message}</p>}
            </div>

            <Button type="submit" className="h-10 w-full bg-neutral-950 text-white hover:bg-neutral-800">
              Initialize membership
            </Button>
          </form>

          <div className="flex items-center gap-4 text-xs uppercase tracking-widest text-neutral-500">
            <span className="h-px flex-1 bg-neutral-300" />
            Connect identity
            <span className="h-px flex-1 bg-neutral-300" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Button variant="outline" onClick={social}>Google</Button>
            <Button variant="outline" onClick={social}>Apple ID</Button>
          </div>

          <p className="text-center text-sm text-neutral-500">
            Already have an identity? <Link href="/login" className="font-semibold text-neutral-950 underline">Authenticate here</Link>
          </p>
        </div>

        <footer className="flex justify-between text-[10px] uppercase tracking-widest text-neutral-400">
          <span>Privacy policy</span><span>Global terms</span><span>Concierge</span>
        </footer>
      </section>
    </main>
  );
}