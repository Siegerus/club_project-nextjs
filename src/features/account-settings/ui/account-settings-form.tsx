"use client";

import Image from "next/image";

import { cn } from "@/shared/lib";
import { Button, Heading, Input, Select } from "@/shared/ui";

import {
  accountSettingsArrowSmallPath,
  accountSettingsBirthDateLabel,
  accountSettingsGenderLabel,
  accountSettingsSubmitText,
  accountSettingsTitle,
} from "../lib";
import {
  accountSettingsGenderRadios,
  accountSettingsInputsConfig,
  accountSettingsVariantRadios,
  useAccountSettingsForm,
} from "../model";

const selectControlCommon = cn(
  "flex items-center justify-between gap-[16px] w-full",
  "rounded-[12px] border-2 border-additional",
  "px-[30px] py-[19px] md:px-[30px] md:py-[20px]",
  "text-base leading-middle md:leading-one",
  "shadow-[0_1px_2px_rgba(16,24,40,0.05)] cursor-pointer",
);

const selectBodyCommon =
  "z-15 absolute left-0 w-full border-2 border-additional rounded-[12px]";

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
    "md:ml-auto flex md:flex-col justify-between gap-[55px] md:gap-[20px] md:h-[72px]",
  status: "flex items-center gap-[8px] cursor-pointer",
  statusIcon: "h-[24px] w-[24px] shrink-0",
  statusInput: "peer sr-only checkbox-black",
  statusCircle:
    "relative h-[20px] w-[20px] shrink-0 rounded-full border border-white",
  statusCircleChecked: cn(
    "before:w-[10px] before:h-[10px]",
    "peer-checked:bg-additional peer-checked:border-none custom-checkbox before-item-centered",
  ),
  statusText: "text-sm font-medium leading-middle text-white md:text-xl",
  inputsRow:
    "flex w-full flex-col md:flex-row gap-[20px] 2xl:gap-[15px] 3xl:gap-[20px]",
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
  selectsRow: cn(
    "flex flex-wrap lg:flex-nowrap xl:flex-wrap 2xl:flex-nowrap items-end justify-center",
    "gap-[20px] 2xl:gap-[15px] 3xl:gap-[20px]",
  ),
  selectGroup: "flex flex-col gap-[10px] w-full",
  selectControlGender: cn(
    selectControlCommon,
    "px-[30px] py-[19px] md:px-[30px] md:py-[20px] transition-[border-color] duration-base",
  ),
  selectDateWrapper: "relative w-[31%] md:w-[32%] xl:w-[32%] 2xl:w-[32%]",
  selectControlDate: cn(
    selectControlCommon,
    "p-[12px] md:p-[20px] text-white gap-0",
  ),
  selectBody: selectBodyCommon,
  selectDateBody: cn(
    selectBodyCommon,
    "max-h-[230px] gap-[7px] overflow-y-auto",
  ),
  selectArrow: "h-[20px] w-[20px] shrink-0",
  dateRow: "flex items-center justify-between gap-[10px]",
  submitButton: cn(
    "md:max-w-[302px] 3xl:md:max-w-[302px] mx-auto",
    "px-[30px] md:px-[30px] pt-[14px] md:pt-[20px] pb-[16px] md:pb-[22px]",
    "xl:px-[30px] xl:pt-[20px] xl:pb-[22px] 2xl:px-[30px]",
    "text-sm xl:text-xl font-semibold rounded-full",
    "disabled:bg-[#3C2720]/60 disabled:text-white-70 disabled:hover:text-white-70 button-interactive_fill",
  ),
};

const AccountSettingsForm = () => {
  const {
    dateRadios,
    formValues,
    handleInputChange,
    handleSubmit,
    isButtonDisabled,
    isCoupleVariant,
    userName,
    userEmail,
    avatarIcon,
  } = useAccountSettingsForm();

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <Heading level="h1" title={accountSettingsTitle} className="sr-only" />
      <div className={styles.avatarRow}>
        <div className={styles.avatarBlock}>
          <Image
            className={styles.avatar}
            src={avatarIcon}
            width={80}
            height={80}
            alt=""
          />
          <div className={styles.userInfo}>
            <span className={styles.name}>{userName}</span>
            <span className={styles.email}>{userEmail}</span>
          </div>
        </div>
        <div className={styles.statusList}>
          {accountSettingsVariantRadios.map((radio) => (
            <label className={styles.status} key={radio.id}>
              <input
                className={styles.statusInput}
                type="radio"
                name={radio.name}
                value={radio.value}
                checked={radio.value === formValues[radio.name]}
                onChange={handleInputChange}
              />
              <span
                className={cn(styles.statusCircle, styles.statusCircleChecked)}
              />
              <span className={styles.statusText}>{radio.label}</span>
            </label>
          ))}
        </div>
      </div>
      <div className={styles.inputsRow}>
        {accountSettingsInputsConfig.map((input) => (
          <div className={styles.inputGroup} key={input.id}>
            <label className={styles.label} htmlFor={input.id}>
              {input.label}
            </label>
            <Input
              id={input.id}
              name={input.name}
              inputClass={styles.input}
              placeholder={input.placeholder}
              autoComplete={input.autoComplete}
              type={input.type}
              value={formValues[input.name]}
              onChange={handleInputChange}
            />
          </div>
        ))}
      </div>
      <div className={styles.selectsRow}>
        <div className={styles.selectGroup}>
          <span className={styles.label}>{accountSettingsGenderLabel}</span>
          <Select
            isDisabled={isCoupleVariant}
            radios={accountSettingsGenderRadios}
            wrapperClass="relative"
            controlClass={styles.selectControlGender}
            labelClass={styles.radioLabel}
            controlIconPath={accountSettingsArrowSmallPath}
            controlIconClass={styles.selectArrow}
            bodyClass={styles.selectBody}
            formValue={formValues["account-settings-gender"]}
            onChange={handleInputChange}
          />
        </div>
        <div className={styles.selectGroup}>
          <span className={cn(styles.label, "max-w-[86px] md:max-w-[unset]")}>
            {accountSettingsBirthDateLabel}
          </span>
          <div role="group" className={styles.dateRow}>
            {dateRadios.map(([key, radios]) => (
              <Select
                key={key}
                radios={radios}
                wrapperClass={styles.selectDateWrapper}
                controlClass={styles.selectControlDate}
                labelClass={styles.radioLabel}
                controlIconPath={accountSettingsArrowSmallPath}
                controlIconClass={styles.selectArrow}
                bodyClass={styles.selectDateBody}
                formValue={formValues[radios[0].name]}
                onChange={handleInputChange}
              />
            ))}
          </div>
        </div>
      </div>
      <Button
        className={styles.submitButton}
        type="submit"
        disabled={isButtonDisabled}
      >
        {accountSettingsSubmitText}
      </Button>
    </form>
  );
};

export default AccountSettingsForm;
