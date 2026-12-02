import React from "react";

const DashboardCard = ({
  title,
  value,
  subtitle,
  icon: Icon,
  accentClass = "bg-ember-100 text-ember-600 dark:bg-ember-900/30 dark:text-ember-400",
}) => {
  return (
    <div className="bg-cream-50 dark:bg-obsidian-900 border border-cream-300 dark:border-obsidian-700 rounded-2xl p-6 shadow-editorial hover:border-ember-300 dark:hover:border-ember-700/60 transition-all duration-200">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
            {title}
          </p>
          <p className="mt-2 text-2xl sm:text-3xl font-extrabold text-stone-900 dark:text-cream-50 tracking-tight break-words">
            {value}
          </p>
          {subtitle && (
            <p className="mt-1.5 text-xs text-stone-500 dark:text-stone-400">
              {subtitle}
            </p>
          )}
        </div>
        {Icon && (
          <div
            className={`w-11 h-11 rounded-xl flex items-center justify-center text-lg shrink-0 ${accentClass}`}
          >
            <Icon />
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardCard;
