// src/components/SkillMap.jsx

import { useEffect, useMemo, useRef, useState } from 'react';
import {
  siCss,
  siDocker,
  siFastapi,
  siGit,
  siGradio,
  siGsap,
  siGithub,
  siGithubactions,
  siHtml5,
  siHuggingface,
  siJavascript,
  siKaggle,
  siLangchain,
  siLanggraph,
  siMongodb,
  siNetlify,
  siNumpy,
  siPandas,
  siPython,
  siPytorch,
  siReact,
  siRender,
  siStreamlit,
  siSupabase,
  siTailwindcss,
  siTensorflow,
  siThreedotjs,
  siVercel,
} from 'simple-icons';
import portfolio from '../data/portfolio.js';

const AUTO_ROTATION_INTERVAL = 2000;

const skillIcons = {
  Python: siPython,
  PyTorch: siPytorch,
  Tensorflow: siTensorflow,
  Pandas: siPandas,
  NumPy: siNumpy,
  Transformers: siHuggingface,
  'Hugging Face': siHuggingface,
  Kaggle: siKaggle,
  Langchain: siLangchain,
  LangGraph: siLanggraph,
  FastAPI: siFastapi,
  'Docker Compose': siDocker,
  Docker: siDocker,
  Git: siGit,
  GitHub: siGithub,
  'GitHub Actions': siGithubactions,
  React: siReact,
  JavaScript: siJavascript,
  HTML: siHtml5,
  CSS: siCss,
  'Tailwind CSS': siTailwindcss,
  Streamlit: siStreamlit,
  Gradio: siGradio,
  'Three.js': siThreedotjs,
  GSAP: siGsap,
  Vercel: siVercel,
  Render: siRender,
  'MongoDB Atlas': siMongodb,
  'Hugging Face Spaces': siHuggingface,
  Netlify: siNetlify,
  Superbase: siSupabase,
};

function normalizeSkillLabel(label) {
  return label.toLowerCase().replace(/[^a-z0-9]/g, '');
}

const brandSkillIcons = Object.fromEntries(
  Object.entries(skillIcons).map(([label, icon]) => [
    normalizeSkillLabel(label),
    icon,
  ]),
);

const skillIconComponents = Object.fromEntries(
  Object.entries({
    Whisper: 'openai',
    'LLM Applications': 'brain',
    Embeddings: 'vector',
    ChromaDB: 'database',
    'Model Evaluation': 'chart',
    RAG: 'rag',
    'REST APIs': 'api',
    'PEFT / LoRA': 'lora',
  }).map(([label, icon]) => [normalizeSkillLabel(label), icon]),
);

const skillIconPaths = {
  openai: [
    'M11.217 19.384a3.501 3.501 0 0 0 6.783 -1.217v-5.167l-6 -3.35',
    'M5.214 15.014a3.501 3.501 0 0 0 4.446 5.266l4.34 -2.534v-6.946',
    'M6 7.63c-1.391 -.236 -2.787 .395 -3.534 1.689a3.474 3.474 0 0 0 1.271 4.745l4.263 2.514l6 -3.348',
    'M12.783 4.616a3.501 3.501 0 0 0 -6.783 1.217v5.067l6 3.45',
    'M18.786 8.986a3.501 3.501 0 0 0 -4.446 -5.266l-4.34 2.534v6.946',
    'M18 16.302c1.391 .236 2.787 -.395 3.534 -1.689a3.474 3.474 0 0 0 -1.271 -4.745l-4.308 -2.514l-5.955 3.42',
  ],
  brain: [
    'M15.5 13a3.5 3.5 0 0 0 -3.5 3.5v1a3.5 3.5 0 0 0 7 0v-1.8',
    'M8.5 13a3.5 3.5 0 0 1 3.5 3.5v1a3.5 3.5 0 0 1 -7 0v-1.8',
    'M17.5 16a3.5 3.5 0 0 0 0 -7h-.5',
    'M19 9.3v-2.8a3.5 3.5 0 0 0 -7 0',
    'M6.5 16a3.5 3.5 0 0 1 0 -7h.5',
    'M5 9.3v-2.8a3.5 3.5 0 0 1 7 0v10',
  ],
  vector: [
    'M3 4a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1l0 -2',
    'M17 4a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1l0 -2',
    'M17 18a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1l0 -2',
    'M3 18a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1l0 -2',
    'M5 7v10M19 7v10M7 5h10M7 19h10',
  ],
  database: [
    'M4 6a8 3 0 1 0 16 0a8 3 0 1 0 -16 0',
    'M4 6v6a8 3 0 0 0 16 0v-6',
    'M4 12v6a8 3 0 0 0 16 0v-6',
  ],
  chart: [
    'M3 13a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v6a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1l0 -6',
    'M15 9a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v10a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1l0 -10',
    'M9 5a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v14a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1l0 -14',
    'M4 20h14',
  ],
  rag: [
    'M4 5h8v6H4zM12 13h8v6h-8z',
    'M12 8h3a2 2 0 0 1 2 2v3',
    'M8 11v4a2 2 0 0 0 2 2h2',
  ],
  api: [
    'M5 7h14M5 12h14M5 17h14',
    'M8 5v4M16 10v4M10 15v4',
  ],
  lora: [
    'M5 4v16M19 4v16',
    'M5 8h5a2 2 0 0 1 2 2v4a2 2 0 0 0 2 2h5',
    'M5 16h5a2 2 0 0 0 2-2v-4a2 2 0 0 1 2-2h5',
  ],
};

function getSkillInitials(label) {
  return label
    .split(/[^a-z0-9]+/i)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();
}

export function SkillIcon({ label }) {
  const normalizedLabel = normalizeSkillLabel(label);
  const icon = brandSkillIcons[normalizedLabel];
  const skillIcon =
    skillIconComponents[normalizedLabel] ||
    (normalizedLabel.includes('lora') || normalizedLabel.includes('peft')
      ? 'lora'
      : undefined);
  const isSnapdeploy = normalizedLabel === 'snapdeploy';
  const needsLightBackground = ['pandas', 'numpy'].includes(normalizedLabel);
  const iconColor =
    normalizedLabel === 'github'
      ? '#f4f4f5'
      : icon?.hex === '000000'
        ? '#f4f4f5'
        : `#${icon?.hex}`;

  return (
    <span
      aria-hidden="true"
      className="flex h-4 w-4 shrink-0 items-center justify-center text-[#00d9ff] transition-transform duration-300 group-hover/skill:-translate-y-0.5 group-hover/skill:scale-110 group-hover/skill:-rotate-6 motion-reduce:transition-none"
      style={{
        ...(skillIcon && {
          color: label === 'Whisper' ? '#f4f4f5' : '#00d9ff',
        }),
        ...(icon && {
          color: iconColor,
          filter: `drop-shadow(0 0 5px ${iconColor}66)`,
          backgroundColor: needsLightBackground ? '#ffffff' : undefined,
          borderRadius: needsLightBackground ? '4px' : undefined,
          padding: needsLightBackground ? '2px' : undefined,
        }),
      }}
    >
      {skillIcon ? (
        <svg
          viewBox="0 0 24 24"
          className="h-full w-full"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {skillIconPaths[skillIcon].map((path) => (
            <path key={path} d={path} />
          ))}
        </svg>
      ) : isSnapdeploy ? (
        <span className="relative h-4 w-4 overflow-hidden">
          <img
            src="/snapdeploy-icon.png"
            alt=""
            className="absolute left-[-5px] top-0 h-[30px] w-[30px] max-w-none"
          />
        </span>
      ) : icon ? (
        <svg viewBox="0 0 24 24" className="h-full w-full fill-current">
          <path d={icon.path} />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" className="h-full w-full">
          <rect
            x="1"
            y="1"
            width="22"
            height="22"
            rx="6"
            fill="currentColor"
            fillOpacity="0.12"
            stroke="currentColor"
            strokeOpacity="0.55"
          />
          <text
            x="12"
            y="12"
            dominantBaseline="central"
            textAnchor="middle"
            fill="currentColor"
            fontSize="8"
            fontWeight="700"
          >
            {getSkillInitials(label)}
          </text>
        </svg>
      )}
    </span>
  );
}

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
  const sectionRef = useRef(null);
  const [activeId, setActiveId] = useState(null);
  const [isVisible, setIsVisible] = useState(false);

  // Start automatic switching when any part of the SkillMap
  // enters the viewport. This works for both desktop and mobile,
  // even when the section is taller than the screen.
  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      {
        threshold: 0,
      },
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  // Derive each next domain from the data, so adding or removing groups needs no code changes.
  useEffect(() => {
    if (!isVisible || groups.length < 2) {
      return undefined;
    }

    const intervalId = window.setInterval(() => {
      setActiveId((currentId) => {
        const currentIndex = groups.findIndex(
          (group) => group.id === currentId,
        );
        const activeIndex = currentIndex === -1 ? 0 : currentIndex;
        const nextIndex = (activeIndex + 1) % groups.length;

        return groups[nextIndex].id;
      });
    }, AUTO_ROTATION_INTERVAL);

    return () => window.clearInterval(intervalId);
  }, [groups, isVisible]);

  const activeGroup =
    groups.find((group) => group.id === activeId) || groups[0] || null;

  if (!activeGroup || groups.length === 0) {
    return null;
  }

  return (
    <section
      ref={sectionRef}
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
            <p className="font-mono text-[length:var(--section-label-font-size)] uppercase tracking-[0.2em] text-[#00d9ff]/70">
              Capability Map
            </p>
            <span className="font-mono text-[length:var(--section-label-font-size)] text-white/35">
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
                  <span className="min-w-0 break-words font-mono text-[length:var(--section-label-font-size)] uppercase leading-5 tracking-[0.08em]">
                    {group.label}
                  </span>

                  <span className="shrink-0 font-mono text-[length:var(--section-label-font-size)] text-white/35">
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
              <p className="font-mono text-[length:var(--section-label-font-size)] uppercase tracking-[0.2em] text-white/35">
                Selected domain
              </p>
              <h3 className="mt-2 break-words text-xl font-semibold leading-snug text-white sm:text-2xl">
                {activeGroup.label}
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {groups.length > 1 && isVisible && (
                <span
                  role="status"
                  aria-label="Automatic domain cycling is active"
                  title="Automatic domain cycling is active"
                  className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.7)] motion-safe:animate-pulse"
                />
              )}
              <span className="rounded-full border border-[#00d9ff]/20 bg-[#00d9ff]/[0.05] px-3 py-1.5 font-mono text-[length:var(--section-label-font-size)] text-[#00d9ff]/80">
                {activeGroup.skills.length} skills
              </span>
            </div>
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
                    className="group/skill flex max-w-full items-center gap-2.5 rounded-xl border border-white/[0.08] bg-black/20 px-3 py-2.5 text-sm leading-5 text-white/65 transition-colors duration-200 hover:border-[#00d9ff]/30 hover:text-[#00d9ff]"
                  >
                    <SkillIcon label={label} />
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