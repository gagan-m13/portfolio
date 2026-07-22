import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiCode, FiGitCommit, FiTerminal, FiAward, FiCheckCircle } from 'react-icons/fi';
import { SectionHeading } from '../components/ui/SectionHeading';
import { GlassCard } from '../components/ui/GlassCard';
import { ACHIEVEMENTS } from '../constants/portfolioData';

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  FiCode,
  FiGitCommit,
  FiTerminal,
  FiAward,
  FiCheckCircle,
};

function CountUpNumber({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 2000;
    const stepTime = 30;
    const steps = duration / stepTime;
    const increment = target / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [isInView, target]);

  return (
    <span ref={ref} className="font-extrabold font-mono text-4xl sm:text-5xl text-gradient-primary">
      {count.toLocaleString()}{suffix}
    </span>
  );
}

export const Achievements: React.FC = () => {
  return (
    <section id="achievements" className="py-24 relative overflow-hidden bg-dark-bg/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="Metrics & Milestones"
          title="Engineering Achievements & Track Record"
          subtitle="Quantifiable results and milestones achieved across open source, problem solving, and project execution."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {ACHIEVEMENTS.map((item, idx) => {
            const IconComponent = ICON_MAP[item.iconName] || FiCode;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <GlassCard className="p-8 text-center space-y-4 hover:border-indigo-500/40">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-indigo-600/30 to-cyan-500/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 text-2xl mx-auto shadow-[0_0_20px_rgba(99,102,241,0.2)]">
                    <IconComponent />
                  </div>

                  <div>
                    <CountUpNumber target={item.count} suffix={item.suffix} />
                    <h3 className="text-lg font-bold text-white mt-1">
                      {item.title}
                    </h3>
                  </div>

                  <p className="text-xs text-gray-400 leading-relaxed max-w-xs mx-auto">
                    {item.description}
                  </p>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
