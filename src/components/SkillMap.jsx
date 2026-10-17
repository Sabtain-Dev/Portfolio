// src/components/SkillMap.jsx

import { useMemo, useState } from 'react';
import portfolio from '../data/portfolio.js';

function normalizeSkills(source) {
  if (Array.isArray(source)) {
    return source.map((group, index) => ({
      id: group.id || group.category || group.title || `group-${index}`,
      label: group.label || group.category || group.title || 'Capability',
      skills: Array.isArray(group.skills)
        ? group.skills
        : Array.isArray(group.items)
          ? group.items
          : [],
    }));
  }

  if (source && typeof source === 'object') {
    return Object.entries(source).map(([id, group]) => ({
      id,
      label: group?.label || group?.category || group?.title || id,
      skills: Array.isArray(group?.skills)
        ? group.skills
        : Array.isArray(group?.items)
          ? group.items
          : [],
    }));
  }

  return [];
}

function SkillMap() {
  const groups = useMemo(() => normalizeSkills(portfolio.skills), []);
  const [activeId, setActiveId] = useState(null);

  const activeGroup =
    groups.find((group) => group.id === activeId) || groups[0] || null;

  if (!activeGroup || groups.length === 0) {
    return null;
  }

  return (
    <section
      aria-label="Technical skills by category"
      className="relative mt-10 overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.015]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.025) 1px, transparent 1px)`,
          backgroundSize: '48px 48px',
        }}
      />

      <div className="relative grid min-w-0 lg:grid-cols-[0.72fr_1.28fr]">
        <div className="min-w-0 border-b border-white/[0.07] p-4 sm:p-7 lg:border-b-0 lg:border-r lg:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#00d9ff]/70">
              Capability Map
            </p>
            <span className="font-mono text-[10px] text-white/35">
              {String(groups.length).padStart(2, '0')} DOMAINS
            </span>
          </div>

          <p className="mt-4 max-w-sm text-sm leading-6 text-white/45">
            Explore the technologies I use across AI, backend systems,
            infrastructure, and frontend development.
          </p>

          <div aria-label="Skill categories" className="mt-6 grid gap-2 sm:mt-8">
            {groups.map((group) => {
              const isActive = group.id === activeGroup.id;

              return (
                <button
                  key={group.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveId(group.id)}
                  className={`flex min-h-11 w-full min-w-0 items-center justify-between gap-3 rounded-xl border px-3.5 py-3 text-left transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00d9ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505] ${
                    isActive
                      ? 'border-[#00d9ff]/30 bg-[#00d9ff]/[0.07] text-[#00d9ff]'
                      : 'border-white/[0.06] bg-white/[0.015] text-white/55 hover:border-white/[0.14] hover:text-white/85'
                  }`}
                >
                  <span className="min-w-0 break-words font-mono text-[10px] uppercase leading-5 tracking-[0.08em] sm:text-[11px]">
                    {group.label}
                  </span>

                  <span className="shrink-0 font-mono text-[10px] text-white/35">
                    {String(group.skills.length).padStart(2, '0')}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="min-w-0 p-4 sm:p-7 lg:p-8">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/[0.07] pb-5">
            <div className="min-w-0">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/35">
                Selected domain
              </p>
              <h3 className="mt-2 break-words text-xl font-semibold leading-snug text-white sm:text-2xl">
                {activeGroup.label}
              </h3>
            </div>

            <span className="rounded-full border border-[#00d9ff]/20 bg-[#00d9ff]/[0.05] px-3 py-1.5 font-mono text-[10px] text-[#00d9ff]/80">
              {activeGroup.skills.length} skills
            </span>
          </div>

          {activeGroup.skills.length > 0 ? (
            <ul className="mt-6 flex flex-wrap gap-2.5">
              {activeGroup.skills.map((skill, index) => {
                const label =
                  typeof skill === 'string'
                    ? skill
                    : skill?.name || skill?.label || skill?.title;

                if (!label) return null;

                return (
                  <li
                    key={`${activeGroup.id}-${label}-${index}`}
                    className="max-w-full rounded-xl border border-white/[0.08] bg-black/20 px-3 py-2.5 text-sm leading-5 text-white/65 transition-colors duration-200 hover:border-[#00d9ff]/30 hover:text-[#00d9ff]"
                  >
                    <span className="break-words">{label}</span>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="mt-6 text-sm leading-6 text-white/45">
              No skills have been added to this category yet.
            </p>
          )}

          <div
            aria-hidden="true"
            className="mt-8 h-px w-full bg-gradient-to-r from-[#00d9ff]/30 via-white/[0.06] to-transparent"
          />

          <p className="mt-4 text-xs leading-5 text-white/35">
            Skills are grouped by engineering domain to make the technical
            stack easier to explore.
          </p>
        </div>
      </div>
    </section>
  );
}

export default SkillMap;