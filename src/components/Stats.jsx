import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

function Counter({ targetValue, duration = 1.5, suffix = "" }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / (duration * 1000), 1);
      setCount(Math.floor(progress * targetValue));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        setCount(targetValue);
      }
    };
    window.requestAnimationFrame(step);
  }, [targetValue, duration]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}

export function Stats({ stats }) {
  return (
    <section className="py-10 border-y border-gray-200/50 bg-white/50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="text-center"
            >
              <div className="font-display font-extrabold text-3xl sm:text-4xl text-slate-800 tracking-tight">
                <Counter targetValue={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mt-1.5">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
