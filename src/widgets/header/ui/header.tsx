import { OpenAccountMenu } from "@/features/account-menu";
import { AuthGate } from "@/entities/user";
import { AppRoute, cn } from "@/shared/lib";
import { LinkButton, Logo } from "@/shared/ui";
import { headerButtonText } from "../lib";
import MobileMenuToggle from "./mobile-menu-toggle";
import NavMenu from "./nav-menu";

const buttonCommon = cn(
  "hidden mx-0 md:flex w-[197px] lg:min-w-[250px] xl:min-w-[220px] 2xl:w-[16.4%] 2xl:min-w-[250px] 3xl:max-w-[unset]",
  "md:pt-[18px] md:pb-[20px] md:px-[30px] xl:pt-[21px] xl:pb-[24px] xl:px-[16px] 2xl:pt-[21px] 2xl:pb-[24px] 2xl:px-[16px]",
  "text-white md:text-base lg:text-[22px] xl:text-xl 2xl:text-[20px] 3xl:text-2xl leading-middle xl:leading-one font-medium bg-main-bg",
);

const styles = {
  header: "w-[100%] pt-[30px] pb-[10px] md:py-0",
  inner: cn(
    "relative flex justify-between items-center",
    "min-h-[53.3px]",
    "p-[14px] md:p-0 md:pt-[40px] 2xl:pt-[20px]",
    "rounded-full bg-main-bg md:bg-transparent",
  ),
  button: buttonCommon,
  buttonText: "tracking-tight",
  accountButton: cn(
    buttonCommon,
    "block w-auto md:w-[197px] 2xl:w-[197px]",
    "md:max-w-[181px] lg:max-w-[210px] 3xl:max-w-[210px]",
    "min-w-[unset] lg:min-w-[unset] xl:min-w-[unset] 2xl:min-w-[unset] 3xl:min-w-[unset]",
    "mr-[20px] md:mr-0",
    "p-0 md:pt-[14px] md:pr-[24px] md:pb-[16px] md:pl-[14px]",
    "lg:py-[14px] xl:py-[13px] xl:pr-[24px] xl:pl-[14px]",
    "2xl:py-[13px] 2xl:pr-[24px] 2xl:pl-[14px]",
  ),
  accountMenu: cn(
    "z-30 absolute right-0",
    "top-[calc(100%_+_10px)] md:top-[calc(100%_+_125px)] xl:top-[calc(100%_+_40px)]",
  ),
};
const Header = () => {
  return (
    <header className={styles.header}>
      <div className="container">
        <div className={styles.inner}>
          <Logo />
          <NavMenu />
          <div className="flex items-center">
            <AuthGate
              authNodeSlot={
                <div className="flex justify-end xl:min-w-[220px] 2xl:min-w-[250px] ">
                  <OpenAccountMenu
                    buttonClass={styles.accountButton}
                    accountMenuClass={styles.accountMenu}
                  />
                </div>
              }
              noAuthNodeSlot={
                <LinkButton
                  path={AppRoute.Authorization}
                  className={styles.button}
                >
                  <span className={styles.buttonText}>{headerButtonText}</span>
                </LinkButton>
              }
            />
            <MobileMenuToggle />
          </div>
        </div>
        <NavMenu tablet />
      </div>
    </header>
  );
};

export default Header;
