/* Run with node --test bites.test.cjs from this directory. No network or DOM. */
const {test}=require('node:test');
const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
const scope=vm.createContext({THREE:require('./vendor/three.min.js')});
vm.runInContext(fs.readFileSync(require.resolve('./bites.js'),'utf8'),scope);
const field=()=>scope.createBiteField(7,.72,1.91);

// KIT-REQ-004 · Boundary union, plus field reset for KIT-REQ-008.
test('Overlaps remove the interior edge and refill clears the entire mask',()=>{
  const dish=field();
  assert.equal(dish.contour().length,0);
  const first=dish.cut(.05,1.3);
  assert(first<1&&first>.8);
  assert(dish.eaten(.05,1.3));
  assert(!dish.eaten(0,0));
  assert.equal(dish.cut(.05,1.3),first);
  assert(dish.cut(.66,1.3)<first);
  const edges=dish.contour();
  assert(edges.length>0);
  for(const segment of edges)for(const [x,z] of segment){
    assert(Math.hypot(x-.05,z-1.3)>.67);
    assert(Math.hypot(x-.66,z-1.3)>.67);
  }
  dish.reset();
  assert(!dish.eaten(.05,1.3));
  assert.equal(dish.contour().length,0);
});

// KIT-REQ-007 · Sample coverage must advance, including after manual input.
test('Automatic bites advance even after manual bites and rotation',()=>{
  for(const start of [0,.5,2,4,6]){
    const dish=field();
    let left=dish.cut(-.2,.3);
    for(let i=0;i<32&&left>=.04;i++){
      const {x,z}=dish.next(start+i*.19);
      assert(!dish.eaten(x,z));
      const previous=left;
      left=dish.cut(x,z);
      assert(left<previous);
    }
    assert(left<.04);
  }
});
