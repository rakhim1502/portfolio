"use client";

import { useEffect, useRef, useState } from "react";
import { SCENES } from "@/data/scenes";
import { usePerfProfile } from "@/hooks/use-perf-profile";
import { usePreloader } from "./preloader";

const FAR_CITY =
  "M0 300V214H70V196H96V176C96 150 150 150 150 176V196H176V214H250V188H330V214H392V170H400V160C400 122 472 122 472 160V170H480V214H560V150L566 62H562V50H570V38C570 26 590 26 590 38V50H598V62H594L600 150V214H676V178H760V214H830V190H850C850 158 914 158 914 190H934V214H1010V160H1096V214H1160V186H1172C1172 146 1246 146 1246 186H1258V214H1340V196H1440V300Z";
const NEAR_CITY =
  "M0 300V236H24V226H40V236H56V226H72V236H88V226H104V236H120V226H136V236H190V150H300V236H330V206H342C342 156 430 156 430 206H442V236H640V244H820V236H884V214H896C896 176 968 176 968 214H980V236H1030V120L1040 -6H1032V-22H1044V-38C1044 -58 1076 -58 1076 -38V-22H1088V-6H1080L1090 120V236H1130V132H1262V236H1290V200H1304C1304 142 1408 142 1408 200H1422V236H1440V300Z";
// peshtoq ravoqlari, yaqin soyaning ichida yorug' deraza bo'lib ko'rinadi
const ARCHES =
  "M222 236V196Q222 176 245 166Q268 176 268 196V236ZM1168 236V186Q1168 160 1196 148Q1224 160 1224 186V236Z";

const activeScene = () => {
  let current = 0;
  SCENES.forEach(({ id }, index) => {
    const top = document.getElementById(id)?.getBoundingClientRect().top;
    if (top !== undefined && top <= window.innerHeight * 0.55) current = index;
  });
  return current;
};

/**
 * Kinodek fon: har bo'limda osmon, quyosh va shahar soyasi almashadi.
 * Sayt yuklanganda kino ekranidagi qora yo'laklar ochiladi.
 */
export default function SceneBackdrop() {
  const { reducedMotion } = usePerfProfile();
  const { isLoading } = usePreloader();
  const [active, setActive] = useState(0);
  const farRef = useRef<SVGSVGElement>(null);
  const nearRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setActive(activeScene());
      if (reducedMotion) return;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.min(1, window.scrollY / max);
      // kamera shahar yonidan o'tayotgandek: yaqin soya tezroq siljiydi
      if (farRef.current) farRef.current.style.transform = `translate3d(${-progress * 8}%,0,0)`;
      if (nearRef.current) nearRef.current.style.transform = `translate3d(${-progress * 20}%,0,0)`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [reducedMotion]);

  const scene = SCENES[active];
  const city = "absolute bottom-0 left-0 h-[42vh] w-[max(130%,1100px)] overflow-visible";
  const bar =
    "pointer-events-none fixed inset-x-0 z-[90] bg-black transition-[height] duration-[1400ms] ease-[cubic-bezier(0.76,0,0.24,1)]";
  const barHeight = isLoading && !reducedMotion ? "18vh" : "0vh";

  return (
    <>
      <div aria-hidden="true" className="fixed inset-0 -z-20 overflow-hidden bg-background">
        {SCENES.map(({ id, sky }, index) => (
          <div
            key={id}
            className="absolute inset-0 transition-opacity duration-[1400ms] ease-in-out"
            style={{
              opacity: index === active ? 1 : 0,
              background: `linear-gradient(180deg, ${sky[0]} 0%, ${sky[1]} 42%, ${sky[2]} 72%, ${sky[3]} 92%)`,
            }}
          />
        ))}
        <div
          className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-[1600ms] ease-in-out"
          style={{
            left: `${scene.orbX}%`,
            top: `${scene.orbY}%`,
            width: `${scene.orbSize}vmin`,
            height: `${scene.orbSize}vmin`,
            backgroundColor: scene.orb,
            boxShadow: `0 0 12vmin 2vmin ${scene.orb}59`,
          }}
        />
        <svg
          ref={farRef}
          className={city}
          viewBox="0 0 1440 300"
          preserveAspectRatio="none"
          style={{ color: scene.far, transition: "color 1400ms ease-in-out" }}
        >
          <path d={FAR_CITY} fill="currentColor" />
        </svg>
        <svg
          ref={nearRef}
          className={city}
          viewBox="0 0 1440 300"
          preserveAspectRatio="none"
          style={{ color: scene.near, transition: "color 1400ms ease-in-out" }}
        >
          <path d={NEAR_CITY} fill="currentColor" />
          <path d={ARCHES} fill={scene.orb} fillOpacity="0.55" />
        </svg>
      </div>
      <div aria-hidden="true" className={bar} style={{ top: 0, height: barHeight, transitionDelay: "900ms" }} />
      <div aria-hidden="true" className={bar} style={{ bottom: 0, height: barHeight, transitionDelay: "900ms" }} />
    </>
  );
}
