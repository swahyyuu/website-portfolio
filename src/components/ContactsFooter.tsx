import Image from "next/image";
import type { ContactItem } from "@/data/cv";

interface ContactsFooterProps {
  contacts: ContactItem[];
}

export function ContactsFooter({ contacts }: ContactsFooterProps) {
  return (
    <footer className="mt-auto flex w-full flex-col">
      <section
        id="contacts"
        className="scroll-mt-24 mx-auto flex w-full max-w-[1200px] flex-col items-center gap-4 px-5 pt-4 pb-12 lg:px-8 xl:px-0 md:gap-8 md:pt-8 md:pb-16"
      >
        <div className="flex flex-col items-center gap-1 text-center">
          <p className="font-mono text-[12px] font-semibold uppercase text-accent-cyan">
            06 // CONNECT
          </p>
          <h2 className="text-[24px] font-semibold leading-tight text-text-primary">
            Contacts
          </h2>
        </div>

        <div className="flex w-full flex-col items-stretch justify-center gap-4 md:w-auto md:flex-row md:items-center md:gap-6">
          {contacts.map((contact) => (
            <a
              key={contact.platform}
              href={contact.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit Wahyu Suseno on ${contact.platform}`}
              className="group flex w-full items-center justify-between gap-4 rounded-xl border border-border-subtle bg-surface-2 px-5 py-4 transition-[transform,border-color,background-color] duration-[200ms] ease-[var(--motion-ease)] hover:-translate-y-0.5 hover:border-accent-cyan hover:bg-surface-hover active:translate-y-0 motion-reduce:hover:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-cyan md:w-auto md:justify-start md:px-6"
            >
              <span className="flex h-9 w-[108px] shrink-0 items-center justify-center overflow-hidden rounded-lg bg-[#f1f5f9] px-2">
                <Image
                  src={contact.badgePath}
                  alt={contact.platform}
                  width={108}
                  height={36}
                  sizes="108px"
                  loading="lazy"
                  className="h-full w-full object-contain object-center"
                />
              </span>
              <span
                aria-hidden="true"
                className="font-mono text-[14px] font-semibold text-text-primary transition-[color,transform] duration-[200ms] ease-[var(--motion-ease)] group-hover:translate-x-0.5 group-hover:text-accent-cyan motion-reduce:group-hover:translate-x-0"
              >
                -&gt;
              </span>
            </a>
          ))}
        </div>
      </section>

      <div className="w-full border-t border-border-subtle bg-surface-1 px-5 py-5 text-center md:py-6">
        <p className="font-mono text-[12px] font-normal text-text-secondary">
          &copy; 2026 Wahyu Suseno
        </p>
      </div>
    </footer>
  );
}
