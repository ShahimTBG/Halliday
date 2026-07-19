import { Phone } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border">
      <div className="container-px mx-auto max-w-7xl py-14">
        <div className="flex flex-col items-start justify-between gap-10 md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-foreground">
                <Phone className="h-4 w-4 text-background" strokeWidth={2} />
              </div>
              <span className="text-[15px] font-semibold tracking-tight">
                Halliday Systems
              </span>
            </div>
            <p className="mt-3 max-w-xs text-[13px] leading-relaxed text-muted">
              AI Voice Receptionists for restaurants that never stop answering
              the phone.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
            <a
              href="#"
              className="focus-ring rounded-md text-[13.5px] text-muted transition-colors hover:text-foreground"
            >
              Privacy
            </a>
            <a
              href="#"
              className="focus-ring rounded-md text-[13.5px] text-muted transition-colors hover:text-foreground"
            >
              Terms
            </a>
            <a
              href="#contact"
              className="focus-ring rounded-md text-[13.5px] text-muted transition-colors hover:text-foreground"
            >
              Contact
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col-reverse items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row">
          <p className="text-[12.5px] text-muted">
            © {year} Halliday Systems. All rights reserved.
          </p>
          <p className="text-[12.5px] text-muted">Made for restaurants.</p>
        </div>
      </div>
    </footer>
  );
}
