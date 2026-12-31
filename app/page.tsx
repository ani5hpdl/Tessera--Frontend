import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const events = [
  { tag: "Live music", title: "One Night with Arijit", text: "An intimate evening of the songs you know by heart." },
  { tag: "Museum", title: "The Louvre After Dark", text: "Walk the quiet galleries once the crowds have left." },
  { tag: "Exhibition", title: "Strange Sculptures", text: "Forms that change as you move around them." },
];

// Put hero.jpg and gala.jpg in /public. A dark colour shows until you do.
const photo = (file: string) => ({
  backgroundImage: `linear-gradient(rgba(0,0,0,.4), rgba(0,0,0,.4)), url(/${file})`,
});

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
        <section style={photo("hero.jpg")} className="flex min-h-[80vh] flex-col items-start justify-center gap-6 bg-stone-900 bg-cover bg-center px-[6vw] py-16 text-white">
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
          <div style={photo("gala.jpg")} className="relative aspect-4/5 w-full max-w-md justify-self-end bg-stone-800 bg-cover bg-center">
            <span className="absolute top-4 right-4 bg-white px-4 py-3 text-sm font-semibold">100% verified</span>
          </div>
        </section>

        <section id="collection" className="bg-neutral-100 px-[6vw] py-24">
          <h2 className={`${heading} mb-10 text-4xl`}>The Autumn Collection.</h2>
          <div className="grid gap-8 md:grid-cols-3">
            {events.map((event) => (
              <Card key={event.title} className="pt-0">
                <div className="aspect-3/4 bg-linear-to-br from-neutral-700 to-neutral-950 p-4 text-sm text-white">{event.tag}</div>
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