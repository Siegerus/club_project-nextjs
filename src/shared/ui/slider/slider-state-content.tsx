import { LoadingStatus, UserMessage } from "@/shared/lib";

import SlideSkeleton from "./slide-skeleton";
import SliderSlide from "./slider-slide";
import type { Slide } from "./types";

type SliderStateContentProps = {
  slides: Slide[];
  currentSlide?: Slide;
  status: keyof typeof LoadingStatus;
  reload: () => void;
};

const SliderStateContent = ({
  slides,
  currentSlide,
  status,
  reload,
}: SliderStateContentProps) => {
  if (status === LoadingStatus.Loading)
    return (
      <SlideSkeleton>
        <p>{UserMessage.LoadingProgress}</p>
      </SlideSkeleton>
    );
  if (status === LoadingStatus.Failed)
    return (
      <SlideSkeleton reload={reload}>
        <p>{UserMessage.LoadingError}</p>
      </SlideSkeleton>
    );

  if (status === LoadingStatus.Success && slides.length > 0)
    return <SliderSlide currentSlide={currentSlide} />;

  return (
    <SlideSkeleton>
      <p>{UserMessage.EmptyData}</p>
    </SlideSkeleton>
  );
};

export default SliderStateContent;
