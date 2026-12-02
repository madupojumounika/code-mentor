import React from "react";
import { motion } from "framer-motion";

const VARIANTS = {
  primary:
    "bg-ember-600 hover:bg-ember-700 text-white shadow-sm hover:shadow-md border border-ember-700/20 dark:bg-ember-500 dark:hover:bg-ember-600 dark:text-obsidian-950",
  secondary:
    "bg-cream-50 hover:bg-cream-200 text-stone-900 border border-cream-300 dark:bg-obsidian-800 dark:hover:bg-obsidian-700 dark:text-cream-50 dark:border-obsidian-600",
  outline:
    "bg-transparent hover:bg-ember-50 text-ember-700 border border-ember-300 dark:text-ember-400 dark:border-ember-700/60 dark:hover:bg-ember-900/20",
  ghost:
    "bg-transparent hover:bg-cream-200/70 text-stone-700 dark:text-stone-300 dark:hover:bg-obsidian-800",
};

const Button = ({
  children,
  onClick,
  type = "button",
  disabled = false,
  variant = "primary",
  className = "",
}) => {
  return (
    <motion.button
      type={type}
      disabled={disabled}
      onClick={onClick}
      whileHover={disabled ? undefined : { y: -1 }}
      whileTap={disabled ? undefined : { scale: 0.98 }}
      className={`inline-flex items-center justify-center gap-2 font-semibold rounded-xl px-5 py-2.5 text-sm transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed ${
        VARIANTS[variant] || VARIANTS.primary
      } ${className}`}
    >
      {children}
    </motion.button>
  );
};

export default Button;
