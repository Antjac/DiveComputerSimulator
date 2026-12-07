// Help window, opened by the "How to use it?" button of the header (in the ⋯ menu on phones): the guided
// tour first, then a contents line and one section per feature. "About" keeps the legal notices, the
// models and the contact. The sections are written on opening, in the current language.
import { t, type I18nKey } from '../i18n';
import { startTour } from './guidedTour';
import { $ } from './state';

/** Title and body (HTML) of each section, in reading order. */
const SECTIONS: [string, I18nKey, I18nKey][] = [
  ['start', 'hStartT', 'hStartB'],
  ['controls', 'hControlsT', 'hControlsB'],
  ['device', 'hDeviceT', 'hDeviceB'],
  ['alerts', 'hAlertsT', 'hAlertsB'],
  ['tabs', 'hTabsT', 'hTabsB'],
  ['surface', 'hSurfaceT', 'hSurfaceB'],
  ['gases', 'hGasT', 'hGasB'],
  ['log', 'hLogT', 'hLogB'],
  ['draw', 'hDrawT', 'hDrawB'],
  ['subsurface', 'hSsT', 'hSsB'],
  ['exercises', 'hExT', 'hExB'],
  ['mn90', 'hMn90T', 'hMn90B'],
  ['3d', 'h3dT', 'h3dB'],
  ['phone', 'hPhoneT', 'hPhoneB'],
];

function openHelp(): void {
  const dlg = $<HTMLDialogElement>('help');
  $('help-body').innerHTML = `<p>${t('hIntro')}</p>
    <button type="button" class="btn primary help-tour" data-help="tour">${t('hTour')}</button>
    <nav aria-label="${t('hContents')}"><ul class="help-toc">${SECTIONS.map(([id, title]) => `<li><a href="#help-${id}" data-help="${id}">${t(title)}</a></li>`).join('')}</ul></nav>
    ${SECTIONS.map(([id, title, body]) => `<section id="help-${id}"><h3>${t(title)}</h3>${t(body)}</section>`).join('')}`;
  dlg.showModal();
  dlg.scrollTop = 0;
}

export function setupHelp(): void {
  $('tour-open').addEventListener('click', openHelp);
  const dlg = $<HTMLDialogElement>('help');
  dlg.addEventListener('click', (e) => {
    if (e.target === dlg) return dlg.close(); // the backdrop
    const act = (e.target as HTMLElement).closest<HTMLElement>('[data-help]')?.dataset.help;
    if (!act) return;
    e.preventDefault();
    if (act === 'tour') {
      dlg.close();
      startTour();
    } else $(`help-${act}`).scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}
