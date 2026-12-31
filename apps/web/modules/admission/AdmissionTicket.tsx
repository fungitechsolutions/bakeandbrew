import { useEffect, type Ref } from "react";
import { useMotionValue } from "motion/react";
import { FillingCup } from "@/components/site/filling-cup";
import { cn } from "@/lib/utils";
import { ADMISSION_STEPS } from "./admission-constants";

export type TicketDetails = {
  name: string;
  photo?: string;
  born: string;
  phone: string;
  address: string;
  guardian: string;
  courses: string;
  shift: string;
};

function Line({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline gap-4 border-b border-paper/15 py-2 last:border-0">
      <dt className="w-16 shrink-0 text-[0.75rem] text-paper/65">{label}</dt>
      <dd className="min-w-0 flex-1 truncate text-[0.9375rem]">
        {value ? (
          <span className="block animate-rise truncate">{value}</span>
        ) : (
          <span className="block h-[1.2em]" />
        )}
      </dd>
    </div>
  );
}

/**
 * The order ticket writing itself as the form is filled in, with the cup
 * standing on it: the same ticket the success page prints. Everything on it
 * is in the form too, so it's hidden from screen readers. Below lg it's a
 * strip with the name and the choices.
 */
export function AdmissionTicket({
  details,
  currentStep,
  sending,
  cupRef,
}: {
  details: TicketDetails;
  currentStep: number;
  /** The application is on its way: the cup fills to the brim and steams. */
  sending: boolean;
  cupRef: Ref<HTMLDivElement>;
}) {
  const progress = useMotionValue(0);

  useEffect(() => {
    // Three quarters full by the last step; sending does the rest.
    progress.set(
      sending ? 1.15 : (0.75 * (currentStep + 1)) / ADMISSION_STEPS.length,
    );
  }, [currentStep, sending, progress]);

  const { name, photo, courses, shift } = details;
  const nameLine = (
    <p
      className={cn(
        "font-display text-3xl leading-tight [overflow-wrap:anywhere]",
        !name && "text-paper/45 italic",
      )}
    >
      {name || "Your name"}
    </p>
  );

  return (
    <div
      aria-hidden
      className="relative lg:sticky lg:top-[calc(var(--header-h)+1.5rem)]"
    >
      <div
        ref={cupRef}
        className="absolute top-1/2 right-7 z-1 w-24 -translate-y-1/2 text-paper lg:static lg:mx-auto lg:-mb-[1.15rem] lg:w-60 lg:translate-y-0 lg:text-ink lg:[@media(max-height:800px)]:-mb-[0.7rem] lg:[@media(max-height:800px)]:w-36"
      >
        <FillingCup progress={progress} steaming={sending} className="w-full" />
      </div>

      <div className="ticket-strip bg-pine py-6 pr-36 pl-7 text-paper lg:hidden">
        {nameLine}
        <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-paper/75">
          {[courses, shift].filter(Boolean).join(" · ") ||
            "Your ticket fills in as you go."}
        </p>
      </div>

      <div className="ticket-paper bg-pine text-paper max-lg:hidden">
        <div className="flex items-start justify-between gap-4 px-7 pt-9 pb-4">
          <div className="min-w-0">{nameLine}</div>
          <div
            className={cn(
              "h-[4.5rem] w-14 shrink-0 overflow-hidden",
              !photo && "border border-dashed border-paper/35",
            )}
          >
            {photo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={photo} alt="" className="size-full object-cover" />
            ) : null}
          </div>
        </div>
        <dl className="px-7 pb-5">
          <Line label="Born" value={details.born} />
          <Line label="Phone" value={details.phone} />
          <Line label="From" value={details.address} />
          <Line label="Guardian" value={details.guardian} />
          <Line label="Course" value={courses} />
          <Line label="Shift" value={shift} />
        </dl>
        <div className="mx-5 border-t-2 border-dashed border-paper/30" />
        <div className="flex h-40 flex-col justify-center px-7 pb-3">
          <p className="font-label text-[1.375rem] tracking-[0.04em] text-paper/45">
            {sending ? "Printing…" : "No. ————————"}
          </p>
          <p className="mt-1 text-[0.8125rem] text-paper/75">
            Your reference number prints here.
          </p>
        </div>
      </div>
    </div>
  );
}
