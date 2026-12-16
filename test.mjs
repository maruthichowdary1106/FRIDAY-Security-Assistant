import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import test from 'node:test';
const html=readFileSync(new URL('./index.html',import.meta.url),'utf8');
const inspect=Function(html.split('<script id="engine">')[1].split('</script>')[0]+';return inspect')();
for(const [url,n] of [['https://example.org',0],['http://example.org',1],['https://example.org@other.example/test.EXE',2],['http://127.0.0.1',2],['https://bit.ly/hello',1],['https://bücher.example',1],['https://a.b.c.d.example',1]])
 test(url,()=>assert.equal(inspect(0,url).flags.length,n));
for(const bad of ['javascript:alert(1)','', 'https://','file:///a','https://a b'])test('reject '+bad,()=>assert.throws(()=>inspect(0,bad)));
test('email',()=>assert.equal(inspect(1,'Urgent! Send OTP via http://example.org').flags.length,3));
test('email cap',()=>assert.match(inspect(1,Array.from({length:21},(_,i)=>'https://example.org/'+i).join(' ')).flags.join(),/first 20/));
test('missing fields',()=>assert.throws(()=>inspect(2,'{}')));
const snapshot=date=>JSON.stringify({AntivirusEnabled:true,RealTimeProtectionEnabled:true,AntivirusSignatureLastUpdated:date});
test('PowerShell date',()=>assert.equal(inspect(2,snapshot('/Date('+Date.now()+')/')).flags.length,0));
test('stale',()=>assert.match(inspect(2,snapshot('2020-01-01')).flags[0],/72 hours/));
test('tab examples, clear and AI fallback with a simulated DOM',async()=>{
 const element=()=>({setAttribute(){},focus(){},click(){this.onclick()},replaceChildren(){this.items=[]},append(item){this.items.push(item)}});
 const buttons=[element(),element(),element()];
 const fields={};
 const document={getElementById:id=>fields[id]??=element(),querySelectorAll:()=>buttons,createElement:element};
 Function('document','window',html.split('<script id="engine">')[1].split('</script>')[0]+'\n'+html.split('<script>')[1].split('</script>')[0])(document,{});
 for(const button of buttons){
  button.onclick();fields.example.onclick();
  assert.ok(fields.issues.items.length);
  await fields.ai.onclick();
  assert.match(fields.aiText.textContent,/unavailable/);
  fields.clear.onclick();assert.ok(fields.out.hidden);
 }
});
