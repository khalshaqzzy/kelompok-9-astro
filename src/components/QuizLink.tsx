import clsx from "clsx";
import { site } from "@/data/site";

/** External link to the exhibition quiz (Wayground). */
export function QuizLink({ className, onClick }: { className?: string; onClick?: () => void }) {
  return (
    <a
      href={site.quizUrl}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      className={clsx(
        "group inline-flex items-center justify-center gap-2.5 rounded-full font-medium tracking-[-0.01em] transition-transform duration-300 ease-[var(--ease-spring)] active:scale-[0.97]",
        className,
      )}
    >
      <svg viewBox="0 0 24 24" aria-hidden className="size-5 shrink-0 transition-transform duration-500 group-hover:-rotate-6">
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <path d="m8 12.3 2.6 2.6L16.2 9.3" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      Take Quiz
    </a>
  );
}
