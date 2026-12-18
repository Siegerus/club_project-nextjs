import Image from "next/image";

import { cn } from "@/shared/lib";
import { Input, Select } from "@/shared/ui";
import {
  accountSettingsArrowIconPath,
  accountSettingsAvatarPath,
  accountSettingsBirthDateLabel,
  accountSettingsBirthDateValues,
  accountSettingsCheckIconPath,
  accountSettingsEmail,
  accountSettingsGenderLabel,
  accountSettingsGenderValue,
  accountSettingsInputs,
  accountSettingsName,
  accountSettingsSubmitText,
} from "../lib";
import { accountSettingsSexRadios, accountSettingsDateRadios } from "../model";

const selectControlCommon = cn(
  "flex items-center justify-between gap-[16px] w-full",
  "rounded-[12px] border-2 border-additional",
  "px-[30px] py-[19px] md:px-[30px] md:py-[20px]",
  "text-base leading-middle",
  "shadow-[0_1px_2px_rgba(16,24,40,0.05)] cursor-pointer",
);

const styles = {
  form: cn(
    "z-10 flex w-full flex-col gap-[20px]",
    "rounded-small bg-main-bg p-[20px] backdrop-blur-[12px]",
    "md:rounded-base md:p-[30px]",
  ),
  avatarRow: "flex flex-col md:flex-row items-start md:items-center gap-[20px]",
  avatarBlock: "flex items-center gap-[20px]",
  avatar:
    "h-[60px] w-[60px] shrink-0 rounded-full bg-white object-cover md:h-[80px] md:w-[80px]",
  userInfo: "flex flex-col",
  name: "text-2xl font-semibold leading-middle text-white md:text-4xl",
  email: "text-sm font-medium leading-middle text-white-70 md:text-xl",
  statusList:
    "md:ml-auto flex md:flex-col justify-between gap-[55px] md:gap-[10px] md:h-[72px]",
  status: "flex items-center gap-[12px]",
  statusIcon: "h-[24px] w-[24px] shrink-0",
  statusCircle: "h-[20px] w-[20px] shrink-0 rounded-full border border-white",
  statusText: "text-sm font-medium leading-middle text-white md:text-xl",
  inputsRow: "flex w-full flex-col gap-[20px] xl:flex-row",
  inputGroup: "flex w-full flex-col gap-[10px]",
  label: "text-sm font-medium leading-middle text-white md:text-base",
  input: cn(
    "w-full rounded-[16px] border-2 border-additional",
    "px-[30px] md:py-[20px]",
    "text-sm md:text-base md:leading-one md:placeholder:text-base",
  ),
  radioLabel: cn(
    "block w-full",
    "before:absolute before:w-[13px] before:h-[13px]",
    "before:top-1/2 before:right-[10px] before:-translate-y-1/2",
    "custom-checkbox text-base tracking-base cursor-pointer",
  ),
  selectsRow:
    "flex flex-wrap items-end justify-center gap-[10px] xl:gap-[20px]",
  selectGroup: "flex flex-col gap-[10px] w-full",
  selectControlSex: cn(
    selectControlCommon,
    "px-[30px] py-[19px] md:px-[30px] md:py-[20px]",
  ),
  selectControlDate: cn(selectControlCommon, "p-[12px] text-white"),
  selectBody:
    "z-10 absolute left-0 w-full border-2 border-additional rounded-[12px]",
  // genderControl: "text-white-40 xl:w-[375px]",
  selectArrow: "h-[20px] w-[20px] shrink-0",
  dateRow: "flex items-center gap-[10px]",
  dateControl: "text-white",
  submit: cn(
    "mx-auto rounded-full font-semibold",
    "px-[30px] pt-[14px] pb-[16px] text-sm",
    "xl:px-[50px] xl:pt-[20px] xl:pb-[22px] xl:text-xl",
    "bg-[#3C2720]/60 text-white-70",
  ),
};

const AccountSettingsForm = () => {
  const sexRadios = accountSettingsSexRadios.length
    ? accountSettingsSexRadios
    : [];

  // const dateRadios = {
  //   days: accountSettingsDateRadios.days.length
  //     ? accountSettingsDateRadios.days
  //     : [],
  //   mounths: accountSettingsDateRadios.mounths.length
  //     ? accountSettingsDateRadios.days
  //     : [],
  //   years: accountSettingsDateRadios.years.length
  //     ? accountSettingsDateRadios.days
  //     : [],
  // };
  const dateRadios = accountSettingsDateRadios;

  return (
    <form className={styles.form}>
      <div className={styles.avatarRow}>
        <div className={styles.avatarBlock}>
          <Image
            className={styles.avatar}
            src={accountSettingsAvatarPath}
            width={80}
            height={80}
            alt=""
          />
          <div className={styles.userInfo}>
            <span className={styles.name}>{accountSettingsName}</span>
            <span className={styles.email}>{accountSettingsEmail}</span>
          </div>
        </div>
        <div className={styles.statusList}>
          <div className={styles.status}>
            <Image
              className={styles.statusIcon}
              src={accountSettingsCheckIconPath}
              width={24}
              height={24}
              alt=""
            />
            <span className={styles.statusText}>Мы пара</span>
          </div>
          <div className={styles.status}>
            <span className={styles.statusCircle} />
            <span className={styles.statusText}>Я одиночка</span>
          </div>
        </div>
      </div>
      <div className={styles.inputsRow}>
        {accountSettingsInputs.map((input) => (
          <div className={styles.inputGroup} key={input.id}>
            <label className={styles.label} htmlFor={input.id}>
              {input.label}
            </label>
            <Input
              id={input.id}
              inputClass={styles.input}
              placeholder={input.placeholder}
            />
          </div>
        ))}
      </div>

      <div className={styles.selectsRow}>
        <div className={styles.selectGroup}>
          <span className={styles.label}>{accountSettingsGenderLabel}</span>
          <Select
            radios={sexRadios}
            wrapperClass="relative"
            controlClass={styles.selectControlSex}
            labelClass={styles.radioLabel}
            controlIconPath={accountSettingsArrowIconPath}
            controlIconClass={styles.selectArrow}
            bodyClass={styles.selectBody}
          />
          {/* <div className={cn(styles.selectControl, styles.genderControl)}>
            <span>{accountSettingsGenderValue}</span>
            <Image
              className={styles.selectArrow}
              src={accountSettingsArrowIconPath}
              width={20}
              height={20}
              alt=""
            />
          </div> */}
        </div>
        <div className={styles.selectGroup}>
          <span className={styles.label}>{accountSettingsBirthDateLabel}</span>
          <div className={styles.dateRow}>
            {Object.entries(dateRadios).map(([dateKey, radios], i) => {
              const keyValue = `${dateKey}-${i}`;
              return (
                <Select
                  key={keyValue}
                  radios={radios}
                  wrapperClass="relative"
                  controlClass={styles.selectControlDate}
                  controlIconPath={accountSettingsArrowIconPath}
                  controlIconClass={styles.selectArrow}
                  bodyClass={styles.selectBody}
                />
              );
            })}
            {/* <Select
              radios={[]}
              controlClass={styles.selectControlDate}
              controlIconPath={accountSettingsArrowIconPath}
              controlIconClass={styles.selectArrow}
            />
            <Select
              radios={[]}
              controlClass={styles.selectControlDate}
              controlIconPath={accountSettingsArrowIconPath}
              controlIconClass={styles.selectArrow}
            />
            <Select
              radios={[]}
              controlClass={styles.selectControlDate}
              controlIconPath={accountSettingsArrowIconPath}
              controlIconClass={styles.selectArrow}
            /> */}
            {/* {accountSettingsBirthDateValues.map((value) => (
              <div
                className={cn(styles.selectControl, styles.dateControl)}
                key={value}
              >
                <span>{value}</span>
                <Image
                  className={styles.selectArrow}
                  src={accountSettingsArrowIconPath}
                  width={20}
                  height={20}
                  alt=""
                />
              </div>
            ))} */}
          </div>
        </div>
      </div>

      <button className={styles.submit} type="submit" disabled>
        {accountSettingsSubmitText}
      </button>
    </form>
  );
};

export default AccountSettingsForm;
