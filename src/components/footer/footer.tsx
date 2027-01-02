import SocialMediaButtons from "../social/social-media-icons";
import { config } from "@/data/config";

export default function Footer() {
  return (
    <footer className="relative flex w-full shrink-0 flex-col items-center gap-2 px-4 py-6 text-sm text-white/80 sm:flex-row sm:justify-between md:px-6">
      <p>{config.author}, Buxoro</p>
      <SocialMediaButtons />
    </footer>
  );
}
