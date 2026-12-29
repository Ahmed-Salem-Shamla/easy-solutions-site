import { icon } from '../components/icon.js';
import { sectionHead } from '../components/section-head.js';
import { BENEFITS } from '../data/benefits.js';
import { html } from '../utils/html.js';

const benefitCard = ({ id, icon: name }) => html`
  <li class="benefit">
    <span class="benefit__icon">${icon(name)}</span>
    <h3 data-i18n="benefits.${id}.title"></h3>
    <p data-i18n="benefits.${id}.text"></p>
  </li>
`;

export function benefitsSection() {
  return html`
    <section class="section section--tinted" id="benefits" aria-labelledby="benefits-title">
      <div class="container">
        ${sectionHead('benefits')}
        <ul class="benefits">${BENEFITS.map(benefitCard)}</ul>
      </div>
    </section>
  `;
}
