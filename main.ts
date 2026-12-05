// One-Star Review, Written by the Cat — main.ts
const REVIEWS = [
  "One star. The red dot appeared exactly at dinner time, then vanished. Fraud. I have notified the other cats. — Mr. Whiskers, verified pamperer",
  "One star. Food bowl was empty for FOUR minutes. I ate something called 'feelings'. Would starve again, but louder. — Duchess",
  "One star. Human bought the expensive litter. It is fine, which is unacceptable; I require flaws to complain about. — Baron von Nap",
  "One star. They closed the door. Any door. I have written this review through it. — The Cat, Esq.",
  "One star. New sofa is NOT for scratching, apparently. Then why is it shaped like my best work? — Chairman Meow",
];
const pick = REVIEWS[Math.floor(Math.random() * REVIEWS.length)];
console.log(pick);