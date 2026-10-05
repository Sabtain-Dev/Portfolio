// src/components/SkillMap.jsx

import { useMemo, useState } from 'react';

function normalizeSkills(skills) {
  if (!Array.isArray(skills)) {
    return [];
  }

  return skills.map((group) => ({
    ...group,
    skills: Array.isArray(group.skills)
      ? group.skills
      : Array.isArray(group.items)
        ? group.items
        : [],
  }));
}

function SkillMap({ skills }) {
  const groups = useMemo(
    () => normalizeSkills(skills),
    [skills]
  );

  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredSkill, setHoveredSkill] = useState(null);

  const activeGroup = groups[activeIndex];

  if (!groups.length) {
    return null;
  }

  const activeCategory =
    activeGroup.category || activeGroup.title || 'Capability';

  const focusedSkill = hoveredSkill
    ? activeGroup.skills.indexOf(hoveredSkill)
    : -1;

  return (
    <div className="relative mt-10 overflow-hidden rounded-[1.5rem] border border-white/[0.08] bg-white/[0.015]">
      {/* Background technical field */}
      <div
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(255,255,255,0.025) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255,255,255,0.025) 1px, transparent 1px)
          `,
          backgroundSize: '48px 48px',
        }}
      />

      {/* Ambient center glow */}
      <div
        className={`pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#00d9ff]/[0.025] blur-[100px] transition-all duration-700 ${
          hoveredSkill
            ? 'scale-125 bg-[#00d9ff]/[0.045]'
            : 'scale-100'
        }`}
      />

      <div className="relative grid lg:grid-cols-[0.72fr_1.28fr]">
        {/* Category navigation */}
        <div className="border-b border-white/[0.07] p-5 sm:p-7 lg:border-b-0 lg:border-r lg:p-8">
          <div className="flex items-center justify-between">
            <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#00d9ff]/65">
              Capability Map
            </p>

            <span className="font-mono text-[8px] text-white/20">
              {String(groups.length).padStart(2, '0')} DOMAINS
            </span>
          </div>

          <p className="mt-4 max-w-xs text-xs leading-6 text-white/35">
            A practical view of the technologies I use to build,
            train, connect, and deploy intelligent systems.
          </p>

          <div className="mt-8 space-y-1.5">
            {groups.map((group, index) => {
              const active = index === activeIndex;
              const category = group.category || group.title || 'Domain';

              return (
                <button
                  key={category || index}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setActiveIndex(index);
                    setHoveredSkill(null);
                  }}
                  className={`group relative flex w-full items-center justify-between overflow-hidden rounded-xl border px-3.5 py-3 text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00d9ff]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505] ${
                    active
                      ? 'border-[#00d9ff]/25 bg-[#00d9ff]/[0.07]'
                      : 'border-transparent hover:border-white/[0.07] hover:bg-white/[0.025]'
                  }`}
                >
                  {/* Active indicator */}
                  <span
                    className={`absolute bottom-0 left-0 top-0 w-px origin-bottom transition-transform duration-300 ${
                      active
                        ? 'scale-y-100 bg-[#00d9ff] shadow-[0_0_10px_#00d9ff]'
                        : 'scale-y-0 bg-white/20 group-hover:scale-y-100'
                    }`}
                  />

                  <div className="flex items-center gap-3">
                    <span
                      className={`h-1.5 w-1.5 rounded-full transition-all duration-300 ${
                        active
                          ? 'bg-[#00d9ff] shadow-[0_0_10px_#00d9ff]'
                          : 'bg-white/15 group-hover:bg-white/40'
                      }`}
                    />

                    <span
                      className={`font-mono text-[9px] uppercase tracking-[0.12em] transition-colors duration-300 ${
                        active
                          ? 'text-[#00d9ff]'
                          : 'text-white/35 group-hover:text-white/65'
                      }`}
                    >
                      {category}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span
                      className={`font-mono text-[8px] transition-colors duration-300 ${
                        active
                          ? 'text-[#00d9ff]/60'
                          : 'text-white/15'
                      }`}
                    >
                      {String(group.skills.length).padStart(2, '0')}
                    </span>

                    <span
                      className={`font-mono text-[9px] transition-all duration-300 ${
                        active
                          ? 'translate-x-0 text-[#00d9ff]/60'
                          : '-translate-x-1 text-white/10 group-hover:translate-x-0 group-hover:text-white/30'
                      }`}
                    >
                      →
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active capability */}
        <div className="relative min-h-[390px] p-5 sm:p-7 lg:p-10">
          <div className="flex items-start justify-between gap-6">
            <div>
              <p className="font-mono text-[8px] uppercase tracking-[0.2em] text-white/20">
                Active domain
              </p>

              <h3 className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-white transition-colors duration-300 sm:text-3xl">
                {activeCategory}
              </h3>

              <div className="mt-3 flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-[#00d9ff] shadow-[0_0_8px_#00d9ff]" />

                <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-white/25">
                  {activeGroup.skills.length} capabilities connected
                </span>
              </div>
            </div>

            <span className="hidden font-mono text-[9px] text-white/15 sm:block">
              {String(activeIndex + 1).padStart(2, '0')} /{' '}
              {String(groups.length).padStart(2, '0')}
            </span>
          </div>

          {/* Capability nodes */}
          <div className="relative mt-10 min-h-[220px]">
            {/* Connection lines */}
            <div
              className={`pointer-events-none absolute left-1/2 top-1/2 hidden h-px w-[70%] -translate-x-1/2 bg-gradient-to-r from-transparent via-[#00d9ff]/20 to-transparent transition-all duration-500 sm:block ${
                hoveredSkill
                  ? 'via-[#00d9ff]/35'
                  : ''
              }`}
            />

            <div
              className={`pointer-events-none absolute left-1/2 top-1/2 hidden h-[70%] w-px -translate-x-1/2 -translate-y-1/2 bg-gradient-to-b from-transparent via-[#00d9ff]/15 to-transparent transition-all duration-500 sm:block ${
                hoveredSkill
                  ? 'via-[#00d9ff]/30'
                  : ''
              }`}
            />

            {/* Center system */}
            <div
              className={`absolute left-1/2 top-1/2 z-10 hidden h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border bg-[#071014]/90 backdrop-blur transition-all duration-500 sm:flex ${
                hoveredSkill
                  ? 'scale-110 border-[#00d9ff]/40 shadow-[0_0_60px_rgba(0,217,255,0.16)]'
                  : 'border-[#00d9ff]/20 shadow-[0_0_45px_rgba(0,217,255,0.08)]'
              }`}
            >
              <div className="text-center">
                <div
                  className={`mx-auto h-2 w-2 rounded-full bg-[#00d9ff] transition-all duration-500 ${
                    hoveredSkill
                      ? 'scale-150 shadow-[0_0_18px_#00d9ff]'
                      : 'shadow-[0_0_12px_#00d9ff]'
                  }`}
                />

                <p className="mt-2 font-mono text-[7px] uppercase tracking-[0.15em] text-white/30">
                  Systems
                </p>
              </div>
            </div>

            {/* Desktop constellation */}
            <div className="hidden sm:block">
              {activeGroup.skills.map((skill, index) => {
                const positions = [
                  'left-[4%] top-[8%]',
                  'right-[4%] top-[8%]',
                  'left-[18%] top-[45%]',
                  'right-[18%] top-[45%]',
                  'left-[5%] bottom-[4%]',
                  'right-[5%] bottom-[4%]',
                  'left-[39%] top-[0%]',
                  'right-[39%] bottom-[0%]',
                ];

                const position =
                  positions[index % positions.length];

                const isHovered = hoveredSkill === skill;

                /*
                 * Skills that are not focused become slightly quieter
                 * while the user explores one capability.
                 */
                const isDimmed =
                  hoveredSkill !== null && !isHovered;

                return (
                  <div
                    key={skill}
                    className={`absolute ${position}`}
                  >
                    <button
                      type="button"
                      aria-pressed={isHovered}
                      onMouseEnter={() =>
                        setHoveredSkill(skill)
                      }
                      onMouseLeave={() =>
                        setHoveredSkill(null)
                      }
                      onFocus={() =>
                        setHoveredSkill(skill)
                      }
                      onBlur={() =>
                        setHoveredSkill(null)
                      }
                      className={`group/skill relative flex items-center gap-2 rounded-full border px-3 py-2 font-mono text-[9px] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00d9ff]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505] ${
                        isHovered
                          ? 'scale-105 border-[#00d9ff]/40 bg-[#00d9ff]/10 text-[#00d9ff] shadow-[0_0_25px_rgba(0,217,255,0.1)]'
                          : isDimmed
                            ? 'border-white/[0.05] bg-black/20 text-white/25'
                            : 'border-white/[0.08] bg-black/30 text-white/45 hover:scale-[1.03] hover:border-[#00d9ff]/25 hover:text-white/80'
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full transition-all duration-300 ${
                          isHovered
                            ? 'scale-125 bg-[#00d9ff] shadow-[0_0_9px_#00d9ff]'
                            : isDimmed
                              ? 'bg-white/10'
                              : 'bg-white/20 group-hover/skill:bg-[#00d9ff]/70'
                        }`}
                      />

                      {skill}

                      {isHovered && (
                        <span className="ml-1 text-[#00d9ff]/50">
                          ↗
                        </span>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Mobile capability list */}
            <div className="grid grid-cols-2 gap-2 sm:hidden">
              {activeGroup.skills.map((skill) => {
                const isActive = hoveredSkill === skill;

                return (
                  <button
                    key={skill}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() =>
                      setHoveredSkill(
                        isActive ? null : skill
                      )
                    }
                    className={`rounded-xl border px-3 py-3 text-left font-mono text-[9px] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00d9ff]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505] ${
                      isActive
                        ? 'border-[#00d9ff]/30 bg-[#00d9ff]/[0.07] text-[#00d9ff] shadow-[0_0_20px_rgba(0,217,255,0.06)]'
                        : 'border-white/[0.07] bg-white/[0.015] text-white/45 hover:border-white/[0.12] hover:bg-white/[0.025] hover:text-white/70'
                    }`}
                  >
                    <span
                      className={`mr-2 transition-colors ${
                        isActive
                          ? 'text-[#00d9ff]'
                          : 'text-[#00d9ff]/60'
                      }`}
                    >
                      +
                    </span>

                    {skill}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Bottom status */}
          <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between border-t border-white/[0.06] pt-4 sm:bottom-7 sm:left-7 sm:right-7 lg:bottom-8 lg:left-10 lg:right-10">
            <span
              className={`font-mono text-[8px] uppercase tracking-[0.16em] transition-colors duration-300 ${
                hoveredSkill
                  ? 'text-[#00d9ff]/55'
                  : 'text-white/20'
              }`}
            >
              {hoveredSkill
                ? `Focused / ${hoveredSkill}`
                : 'Select a capability domain'}
            </span>

            <div className="flex items-center gap-3">
              {focusedSkill >= 0 && (
                <span className="hidden font-mono text-[8px] text-white/15 sm:block">
                  NODE {String(focusedSkill + 1).padStart(2, '0')}
                </span>
              )}

              <span className="font-mono text-[8px] text-[#00d9ff]/40">
                {activeGroup.skills.length} SKILLS
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SkillMap;