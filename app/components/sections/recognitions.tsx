import Image from "next/image";

import { Card } from "@/app/components/ui/card";
import { Section } from "@/app/components/ui/section";
import { SECTION } from "@/app/data/navigation";
import { recognitions } from "@/app/data/recognitions";
import { asset } from "@/app/lib/assets";
import { formatFullDate } from "@/app/lib/dates";

/** Reconocimientos de empresas o equipos. Se oculta mientras no haya ninguno. */
export function Recognitions() {
  if (recognitions.length === 0) return null;

  return (
    <Section
      id={SECTION.recognitions}
      eyebrow="Validación externa"
      title="Reconocimientos"
      description="Lo que han dicho de mi trabajo los equipos con los que he colaborado."
    >
      <ul className="grid gap-6 lg:grid-cols-2">
        {recognitions.map((recognition) => (
          <li key={recognition.slug} className="flex">
            <Card interactive className="flex w-full flex-col p-8">
              {recognition.image && (
                <div className="relative mb-6 aspect-4/3 overflow-hidden rounded-2xl bg-zinc-900">
                  <Image
                    src={asset(recognition.image)}
                    alt={`${recognition.title} de ${recognition.organization}`}
                    fill
                    sizes="(min-width: 1024px) 32rem, 90vw"
                    className="object-cover object-top"
                  />
                </div>
              )}

              <p className="mb-5 text-xs uppercase tracking-[0.25em] text-fuchsia-200/70">
                {recognition.organization}
              </p>

              <blockquote className="mb-6 border-l-2 border-fuchsia-400/40 pl-5 text-xl font-medium leading-relaxed text-white md:text-2xl">
                {recognition.quote}
              </blockquote>

              {recognition.description && (
                <p className="mb-6 leading-7 text-zinc-400">
                  {recognition.description}
                </p>
              )}

              <div className="mt-auto border-t border-white/10 pt-5">
                {recognition.signatories &&
                  recognition.signatories.length > 0 && (
                    <ul className="mb-3 space-y-1">
                      {recognition.signatories.map((signatory) => (
                        <li key={signatory.name} className="text-sm text-zinc-300">
                          {signatory.name}
                          <span className="text-zinc-500">
                            {" · "}
                            {signatory.role}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}

                <p className="text-sm text-zinc-500">
                  {recognition.title} · {formatFullDate(recognition.issuedAt)}
                </p>
              </div>
            </Card>
          </li>
        ))}
      </ul>
    </Section>
  );
}
