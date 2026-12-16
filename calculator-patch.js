const fs = require('fs');
let h = fs.readFileSync('index.html','utf8');

const section = `
<section class="section calculator-section" id="exposure-calculator">
<div class="section-kicker">07 / INTERACTIVE EXPOSURE MODEL</div>
<div class="section-heading">
<h2>How much might<br><em>reach the body?</em></h2>
<p>Explore a transparent BPS exposure scenario. Three published approaches are shown separately because their experimental methods differ.</p>
</div>
<div class="calculator-layout">
<div class="calculator-controls">
<label for="scenario">CONTACT SCENARIO</label>
<select id="scenario">
<option value="2">Occasional shopper — 2 receipts/day</option>
<option value="10">Frequent shopper — 10 receipts/day</option>
<option value="200" selected>Cashier scenario — 200 receipts/day</option>
<option value="custom">Custom frequency</option>
</select>
<label for="receiptCount">RECEIPTS PER DAY</label>
<input id="receiptCount" type="number" min="0" max="2000" value="200">
<label for="transferPerReceipt">ASSUMED BPS TRANSFER PER RECEIPT (µg)</label>
<input id="transferPerReceipt" type="number" min="0" max="100" step="0.01" value="0.05">
<small class="input-note">0.05 µg is an illustrative placeholder, NOT a measured average. Change this assumption to explore different scenarios.</small>
<label for="bodyWeight">BODY WEIGHT (kg)</label>
<input id="bodyWeight" type="number" min="1" max="300" value="70">
<button class="calc-reset" id="resetCalculator" type="button">Reset example ↺</button>
</div>
<div class="calculator-results" aria-live="polite">
<div class="result-heading">
<span>ESTIMATED BPS ON SKIN</span>
<strong id="skinDose">10.0000 µg/day</strong>
</div>
<div class="result-method">
<span class="method-tag">EX VIVO · REALE 2021</span>
<strong id="realeResult">0.04000 µg/day</strong>
<p>0.4% of applied dose measured in receptor fluid.</p>
<div class="method-bar"><span id="realeBar"></span></div>
</div>
<div class="result-method">
<span class="method-tag">VIABLE HUMAN SKIN · 2026</span>
<strong id="latestResult">Less than 0.10000 µg/day</strong>
<p>Upper-bound illustration using 1%. The study reported BPS absorption below 1%.</p>
<div class="method-bar"><span id="latestBar"></span></div>
</div>
<div class="result-method model-result">
<span class="method-tag">HUMAN PBPK · HU 2023</span>
<strong id="huResult">9.61700 µg/day</strong>
<p>96.17% estimated dermal bioavailability of the BPS fraction transferred from paper.</p>
<div class="method-bar"><span id="huBar"></span></div>
</div>
<div class="result-normalized">
<span>BODY-WEIGHT-NORMALIZED SCENARIO OUTPUTS</span>
<strong id="normalized">0.571 – 137.386 ng/kg/day</strong>
</div>
</div>
</div>
<div class="calculator-warning">
<strong>IMPORTANT METHODOLOGICAL LIMITATION</strong>
<p>These are scenario calculations, not measured doses for typical shoppers or cashiers. The transfer-per-receipt input has no validated default. The studies use different experimental systems and endpoints. Their outputs are not a statistical confidence interval and must not be averaged. This calculator does not predict disease or establish safety.</p>
</div>
<div class="calculator-method-links">
<a href="https://pubmed.ncbi.nlm.nih.gov/33313651/" target="_blank" rel="noopener">Reale 2021 ↗</a>
<a href="https://pubmed.ncbi.nlm.nih.gov/36649768/" target="_blank" rel="noopener">Hu 2023 ↗</a>
<a href="https://pubmed.ncbi.nlm.nih.gov/41861428/" target="_blank" rel="noopener">Viable skin 2026 ↗</a>
</div>
</section>
`;

if (!h.includes('id="exposure-calculator"')) {
  const marker = '<section class="exposure-section" id="exposure">';
  if (!h.includes(marker)) throw Error('Exposure section missing');
  h = h.replace(marker, section + marker);
}
if (!h.includes('exposure-calculator-link')) {
  h = h.replace('<a href="#exposure">Exposure</a>',
    '<a id="exposure-calculator-link" href="#exposure-calculator">Calculator</a><a href="#exposure">Exposure</a>');
}
fs.writeFileSync('index.html',h);
console.log('Calculator HTML installed.');
