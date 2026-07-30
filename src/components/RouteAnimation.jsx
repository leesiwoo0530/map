import React, { useEffect, useMemo, useRef, useState } from 'react';

function pointsToPath(points) {
  if (!points || points.length === 0) return '';
  return points.map((p, index) => `${index === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
}

export default function RouteAnimation({
  floor,
  zoom,
  pan,
  showRoute = true,
  replayToken,
}) {
  const pathRef = useRef(null);
  const [dashLength, setDashLength] = useState(0);
  const [phase, setPhase] = useState(0);

  const pathD = useMemo(() => pointsToPath(floor.path), [floor.path]);

  useEffect(() => {
    const pathEl = pathRef.current;
    if (!pathEl) return;
    const len = pathEl.getTotalLength();
    setDashLength(len);
    setPhase(0);
    const raf = requestAnimationFrame(() => setPhase(1));
    return () => cancelAnimationFrame(raf);
  }, [pathD, replayToken]);

  const transform = `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`;

  return (
    <svg className="route-svg" viewBox="0 0 1000 1000" preserveAspectRatio="none">
      <g transform={transform}>
        <path className="route-path route-path-shadow" d={pathD} />
        <path className="route-path route-path-base" d={pathD} />
        <path className="route-path route-path-bleed" d={pathD} />
        <path
          ref={pathRef}
          className={`route-path route-path-active ${showRoute ? 'is-visible' : 'is-hidden'}`}
          d={pathD}
          style={{
            strokeDasharray: dashLength,
            strokeDashoffset: phase ? 0 : dashLength,
          }}
        />
      </g>
    </svg>
  );
}
