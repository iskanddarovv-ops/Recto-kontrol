import {test} from 'node:test'; import assert from 'node:assert/strict';
import {orderSubtotal,finalTotal,paymentSummary,canClose,makeSale} from './domain.js';
test('kg decimal calculation',()=>assert.equal(orderSubtotal([{qty:2.76,price:80000,unit:'kg'}]),220800));
test('leftovers deducted then extra percent added',()=>assert.equal(finalTotal([{qty:2,price:10000}],[{qty:1,price:10000}],10),11000));
test('split payments and no overpayment',()=>{assert.deepEqual(paymentSummary([{amount:4000},{amount:6000}],10000),{paid:10000,remaining:0,overpaid:0});assert.equal(canClose([{amount:9000}],10000),false);assert.equal(canClose([{amount:11000}],10000),false)});
test('sale keeps order and payment details',()=>{const s=makeSale({id:'t1',name:'Stol 1',items:[{name:'Choy',qty:2,price:5000}]},[],0,[{method:'cash',amount:10000}]);assert.equal(s.total,10000);assert.equal(s.items.length,1)});
