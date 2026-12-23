import { AccountHelp } from "@/widgets/account-help";
import { AccountSidebar } from "@/widgets/account-sidebar";
import { Header } from "@/widgets/header";
import { cn } from "@/shared/lib";
import { Container } from "@/shared/ui";

const styles = {
  root: cn(
    "flex flex-col xl:flex-row items-start justify-between",
    "pt-[10px] md:pt-[20px] pb-[56px] md:pb-[85px] xl:pb-[210px]",
  ),
  content: "w-full xl:max-w-[53.8%] mt-[10px] md:mt-[20px] xl:mt-0 xl:flex-1",
};

const AccountLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Container>
          <div className={styles.root}>
            <AccountSidebar />
            <div className={styles.content}>{children}</div>
            <AccountHelp />
          </div>
        </Container>
      </main>
    </>
  );
};

export default AccountLayout;
