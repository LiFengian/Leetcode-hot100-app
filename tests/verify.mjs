import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

// Load static knowledge and search logic with the same TypeScript compiler as the app.
const modules = new Map();
async function load(name) {
  const source = await readFile(new URL('../src/'+name+'.ts',import.meta.url),'utf8');
  const {outputText} = ts.transpileModule(source,{compilerOptions:{target:ts.ScriptTarget.ES2020,module:ts.ModuleKind.ESNext}});
  const code = outputText.replace(/from ['"]\.\/([^'"]+)['"]/g,(_,id) => {
    assert(modules.has(id), 'Missing test module: '+id);
    return 'from '+JSON.stringify(modules.get(id));
  });
  const url = 'data:text/javascript;base64,'+Buffer.from(code).toString('base64');
  modules.set(name,url);
  return import(url);
}
const {structures}=await load('data/structures');
const {algorithms}=await load('data/algorithms');
const {problems}=await load('data/problems');
const {entries,relations,search}=await load('catalog');
const structIds = new Set(structures.map(x=>x.id));
const algoIds = new Set(algorithms.map(x=>x.id));
const problemIds = new Set(problems.map(x=>x.id));
assert.deepEqual([structIds.size,algoIds.size,problemIds.size],[18,15,100]);
assert.equal(entries.length,133);
assert.equal(new Set(problems.map(x=>x.category)).size,17);
assert.equal(new Set(problems.map(x=>x.slug)).size,100);
for(const p of problems){
  assert(p.name && p.slug && p.structures.length && (p.algorithms.length || p.techniques?.length), String(p.id));
  assert(p.algorithms.every(id=>algoIds.has(id)), p.name);
  assert(p.stl.every(id=>structIds.has(id)), p.name);
}
for(const s of structures){
  assert(s.code && s.declaration && s.concept && s.apis.length && s.pitfalls.length && s.scenarios.length,s.id);
  assert(s.apis.every(x=>x.name && x.description && x.complexity),s.id);
  assert(s.problems.every(id=>problemIds.has(id)),s.id);
}
for(const a of algorithms){
  assert(a.code && a.steps.length && a.scenarios.length && a.time && a.space,a.id);
  assert(a.problems.every(id=>problemIds.has(id)),a.id);
  assert(a.structures.every(id=>structIds.has(id)),a.id);
}
for(const [q,group,id] of [
  ['unordered_map','stl','unordered_map'],['小顶堆','stl','priority_queue'],
  ['滑动窗口','algorithm','sliding-window'],['DFS','algorithm','dfs'],
  ['两数之和','problem',1],['unordred_map','stl','unordered_map'],['vecto','stl','vector']
]){
  const hits=search(q);
  assert(hits.some(e=>e.group===group&&e.data.id===id),q);
}
assert(search('两数之和').some(e=>e.group==='stl'&&e.data.id==='unordered_map'));
assert(search('两数之和').some(e=>e.group==='algorithm'&&e.data.id==='hashing'));
assert(search('vector').some(e=>e.group==='problem'));
assert.equal(search('zzxxyy999999').length,0);
const twoSum=entries.find(e=>e.group==='problem'&&e.data.id===1);
assert(relations(twoSum).some(e=>relations(e).includes(twoSum)));
const manifest = JSON.parse(await readFile(new URL('../public/manifest.webmanifest',import.meta.url),'utf8'));
assert.equal(manifest.display,'standalone');
for(const icon of manifest.icons){
  const png=await readFile(new URL('../public/'+icon.src,import.meta.url));
  assert.equal(png.readUInt32BE(16),Number(icon.sizes.split('x')[0]));
  assert.equal(png.readUInt32BE(20),Number(icon.sizes.split('x')[1]));
}
console.log('通过 133 个条目的结构与关联校验，以及模糊搜索和 PWA 图标测试。');
