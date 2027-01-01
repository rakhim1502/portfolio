"use client";

import { usePathname } from "next/navigation";
import Particles from "@/components/Particles";
import RemoteCursors from "@/components/realtime/remote-cursors";
import ElasticCursor from "@/components/ui/ElasticCursor";
import RadialMenu from "@/components/radial-menu/index";
import MotionNudge from "@/components/motion-nudge";
import SceneBackdrop from "@/components/scene-backdrop";
import { usePerfProfile } from "@/hooks/use-perf-profile";

export default function AppOverlays() {
  const isHome = usePathname() === "/";
  const { particleCount, maxDpr, disableDecorative } = usePerfProfile();

  return (
    <>
      <SceneBackdrop />
      {particleCount > 0 && (
        <Particles
          className="fixed inset-0 -z-10 animate-fade-in"
          quantity={particleCount}
          maxDpr={maxDpr}
        />
      )}
      {isHome && <RemoteCursors />}
      {!disableDecorative && <ElasticCursor />}
      {isHome && <RadialMenu />}
      {isHome && <MotionNudge />}
    </>
  );
}
