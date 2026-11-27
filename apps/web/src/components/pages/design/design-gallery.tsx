import type { SectionModule } from "./section";

const modules = import.meta.glob<SectionModule>("./sections/*.tsx", {
  eager: true,
});

const sections = Object.values(modules).sort(
  (a, b) =>
    a.meta.group.localeCompare(b.meta.group) ||
    a.meta.title.localeCompare(b.meta.title),
);

const groups = [...new Set(sections.map((section) => section.meta.group))];

export const DesignGallery = () => (
  <div className="mx-auto flex w-full max-w-6xl gap-12 px-6 py-12">
    <nav className="sticky top-24 hidden h-fit w-56 shrink-0 flex-col gap-6 text-sm lg:flex">
      {groups.map((group) => (
        <div key={group} className="flex flex-col gap-1.5">
          <p className="font-semibold">{group}</p>
          {sections
            .filter((section) => section.meta.group === group)
            .map(({ meta }) => (
              <a
                key={meta.id}
                href={`#${meta.id}`}
                className="text-muted-foreground hover:text-foreground"
              >
                {meta.title}
              </a>
            ))}
        </div>
      ))}
    </nav>
    <main className="flex min-w-0 flex-1 flex-col gap-16">
      <header className="flex flex-col gap-2">
        <h1 className="text-4xl font-semibold tracking-tight">Design system</h1>
        <p className="text-muted-foreground">
          {sections.length} components from @rzautomate/ui, shown with
          real-world data.
        </p>
      </header>
      {sections.map(({ meta, default: Demo }) => (
        <section
          key={meta.id}
          id={meta.id}
          className="flex scroll-mt-24 flex-col gap-4"
        >
          <div className="flex flex-col gap-1">
            <p className="text-sm text-muted-foreground">{meta.group}</p>
            <h2 className="text-2xl font-semibold tracking-tight">
              {meta.title}
            </h2>
            <p className="text-muted-foreground">{meta.description}</p>
          </div>
          <div className="surface-muted rounded-3xl bg-muted p-6 md:p-8">
            <Demo />
          </div>
        </section>
      ))}
    </main>
  </div>
);
