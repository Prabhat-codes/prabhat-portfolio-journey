"use client";

// V3's theme switch: a tiny train rides a rail between the moon stop and the sun stop.
import { motion } from "motion/react";
import { MoonStars, Sun, Train } from "@phosphor-icons/react/dist/ssr";
import { useTheme } from "./ThemeSwitch";

export default function NightTrain() {
  const { light, toggle } = useTheme();
  return (
    <button
      type="button"
      onClick={(e) => toggle(e)}
      aria-label={light ? "Switch to the night train (dark mode)" : "Switch to the day trip (light mode)"}
      title={light ? "Night train" : "Day trip"}
      className="relative flex h-8 w-[74px] items-center justify-between rounded-full border border-white/40 px-2 text-white"
    >
      <MoonStars size={14} weight={light ? "regular" : "fill"} className={light ? "opacity-40" : ""} />
      <span className="pointer-events-none absolute inset-x-5 top-1/2 border-t border-dashed border-white/40" />
      <Sun size={14} weight={light ? "fill" : "regular"} className={light ? "" : "opacity-40"} />
      <motion.span
        className="absolute top-1/2 grid h-6 w-6 -translate-y-1/2 place-items-center rounded-full bg-white text-black"
        initial={false}
        animate={{ left: light ? 44 : 3 }}
        transition={{ type: "spring", stiffness: 420, damping: 26 }}
      >
        <Train size={14} weight="fill" />
      </motion.span>
    </button>
  );
}
