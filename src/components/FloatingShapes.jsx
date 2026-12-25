import { motion, useScroll, useTransform } from 'framer-motion';

/**
 * Futuristic floating gradient 3D-inspired sculptural shapes for the Hero.
 * Pure CSS + Framer Motion — zero avatars, zero photos, crisp performance.
 */
export default function FloatingShapes() {
  const { scrollY } = useScroll();
  const yOrb = useTransform(scrollY, [0, 700], [0, -90]);
  const yPrism = useTransform(scrollY, [0, 700], [0, 65]);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Living Deep-Space Aurora Clouds */}
      <div className="aurora-drift-a absolute -top-40 -left-32 h-[38rem] w-[38rem] rounded-full bg-[radial-gradient(circle,rgba(124,58,237,0.34)_0%,rgba(79,70,229,0.16)_42%,transparent_72%)] blur-[95px]" />
      <div className="aurora-drift-b absolute top-[12%] -right-36 h-[40rem] w-[40rem] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.24)_0%,rgba(168,85,247,0.18)_46%,transparent_74%)] blur-[110px]" />
      <div className="aurora-drift-a absolute bottom-[-10rem] left-[28%] h-[30rem] w-[34rem] rounded-full bg-[radial-gradient(circle,rgba(168,85,247,0.2)_0%,transparent_70%)] blur-[100px]" />

      {/* 3D Sculptural Orbital Sphere Cluster (Desktop Right) */}
      <motion.div
        style={{ y: yOrb }}
        className="absolute top-1/2 right-[-5rem] hidden h-[30rem] w-[30rem] -translate-y-1/2 items-center justify-center sm:right-[0%] lg:right-[3%] lg:flex xl:right-[6%]"
      >
        <div className="relative flex h-full w-full items-center justify-center [perspective:1100px]">
          {/* Outer Tilted Neon Ring */}
          <div className="ring-spin absolute h-[25rem] w-[25rem] rounded-full border border-purple-400/35 shadow-[0_0_55px_-12px_rgba(168,85,247,0.55),inset_0_0_40px_-14px_rgba(56,189,248,0.4)]" />

          {/* Secondary Counter-Rotating Ring */}
          <div className="ring-spin-rev absolute h-[20.5rem] w-[20.5rem] rounded-full border border-sky-400/35 shadow-[0_0_40px_-12px_rgba(56,189,248,0.45)]" />

          {/* Iridescent 3D Glass Core Sphere */}
          <motion.div
            animate={{ y: [-10, 10, -10] }}
            transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
            className="relative h-52 w-52 rounded-full bg-[radial-gradient(circle_at_30%_26%,rgba(233,213,255,0.62)_0%,rgba(168,85,247,0.45)_26%,rgba(76,29,149,0.55)_56%,rgba(12,18,38,0.92)_100%)] shadow-[0_0_95px_-10px_rgba(124,58,237,0.68),0_0_130px_-25px_rgba(56,189,248,0.45),inset_-18px_-22px_45px_rgba(3,3,6,0.9),inset_12px_14px_28px_rgba(255,255,255,0.32)]"
          >
            {/* Specular Rim Reflection */}
            <div className="absolute top-6 left-8 h-12 w-20 -rotate-24 rounded-full bg-white/25 blur-md" />
          </motion.div>

          {/* Orbiting Mini Glass Satellite */}
          <motion.div
            animate={{ y: [12, -14, 12], x: [-6, 8, -6] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-14 right-14 h-11 w-11 rounded-full bg-[radial-gradient(circle_at_32%_28%,#E0F2FE_0%,#38BDF8_45%,#1E3A8A_100%)] shadow-[0_0_32px_rgba(56,189,248,0.65),inset_-5px_-5px_12px_rgba(0,0,0,0.45)]"
          />

          {/* Orbiting Violet Accent Gem */}
          <motion.div
            animate={{ y: [-8, 12, -8], rotate: [12, 32, 12] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute bottom-16 left-12 h-14 w-14 rounded-2xl border border-white/25 bg-gradient-to-br from-purple-400/50 via-violet-600/40 to-sky-400/25 shadow-[0_12px_36px_rgba(124,58,237,0.45)] backdrop-blur-xl"
          />
        </div>
      </motion.div>

      {/* Secondary Floating Glass Facet (Left Accent) */}
      <motion.div
        style={{ y: yPrism }}
        animate={{ rotate: [38, 52, 38] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-[18%] left-[5%] hidden h-20 w-20 rounded-3xl border border-white/15 bg-gradient-to-br from-violet-500/20 to-sky-400/10 shadow-[0_0_40px_rgba(124,58,237,0.25)] backdrop-blur-lg md:block"
      />
    </div>
  );
}
