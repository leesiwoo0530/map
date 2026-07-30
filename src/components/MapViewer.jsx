import React, { useEffect, useMemo, useState } from 'react';
import RouteAnimation from './RouteAnimation';

export default function MapViewer({
  floor,
  activeNodeId,
  showRoute,
  replayToken,
  onFloorClick,
}) {
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [dragState, setDragState] = useState(null);
  const [fullscreen, setFullscreen] = useState(false);

  useEffect(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }, [floor.floorName]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && document.fullscreenElement) {
        document.exitFullscreen().catch(() => {});
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const floorClassName = useMemo(() => `map-shell floor-${floor.id}`, [floor.id]);

  const handleWheel = (e) => {
    e.preventDefault();
    const next = Math.min(2.6, Math.max(0.7, zoom + (e.deltaY > 0 ? -0.08 : 0.08)));
    setZoom(next);
  };

  const startDrag = (e) => {
    if (e.button !== 0) return;
    setDragState({ x: e.clientX, y: e.clientY, panX: pan.x, panY: pan.y });
  };

  const moveDrag = (e) => {
    if (!dragState) return;
    setPan({
      x: dragState.panX + (e.clientX - dragState.x),
      y: dragState.panY + (e.clientY - dragState.y),
    });
  };

  const endDrag = () => setDragState(null);

  const toggleFullscreen = async () => {
    const el = document.querySelector('.viewer');
    if (!document.fullscreenElement) {
      await el?.requestFullscreen?.();
      setFullscreen(true);
    } else {
      await document.exitFullscreen();
      setFullscreen(false);
    }
  };

  return (
    <section
      className={floorClassName}
      onWheel={handleWheel}
      onMouseDown={startDrag}
      onMouseMove={moveDrag}
      onMouseUp={endDrag}
      onMouseLeave={endDrag}
    >
      <img className="map-image" src={floor.image} alt={floor.floorName} draggable="false" />
      <RouteAnimation
        floor={floor}
        zoom={zoom}
        pan={pan}
        activeNodeId={activeNodeId}
        showRoute={showRoute}
        replayToken={replayToken}
        onNodeClick={onFloorClick}
      />

      <div className="map-tools">
        <button type="button" onClick={() => setZoom((z) => Math.min(2.6, z + 0.15))}>+</button>
        <button type="button" onClick={() => setZoom((z) => Math.max(0.7, z - 0.15))}>-</button>
        <button type="button" onClick={() => setPan({ x: 0, y: 0 })}>초기화</button>
        <button type="button" onClick={toggleFullscreen}>{fullscreen ? '전체화면 종료' : '전체화면'}</button>
      </div>
    </section>
  );
}
