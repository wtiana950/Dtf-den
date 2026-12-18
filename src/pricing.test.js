import test from 'node:test';
import assert from 'node:assert/strict';
import { cartTotal, effectiveDpi, sizes, validQuantity } from './pricing.js';

test('a mixed catalog and uploaded sheet order uses exact cents', () => {
  assert.equal(cartTotal([{size:'standard',quantity:3},{size:'sheet',quantity:2}]),6200);
  assert.equal(cartTotal([]),0);
});
test('cart prices cannot come from a saved client item', () => {
  assert.equal(cartTotal([{size:'standard',quantity:2,price:1}]),1200);
});
test('invalid and fractional quantities are rejected', () => {
  for (const quantity of [0,-1,1.5,100,'',null,undefined,NaN,Infinity,'2x']) {
    assert.equal(validQuantity(quantity),false);
    assert.throws(()=>cartTotal([{size:'standard',quantity}]));
  }
  assert.equal(validQuantity(1),true);
  assert.equal(validQuantity('99'),true);
  assert.throws(()=>cartTotal([{size:'unknown',quantity:1}]));
});
test('resolution follows proportional contain-fit, not stretching', () => {
  const standard=sizes.find(s=>s.id==='standard');
  const sheet=sizes.find(s=>s.id==='sheet');
  assert.equal(effectiveDpi({width:3000,height:3000},standard),300);
  assert.equal(effectiveDpi({width:6000,height:3000},standard),600);
  assert.equal(effectiveDpi({width:6600,height:7200},sheet),300);
  assert.equal(effectiveDpi(null,standard),null);
});
