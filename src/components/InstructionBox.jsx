import React from 'react';

export default function InstructionBox({ text }) {
  return (
    <section className="instruction-box" aria-live="polite">
      <div className="instruction-label">현재 안내</div>
      <div className="instruction-text">{text}</div>
    </section>
  );
}

