import { sectionHead } from '../components/section-head.js';
import { systemConnector } from '../components/system-connector.js';
import { systemNode } from '../components/system-node.js';
import { html } from '../utils/html.js';

export function structureSection() {
  return html`
    <section class="section section--tinted" id="structure" aria-labelledby="structure-title">
      <div class="container">
        ${sectionHead('structure')}
        <div class="system-map">
          ${systemNode('site')}
          ${systemNode('dashboard')}
          ${systemConnector('site')}
          ${systemConnector('dashboard')}
          ${systemNode('api')}
          ${systemConnector('database')}
          ${systemNode('database')}
        </div>
      </div>
    </section>
  `;
}
