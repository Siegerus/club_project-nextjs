import Image from "next/image";

import { AppRoute, cn, AuthStatus } from "@/shared/lib";
import { Button, LinkButton } from "@/shared/ui";
import { Logo } from "@/shared/ui";
import { headerButtonText } from "../lib";
import CheckAuth from "./check-auth";
import MobileMenuToggle from "./mobile-menu-toggle";
import NavMenu from "./nav-menu";

const buttonCommon = cn(
  "hidden mx-0 md:flex w-[197px] lg:min-w-[250px] xl:min-w-[220px] 2xl:w-[16.4%] 2xl:min-w-[250px] 3xl:min-w-[223px] 3xl:max-w-[unset]",
  "md:pt-[18px] md:pb-[20px] md:px-[30px] xl:pt-[21px] xl:pb-[24px] xl:px-[16px] 2xl:pt-[21px] 2xl:pb-[24px] 2xl:px-[16px]",
  "text-white md:text-base lg:text-[22px] xl:text-xl 2xl:text-[22px] 3xl:text-2xl leading-middle xl:leading-one font-medium bg-main-bg",
);

const styles = {
  header: "w-[100%] pt-[30px] pb-[10px] md:py-0",
  inner: cn(
    "flex justify-between items-center min-h-[53.3px]",
    "p-[14px] md:p-0 md:pt-[40px] 2xl:pt-[20px]",
    "rounded-full bg-main-bg md:bg-transparent",
  ),
  button: buttonCommon,
  buttonSpan: "tracking-tight text-xl",
  accountButton: cn(
    buttonCommon,
    "max-w-[210px] min-w-[unset] 2xl:min-w-[unset] 3xl:max-w-[210px] 3xl:min-w-[unset] 2xl:py-[14px] 2xl:pr-[24px] 2xl:pl-[14px]",
  ),
  accountInner: "flex items-center justify-between w-full",
  accountIcon: "w-[16px] h-[18px]",
  accountAvatar: "w-[40px] h-[40px]  rounded-full bg-main-bg",
};

const Header = () => {
  return (
    <header className={styles.header}>
      <div className="container">
        <div className={styles.inner}>
          <Logo />
          <NavMenu />
          <CheckAuth
            authNodeSlot={
              <Button className={styles.accountButton}>
                <div className={styles.accountInner}>
                  <div className={styles.accountAvatar}>
                    <Image
                      className="w-full h-full rounded-full"
                      width={40}
                      height={40}
                      src="/"
                      alt=""
                    />
                  </div>
                  <span className={styles.buttonSpan}>Аккаунт</span>
                  <div className={styles.accountIcon}>
                    <Image
                      className="w-full h-full"
                      width={16}
                      height={18}
                      src="/icons/nav-account-arrow.svg"
                      alt=""
                    />
                  </div>
                </div>
              </Button>
            }
            noAuthNodeSlot={
              <LinkButton
                path={AppRoute.Authorization}
                className={styles.button}
              >
                <span className={styles.buttonSpan}>{headerButtonText}</span>
              </LinkButton>
            }
          ></CheckAuth>
          <MobileMenuToggle />
        </div>
        <NavMenu tablet />
      </div>
    </header>
  );
};

export default Header;
