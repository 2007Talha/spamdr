import { describe, it, expect, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import RiskMeter from '@/components/ui/RiskMeter';
import RiskDriversChart from '@/components/ui/RiskDriversChart';
import TelemetryBar from '@/components/ui/TelemetryBar';
import SkipToContent from '@/components/ui/SkipToContent';
import ComfortModeToggle from '@/components/ui/ComfortModeToggle';

describe('Tier 4: Component Rendering & WCAG 2.2 AA Accessibility', () => {
  afterEach(() => {
    cleanup();
  });

  it('renders RiskMeter SVG alongside an accessible .sr-only text twin', () => {
    render(<RiskMeter score={88} />);
    expect(screen.getByText('88')).toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent(
      'Threat Risk Gauge: 88 out of 100, classified as HIGH RISK.'
    );
  });

  it('renders RiskDriversChart with a screen-reader twin table', () => {
    render(
      <RiskDriversChart
        drivers={[
          { factor: 'Brand Typosquatting', weight: 55, evidence: 'microsoft.com' },
        ]}
      />
    );
    expect(screen.getByRole('table', { hidden: true })).toBeInTheDocument();
    expect(screen.getByText('+55 points')).toBeInTheDocument();
  });

  it('toggles Live Evaluator TelemetryBar drawer cleanly', () => {
    render(
      <TelemetryBar
        telemetry={{
          sanitized: true,
          promptGuardStatus: 'CLEAN',
          piiRedactedCount: 2,
          cacheHit: true,
          latencyMs: 2,
          latencySavedMs: 1848,
          schemaValidated: true,
          engineUsed: 'heuristic',
        }}
      />
    );
    const toggleBtn = screen.getByRole('button', { name: /Live Security & Efficiency Telemetry/i });
    fireEvent.click(toggleBtn);
    expect(screen.getByText('SCRUBBED')).toBeInTheDocument();
    expect(screen.getByText('2 token(s)')).toBeInTheDocument();
    expect(screen.getByText(/HIT \(saved 1848ms\)/)).toBeInTheDocument();
  });

  it('renders SkipToContent bypass link and ComfortModeToggle button', () => {
    render(
      <div>
        <SkipToContent />
        <ComfortModeToggle />
      </div>
    );
    expect(screen.getByText('Skip to main content')).toHaveAttribute('href', '#main-content');
    const comfortBtn = screen.getByRole('button', { name: /Comfort Mode/i });
    fireEvent.click(comfortBtn);
    expect(comfortBtn).toHaveAttribute('aria-pressed', 'true');
  });
});
