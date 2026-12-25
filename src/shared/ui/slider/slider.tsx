"use client";

import Image from "next/image";

import { cn, LoadingStatus, UserMessage } from "@/shared/lib";
import { arrowsPath, useSlider } from "./lib";
import SlideSkeleton from "./slide-skeleton";
import SliderSlide from "./slider-slide";
import SliderStateContent from "./slider-state-content";
import type { Slide } from "./types";

type SliderProps = {
  sliderCardClass?: string;
  sliderInnerClass?: string;
  sliderItems: Slide[];
  status: keyof typeof LoadingStatus;
  reload: () => void;
};

const styles = {
  card: cn(
    "rotate-[7deg] grow",
    "rounded-smallest lg:rounded-small",
    "border-[3px] border-additional bg-additional",
  ),
  inner: cn(
    "-rotate-[7deg]",
    "flex flex-col gap-[10px] lg:gap-[4px]",
    "xl:items-center xl:gap-0",
    "p-[7px] lg:p-[15px] xl:p-0 xl:pb-[15px] 2xl:p-0",
    "rounded-[14px] lg:rounded-small",
    "border-[3px] border-additional bg-main-bg-tertiary lg:bg-main-bg-secondary",
  ),

  arrows: cn(
    "z-10 absolute lg:relative 2xl:absolute bottom-[7px] lg:bottom-0 right-0 2xl:right-1/4",
    "inline-flex lg:self-end items-center",
    "lg:w-[77px] h-[50px] lg:h-[44px] xl:h-[44px]",
    "lg:mr-[100px] xl:mr-[135px] 2xl:mr-[29px] 3xl:mr-0 lg:mt-[14px] xl:mt-[0] 2xl:m-0 2xl:mb-[15px]",
    "rounded-smallest lg:bg-main-bg",
    "[&>button:first-child>img]:-mr-[10px] [&>button:last-child>img]:-ml-[10px]",
  ),
  arrowButton: cn(
    "flex cursor-pointer items-center justify-center",
    "h-4 w-4 xl:h-[18px] xl:w-[18px] py-[22px] lg:py-[22px] px-[19px]",
  ),
  arrowIcon: "h-[12px] w-[12px] min-h-[12px] min-w-[12px]",
};

const Slider = ({
  sliderCardClass,
  sliderInnerClass,
  sliderItems,
  status,
  reload,
}: SliderProps) => {
  const { currentIndex, handleArrowClick } = useSlider(sliderItems);

  // safeIndex защита от выхода индекса за границы массива при обновлении данных с бэка
  const safeIndex = currentIndex >= sliderItems.length ? 0 : currentIndex;
  const currentSlide = sliderItems[safeIndex];

  const renderSlides = () => {
    return <SliderSlide currentSlide={currentSlide} />;
  };

  const renderEmpty = (
    message: (typeof UserMessage)[keyof typeof UserMessage],
  ) => {
    return (
      <SlideSkeleton>
        <p>{message}</p>
      </SlideSkeleton>
    );
  };

  const renderError = (
    message: (typeof UserMessage)[keyof typeof UserMessage],
  ) => {
    return (
      <SlideSkeleton reload={reload}>
        <p>{message}</p>
      </SlideSkeleton>
    );
  };

  const renderContent = (status: keyof typeof LoadingStatus) => {
    switch (status) {
      case LoadingStatus.Loading:
        return renderEmpty(UserMessage.LoadingProgress);
      case LoadingStatus.Failed:
        return renderError(UserMessage.LoadingError);
      case LoadingStatus.Success:
        if (sliderItems.length <= 0) return renderEmpty(UserMessage.EmptyData);
        return renderSlides();
      default:
        return renderEmpty(UserMessage.EmptyData);
    }
  };

  return (
    <article className={cn(styles.card, sliderCardClass)}>
      <div className={cn(styles.inner, sliderInnerClass)}>
        <SliderStateContent
          slides={sliderItems}
          currentSlide={currentSlide}
          status={status}
          reload={reload}
        />
        <div className={styles.arrows}>
          <button
            onClick={() => handleArrowClick(-1)}
            type="button"
            className={styles.arrowButton}
            disabled={sliderItems.length <= 1}
            aria-label="Предыдущий слайд"
          >
            <Image
              className={styles.arrowIcon}
              src={arrowsPath.left}
              alt=""
              width={11}
              height={12}
              aria-hidden
            />
          </button>
          <button
            onClick={() => handleArrowClick(1)}
            type="button"
            className={styles.arrowButton}
            disabled={sliderItems.length <= 1}
            aria-label="Следующий слайд"
          >
            <Image
              className={styles.arrowIcon}
              src={arrowsPath.right}
              alt=""
              width={11}
              height={12}
              aria-hidden
            />
          </button>
        </div>
      </div>
    </article>
  );
};

export default Slider;
