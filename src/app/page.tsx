import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { RadarBadge, TopoMap } from "@/components/TopoMap";
import { Section } from "@/components/PageHeader";
import { ProjectCard } from "@/components/ProjectCard";
import { TalkCard } from "@/components/TalkCard";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { expertise, figures, profile } from "@/content/profile";
import { featured } from "@/content/projects";
import { talks } from "@/content/talks";

export default function Home() {
  const { lat, lng } = profile.location;
  return (
    <>
      <section className="relative -mt-14 overflow-hidden border-b pt-14">
        <TopoMap />
        <div className="relative mx-auto grid min-h-[min(88dvh,820px)] max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.18fr_0.88fr] lg:py-20">
          <div>
            <div className="flex flex-wrap items-center gap-4">
              <span className="inline-flex items-center gap-2.5 rounded-full border bg-card/90 py-1 pr-3.5 pl-1 text-sm">
                <Avatar className="size-7">
                  <AvatarImage src={profile.photo} alt="" />
                  <AvatarFallback>LO</AvatarFallback>
                </Avatar>
                {profile.role}
              </span>
              <RadarBadge lat={lat} lng={lng} place="Paris" />
            </div>
            <h1 className="type-display mt-7 text-[clamp(2.9rem,7vw,4.6rem)]">
              Loïc Ortola
            </h1>
            <p className="mt-5 max-w-xl text-xl font-medium text-foreground/90 sm:text-2xl">{profile.headline}</p>
            <p className="mt-3 max-w-[60ch] leading-relaxed text-muted-foreground">{profile.pitch}</p>
            <div className="mt-8 flex flex-wrap gap-2.5">
              <Button asChild size="lg" className="h-10 px-4">
                <Link href="/contact/">
                  <Mail data-icon="inline-start" /> Get in touch
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-10 px-4">
                <Link href="/work/">
                  See my experience <ArrowRight data-icon="inline-end" />
                </Link>
              </Button>
            </div>
            <dl className="mt-9 grid grid-cols-2 gap-x-6 gap-y-4 border-t pt-6 sm:grid-cols-4">
              {figures.map((f) => (
                <div key={f.label}>
                  <dt className="sr-only">{f.label}</dt>
                  <dd className="font-heading text-2xl font-bold tabular-nums">{f.value}</dd>
                  <dd className="text-xs text-muted-foreground">{f.label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative mx-auto hidden w-full max-w-sm flex-col items-center rounded-[20px] border border-road/35 bg-[#121b21] bg-[radial-gradient(circle_at_52%_42%,rgb(36_70_93/0.28),rgb(18_27_33/0.95)_72%)] px-8 pt-10 pb-7 shadow-[0_18px_44px_rgb(4_9_13/0.48)] sm:flex">
            <picture>
              <source srcSet="/brand/monogram-lg.webp" type="image/webp" />
              { }
              <img src="/brand/monogram-lg.png" alt="Loïc Ortola monogram" width={280} height={320} className="h-auto w-56" />
            </picture>
            <p className="mt-6 font-heading text-2xl font-bold tracking-tight text-[#e7ebe4]">Loïc Ortola</p>
            <p className="mt-1 font-mono text-xs text-[#94a3ac]">Platforms · Automation · AI</p>
          </div>
        </div>
      </section>

      <Section title="What I do" description="Eight years leading the technical strategy of Takima, a leading IT consulting firm in France.">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {expertise.map((e) => (
            <Card key={e.title}>
              <CardHeader>
                <CardTitle className="font-semibold">{e.title}</CardTitle>
                <CardDescription>{e.text}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </Section>

      <Section
        title="Latest talks"
        description="200+ talks and keynotes, rated in the top 5% at public conferences."
        action={
          <Button asChild variant="ghost">
            <Link href="/talks/">
              All talks <ArrowRight data-icon="inline-end" />
            </Link>
          </Button>
        }
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {talks.slice(0, 3).map((t) => (
            <TalkCard key={t.slug} talk={t} />
          ))}
        </div>
      </Section>

      <Section
        title="Side projects"
        description="Web apps, games, hardware and open-source libraries."
        action={
          <Button asChild variant="ghost">
            <Link href="/projects/">
              All projects <ArrowRight data-icon="inline-end" />
            </Link>
          </Button>
        }
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featured.slice(0, 4).map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </Section>
    </>
  );
}
