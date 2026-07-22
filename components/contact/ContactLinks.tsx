import { Linkedin, Mail } from 'lucide-react';

export function ContactLinks() {
  return (
    <div className="space-y-4">
      <a
        href="mailto:vaelith.co@gmail.com"
        className="group flex items-center gap-4 border border-hairline p-5 transition-colors duration-300 hover:border-hairline-bright"
      >
        <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-hairline text-ink-tagline transition-colors duration-300 group-hover:border-accent-bright group-hover:text-accent-bright">
          <Mail size={16} strokeWidth={1.5} />
        </span>
        <span>
          <span className="block font-utility text-[11px] font-medium uppercase tracking-widest3 text-accent-bright">
            Email
          </span>
          <span className="block font-body text-base text-ink">vaelith.co@gmail.com</span>
        </span>
      </a>

      <a
        href="https://www.linkedin.com/company/vaelith/"
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center gap-4 border border-hairline p-5 transition-colors duration-300 hover:border-hairline-bright"
      >
        <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-hairline text-ink-tagline transition-colors duration-300 group-hover:border-accent-bright group-hover:text-accent-bright">
          <Linkedin size={16} strokeWidth={1.5} />
        </span>
        <span>
          <span className="block font-utility text-[11px] font-medium uppercase tracking-widest3 text-accent-bright">
            LinkedIn
          </span>
          <span className="block font-body text-base text-ink">Company Vaelith</span>
        </span>
      </a>
    </div>
  );
}
