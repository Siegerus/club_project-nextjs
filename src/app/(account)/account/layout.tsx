import { Header } from "@/widgets/header";

const AccountLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <>
      <Header />
      <main className="flex-1">{children}</main>
    </>
  );
};

export default AccountLayout;
