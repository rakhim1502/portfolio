import { cn } from "@/lib/utils";
import Link from "next/link";
import React from "react";
import { Button } from "../ui/button";
import { usePreloader } from "../preloader";
import { BlurIn, BoxReveal } from "../reveal-animations";
import ScrollDownIcon from "../scroll-down-icon";
import { config } from "@/data/config";

import SectionWrapper from "../ui/section-wrapper";

// preloader overlay covers hero while loading -> render plain so server html carries the text,
// then swap to the animated wrappers at the same moment they used to mount
const Blur = ({ animate, delay, children }: { animate: boolean; delay: number; children: React.ReactNode }) =>
  animate ? <BlurIn delay={delay}>{children}</BlurIn> : <div>{children}</div>;
const Box = ({ animate, delay, children }: { animate: boolean; delay: number; children: React.JSX.Element }) =>
  animate ? (
    <BoxReveal delay={delay} width="100%">{children}</BoxReveal>
  ) : (
    <div style={{ width: "100%" }}>{children}</div>
  );

const HeroSection = () => {
  const { isLoading } = usePreloader();

  return (
    <SectionWrapper id="hero" className={cn("relative w-full h-screen")}>
      <div className="grid md:grid-cols-2">
        <div
          className={cn(
            "h-[calc(100dvh-3rem)] md:h-[calc(100dvh-4rem)] z-[2]",
            "col-span-1",
            "flex flex-col justify-start md:justify-center items-start",
            "px-5 pt-28 sm:pb-16 md:p-20 lg:p-24 xl:p-28"
          )}
        >
          <div className="flex flex-col">
            <div>
              <Blur animate={!isLoading} delay={0.7}>
                <p
                  className={cn(
                    "mb-2 font-medium text-lg text-white/85",
                    "cursor-default sm:text-xl md:text-xl "
                  )}
                >
                  Salom, men
                </p>
              </Blur>

              <Blur animate={!isLoading} delay={1}>
                <h1 className="font-display text-left text-5xl font-bold leading-[1.02] text-white sm:text-6xl md:text-5xl lg:text-6xl xl:text-7xl">
                  {config.author.split(" ")[0]}
                  <br />
                  {config.author.split(" ")[1]}
                </h1>
              </Blur>
              <Blur animate={!isLoading} delay={1.2}>
                <p
                  className={cn(
                    "mt-3 font-medium text-lg text-white/85",
                    "cursor-default sm:text-xl md:text-xl "
                  )}
                >
                  {config.tagline}
                </p>
              </Blur>
            </div>
            <Box animate={!isLoading} delay={1.6}>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild className="h-12 px-6 text-base">
                  <Link href="#projects">Loyihalarni ko‘rish</Link>
                </Button>
                <Button asChild variant="outline" className="h-12 border-white/40 bg-black/25 px-6 text-base">
                  <a href={config.social.telegram} target="_blank" rel="noopener">
                    Telegram’da yozish
                  </a>
                </Button>
              </div>
            </Box>
          </div>
        </div>
        <div className="grid col-span-1"></div>
      </div>
      <div className="absolute bottom-10 left-[50%] translate-x-[-50%]">
        <ScrollDownIcon />
      </div>
    </SectionWrapper>
  );
};

export default HeroSection;
