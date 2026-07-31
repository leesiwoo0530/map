import React, { useEffect, useMemo, useRef, useState } from 'react';
import InstructionBox from './components/InstructionBox';
import ProgressBar from './components/ProgressBar';
import { POI_OPTIONS, ROUTE_STEPS } from './data/routes';
import mascotSticker from './assets/cute-map-mascot.png';

const STEP_LABELS = ROUTE_STEPS.map((step) => step.label);

export default function App() {
  const [startPoi, setStartPoi] = useState('gate1');
  const [endPoi, setEndPoi] = useState('obgyn');
  const [stepIndex, setStepIndex] = useState(0);
  const [replayToken, setReplayToken] = useState(0);
  const [showRoute, setShowRoute] = useState(true);
  const [elevatorPromptOpen, setElevatorPromptOpen] = useState(false);
  const [elevatorPromptSeen, setElevatorPromptSeen] = useState(false);
  const timerRef = useRef(null);

  const currentStep = ROUTE_STEPS[stepIndex];

  const summary = useMemo(
    () => ({
      currentLabel: currentStep.title,
      progressText: `${stepIndex + 1} / ${ROUTE_STEPS.length}`,
    }),
    [currentStep.title, stepIndex],
  );

  useEffect(() => {
    document.title = '쉼표, 길찾기';
    ROUTE_STEPS.forEach((step) => {
      const image = new Image();
      image.src = step.image;
    });
  }, []);

  const clearTimers = () => {
    clearTimeout(timerRef.current);
  };

  useEffect(() => {
    clearTimers();
    const autoAdvanceSteps = new Set([0, 1, 3, 5]);
    if (!autoAdvanceSteps.has(stepIndex)) return undefined;

    timerRef.current = setTimeout(() => {
      setStepIndex((prev) => Math.min(prev + 1, ROUTE_STEPS.length - 1));
      setReplayToken((v) => v + 1);
    }, 200);

    return () => clearTimers();
  }, [stepIndex]);

  useEffect(() => {
    if (stepIndex === 4 && !elevatorPromptSeen) {
      setElevatorPromptOpen(true);
    }
  }, [stepIndex, elevatorPromptSeen]);

  const handleNext = () => {
    if (stepIndex >= ROUTE_STEPS.length - 1) return;
    clearTimers();
    setShowRoute(true);
    setStepIndex((prev) => Math.min(prev + 1, ROUTE_STEPS.length - 1));
    setReplayToken((v) => v + 1);
  };

  const handlePrevious = () => {
    if (stepIndex <= 0) return;
    clearTimers();
    setShowRoute(true);
    setElevatorPromptOpen(false);
    setStepIndex(stepIndex >= 5 ? 3 : 0);
    setReplayToken((v) => v + 1);
  };

  const handleReplay = () => {
    clearTimers();
    setStepIndex(0);
    setShowRoute(true);
    setElevatorPromptOpen(false);
    setElevatorPromptSeen(false);
    setReplayToken((v) => v + 1);
  };

  const handleElevatorConfirm = () => {
    setElevatorPromptOpen(false);
    setElevatorPromptSeen(true);
    setStepIndex(5);
    setReplayToken((v) => v + 1);
  };

  return (
    <div className="shell">
      <header className="topbar">
        <div className="brand-row">
          <a className="brand-link" href="https://github.com/leesiwoo0530/realcomma" aria-label="메인 웹으로 이동">
            메인 웹 보기
          </a>
          <span className="brand-badge">쉼표, 길찾기</span>
        </div>
        <button className="back-btn" type="button" onClick={() => window.location.assign('https://github.com/leesiwoo0530/realcomma')}>
          ← 메인 웹으로 돌아가기
        </button>
        <div className="current-path">
          <span className="current-label">현재 위치</span>
          <strong>{summary.currentLabel}</strong>
        </div>
        <div className="path-stack">
          {STEP_LABELS.map((label, index) => (
            <React.Fragment key={label}>
              <span className={`path-step ${index <= stepIndex ? 'active' : ''}`}>{label}</span>
              {index < STEP_LABELS.length - 1 && <span className="path-arrow">→</span>}
            </React.Fragment>
          ))}
        </div>
        <ProgressBar steps={STEP_LABELS} currentIndex={stepIndex} />
      </header>

      <main className="content single-view">
        <section className="controls-panel compact">
          <div className="panel-title">출발지 / 도착지 선택</div>
          <label className="field">
            <span>출발지</span>
            <select value={startPoi} onChange={(e) => setStartPoi(e.target.value)}>
              {POI_OPTIONS.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.label}
                </option>
              ))}
            </select>
          </label>
          <label className="field">
            <span>도착지</span>
            <select value={endPoi} onChange={(e) => setEndPoi(e.target.value)}>
              {POI_OPTIONS.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.label}
                </option>
              ))}
            </select>
          </label>
          <div className="button-row">
            <button type="button" className="primary" onClick={handleNext}>
              다음 경로
            </button>
            <button type="button" className="secondary" onClick={handlePrevious}>
              이전 경로
            </button>
            <button type="button" className="secondary" onClick={handleReplay}>
              처음부터
            </button>
          </div>
        </section>

        <section className="viewer image-playback">
          <InstructionBox text={currentStep.text} />
          <div className="step-caption">
            <span className="step-badge">{currentStep.title}</span>
            <strong>{currentStep.label}</strong>
            <span className="step-progress">{summary.progressText}</span>
          </div>
          <div className={`image-stage step-${stepIndex + 1}`}>
            <img src={currentStep.image} alt={currentStep.label} className="step-image" />
            <div className="map-sticker" aria-hidden="true">
              <img src={mascotSticker} alt="" className="map-sticker-image" />
              <span className="map-sticker-label">쉼표,</span>
            </div>
          </div>
          <div className="viewer-actions">
            <button type="button" className="secondary" onClick={() => setShowRoute((v) => !v)}>
              {showRoute ? '경로 숨기기' : '경로 보기'}
            </button>
          </div>
        </section>
      </main>

      {elevatorPromptOpen && (
        <div className="popup-backdrop" role="dialog" aria-modal="true" aria-label="엘리베이터 확인">
          <div className="popup-card">
            <div className="popup-message">엘리베이터를 이용하시겠어요?</div>
            <div className="popup-actions">
              <button type="button" className="primary" onClick={handleElevatorConfirm}>
                확인
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
