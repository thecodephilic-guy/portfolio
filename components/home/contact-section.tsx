import { Icons } from "@/components/common/icons";
import { Reveal } from "@/components/common/reveal";
import { ContactForm } from "@/components/forms/contact-form";
import { CopyEmailButton } from "@/components/home/resume-actions";
import { SectionHeading } from "@/components/home/section-heading";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { siteConfig } from "@/config/site";
import { SocialLinks } from "@/config/socials";
import { cn } from "@/lib/utils";

export function ContactSection() {
  return (
    <section id="contact" tabIndex={-1}>
      <SectionHeading
        index="07"
        title="Contact"
        subtitle="Direct outreach & inquiries"
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_1.35fr]">
        <Reveal className="space-y-5">
          <div className="space-y-2">
            <h3 className="text-lg font-semibold tracking-tight text-foreground">
              Let&apos;s build reliable backend systems.
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Open to Backend Developer and Full-Stack engineering roles,
              distributed API architecture discussions, and open-source
              collaborations.
            </p>
          </div>

          <div className="space-y-2.5 rounded-lg border bg-card p-4">
            <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              Direct Email
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <a
                href={`mailto:${siteConfig.email}`}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground underline-offset-4 hover:underline"
              >
                <Icons.mail className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                <span>{siteConfig.email}</span>
              </a>
              <CopyEmailButton email={siteConfig.email} compact />
            </div>
          </div>

          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              Profiles
            </p>
            <div className="flex flex-wrap gap-2">
              {SocialLinks.filter((item) => item.name !== "Email").map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.name}
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      buttonVariants({ variant: "outline", size: "sm" }),
                      "h-9 gap-1.5 text-xs"
                    )}
                  >
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{item.name}</span>
                    <Icons.externalLink
                      className="h-3 w-3 text-muted-foreground"
                      aria-hidden="true"
                    />
                  </a>
                );
              })}
            </div>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <Card>
            <CardHeader className="pb-4">
              <CardTitle className="text-base">Send a message</CardTitle>
            </CardHeader>
            <CardContent>
              <ContactForm />
            </CardContent>
          </Card>
        </Reveal>
      </div>
    </section>
  );
}
