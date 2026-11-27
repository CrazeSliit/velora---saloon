import type { Metadata } from "next";
import { SectionHeading } from "@/components/motion/SectionHeading";
import { AccountDashboard } from "@/components/sections/AccountDashboard";
import { demoMember } from "@/data/account";

export const metadata: Metadata = {
  title: "Your account",
  description: "Upcoming and past appointments, Glow Club points and saved looks.",
  robots: { index: false, follow: false },
};

export default function AccountPage() {
  return (
    <section className="px-5 pb-32 pt-[calc(88px+56px)] lg:px-12 lg:pt-[calc(88px+88px)]">
      <div className="container-site">
        <SectionHeading
          as="h1"
          overline="Your account"
          lines={[`Hello, ${demoMember.name}.`, "Good to see you."]}
          intro="This demo account shows sample data. Connect your booking system to show real appointments."
        />
        <div className="mt-14">
          <AccountDashboard />
        </div>
      </div>
    </section>
  );
}
