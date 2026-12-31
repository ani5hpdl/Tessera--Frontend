import Image from "next/image";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const events = [
  { image: "/3rdImage.jpeg", alt: "Singer performing under warm stage lights", tag: "Live music", title: "An Evening in Song", text: "An intimate evening of live music and unforgettable performances." },
  { image: "/4thImage.jpeg", alt: "Visitor admiring a painting in a gallery", tag: "Museum", title: "Art After Hours", text: "Take your time with remarkable works in a quiet gallery." },
  { image: "/5thImage.jpeg", alt: "Visitors exploring a contemporary art exhibition", tag: "Exhibition", title: "A New Perspective", text: "Discover immersive art and ideas from rising artists." },
  { image: "/6thImage.jpeg", alt: "Performer facing a large concert audience", tag: "Live music", title: "Under the Lights", text: "Feel the energy of a live show from the heart of the crowd." },
];

const heading = "font-sans font-normal normal-case tracking-tight";
const lightButton = buttonVariants({ className: "h-12 bg-white px-8 text-black hover:bg-neutral-200" });

export default function HomePage() {
  return (
    <div className="bg-white text-neutral-950">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b px-[6vw] py-4">
        <Link href="/" className="font-extrabold tracking-widest">TESSERA</Link>
        <nav className="flex gap-6 text-sm">
          <a href="#collection">Collection</a>
          <a href="#membership">Membership</a>
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/login" className={buttonVariants({ variant: "ghost" })}>Log in</Link>
          <Link href="/register" className={buttonVariants({ className: "bg-black text-white hover:bg-neutral-800" })}>Join now</Link>
        </div>
      </header>

      <main>
        <section className="relative isolate flex min-h-[80vh] flex-col items-start justify-center gap-6 overflow-hidden bg-stone-900 px-[6vw] py-16 text-white">
          <Image src="/1stImage.jpeg" alt="A packed concert glowing with stage lights" fill priority sizes="100vw" className="-z-20 object-cover object-center" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-r from-black/75 via-black/40 to-black/15" />
          <h1 className={`${heading} max-w-[9ch] text-6xl leading-none md:text-8xl`}>Beyond the <em>Spectacle.</em></h1>
          <p className="max-w-md">Tessera is your gateway to exclusive cultural events. Secure your place in history.</p>
          <a href="#collection" className={lightButton}>Explore the collection</a>
        </section>

        <section className="grid items-center gap-16 px-[6vw] py-24 md:grid-cols-2">
          <div className="space-y-6">
            <h2 className={`${heading} text-4xl md:text-5xl`}>Digital excellence meets physical awe.</h2>
            <p className="max-w-md text-neutral-600">The finest cultural events deserve a booking experience to match: verified tickets, simple access and no queues.</p>
            <Link href="/register" className={buttonVariants({ variant: "link", className: "px-0" })}>Become a member</Link>
          </div>
          <div className="relative aspect-4/5 w-full max-w-md justify-self-end overflow-hidden bg-stone-800">
            <Image src="/2ndImage.jpeg" alt="Singer performing on a brightly lit stage" fill sizes="(max-width: 768px) 100vw, 40vw" className="object-cover" />
            <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-black/35 to-transparent" />
            <span className="absolute top-4 right-4 bg-white px-4 py-3 text-sm font-semibold">100% verified</span>
          </div>
        </section>

        <section id="collection" className="bg-neutral-100 px-[6vw] py-24">
          <h2 className={`${heading} mb-10 text-4xl`}>The Autumn Collection.</h2>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {events.map((event) => (
              <Card key={event.title} className="overflow-hidden pt-0">
                <div className="relative aspect-3/4 bg-neutral-900">
                  <Image src={event.image} alt={event.alt} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" className="object-cover" />
                  <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-black/65 via-transparent to-transparent" />
                  <span className="absolute bottom-4 left-4 text-sm text-white">{event.tag}</span>
                </div>
                <CardHeader>
                  <CardTitle className={`${heading} text-xl`}>{event.title}</CardTitle>
                  <CardDescription>{event.text}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </section>

        <section id="membership" className="flex flex-col items-center gap-6 bg-neutral-950 px-[6vw] py-32 text-center text-white">
          <h2 className={`${heading} max-w-[20ch] text-4xl md:text-5xl`}>Experience the <em>Gold Standard</em> of cultural attendance.</h2>
          <p className="text-neutral-300">Members get early access to our most sought-after evenings.</p>
          <Link href="/register" className={lightButton}>Create your account</Link>
        </section>
      </main>

      <footer className="space-y-2 px-[6vw] py-12 text-sm text-neutral-600">
        <p className="font-extrabold tracking-widest text-neutral-950">TESSERA</p>
        <p>Curated access to exceptional cultural experiences.</p>
        <p>© {new Date().getFullYear()} Tessera</p>
      </footer>
    </div>
  );
}
