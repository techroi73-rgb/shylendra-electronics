import React, { useEffect, useRef, useState } from "react";
import { Users, Briefcase, Award } from "lucide-react";
import { motion, useInView, useReducedMotion, animate } from "framer-motion";

function AnimatedCounter({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });
  const shouldReduceMotion = useReducedMotion();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (shouldReduceMotion) {
      setValue(to);
      return;
    }
    if (inView) {
      const controls = animate(0, to, {
        duration: 1.8,
        ease: "easeOut",
        onUpdate(v) {
          setValue(Math.round(v));
        },
      });
      return () => controls.stop();
    }
  }, [inView, to, shouldReduceMotion]);

  return <span ref={ref} className="tabular-nums">{value}</span>;
}

const STATS = [
  {
    value: 500,
    suffix: "+",
    label: "Satisfied Customers",
    Icon: Users,
  },
  {
    value: 350,
    suffix: "+",
    label: "Projects Completed",
    Icon: Briefcase,
  },
  {
    value: 25,
    suffix: "+",
    label: "Years Experience",
    Icon: Award,
  },
  {
    value: 200,
    suffix: "+",
    label: "Staff Members",
    Icon: Users,
  },
];

const containerVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1] as const,
      when: "beforeChildren",
      staggerChildren: 0.15,
    },
  },
} as const;

const itemVariants = {
  hidden: { opacity: 0, y: 15, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
} as const;

import heroPetroleum from "../assets/hero-petroleum-refinery.png";

const iconVariants = {
  hidden: { scale: 0.7, rotate: -10, opacity: 0 },
  visible: { 
    scale: 1, 
    rotate: 0, 
    opacity: 1, 
    transition: { type: "spring" as const, stiffness: 200, damping: 15 } 
  },
} as const;

const dividerVariants = {
  hidden: { scaleY: 0, opacity: 0 },
  visible: { 
    scaleY: 1, 
    opacity: 1,
    transition: { duration: 0.6, ease: "easeOut" as const } 
  },
} as const;

export function HighlightsSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-[#041122] py-16 md:py-24">
      {/* Background Image & Overlay */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <img 
          src={heroPetroleum} 
          alt="Industrial refinery background" 
          className="h-full w-full object-cover opacity-35 mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#041122]/75 via-[#041122]/65 to-[#041122]/85" />
      </div>

      <div className="container-page relative z-10">
        {/* Header */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10%" }}
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
          }}
          className="flex flex-col items-center text-center"
        >
          <span className="inline-flex h-[32px] items-center rounded-full bg-white px-5 text-[14px] font-bold text-[#E71920] shadow-[0_4px_14px_rgba(0,0,0,0.06)] border border-slate-100">
            <span className="text-[#061A30]">Highlights</span>
          </span>
          <h2 className="mt-5 font-display text-3xl font-bold md:text-4xl lg:text-[42px] text-white">
            <span className="text-electric">Shylendra’s</span> Success in Numbers
          </h2>
        </motion.div>

        {/* Stats Grid */}
        <motion.div 
          initial={shouldReduceMotion ? "visible" : "hidden"}
          whileInView="visible"
          viewport={{ once: true, margin: "-10%" }}
          variants={containerVariants}
          className="mt-12 md:mt-16 mx-auto max-w-6xl rounded-2xl bg-white shadow-[8px_8px_30px_rgba(6,29,70,0.06)] border border-slate-50 p-2 md:p-6"
        >
          <div className="grid grid-cols-2 gap-y-10 gap-x-2 md:gap-x-4 lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] lg:gap-0">
            {STATS.map((stat, i) => {
              const { Icon, suffix, label } = stat;
              const isLast = i === STATS.length - 1;
              return (
                <React.Fragment key={label}>
                  <motion.div 
                    variants={itemVariants}
                    whileHover={shouldReduceMotion ? {} : { y: -4 }}
                    className="group flex flex-col items-center justify-center p-4 text-center lg:px-6 relative transition-shadow duration-300 rounded-xl hover:shadow-[0_4px_20px_rgba(6,29,70,0.05)]"
                  >
                    <div className="flex items-center gap-3 md:gap-4 mb-3">
                      <motion.div 
                        variants={iconVariants}
                        className="transition-transform duration-300 group-hover:scale-105"
                      >
                        <Icon className="h-9 w-9 md:h-11 md:w-11 text-electric stroke-[1.5]" />
                      </motion.div>
                      <div className="font-display text-4xl md:text-5xl font-bold tracking-tight text-navy-deep transition-colors duration-300 group-hover:text-[#0a1a36]">
                        <AnimatedCounter to={stat.value} />
                        <span className="ml-1 tabular-nums">{suffix}</span>
                      </div>
                    </div>
                    <p className="text-[13px] md:text-[14px] font-medium text-slate-600 mt-1">
                      {label}
                    </p>
                  </motion.div>
                  
                  {/* Vertical Divider for Desktop */}
                  {!isLast && (
                    <div className="hidden lg:flex items-center justify-center">
                      <motion.div 
                        variants={dividerVariants}
                        className="h-2/3 w-px bg-slate-200 origin-top"
                      />
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
