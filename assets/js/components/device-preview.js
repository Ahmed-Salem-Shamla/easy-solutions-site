import {
  DASHBOARD_SCREENS, DEVICE_STEPS, FIRST_STEP, SITE_SCREENS,
} from '../data/publish-demo.js';
import { SYSTEM_NODES } from '../data/structure.js';
import { html } from '../utils/html.js';
import { screenshotImage } from './screenshot-image.js';

/** Shown width: narrow screens first, then the two-column layout. */
const DASHBOARD_SIZES = '(max-width: 60rem) 80vw, 45vw';
const SITE_SIZES = '(max-width: 60rem) 45vw, 25vw';

const screen = (group, sizes) => ({ screenshot, steps }) => {
  const hidden = steps.includes(FIRST_STEP) ? '' : 'hidden';
  return screenshotImage({
    group,
    id: screenshot,
    sizes,
    attributes: `data-steps="${steps.join(' ')}" ${hidden}`,
  });
};

const device = (modifier, steps, content) => {
  const active = steps.includes(FIRST_STEP) ? ' is-active' : '';
  return html`
    <div class="device device--${modifier}${active}" data-active-steps="${steps.join(' ')}">
      ${content}
    </div>
  `;
};

/** The dashboard, website and API that the publish demo brings into focus. */
export function devicePreview() {
  return html`
    <div class="devices" id="publish-demo-devices" aria-hidden="true">
      ${device('browser', DEVICE_STEPS.dashboard, DASHBOARD_SCREENS.map(screen('dashboard', DASHBOARD_SIZES)))}
      ${device('site', DEVICE_STEPS.site, SITE_SCREENS.map(screen('site', SITE_SIZES)))}
      ${device('api', DEVICE_STEPS.api, html`
        <strong>${SYSTEM_NODES.api.technology} API</strong>
        <span>${SYSTEM_NODES.database.technology}</span>
      `)}
    </div>
  `;
}
