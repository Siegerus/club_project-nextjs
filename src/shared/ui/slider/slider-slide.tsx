"use client";

import { motion } from "framer-motion";

import Image from "next/image";

import { cn } from "@/shared/lib";
import { ratingIconPath } from "./lib";
import { Slide } from "./types";

type SliderSlideProps = {
  currentSlide?: Slide;
};

const styles = {
  imageDesktop: cn(
    "relative hidden shrink-0 overflow-hidden",
    "xl:block xl:w-[132px] xl:h-[165px] 2xl:w-[240px] 2xl:h-auto 2xl:min-h-[280px] 2xl:max-h-[300px] xl:rounded-small",
  ),
  photoImage: "object-cover",
  content:
    "w-full max-w-[290px] lg:max-w-[unset] xl:max-w-[400px] 2xl:max-w-[385px] 3xl:max-w-[500px] xl:p-[15px] 2xl:px-[19px] 2xl:pt-[19px] 2xl:pb-[70px] xl:flex-none xl:items-center",
  header:
    "flex items-center xl:items-start justify-between gap-[10px] xl:w-full",
  reviewer: cn(
    "flex items-start lg:items-center xl:min-w-[unset] lg:justify-start gap-[10px]",
    "xl:items-start xl:gap-0",
  ),
  imageMobile: cn(
    "relative h-[40px] w-[40px] lg:h-[112px] lg:w-[100px] shrink-0 overflow-hidden rounded-[8px] lg:rounded-small",
    "xl:hidden",
  ),
  info: "flex flex-col",
  slideTitle: cn(
    "text-sm lg:text-[1.375em] xl:text-[1.75em] 3xl:text-[2em] font-semibold",
    "tracking-none lg:tracking-base text-white leading-small lg:leading-[0.8]",
  ),
  slideDescription: cn(
    "lg:mt-[10px] text-sm lg:text-xl xl:text-lg 3xl:text-xl font-medium",
    "tracking-none lg:tracking-base xl:tracking-none leading-main text-white-70",
  ),
  body: "flex items-end justify-between lg:flex-col 2xl:items-center",
  stars:
    "flex shrink-0 items-center gap-[10px] lg:gap-[4px] xl:gap-[8px] 2xl:gap-[7px] 3xl:gap-[10px]",
  star: "h-[15px] w-[15px] lg:h-[25px] lg:w-[25px]",
  text: cn(
    "max-w-[230px] lg:max-w-[unset] mt-[10px]",
    "text-sm lg:text-lg xl:text-lg 3xl:text-xl",
    "font-medium leading-main tracking-none text-white",
  ),
};

const stars = Array.from({ length: 5 }, (_, i) => i + 1);

const SliderSlide = ({ currentSlide }: SliderSlideProps) => {
  if (!currentSlide) return null;

  return (
    <motion.div
      className="flex"
      key={`${currentSlide.id}-`}
      initial={{ opacity: 0, transform: "scale(50%)" }}
      animate={{ opacity: 1, transform: "scale(100%)" }}
      transition={{ duration: 0.6 }}
    >
      <div className={styles.imageDesktop}>
        <Image
          className={styles.photoImage}
          src={currentSlide.image}
          alt={currentSlide.title}
          fill
          sizes="240px"
          aria-hidden
        />
      </div>
      <div className={styles.content}>
        <div className={styles.header}>
          <div className={styles.reviewer}>
            <div className={styles.imageMobile}>
              <Image
                className="object-cover"
                src={currentSlide.image}
                alt={currentSlide.title}
                fill
                sizes="(min-width: 1024px) 100px, 40px"
              />
            </div>
            <div className={styles.info}>
              <span className={styles.slideTitle}>{currentSlide.title}</span>
              <span className={styles.slideDescription}>
                {currentSlide.description}
              </span>
            </div>
          </div>
          <div className={styles.stars}>
            {stars.map((star, i) => {
              const isEmpty = i >= currentSlide.rating;

              return (
                <Image
                  key={star}
                  className={styles.star}
                  src={isEmpty ? ratingIconPath.empty : ratingIconPath.fill}
                  alt=""
                  width={25}
                  height={24}
                  aria-hidden
                />
              );
            })}
          </div>
        </div>
        <div className={styles.body}>
          <p className={styles.text}>{currentSlide.comment}</p>
        </div>
      </div>
    </motion.div>
  );
};

export default SliderSlide;
