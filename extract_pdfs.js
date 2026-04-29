// Extrae texto de los brochures PDF para alimentar la config de proyectos.
const fs = require('fs');
const path = require('path');
const { PDFParse } = require('pdf-parse');

const dir = path.join(__dirname, 'data/raw/brochures');
const out = path.join(__dirname, 'data/raw/brochures-text');
fs.mkdirSync(out, { recursive: true });

(async () => {
  const files = fs.readdirSync(dir).filter(f => f.endsWith('.pdf'));
  for (const f of files) {
    const buf = fs.readFileSync(path.join(dir, f));
    try {
      const parser = new PDFParse({ data: buf });
      const result = await parser.getText();
      const txt = (result.text || '').replace(/\n{3,}/g, '\n\n').trim();
      const outFile = path.join(out, f.replace('.pdf', '.txt'));
      fs.writeFileSync(outFile, txt);
      console.log(`${f}: ${result.pages || '?'} pgs, ${txt.length} chars`);
    } catch (e) {
      console.error(`${f}: ERROR ${e.message}`);
    }
  }
})();
