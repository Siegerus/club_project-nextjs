import { cookies } from "next/headers";

import { Footer } from "@/widgets/footer";
import { Header } from "@/widgets/header";
import { SiteContent } from "@/features/adult-agreement";
import { ADULT_AGREEMENT_COOKIE_KEY } from "@/shared/lib";

export default async function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookieStore = await cookies();
  const initialAgreeValue =
    cookieStore.get(ADULT_AGREEMENT_COOKIE_KEY)?.value === "true";

  return (
    <SiteContent initialAgreeValue={initialAgreeValue}>
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </SiteContent>
  );
}
