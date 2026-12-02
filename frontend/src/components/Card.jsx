import React from "react";
import { motion } from "framer-motion";

const Card = ({
  title,
  description,
  icon,
  badge,
  onClick,
  className = "",
}) => {
  return (
    <motion.div
      onClick={onClick}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className={`group bg-cream-50 dark:bg-obsidian-900 border border-cream-300 dark:border-obsidian-700 rounded-2xl p-7 shadow-editorial hover:shadow-editorial-lg hover:border-ember-400/70 dark:hover:border-ember-500/50 transition-all duration-200 cursor-pointer flex flex-col justify-between ${className}`}
    >
      <div>
        <div className="flex items-center justify-between mb-5">
          <div className="w-12 h-12 rounded-xl bg-ember-100 dark:bg-ember-900/30 text-ember-600 dark:text-ember-400 flex items-center justify-center text-xl transition-transform duration-200 group-hover:scale-105">
            {icon}
          </div>
          {badge && (
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-cream-200 dark:bg-obsidian-800 text-stone-700 dark:text-stone-300">
              {badge}
            </span>
          )}
        </div>

        <h3 className="text-lg font-bold text-stone-900 dark:text-cream-50 mb-2 group-hover:text-ember-600 dark:group-hover:text-ember-400 transition-colors">
          {title}
        </h3>
        <p className="text-sm leading-relaxed text-stone-600 dark:text-stone-400">
          {description}
        </p>
      </div>

      <div className="mt-6 pt-4 border-t border-cream-200 dark:border-obsidian-800 flex items-center text-xs font-semibold text-ember-600 dark:text-ember-400">
        <span>Open workspace</span>
        <span className="ml-1.5 transition-transform duration-200 group-hover:translate-x-1">
          →
        </span>
      </div>
    </motion.div>
  );
};

export default Card;
