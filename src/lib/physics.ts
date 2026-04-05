export const luxuryTransition = {
  type: "spring",
  stiffness: 100,
  damping: 30,
  mass: 1.2,
};

export const slowBreathe = {
  scale: [0.98, 1.02, 0.98],
  opacity: [0.8, 1, 0.8],
  transition: {
    duration: 8,
    repeat: Infinity,
    ease: "easeInOut",
  },
};
