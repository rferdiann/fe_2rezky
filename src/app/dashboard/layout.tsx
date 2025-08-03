import { SessionProvider } from "next-auth/react";
import { auth } from "../auth";

export default async function Layout({
  children,
  companySlug,
}: Readonly<{ children: React.ReactNode; companySlug: string }>) {
  const session = await auth();

  return (
    <SessionProvider session={session}>
      {children}
    </SessionProvider>
  );
}
