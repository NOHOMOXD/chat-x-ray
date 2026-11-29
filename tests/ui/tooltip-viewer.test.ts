import { describe, expect, it } from 'vitest';
import { buildViewerTooltip } from '../../src/ui/shared/tooltip-viewer.ts';
import { setLocale, t } from '../../src/i18n/i18n.ts';

describe('viewer tooltip', () => {
  it('renders a saved range and a viewer movement', () => {
    const tooltip = buildViewerTooltip({
      range: { low: 100, high: 200 }, official: 500, sessionMs: 600000,
      chatAccess: 'open', recentAge: 30,
      churn: { lastOutflow: { kind: 'viewer-outflow', from: 500, to: 200, delta: -300, status: 'recovered' } },
    });
    expect(tooltip.querySelector('.tcx-tip__hero-value')?.textContent).toContain('100');
    expect(tooltip.querySelector('.tcx-tip__event')?.textContent).toContain('300');
    expect(tooltip.textContent).toContain(t('tip.viewer.window'));
  });

  it('ignores malformed external events and displays the loading state', () => {
    const tooltip = buildViewerTooltip({
      range: { low: 'invalid', high: 200 }, loading: { percent: 25 },
      churn: { lastOutflow: { kind: 'viewer-outflow', from: 500, delta: 'bad' } },
    });
    expect(tooltip.querySelector('.tcx-tip__hero-value')).toBeNull();
    expect(tooltip.querySelector('.tcx-progress-value')?.textContent).toBe('25%');
    expect(tooltip.querySelector('.tcx-tip__event')).toBeNull();
  });
});

describe('viewer activity status', () => {
  it('shows progress while waiting and keeps waiting after an estimate appears', () => {
    const loading = buildViewerTooltip({ viewerStatus: 'waiting', loading: { percent: 75 } });
    expect(loading.querySelector('.tcx-progress')?.textContent).toContain(t('tip.status.waiting'));
    expect(loading.querySelector('.tcx-tip__status')).toBeNull();
    const estimate = buildViewerTooltip({ viewerStatus: 'waiting', range: { low: 100, high: 150 } });
    expect(estimate.querySelector('.tcx-progress')).toBeNull();
    expect(estimate.querySelector('.tcx-tip__status')?.textContent).toContain(t('tip.status.waiting'));
  });

  it('shows a current event alongside progress and clears historical warnings', () => {
    const wave = buildViewerTooltip({ viewerStatus: 'wave', waveAlert: true, loading: { percent: 50 } });
    expect(wave.querySelector('.tcx-progress')?.textContent).toContain(t('tip.calculating'));
    expect(wave.querySelector('.tcx-tip__status')?.textContent).toBe(t('tip.status.wave'));
    const quiet = buildViewerTooltip({ viewerStatus: 'ok', range: { low: 100, high: 150 }, waveCount: 1 });
    expect(quiet.querySelector('.tcx-tip__status')?.textContent).toBe(t('tip.status.ok'));
    expect(quiet.querySelector('.tcx-tip__list')?.textContent).toContain(t('tip.waves.one'));
  });

  it('prioritizes stale measurements and always places settings last', () => {
    for (const model of [{ viewerStatus: 'disconnected' }, { viewerStatus: 'wave', stale: true, range: { low: 1, high: 2 } }]) {
      const tooltip = buildViewerTooltip(model);
      expect(tooltip.querySelector('.tcx-tip__status')?.textContent).toBe(t(model.stale ? 'tip.status.stale' : 'tip.status.disconnected'));
      expect(tooltip.lastElementChild?.textContent).toBe(t('app.settingsEntry'));
    }
  });
});

for (const locale of ['ru', 'en'] as const) {
  it(`renders status and settings in ${locale}`, () => {
    setLocale(locale);
    const tooltip = buildViewerTooltip({ viewerStatus: 'waiting', loading: { percent: 20 }, observedChatters: 2 });
    expect(tooltip.textContent).toContain(t('tip.status.waiting'));
    expect(tooltip.textContent).toContain(t('viewer.observed'));
    expect(tooltip.lastElementChild?.textContent).toBe(t('app.settingsEntry'));
    setLocale('ru');
  });
}
