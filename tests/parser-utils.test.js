import test from 'node:test';
import assert from 'node:assert/strict';

import {
  extractCardDetailsFromHtml,
  extractVendor,
  guessCategory,
  isLowValueBody
} from '../api/postmark-handler.js';

test('extractVendor prefers receipt sender context from subject', () => {
  assert.equal(
    extractVendor({
      subject: 'Your receipt from POKE BOWL',
      emailSender: '"POKE BOWL (via Clover)" <app@clover.com>',
      bodyText: ''
    }),
    'POKE BOWL'
  );
});

test('guessCategory classifies travel and grocery receipt context', () => {
  assert.equal(
    guessCategory({
      category: null,
      vendor: 'Royal Caribbean',
      subject: 'My Royal Cruise - Order confirmation',
      bodyText: 'Reservation # 5885297 Sailing Date Adventure Of The Seas'
    }),
    'Travel'
  );

  assert.equal(
    guessCategory({
      category: null,
      vendor: 'Walmart',
      subject: 'Walmart receipt',
      bodyText: 'Save money. Live better. TOTAL 98.21 VISA TEND'
    }),
    'Groceries'
  );
});

test('extractCardDetailsFromHtml reads network logo alt text and adjacent last four', () => {
  const html = `
    <table>
      <tr>
        <td><img alt="Visa" src="https://example.com/visa.png"></td>
        <td>5535</td>
      </tr>
    </table>
  `;

  assert.deepEqual(extractCardDetailsFromHtml(html), {
    cardType: 'Visa',
    cardLast4: '5535'
  });
});

test('isLowValueBody identifies forwarding noise but keeps receipt-like text', () => {
  assert.equal(isLowValueBody('Sent from my iPhone'), true);
  assert.equal(isLowValueBody('Order total $349.12 from Royal Caribbean'), false);
});
