const fs = require('fs');
const { spawnSync } = require('child_process');

const html = `<!DOCTYPE html>
<html>
<head>
<style>
body { font-family: 'Times New Roman', serif; font-size: 14pt; padding: 20px; }
math { font-size: 1.1em; }
</style>
</head>
<body>
<h1>MathML Test</h1>
<p>Equation 1:
<math display="block">
  <msub><mi>ETA</mi><mtext>kinematic</mtext></msub>
  <mo>=</mo>
  <mfrac>
    <mi>d</mi>
    <msub><mi>v</mi><mtext>inst</mtext></msub>
  </mfrac>
</math>
</p>
<p>Equation 3:
<math display="block">
  <mi>d</mi>
  <mo>=</mo>
  <mn>2</mn><mi>R</mi><mo>&middot;</mo>
  <mi>atan2</mi>
  <mo>(</mo>
  <msqrt><mi>a</mi></msqrt>
  <mo>,</mo>
  <msqrt><mrow><mn>1</mn><mo>&minus;</mo><mi>a</mi></mrow></msqrt>
  <mo>)</mo>
</math>
</p>
</body>
</html>`;

fs.writeFileSync('C:/aws/mathml_test.html', html);
spawnSync('C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', [
  '--headless',
  '--disable-gpu',
  '--no-sandbox',
  '--user-data-dir=C:\\aws\\temp_chrome',
  '--print-to-pdf=C:\\aws\\mathml_test.pdf',
  'file:///C:/aws/mathml_test.html'
]);
console.log('Done generating mathml_test.pdf');
