import { cn } from "@/lib/utils";
import { admissionWizardShellClass } from "./admission-styles";

const bone = "skeleton-shimmer bg-surface";

export function AdmissionSkeleton() {
  return (
    <main
      aria-busy
      aria-label="Loading the admission form"
      className="bg-paper pt-10 pb-20 font-site sm:pt-14 sm:pb-28"
    >
      <div className="container-page">
        <div className="mx-auto w-full max-w-6xl">
          <header className="mb-14 lg:mb-20">
            <div className="grid gap-x-10 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-center">
              <div>
                <div
                  className={cn(bone, "h-[clamp(8rem,25vw,22rem)] w-full")}
                />
                <div className={cn(bone, "mt-7 h-4 w-full max-w-lg")} />
                <div className={cn(bone, "mt-3 h-4 w-4/5 max-w-md")} />
              </div>
              <div className="row-start-1 aspect-square w-44 justify-self-end p-[8.33%] max-lg:-mb-6 lg:col-start-2 lg:w-full lg:p-7">
                <div className={cn(bone, "size-full rounded-full")} />
              </div>
            </div>
            <div className="mt-12 grid gap-x-10 gap-y-7 sm:grid-cols-3">
              {[0, 1, 2].map((i) => (
                <div key={i} className="space-y-3">
                  <div className={cn(bone, "h-8 w-40")} />
                  <div className={cn(bone, "h-3.5 w-full max-w-56")} />
                </div>
              ))}
            </div>
          </header>

          <div className={admissionWizardShellClass}>
            <div className="lg:order-1 lg:pt-36">
              <div className="ticket-strip h-28 bg-pine lg:hidden" />
              <div className="ticket-paper h-[34rem] bg-pine max-lg:hidden" />
            </div>

            <div>
              <div className={cn(bone, "h-8 w-full max-w-md")} />
              <div className={cn(bone, "mt-10 h-20 w-full max-w-lg")} />
              <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-9 sm:grid-cols-2">
                {[0, 1, 2, 3, 4, 5].map((i) => (
                  <div
                    key={i}
                    className={cn("space-y-2", i === 0 && "sm:col-span-2")}
                  >
                    <div className={cn(bone, "h-3 w-20")} />
                    <div className={cn(bone, "h-12 w-full")} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
