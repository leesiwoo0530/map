import React from 'react';

export default function ProgressBar({ steps, currentIndex }) {
  return (
    <div className="progress-wrap" aria-label="진행 상태">
      {steps.map((step, index) => (
        <React.Fragment key={step}>
          <span className={`progress-dot ${index <= currentIndex ? 'active' : ''}`}>
            {index <= currentIndex ? '●' : '○'}
          </span>
          {index < steps.length - 1 && <span className="progress-line">────</span>}
        </React.Fragment>
      ))}
    </div>
  );
}
