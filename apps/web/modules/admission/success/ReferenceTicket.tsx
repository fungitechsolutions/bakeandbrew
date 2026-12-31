import { Check, Copy } from "lucide-react";
import { siteInfo } from "@/utils/site-info";

/** The reference number as an order ticket, printed out of a slot. */
export function ReferenceTicket({
  referenceNo,
  name,
  courses,
  shift,
  submitted,
  copied,
  onCopy,
  late,
}: {
  referenceNo: string;
  name: string;
  courses: string;
  shift: string;
  submitted: string;
  copied: boolean;
  onCopy: () => void;
  /** Wait for the coffee to drain first. */
  late: boolean;
}) {
  return (
    <div>
      <div aria-hidden className="h-2.5 rounded-full bg-ink" />
      <div className="-mt-1 overflow-clip px-3">
        <div
          className="ticket-paper animate-[ticket-print_1.5s_steps(14)_both] bg-pine text-paper motion-reduce:animate-none"
          style={{ animationDelay: late ? "0.85s" : "0.3s" }}
        >
          <div className="px-6 pt-8 pb-6 sm:px-7">
            <p className="font-display text-3xl leading-tight [overflow-wrap:anywhere]">
              {name}
            </p>
            <p className="mt-2 text-[0.875rem] leading-relaxed text-paper/75">
              {courses}
              <br />
              {shift}
            </p>
          </div>
          <div className="mx-5 border-t-2 border-dashed border-paper/30" />
          <div className="flex h-40 flex-col justify-center px-6 pb-3 sm:px-7">
            <div className="flex items-center justify-between gap-3">
              <p className="font-label text-[1.375rem] tracking-[0.04em] break-all tabular-nums sm:text-[1.5rem]">
                {referenceNo}
              </p>
              <button
                type="button"
                onClick={onCopy}
                className="grid size-10 shrink-0 place-items-center rounded-full text-paper/75 outline-none transition-colors duration-300 hover:bg-paper/10 hover:text-paper focus-visible:ring-2 focus-visible:ring-clay"
                aria-label={
                  copied ? "Reference number copied" : "Copy reference number"
                }
              >
                {copied ? (
                  <Check className="h-4 w-4" strokeWidth={2} />
                ) : (
                  <Copy className="h-4 w-4" strokeWidth={1.5} />
                )}
              </button>
            </div>
            <p className="mt-1 text-[0.8125rem] text-paper/75">
              Your reference number at {siteInfo.company.shortName}
            </p>
            <p className="mt-1 text-[0.8125rem] text-paper/75">{submitted}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
