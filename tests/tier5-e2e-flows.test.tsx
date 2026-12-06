import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, waitFor, cleanup } from '@testing-library/react';
import ScanCenterPage from '@/app/scan/page';

vi.mock('next/navigation', () => ({
  usePathname: () => '/scan',
}));

describe('Tier 5: End-to-End User Scan Flows', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.restoreAllMocks();
  });

  afterEach(() => {
    cleanup();
  });

  it('validates empty input inline without native browser alerts', async () => {
    render(<ScanCenterPage />);
    fireEvent.click(screen.getByRole('button', { name: /Analyze Threat Level/i }));
    expect(screen.getByRole('status')).toHaveTextContent(/Please enter content/i);
  });

  it('loads sample scam data, runs threat assessment, and displays guidance + telemetry', async () => {
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(new Error('Offline CI sandbox'));

    render(<ScanCenterPage />);
    fireEvent.click(screen.getByRole('tab', { name: /Fake Offer \/ Social Eng\./i }));
    fireEvent.click(screen.getByRole('button', { name: /Load Scam Sample/i }));
    fireEvent.click(screen.getByRole('button', { name: /Analyze Threat Level/i }));

    await waitFor(() => {
      expect(screen.getByText(/Plain-English Risk Explanation/i)).toBeInTheDocument();
    });

    expect(screen.getByText(/Actionable Safety Guidance/i)).toBeInTheDocument();
    expect(screen.getByText(/Live Security & Efficiency Telemetry/i)).toBeInTheDocument();
  });
});
