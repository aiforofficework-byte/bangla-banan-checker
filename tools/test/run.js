var D = require(__dirname + '/../../data/bn-data.js');
var E = require(__dirname + '/../../engine/bn-engine.js');
var t0 = Date.now(); E.init(D); console.log('init ms', Date.now() - t0);
var fs = require('fs');
var text = fs.readFileSync(process.argv[2], 'utf8');
t0 = Date.now();
var res = E.checkText(text, {});
console.log('check ms', Date.now() - t0, 'issues', res.length);
res.forEach(function (r) { console.log('[' + r.paragraph + '] ' + r.category + ' «' + r.word + '» → ' + JSON.stringify(r.suggestions.slice(0, 4)) + (process.argv[3] ? ' :: ' + r.message : '')); });
