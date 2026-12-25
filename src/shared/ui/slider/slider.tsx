"use client";

import { cn, LoadingStatus } from "@/shared/lib";
import { useSlider } from "./lib";
import SliderArrows from "./slider-arrows";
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

  return (
    <article className={cn(styles.card, sliderCardClass)}>
      <div className={cn(styles.inner, sliderInnerClass)}>
        <SliderStateContent
          slides={sliderItems}
          currentSlide={currentSlide}
          status={status}
          reload={reload}
        />
        <SliderArrows
          slidesLength={sliderItems.length}
          onClick={handleArrowClick}
        />
      </div>
    </article>
  );
};

export default Slider;
