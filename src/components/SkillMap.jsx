//erc/components/SkillMap.jsx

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

      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#00d9ff]/[0.025] blur-[100px]" />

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

              return (
                <button
                  key={group.category || group.title || index}
                  type="button"
                  onClick={() => {
                    setActiveIndex(index);
                    setHoveredSkill(null);
                  }}
                  className={`group flex w-full items-center justify-between rounded-xl border px-3.5 py-3 text-left transition-all duration-300 ${
                    active
                      ? 'border-[#00d9ff]/25 bg-[#00d9ff]/[0.07]'
                      : 'border-transparent hover:border-white/[0.07] hover:bg-white/[0.025]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`h-1.5 w-1.5 rounded-full transition-all duration-300 ${
                        active
                          ? 'bg-[#00d9ff] shadow-[0_0_10px_#00d9ff]'
                          : 'bg-white/15 group-hover:bg-white/40'
                      }`}
                    />

                    <span
                      className={`font-mono text-[9px] uppercase tracking-[0.12em] transition-colors ${
                        active
                          ? 'text-[#00d9ff]'
                          : 'text-white/35 group-hover:text-white/65'
                      }`}
                    >
                      {group.category || group.title}
                    </span>
                  </div>

                  <span
                    className={`font-mono text-[8px] ${
                      active
                        ? 'text-[#00d9ff]/60'
                        : 'text-white/15'
                    }`}
                  >
                    {String(group.skills.length).padStart(2, '0')}
                  </span>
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

              <h3 className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-white sm:text-3xl">
                {activeGroup.category || activeGroup.title}
              </h3>
            </div>

            <span className="hidden font-mono text-[9px] text-white/15 sm:block">
              {String(activeIndex + 1).padStart(2, '0')} /{' '}
              {String(groups.length).padStart(2, '0')}
            </span>
          </div>

          {/* Capability nodes */}
          <div className="relative mt-10 min-h-[220px]">
            {/* Connection lines */}
            <div className="pointer-events-none absolute left-1/2 top-1/2 hidden h-px w-[70%] -translate-x-1/2 bg-gradient-to-r from-transparent via-[#00d9ff]/20 to-transparent sm:block" />

            <div className="pointer-events-none absolute left-1/2 top-1/2 hidden h-[70%] w-px -translate-x-1/2 -translate-y-1/2 bg-gradient-to-b from-transparent via-[#00d9ff]/15 to-transparent sm:block" />

            {/* Center */}
            <div className="absolute left-1/2 top-1/2 z-10 hidden h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#00d9ff]/20 bg-[#071014]/90 shadow-[0_0_45px_rgba(0,217,255,0.08)] backdrop-blur sm:flex">
              <div className="text-center">
                <div className="mx-auto h-2 w-2 rounded-full bg-[#00d9ff] shadow-[0_0_12px_#00d9ff]" />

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

                const isHovered =
                  hoveredSkill === skill;

                return (
                  <div
                    key={skill}
                    className={`absolute ${position}`}
                  >
                    <button
                      type="button"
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
                      className={`group relative flex items-center gap-2 rounded-full border px-3 py-2 font-mono text-[9px] transition-all duration-300 ${
                        isHovered
                          ? 'border-[#00d9ff]/40 bg-[#00d9ff]/10 text-[#00d9ff] shadow-[0_0_25px_rgba(0,217,255,0.08)]'
                          : 'border-white/[0.08] bg-black/30 text-white/45 hover:border-[#00d9ff]/25 hover:text-white/80'
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full transition-all ${
                          isHovered
                            ? 'bg-[#00d9ff] shadow-[0_0_9px_#00d9ff]'
                            : 'bg-white/20 group-hover:bg-[#00d9ff]/70'
                        }`}
                      />

                      {skill}
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Mobile capability list */}
            <div className="grid grid-cols-2 gap-2 sm:hidden">
              {activeGroup.skills.map((skill) => (
                <button
                  key={skill}
                  type="button"
                  onClick={() =>
                    setHoveredSkill(
                      hoveredSkill === skill
                        ? null
                        : skill
                    )
                  }
                  className={`rounded-xl border px-3 py-3 text-left font-mono text-[9px] transition-all ${
                    hoveredSkill === skill
                      ? 'border-[#00d9ff]/30 bg-[#00d9ff]/[0.07] text-[#00d9ff]'
                      : 'border-white/[0.07] bg-white/[0.015] text-white/45'
                  }`}
                >
                  <span className="mr-2 text-[#00d9ff]/60">
                    +
                  </span>

                  {skill}
                </button>
              ))}
            </div>
          </div>

          {/* Bottom status */}
          <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between border-t border-white/[0.06] pt-4 sm:bottom-7 sm:left-7 sm:right-7 lg:bottom-8 lg:left-10 lg:right-10">
            <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-white/20">
              {hoveredSkill
                ? `Focused / ${hoveredSkill}`
                : 'Select a capability domain'}
            </span>

            <span className="font-mono text-[8px] text-[#00d9ff]/40">
              {activeGroup.skills.length} SKILLS
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SkillMap;