import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { embedReportSignatures } from '../lib/reportSignatures';

test('PDF embeds both original signing images on every report card', () => {
  const card = '<section class="rc"><img class="school-seal" src="/school-seal.webp"><img class="principal-signature" src="/khushboo-jha-signature.webp"></section>';
  const html = embedReportSignatures(card.repeat(72));
  for (const file of ['school-seal.webp', 'khushboo-jha-signature.webp']) {
    const bytes = fs.readFileSync(path.join(process.cwd(), 'public', file));
    const uri = 'data:image/webp;base64,' + bytes.toString('base64');
    assert.equal(html.split(uri).length - 1, 72);
    assert.ok(!html.includes('src="/' + file + '"'));
  }
});
