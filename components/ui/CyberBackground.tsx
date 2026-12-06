'use client';

export default function CyberBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden" aria-hidden="true">
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[56rem] h-[28rem] rounded-full bg-emerald-500/10 dark:bg-emerald-500/[0.08] blur-3xl" />
      <div className="absolute top-24 right-[-10rem] w-[28rem] h-[28rem] rounded-full bg-cyan-500/10 dark:bg-cyan-500/[0.05] blur-3xl" />
      <div
        className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#18181b_1px,transparent_1px),linear-gradient(to_bottom,#18181b_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] [mask-image:radial-gradient(ellipse_75%_55%_at_50%_0%,#000_65%,transparent_100%)] opacity-45"
      />
    </div>
  );
}
