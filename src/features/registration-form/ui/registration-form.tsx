"use client";

import Link from "next/link";
import { ChangeEvent, SubmitEvent, useState } from "react";

import { cn, AppRoute } from "@/shared/lib";
import { Checkbox, Input } from "@/shared/ui";
import { Button } from "@/shared/ui";
import { Select } from "@/shared/ui";
import {
  submitButtonText,
  seletIconPath,
  registrationCheckboxInfo,
  registrationFormDescription,
} from "../lib";
import {
  registrationInputsConfig,
  registrationRadiosConfig,
  initialFormValues,
} from "../model";
import type { RegistrationFormValues } from "../model";

const styles = {
  description: cn(
    "mt-[20px] md:mt-[40px] mb-[24px] md:mb-[30px]",
    "text-sm md:text-xl text-center text-white leading-main",
    "tracking-base md:tracking-none",
  ),
  inputWrapper: "relative",
  inputLabel: cn(
    "z-5 block absolute -top-[8px] left-[17px] px-[6px]",
    "text-sm md:text-base leading-main tracking-base md:tracking-none",
    "text-additional bg-main-label rounded-smallest",
  ),
  input: cn(
    "w-full mb-[24px] md:mb-[30px] py-[16px] md:py-[18px] px-[30px]",
    "border-2 border-additional rounded-smallest md:text-xl",
    "placeholder:text-base md:placeholder:text-xl",
  ),
  selectWrapper: "relative",
  selectControl: cn(
    "w-full mb-[24px] md:mb-[30px] py-[15px] md:py-[17px]",
    "pl-[30px] pr-[23px] md:text-xl border-2 border-additional rounded-smallest",
    "cursor-pointer",
  ),
  selectControlIcon: "w-[20px] h-[20px]",
  selectBody:
    "z-10 absolute top-[67px] left-0 w-full md:pl-[23px] border-2 border-additional rounded-smallest",
  radio: "checkbox-white",
  radioLabel: cn(
    "block w-full",
    "before:absolute before:w-[13px] before:h-[13px]",
    "before:top-1/2 before:right-[10px] before:-translate-y-1/2",
    "custom-checkbox text-base tracking-base",
    "cursor-pointer",
  ),
  button: cn(
    "max-w-[unset] py-[14px] px-[16px] mb-[10px] md:mb-[16px]",
    "tracking-base 3xl:max-w-[unset]",
  ),
  checkboxInfo: cn("text-sm md:text-xl text-white-70"),
  checkbox: cn(
    "relative min-w-[16px] min-h-[16px] md:min-w-[26px] md:min-h-[27px] mr-[8px]",
    "before:absolute before:w-[8px] md:before:w-[12px] before:h-[6px] md:before:h-[9px] before:top-1/2 before:left-1/2 before:-translate-x-1/2 before:-translate-y-1/2",
    "rounded-[4px] border-[1.5px] border-white bg-white",
  ),
};

const RegistrationForm = () => {
  const [formValues, setFormValues] =
    useState<RegistrationFormValues>(initialFormValues);

  const handleInputChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormValues((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value,
    }));
  };

  const handleCheckboxChange = (e: ChangeEvent<HTMLInputElement>) => {
    setFormValues((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.checked,
    }));
  };

  const handleFormSubmit = (e: SubmitEvent) => {
    e.preventDefault();
    console.log(formValues);
  };

  return (
    <>
      <p className={styles.description}>{registrationFormDescription}</p>

      <form onSubmit={handleFormSubmit}>
        {registrationInputsConfig.map((input, i) => {
          const keyValue = `${input.name}-${i}`;
          return input.isSelect ? (
            <Select
              key={keyValue}
              radios={registrationRadiosConfig}
              wrapperClass={styles.selectWrapper}
              controlClass={styles.selectControl}
              controlIconClass={styles.selectControlIcon}
              bodyClass={styles.selectBody}
              radioClass={styles.radio}
              labelClass={styles.radioLabel}
              controlIconPath={seletIconPath}
              formValue={formValues[input.name]}
              onChange={handleInputChange}
            />
          ) : (
            <Input
              inputClass={cn(
                styles.input,
                input.mbSmall && "mb-[10px] md:mb-[16px]",
              )}
              labelClass={styles.inputLabel}
              wrapperClass={styles.inputWrapper}
              key={keyValue}
              id={input.id}
              type={input.type}
              placeholder={input.placeholder}
              label={input.label}
              autoComplete={input.autoComplete}
              value={formValues[input.name]}
              onChange={handleInputChange}
            />
          );
        })}
        <Button className={styles.button} type="submit">
          <span>{submitButtonText}</span>
        </Button>
        <Checkbox
          checkBoxClass={styles.checkbox}
          id="registration-agreement"
          variant="black"
          value={formValues["registration-agreement"]}
          onChange={handleCheckboxChange}
        >
          <Link className={styles.checkboxInfo} href={AppRoute.Rules}>
            {registrationCheckboxInfo}
          </Link>
        </Checkbox>
      </form>
    </>
  );
};

export default RegistrationForm;
