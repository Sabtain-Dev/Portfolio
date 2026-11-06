// src/sections/Projects.jsx


import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Background,
  BackgroundVariant,
  Handle,
  MarkerType,
  Position,
  ReactFlow,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';

import Reveal from '../components/Reveal';
import SectionLabel from '../components/SectionLabel';
import portfolio from '../data/portfolio.js';

function getProjectLinks(project) {
  if (Array.isArray(project.links)) {
    return project.links.filter(
      (link) =>
        link?.url &&
        typeof link.url === 'string' &&
        /^(https?:\/\/|mailto:)/i.test(link.url),
    );
  }

  const links = [];

  if (project.github) {
    links.push({ type: 'GitHub', url: project.github });
  }

  if (project.liveDemo || project.demo) {
    links.push({
      type: 'Live Demo',
      url: project.liveDemo || project.demo,
    });
  }

  if (project.huggingFace || project.hfModel) {
    links.push({
      type: 'Hugging Face',
      url: project.huggingFace || project.hfModel,
    });
  }

  if (project.youtube) {
    links.push({ type: 'YouTube', url: project.youtube });
  }

  return links.filter(
    (link) =>
      typeof link.url === 'string' &&
      /^(https?:\/\/|mailto:)/i.test(link.url),
  );
}

function getProjectStack(project) {
  const stack =
    project.stack || project.technologies || project.tech || [];

  return Array.isArray(stack) ? stack : [];
}

function getProjectMetrics(project) {
  const metrics = project.metrics || project.highlights || [];

  return Array.isArray(metrics) ? metrics : [];
}

function getProjectCategory(project) {
  return (
    project.category ||
    project.type ||
    project.domain ||
    'AI / ENGINEERING'
  );
}

function getProjectDescription(project) {
  return (
    project.description ||
    project.summary ||
    project.overview ||
    ''
  );
}

function getProjectFlow(project) {
  return Array.isArray(project.systemFlow)
    ? project.systemFlow.filter((stage) => stage?.label)
    : [];
}

function PipelineNode({ data }) {
  return (
    <div className="pipeline-node">
      <Handle type="target" position={Position.Left} id="left" />
      <Handle type="source" position={Position.Right} id="right" />
      <Handle type="target" position={Position.Right} id="right-target" />
      <Handle type="source" position={Position.Left} id="left-source" />
      <Handle type="target" position={Position.Top} id="top" />
      <Handle type="source" position={Position.Bottom} id="bottom" />
      <span className="pipeline-node__type">{data.stage.type}</span>
      <span className="pipeline-node__label">{data.stage.label}</span>
      {data.stage.detail && (
        <span className="pipeline-node__detail">{data.stage.detail}</span>
      )}
    </div>
  );
}

const pipelineNodeTypes = { pipelineStage: PipelineNode };
const pipelineEdgeTypes = {};

function ProjectLinks({ project }) {
  const links = getProjectLinks(project);

  if (!links.length) return null;

  return (
    <div className="flex flex-wrap gap-2">
      {links.map((link, index) => (
        <a
          key={`${project.id || project.title}-${link.type}-${index}`}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${link.type}: ${project.title} (opens in a new tab)`}
          className="group/link inline-flex min-h-9 items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-2 font-mono text-[10px] uppercase tracking-wider text-white/65 transition-all duration-300 hover:border-[#00d9ff]/40 hover:bg-[#00d9ff]/[0.06] hover:text-[#00d9ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00d9ff]/60"
        >
          {link.type}
          <span
            aria-hidden="true"
            className="transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
          >
            ↗
          </span>
        </a>
      ))}
    </div>
  );
}

function ProjectArchitecture({ project }) {
  const stages = getProjectFlow(project);
  const { nodes, edges } = useMemo(() => {
    const graphNodes = stages.map((stage, index) => {
      const row = Math.floor(index / 2);
      const column = row % 2 === 0 ? index % 2 : 1 - (index % 2);

      return {
        id: `stage-${index}`,
        type: 'pipelineStage',
        position: { x: column * 145, y: row * 46 },
        data: { stage },
        sourcePosition: row % 2 === 0 ? Position.Right : Position.Left,
        targetPosition: row % 2 === 0 ? Position.Left : Position.Right,
      };
    });

    const graphEdges = graphNodes.slice(0, -1).map((node, index) => {
      const nextNode = graphNodes[index + 1];
      const isRowTransition =
        Math.floor(index / 2) !== Math.floor((index + 1) / 2);
      const direction = Math.floor(index / 2) % 2 === 0 ? 'right' : 'left';

      return {
        id: `edge-${index}`,
        source: node.id,
        target: nextNode.id,
        sourceHandle: isRowTransition
          ? 'bottom'
          : direction === 'right'
            ? 'right'
            : 'left-source',
        targetHandle: isRowTransition
          ? 'top'
          : direction === 'right'
            ? 'left'
            : 'right-target',
        type: 'smoothstep',
        animated: true,
        markerEnd: { type: MarkerType.ArrowClosed, color: '#00d9ff' },
      };
    });

    return { nodes: graphNodes, edges: graphEdges };
  }, [stages]);

  if (!stages.length) return null;

  return (
    <div className="project-flow rounded-xl border border-white/[0.08] bg-[#080808] p-3">
      <div className="flex items-center justify-between gap-2">
        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/45">
          Processing Pipeline
        </p>
        <span className="flex shrink-0 items-center gap-2 font-mono text-[10px] text-white/40">
          <span className="h-1.5 w-1.5 rounded-full bg-[#00d9ff] shadow-[0_0_8px_rgba(0,217,255,0.8)]" />
          {String(stages.length).padStart(2, '0')} STAGES
        </span>
      </div>
      <div
        className="project-flow__canvas"
        role="img"
        aria-label={`${project.title} processing pipeline: ${stages.map((stage) => stage.label).join(' to ')}`}
      >
        <ReactFlow
          nodes={nodes}
          edges={edges}
          nodeTypes={pipelineNodeTypes}
          edgeTypes={pipelineEdgeTypes}
          fitView
          fitViewOptions={{ padding: 0.12, maxZoom: 1, minZoom: 0.55 }}
          nodesDraggable={false}
          nodesConnectable={false}
          elementsSelectable={false}
          panOnDrag={false}
          zoomOnScroll={false}
          zoomOnPinch={false}
          zoomOnDoubleClick={false}
        >
          <Background
            variant={BackgroundVariant.Dots}
            gap={16}
            size={1}
            color="rgba(255,255,255,0.12)"
          />
        </ReactFlow>
      </div>
    </div>
  );
}

function ProjectCard({ project, index }) {
  const stack = getProjectStack(project);
  const metrics = getProjectMetrics(project);

  return (
    <article className="project-card group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0b0b0b] p-3.5 transition-all duration-300 hover:border-[#00d9ff]/30 hover:bg-[#0d0d0d] sm:p-4">
      {/* Project heading */}
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="font-mono text-[9px] uppercase tracking-[0.15em] text-[#00d9ff]/75 sm:text-[10px]">
            {getProjectCategory(project)}
          </p>

          <h3 className="mt-2 break-words text-xl font-semibold leading-tight tracking-[-0.025em] text-white transition-colors duration-300 group-hover:text-[#00d9ff] sm:text-2xl">
            {project.title}
          </h3>
        </div>

        <span className="shrink-0 rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1.5 font-mono text-[10px] text-white/40">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>

      {/* Description */}
      {getProjectDescription(project) && (
        <p className="mt-3 text-[13px] leading-6 text-white/55 sm:text-sm sm:leading-7">
          {getProjectDescription(project)}
        </p>
      )}

      {/* Architecture */}
      <div className="mt-4">
        <ProjectArchitecture project={project} />
      </div>

      {/* Project highlights */}
      {metrics.length > 0 && (
        <div className="mt-4">
          <p className="mb-2 font-mono text-[9px] uppercase tracking-[0.15em] text-white/40">
            Key Highlights
          </p>

          <div className="grid grid-cols-2 gap-2">
            {metrics.slice(0, 4).map((metric, metricIndex) => (
              <div
                key={`${metric}-${metricIndex}`}
                className="flex min-w-0 items-start gap-2 rounded-lg border border-white/[0.07] bg-white/[0.02] px-2.5 py-2"
              >
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#00d9ff]/70" />

                <span className="break-words text-[11px] leading-relaxed text-white/60">
                  {metric}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Technologies */}
      {stack.length > 0 && (
        <div className="mt-4">
          <p className="mb-2 font-mono text-[9px] uppercase tracking-[0.15em] text-white/40">
            Technologies
          </p>

          <div className="flex flex-wrap gap-1.5">
            {stack.map((technology, technologyIndex) => (
              <span
                key={`${technology}-${technologyIndex}`}
                className="rounded-md border border-white/[0.08] bg-white/[0.025] px-2 py-1 font-mono text-[9px] text-white/55 transition-colors hover:border-[#00d9ff]/25 hover:text-[#00d9ff] sm:text-[10px]"
              >
                {technology}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Links */}
      <div className="mt-auto border-t border-white/[0.07] pt-4">
        <ProjectLinks project={project} />
      </div>
    </article>
  );
}

function Projects() {
  const projects = Array.isArray(portfolio.projects)
    ? portfolio.projects
    : [];

  const scrollRef = useRef(null);
  const trackRef = useRef(null);
  const groupRef = useRef(null);
  const animationRef = useRef(null);
  const resumeAtRef = useRef(0);
  const isHoveringRef = useRef(false);
  const isDraggingRef = useRef(false);
  const dragStartRef = useRef({ x: 0, scrollLeft: 0 });
  const groupWidthRef = useRef(0);

  const [activeIndex, setActiveIndex] = useState(0);

  const updateActiveIndex = useCallback(() => {
    const container = scrollRef.current;
    const groupWidth = groupWidthRef.current;

    if (!container || !groupWidth || !projects.length) return;

    const styles = window.getComputedStyle(trackRef.current);
    const gap = parseFloat(styles.columnGap) || 0;
    const position = container.scrollLeft - groupWidth - gap;
    const card = container.querySelector('.project-card');

    if (!card) return;

    const cardWidth = card.getBoundingClientRect().width;
    const cardGap = 20;
    const step = cardWidth + cardGap;

    const current = Math.round(position / step);

    setActiveIndex(
      ((current % projects.length) + projects.length) % projects.length,
    );
  }, [projects.length]);

  const normalizeScroll = useCallback(() => {
    const container = scrollRef.current;
    const groupWidth = groupWidthRef.current;

    if (!container || !groupWidth) return;

    const styles = window.getComputedStyle(trackRef.current);
    const gap = parseFloat(styles.columnGap) || 0;
    const span = groupWidth + gap;

    if (container.scrollLeft < span * 0.5) {
      container.scrollLeft += span;
    } else if (container.scrollLeft >= span * 1.5) {
      container.scrollLeft -= span;
    }

    updateActiveIndex();
  }, [updateActiveIndex]);

  const scrollByDirection = useCallback((direction) => {
    const container = scrollRef.current;

    if (!container) return;

    const card = container.querySelector('.project-card');
    const cardWidth = card?.getBoundingClientRect().width || 360;

    resumeAtRef.current = performance.now() + 2200;

    container.scrollBy({
      left: direction * (cardWidth + 20),
      behavior: 'smooth',
    });
  }, []);

  useEffect(() => {
    const container = scrollRef.current;
    const group = groupRef.current;
    const track = trackRef.current;

    if (!container || !group || !track || !projects.length) return;

    const measure = () => {
      const styles = window.getComputedStyle(track);
      const gap = parseFloat(styles.columnGap) || 0;

      groupWidthRef.current = group.offsetWidth;

      container.scrollLeft = groupWidthRef.current + gap;
      updateActiveIndex();
    };

    measure();

    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(container);
    resizeObserver.observe(group);

    return () => resizeObserver.disconnect();
  }, [projects.length, updateActiveIndex]);

  useEffect(() => {
    const container = scrollRef.current;

    if (!container || projects.length < 2) return;

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    if (reducedMotion) return;

    let frameId;

    const animate = (time) => {
      if (
        !isHoveringRef.current &&
        !isDraggingRef.current &&
        time > resumeAtRef.current
      ) {
        // Smooth, continuous automatic movement.
        container.scrollLeft += 0.35;
        normalizeScroll();
      }

      frameId = requestAnimationFrame(animate);
    };

    frameId = requestAnimationFrame(animate);
    animationRef.current = frameId;

    return () => {
      cancelAnimationFrame(frameId);
    };
  }, [projects.length, normalizeScroll]);

  const handleScroll = () => {
    normalizeScroll();

    if (!isDraggingRef.current) {
      resumeAtRef.current = performance.now() + 1800;
    }
  };

  const handlePointerDown = (event) => {
    // Native touch scrolling is retained on mobile.
    if (event.pointerType !== 'mouse' || event.button !== 0) return;

    const container = scrollRef.current;
    if (!container) return;

    isDraggingRef.current = true;

    dragStartRef.current = {
      x: event.clientX,
      scrollLeft: container.scrollLeft,
    };

    container.classList.add('cursor-grabbing');
    container.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event) => {
    if (!isDraggingRef.current) return;

    const container = scrollRef.current;
    if (!container) return;

    const distance = event.clientX - dragStartRef.current.x;

    container.scrollLeft = dragStartRef.current.scrollLeft - distance;
    normalizeScroll();
  };

  const handlePointerUp = () => {
    if (!isDraggingRef.current) return;

    isDraggingRef.current = false;

    const container = scrollRef.current;
    container?.classList.remove('cursor-grabbing');

    resumeAtRef.current = performance.now() + 1800;
  };

  if (!projects.length) return null;

  const renderProjectGroup = (groupKey, hidden = false) => (
    <div
      key={groupKey}
      ref={groupKey === 'middle' ? groupRef : null}
      className="flex shrink-0 items-stretch gap-5"
      aria-hidden={hidden ? 'true' : undefined}
    >
      {projects.map((project, index) => (
        <div
          key={`${groupKey}-${project.id ?? project.title}`}
          className="w-[86vw] max-w-[410px] shrink-0 sm:w-[390px] lg:w-[410px]"
        >
          <ProjectCard project={project} index={index} />
        </div>
      ))}
    </div>
  );

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative overflow-hidden px-4 py-24 sm:px-8 sm:py-28 lg:px-10 lg:py-32"
    >
      <div className="mx-auto w-full max-w-7xl">
        {/* Section heading */}
        <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
          <div className="max-w-3xl">
            <Reveal>
              <SectionLabel>Selected Projects</SectionLabel>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="mt-8">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#00d9ff]/70 sm:text-[11px]">
                  Systems / Applications / Research
                </p>

                <h2
                  id="projects-heading"
                  className="mt-4 text-4xl font-semibold leading-[0.98] tracking-[-0.04em] text-white sm:text-5xl lg:text-6xl"
                >
                  Built to solve
                  <span className="text-white/40"> real problems.</span>
                </h2>

                <p className="mt-5 max-w-xl text-base leading-7 text-white/55 sm:text-lg sm:leading-8">
                  A selection of AI, machine learning, backend, and full-stack
                  systems developed through practical engineering work.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Navigation controls */}
          <div className="flex shrink-0 items-center gap-3">
            <span className="mr-2 font-mono text-[10px] uppercase tracking-wider text-white/40">
              Explore projects
            </span>

            <button
              type="button"
              onClick={() => scrollByDirection(-1)}
              aria-label="Scroll projects left"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white/70 transition-all duration-300 hover:border-[#00d9ff]/40 hover:bg-[#00d9ff]/[0.07] hover:text-[#00d9ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00d9ff]/60"
            >
              <span aria-hidden="true" className="text-lg">←</span>
            </button>

            <button
              type="button"
              onClick={() => scrollByDirection(1)}
              aria-label="Scroll projects right"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white/70 transition-all duration-300 hover:border-[#00d9ff]/40 hover:bg-[#00d9ff]/[0.07] hover:text-[#00d9ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00d9ff]/60"
            >
              <span aria-hidden="true" className="text-lg">→</span>
            </button>
          </div>
        </div>

        {/* Infinite horizontal carousel */}
        <Reveal delay={0.12}>
          <div
            className="relative mt-12 sm:mt-14"
            onMouseEnter={() => {
              isHoveringRef.current = true;
            }}
            onMouseLeave={() => {
              isHoveringRef.current = false;
              resumeAtRef.current = performance.now() + 1000;
            }}
          >
            <div
              ref={scrollRef}
              onScroll={handleScroll}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              onLostPointerCapture={handlePointerUp}
              onFocus={() => {
                isHoveringRef.current = true;
              }}
              onBlur={() => {
                isHoveringRef.current = false;
                resumeAtRef.current = performance.now() + 1000;
              }}
              role="region"
              aria-label="Project carousel. Scroll horizontally to explore projects."
              tabIndex={0}
              className="project-carousel min-w-0 cursor-grab overflow-x-auto overscroll-x-contain pb-2 outline-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden focus-visible:ring-1 focus-visible:ring-[#00d9ff]/30"
              style={{
                scrollbarWidth: 'none',
                touchAction: 'pan-x pan-y',
              }}
            >
              <div
                ref={trackRef}
                className="flex w-max gap-5"
              >
                {renderProjectGroup('first', true)}
                {renderProjectGroup('middle')}
                {renderProjectGroup('last', true)}
              </div>
            </div>

            {/* Subtle edge fades */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-5 bg-gradient-to-r from-[#050505] to-transparent sm:w-8"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-5 bg-gradient-to-l from-[#050505] to-transparent sm:w-8"
            />
          </div>
        </Reveal>

        {/* Carousel footer */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-5">
          <div className="flex items-center gap-3">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#00d9ff] shadow-[0_0_8px_rgba(0,217,255,0.8)]" />

            <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/40 sm:text-[10px]">
              Auto-scrolling project archive
            </span>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              {projects.map((project, index) => (
                <span
                  key={project.id ?? project.title}
                  className={`h-1 rounded-full transition-all duration-300 ${
                    index === activeIndex
                      ? 'w-6 bg-[#00d9ff]'
                      : 'w-1.5 bg-white/20'
                  }`}
                />
              ))}
            </div>

            <span className="font-mono text-[10px] tabular-nums text-white/45">
              {String(activeIndex + 1).padStart(2, '0')} /{' '}
              {String(projects.length).padStart(2, '0')}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Projects;