import Image from "next/image";

import { cn } from "@/shared/lib";
import { arrowsPath } from "./lib";
import { Slide } from "./types";

const styles = {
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

type SliderArrowsProps = {
  sliderItems: Slide[];
  onClick: (num: number) => void;
};

const SliderArrows = ({ sliderItems, onClick }: SliderArrowsProps) => {
  const handleArrowClick = (num: number) => {
    onClick(num);
  };

  return (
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
  );
};

export default SliderArrows;
