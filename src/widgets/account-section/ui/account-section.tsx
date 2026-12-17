import { cn } from "@/shared/lib";

import AccountHelp from "./account-help";
import AccountSidebar from "./account-sidebar";

type AccountSectionProps = {
  children: React.ReactNode;
};

const styles = {
  root: cn(
    "flex flex-col xl:flex-row items-start justify-between",
    "pt-[10px] md:pt-[20px] pb-[56px] md:pb-[85px] xl:pb-[210px]",
  ),

  content: "w-full xl:max-w-[53.8%] mt-[10px] md:mt-[20px] xl:mt-0 xl:flex-1",
};

const AccountSection = ({ children }: AccountSectionProps) => {
  return (
    <section className={styles.root}>
      <AccountSidebar />
      <div className="mt-[10px] md:mt-[20px] lg:mt-0 ">{children}</div>
      <AccountHelp />
    </section>
  );
};

export default AccountSection;

//   const [values, setValues] = useState();

//   const years: Radio[] = [
//   {
//     id: "year-2024",
//     name: "year",
//     label: "2024",
//     value: "2024",
//   },
//   {
//     id: "year-2025",
//     name: "year",
//     label: "2025",
//     value: "2025",
//   },
//   {
//     id: "year-2026",
//     name: "year",
//     label: "2026",
//     value: "2026",
//   },
//   {
//     id: "year-2027",
//     name: "year",
//     label: "2027",
//     value: "2027",
//   },
// ];

// <form>
//   <Select radios={years} />
// </form>;
