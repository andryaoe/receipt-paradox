const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

const marker = '<section class="exposure-section" id="exposure">';

const spotlight = `
<section class="section research-section" id="human-studies">
  <div class="section-kicker">05 / HUMAN EXPERIMENTS UNDER THE MICROSCOPE</div>
  <div class="section-heading">
    <h2>What happened<br><em>in real people?</em></h2>
    <p>Controlled human experiments provide stronger evidence of actual exposure than laboratory hazard tests alone. But they still do not prove long-term disease.</p>
  </div>

  <div class="study-card">
    <div class="study-header">
      <span class="study-type">CONTROLLED HUMAN EXPERIMENT</span>
      <span class="study-year">2014 · JAMA</span>
    </div>
    <h3>Two hours with thermal receipts</h3>
    <div class="study-numbers">
      <div><strong>1.8</strong><small>µg/L · BEFORE</small></div>
      <div class="study-arrow">→</div>
      <div><strong>5.8</strong><small>µg/L · AFTER</small></div>
    </div>
    <p>Twenty-four volunteers handled thermal receipts continuously for two hours without gloves. Geometric mean urinary BPA increased from 1.8 to 5.8 µg/L. No significant increase was observed in the glove condition.</p>
    <div class="study-caveat"><strong>LIMITATION</strong> Small pilot study. The clinical implications of this increase and the effects of repeated exposure were not established.</div>
    <a href="https://doi.org/10.1001/jama.2013.283735" target="_blank" rel="noopener">Read original JAMA study ↗</a>
  </div>

  <div class="study-card">
    <div class="study-header">
      <span class="study-type">CONTROLLED HUMAN EXPERIMENT</span>
      <span class="study-year">2014 · PLOS ONE</span>
    </div>
    <h3>The sanitizer and finger-food experiment</h3>
    <div class="study-numbers">
      <div><strong>185×</strong><small>WET VS DRY HAND TRANSFER</small></div>
      <div class="study-arrow">≠</div>
      <div><strong>~7</strong><small>ng/mL · SERUM BPA</small></div>
    </div>
    <p>Researchers measured substantially greater BPA transfer to hands that were still wet after using a particular sanitizer. The serum result came from a combined exposure scenario involving receipt handling and eating contaminated French fries.</p>
    <div class="study-caveat"><strong>LIMITATION</strong> The 185× figure is not a blood concentration or a disease-risk multiplier. The serum experiment involved only ten participants and combined dermal and oral exposure.</div>
    <a href="https://doi.org/10.1371/journal.pone.0110509" target="_blank" rel="noopener">Read original PLOS ONE study ↗</a>
  </div>

  <div class="study-card">
    <div class="study-header">
      <span class="study-type">OCCUPATIONAL BIOMONITORING</span>
      <span class="study-year">2018 · TOXICOLOGY LETTERS</span>
    </div>
    <h3>What about BPS-exposed cashiers?</h3>
    <p>Ndaw and colleagues investigated total and free urinary BPS in cashiers and control participants to assess whether repeated thermal-paper contact contributes to occupational exposure.</p>
    <div class="study-caveat"><strong>INTERPRETATION</strong> Urinary BPS is evidence of internal exposure. It is not, by itself, evidence of endocrine disease or organ damage.</div>
    <a href="https://doi.org/10.1016/j.toxlet.2018.05.026" target="_blank" rel="noopener">Read original study ↗</a>
  </div>

  <div class="study-card">
    <div class="study-header">
      <span class="study-type">EX VIVO HUMAN SKIN</span>
      <span class="study-year">2026 · ENVIRONMENT INTERNATIONAL</span>
    </div>
    <h3>Do replacement chemicals penetrate skin?</h3>
    <p>Viable human skin explants were tested using Franz diffusion cells. The absorbed dose was 5.1 ± 2.4% for BPA and below 1% for both BPS and Pergafast 201.</p>
    <div class="study-caveat"><strong>INTERPRETATION</strong> This is an ex vivo skin experiment, not a clinical trial. Dermal delivery and chemical retained in skin must be distinguished from the fraction absorbed into the receptor fluid.</div>
    <a href="https://doi.org/10.1016/j.envint.2026.110191" target="_blank" rel="noopener">Read original study ↗</a>
  </div>
</section>
`;

if (!html.includes('id="human-studies"')) {
  if (!html.includes(marker)) throw new Error('Exposure section marker not found');
  html = html.replace(marker, spotlight + '\n' + marker);
}

const sourceStart = html.indexOf('<div class="source-list">');
const sourceEnd = html.indexOf('</div>', sourceStart);

if (sourceStart === -1 || sourceEnd === -1) {
  throw new Error('Source list not found');
}

const sourceList = `
<div class="source-list">
  <a href="https://doi.org/10.1001/jama.2013.283735" target="_blank" rel="noopener">
    <span>01</span><div><strong>Ehrlich et al. (2014)</strong><small>Controlled human BPA receipt-handling experiment · JAMA</small></div><b>↗</b>
  </a>
  <a href="https://doi.org/10.1371/journal.pone.0110509" target="_blank" rel="noopener">
    <span>02</span><div><strong>Hormann et al. (2014)</strong><small>Sanitizer, receipt handling and combined dermal/oral exposure · PLOS ONE</small></div><b>↗</b>
  </a>
  <a href="https://doi.org/10.1016/j.toxlet.2018.05.026" target="_blank" rel="noopener">
    <span>03</span><div><strong>Ndaw et al. (2018)</strong><small>Occupational exposure of cashiers to BPS · Toxicology Letters</small></div><b>↗</b>
  </a>
  <a href="https://doi.org/10.1016/j.envpol.2023.122232" target="_blank" rel="noopener">
    <span>04</span><div><strong>Miller et al. (2023)</strong><small>571 US receipts collected in 2022 · Environmental Pollution</small></div><b>↗</b>
  </a>
  <a href="https://www.ecocenter.org/our-work/healthy-stuff-lab/receipt-deceit-2023-report-update" target="_blank" rel="noopener">
    <span>05</span><div><strong>Ecology Center (2023)</strong><small>245 receipts from eight US cities · Receipt Deceit update</small></div><b>↗</b>
  </a>
  <a href="https://doi.org/10.1016/j.envint.2026.110191" target="_blank" rel="noopener">
    <span>06</span><div><strong>Tsykhotska et al. (2026)</strong><small>BPA, BPS and Pergafast 201 in viable human skin · Environment International</small></div><b>↗</b>
  </a>
</div>`;

html = html.slice(0, sourceStart) + sourceList + html.slice(sourceEnd + 6);

fs.writeFileSync('index.html', html);
console.log('Evidence Spotlight and six verified research sources added.');
