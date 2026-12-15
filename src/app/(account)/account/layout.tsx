import { Header } from "@/widgets/header";
import { Container } from "@/shared/ui";

const AccountLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Container>{children}</Container>
      </main>
    </>
  );
};

export default AccountLayout;
