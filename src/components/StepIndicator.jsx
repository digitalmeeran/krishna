import { Cake, Camera, Heart, Lock, Mail, Sparkles } from 'lucide-react';

const NAV_STEPS = [
  { id: 2, label: 'Welcome', icon: Sparkles },
  { id: 3, label: 'Memories', icon: Camera },
  { id: 4, label: 'Message', icon: Mail },
  { id: 5, label: 'Cake', icon: Cake },
  { id: 6, label: 'Wish', icon: Heart },
];

export default function StepIndicator({ currentSection, onNavigate, onLock }) {
  return (
    <nav className="step-nav" aria-label="Birthday surprise sections">
      <button
        type="button"
        className="step-pill"
        onClick={onLock}
        title="Return to Password Surprise"
        aria-label="Return to Password Surprise"
      >
        <Lock size={13} />
      </button>

      {NAV_STEPS.map((step) => {
        const Icon = step.icon;
        const isActive = currentSection === step.id;
        return (
          <button
            key={step.id}
            type="button"
            className={`step-pill ${isActive ? 'active' : ''}`}
            onClick={() => onNavigate(step.id)}
            aria-current={isActive ? 'step' : undefined}
          >
            <Icon size={13} />
            <span>{step.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
