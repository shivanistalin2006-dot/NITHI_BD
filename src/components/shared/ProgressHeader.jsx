import React from 'react';
import { ArrowLeft, Heart } from 'lucide-react';
import './ProgressHeader.css';

export const JOURNEY_STEPS = [
  { id: 'welcome', label: 'Welcome' },
  { id: 'wish', label: 'Wish' },
  { id: 'cake', label: 'Cake' },
  { id: 'memories', label: 'Video' },
  { id: 'letter', label: 'Letter' },
  { id: 'certificate', label: 'Promise' },
  { id: 'final', label: 'Forever' },
];

/**
 * Compact progress pill with optional back button.
 */
export function ProgressHeader({
  currentStepIndex,
  highestUnlockedIndex,
  onSelectStep,
  onBack,
  canGoBack,
}) {
  return (
    <header className="progress-header" aria-label="Birthday Journey Navigation">
      <div className="progress-header-inner">
        <div className="progress-left">
          {canGoBack ? (
            <button
              type="button"
              className="progress-back-btn"
              onClick={onBack}
              aria-label="Go back to previous section"
            >
              <ArrowLeft size={15} />
              <span>Back</span>
            </button>
          ) : (
            <span className="progress-brand">
              <Heart size={15} fill="#A7D8F0" color="#387CA5" />
              <span>For Darling</span>
            </span>
          )}
        </div>

        <nav className="progress-dots" aria-label="Section progress">
          {JOURNEY_STEPS.map((step, idx) => {
            const isCurrent = idx === currentStepIndex;
            const isUnlocked = idx <= highestUnlockedIndex;
            const canClick = isUnlocked && !isCurrent && step.id !== 'wish';

            return (
              <button
                key={step.id}
                type="button"
                className={`progress-dot ${isCurrent ? 'is-current' : ''} ${
                  isUnlocked ? 'is-unlocked' : ''
                }`}
                onClick={() => canClick && onSelectStep(idx)}
                disabled={!canClick}
                title={step.label}
                aria-label={`${step.label}${isCurrent ? ' (current)' : isUnlocked ? '' : ' (locked)'}`}
                aria-current={isCurrent ? 'step' : undefined}
              >
                <span className="progress-dot-circle" />
                <span className="progress-dot-label">{step.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="progress-counter" aria-live="polite">
          {currentStepIndex + 1} / {JOURNEY_STEPS.length}
        </div>
      </div>
    </header>
  );
}
