import { CoffeeFlood } from "@/modules/admission/CoffeeFlood";

export default function AdmissionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {children}
      <CoffeeFlood />
    </>
  );
}
