const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const source=fs.readFileSync(path.join(__dirname,'../dist/app.js'),'utf8');
function field(value=''){
 return {value,checked:false,textContent:'',error:'',events:{},setCustomValidity(s){this.error=s;},addEventListener(n,fn){this.events[n]=fn;}};
}
function setup(ok=true){
 const name=field('Taylor'),business=field('Cedar Ridge Repair'),email=field('client@example.com'),website=field(''),referral=field('Google search'),details=field('We need a website with a quote form.');
 const needs=[field(),field()];
 needs[0].checked=true;needs[0].value='New informational site';
 needs[1].value='Monthly care only';
 const actions=[field()];
 actions[0].checked=true;actions[0].value='Request a quote';
 const button=field();button.textContent='Send my message';
 const status=field();
 const form=field();
 const controls=[name,business,email,website,referral,details,...needs,...actions,field()];
 form.querySelector=s=>s.includes('submit')?button:s.includes('details')?details:null;
 form.querySelectorAll=s=>s.includes('required')?[name,business,email]:controls;
 form.checkValidity=()=>![name,business,email].some(x=>x.error);
 form.reportValidity=()=>{form.reported=true;};
 form.reset=()=>{details.value='';name.value='';business.value='';email.value='';};
 const nodes={year:field(),'lead-form':form,'form-status':status};
 class Data{
  constructor(){
   this.list=[['form-name','website-inquiry'],['bot-field',''],['name',name.value],['business',business.value],['email',email.value],['website',website.value],['referral',referral.value],['details',details.value]];
   for(const box of needs) if(box.checked) this.list.push(['needs[]',box.value]);
   for(const box of actions) if(box.checked) this.list.push(['customer_actions[]',box.value]);
  }
  [Symbol.iterator](){return this.list[Symbol.iterator]();}
 }
 let posts=[];
 vm.runInNewContext(source,{document:{getElementById:id=>nodes[id]||null},Date,URLSearchParams,FormData:Data,fetch:async(url,options)=>{posts.push({url,body:new URLSearchParams(options.body)});return {ok};}});
 return {nodes,form,posts,status,button,details,name,needs,actions};
}
const submit=s=>s.form.events.submit({preventDefault(){}});
test('shared script runs safely on other pages',()=>{
 vm.runInNewContext(source,{document:{getElementById:()=>null},Date});
});
test('blank required fields do not post',async()=>{
 const s=setup();s.name.value='   ';
 await submit(s);
 assert.equal(s.posts.length,0);
 assert.equal(s.form.reported,true);
 assert.match(s.name.error,/complete/i);
});
test('intake posts form-name and every checked value',async()=>{
 const s=setup();s.needs[1].checked=true;
 await submit(s);
 assert.equal(s.posts.length,1);
 assert.equal(s.posts[0].url,'/');
 const body=s.posts[0].body;
 assert.equal(body.get('form-name'),'website-inquiry');
 assert.equal(body.get('bot-field'),'');
 assert.equal(body.get('name'),'Taylor');
 assert.equal(body.get('email'),'client@example.com');
 assert.deepEqual(body.getAll('needs[]'),['New informational site','Monthly care only']);
 assert.deepEqual(body.getAll('customer_actions[]'),['Request a quote']);
 assert.equal(s.details.value,'');
 assert.equal(s.button.disabled,false);
 assert.match(s.status.textContent,/submitted/);
});
test('failed submission keeps the written details for retry',async()=>{
 const s=setup(false);const draft=s.details.value;
 await submit(s);
 assert.equal(s.posts.length,1);
 assert.equal(s.details.value,draft);
 assert.equal(s.button.disabled,false);
 assert.match(s.status.textContent,/draft is still here/);
});
test('contact form is a labeled website-inquiry intake',()=>{
 const html=fs.readFileSync(path.join(__dirname,'../dist/contact.html'),'utf8');
 assert.match(html,/name="website-inquiry"/);
 assert.match(html,/data-netlify="true"/);
 assert.match(html,/netlify-honeypot="bot-field"/);
 assert.match(html,/name="form-name" value="website-inquiry"/);
 assert.match(html,/Email only\. We reply within one business day\./);
 assert.match(html,/nothing is purchased until you approve a written quote/);
 assert.match(html,/<label for="inquiry-referral">How did you hear about us\?<\/label><select id="inquiry-referral" name="referral">/);
 assert.doesNotMatch(html,/<label for="inquiry-referral">[^]*?<select[^]*?<\/select><\/label>/);
 assert.equal(html.match(/name="needs\[\]"/g).length,6);
 assert.equal(html.match(/name="customer_actions\[\]"/g).length,8);
});
