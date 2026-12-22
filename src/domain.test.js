import test from 'node:test';
import assert from 'node:assert/strict';
import {lineTotal, orderSubtotal, finalTotal, paymentSummary, canClose, makeSale, clonePresetItems} from './domain.js';

test('line total displays unit price times quantity', () => {
  assert.equal(lineTotal({price: 20000, qty: 5}), 100000);
});
test('kg quantities calculate with decimals', () => {
  assert.equal(lineTotal({price: 80000, qty: 2.76}), 220800);
});
test('subtotal and extra percentage calculate correctly', () => {
  assert.equal(orderSubtotal([{price:20000,qty:5},{price:10000,qty:2}]),120000);
  assert.equal(finalTotal([{price:20000,qty:5}], [], 10),110000);
});
test('leftovers are deducted before extra percentage', () => {
  assert.equal(finalTotal([{price:20000,qty:5}], [{price:20000,qty:1}], 10),88000);
});
test('payment cannot close until exact total is paid', () => {
  assert.deepEqual(paymentSummary([{amount:60000}],100000),{paid:60000,remaining:40000,overpaid:0});
  assert.equal(canClose([{amount:60000}],100000),false);
  assert.equal(canClose([{amount:100000}],100000),true);
  assert.equal(canClose([{amount:110000}],100000),false);
});
test('sale snapshot and preset clone are independent', () => {
  const place={name:'Stol 1',items:[{id:'a',price:20000,qty:5,unit:'dona'}]};
  const sale=makeSale(place,[],0,[{method:'cash',amount:100000}]);
  assert.equal(sale.total,100000);
  const clone=clonePresetItems({items:place.items});
  assert.notEqual(clone[0].id,'a');
});
