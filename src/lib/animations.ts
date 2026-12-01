import type { Transition, Variants } from "framer-motion";

export const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const SILK_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const defaultTransition: Transition = {
  duration: 0.78,
  ease: LUXURY_EASE,
};

// Re-triggers cleanly every time elements enter from bottom (scroll down) or top (scroll up)
export const viewportReveal = {
  once: false,
  amount: "some" as const,
};

export interface DirectionCustom {
  delay?: number;
  direction?: "down" | "up";
}

export const fadeUpVariant: Variants = {
  hidden: (custom: DirectionCustom | number = {}) => {
    const dir = typeof custom === "number" ? "down" : (custom.direction ?? "down");
    return {
      opacity: 0,
      y: dir === "up" ? -24 : 26,
      scale: 0.985,
    };
  },
  visible: (custom: DirectionCustom | number = {}) => {
    const delay = typeof custom === "number" ? custom : (custom.delay ?? 0);
    return {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.72,
        delay,
        ease: LUXURY_EASE,
      },
    };
  },
};

export const maskedLineVariant: Variants = {
  hidden: (custom: DirectionCustom | number = {}) => {
    const dir = typeof custom === "number" ? "down" : (custom.direction ?? "down");
    return {
      y: dir === "up" ? "-100%" : "105%",
      opacity: 0.05,
    };
  },
  visible: (custom: DirectionCustom | number = {}) => {
    const delay = typeof custom === "number" ? custom : (custom.delay ?? 0);
    return {
      y: "0%",
      opacity: 1,
      transition: {
        duration: 0.82,
        delay,
        ease: LUXURY_EASE,
      },
    };
  },
};

export const clipRevealVariant: Variants = {
  hidden: (custom: DirectionCustom | number = {}) => {
    const dir = typeof custom === "number" ? "down" : (custom.direction ?? "down");
    return {
      clipPath:
        dir === "up"
          ? "inset(0% 0% 14% 0%)"
          : "inset(14% 0% 0% 0%)",
      opacity: 0.25,
      scale: 1.05,
    };
  },
  visible: (custom: DirectionCustom | number = {}) => {
    const delay = typeof custom === "number" ? custom : (custom.delay ?? 0);
    return {
      clipPath: "inset(0% 0% 0% 0%)",
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.9,
        delay,
        ease: SILK_EASE,
      },
    };
  },
};

export const staggerContainerVariant: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};
