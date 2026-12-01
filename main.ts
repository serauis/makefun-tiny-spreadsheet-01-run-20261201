import*as fs from'node:fs';
const P=process.env,I=P.MAKEFUN_INPUT_DIR??'/input',O=P.MAKEFUN_OUTPUT_DIR??'/output';
let M,at,fl,v;
const[A,C,D,H,U,R,V]='#N/A #CIRC! #DIV/0! #NAME? #NUM! #REF! #VALUE!'.split(' ').map(c=>({e:c}));
const J=v=>typeof v=='number',K=v=>typeof v=='string',L=v=>typeof v=='boolean';
const NT=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const tn=v=>J(v)?v:v===null?0:v&&v.e?v:L(v)?+v:(M=NT.exec(v))?+M[1]/(M[2]?100:1):V;
const tx=v=>K(v)?v:v===null?'':v&&v.e?v:L(v)?v?'TRUE':'FALSE':+v.toPrecision(15)+'';
const tb=v=>L(v)?v:v&&v.e?v:v===null?false:J(v)?v!==0:({'TRUE':true,'FALSE':false}[v=v.toUpperCase()])??V;
const rk=v=>J(v)?0:K(v)?1:2;
const od=(a,b)=>{a=a??(J(b)?0:K(b)?'':false);b=b??(J(a)?0:K(a)?'':false);let x=rk(a),y=rk(b);if(x*y==1){a=a.toLowerCase();b=b.toLowerCase()}return x-y||(a<b?-1:a>b?1:0)};
const fn=x=>isFinite(x)?x:U;
const TR=/("(?:[^"]|"")*"|[A-Za-z_][\w.:$]*|\d+\.?\d*|<>|<=|>=|[-+*/^&=<>%(),])/g;
const RF=/^[A-Z][1-9]\d{0,2}(:[A-Z][1-9]\d{0,2})?$/;
const ps=s=>{let t=[],i=0;for(let v of s.match(TR))t.push(v[0]=='"'?[1,v.slice(1,-1).replace(/""/g,'"')]:/\d/.test(v[0])?[0,+v]:v[0]>='A'&&v[0]!='^'?[3,v.replace(/\$/g,'').toUpperCase()]:[4,v]);
const is=v=>t[i]?.[0]==4&&t[i][1]==v;
const bp=p=>{let a;if(is('-')||is('+')){let o=t[i++][1];a=o=='+'?bp(6):[5,'-',bp(6)]}else{let x=t[i++];if(!x)throw 0;if(x[0]<2)a=[0,x[1]];else if(x[0]==3){if(is('(')){i++;let g=[];if(!is(')'))do{g.push(bp(1))}while(is(',')&&(i++,1));if(!is(')'))throw 0;i++;a=[4,x[1],g]}else if(x[1]=='TRUE'||x[1]=='FALSE')a=[0,x[1]=='TRUE'];else if(RF.test(x[1])){let y=x[1].split(':').map(w=>[w.charCodeAt(0)&31,+w.slice(1)]),u=y[0],v=y[1]||0;a=v?[2,Math.min(u[0],v[0]),Math.min(u[1],v[1]),Math.max(u[0],v[0]),Math.max(u[1],v[1])]:[1,u[0],u[1]]}else a=[3,x[1]]}else if(x[1]=='('){a=bp(1);if(!is(')'))throw 0;i++}else throw 0;while(is('%')){i++;a=[6,0,a]}}while(t[i]?.[0]==4){let o=t[i][1],q=+'544332111'['^*/+-&=<>'.indexOf(o[0])]||0;if(!q||q<p)break;i++;a=[7,o,a,bp(q+1)]}return a};
let z=bp(1);if(t[i])throw 0;return z}
function gv(c,r){let x=at[r*32+c];if(!x)return null;if(!x.a)return x.v;if(x.z)return C;if(x.v===null)x.v=ev(x.a)??0;return x.v}
const rc=n=>{let q=n[0]==2?n.slice(1):n[0]==1?[n[1],n[2],n[1],n[2]]:0;if(!q)return q;let o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(gv(c,r));q.v=o;return q};
const lk=(v,l,t)=>{let f=-1,w=rk(v);for(let k=0;k<l.length;k++){let x=l[k];if(x==null||x&&x.e||rk(x)!=w)continue;let o=od(x,v);if(t==0?o==0:o*t<=0){if(!t)return k;f=k}else if(t)break}return f};
const wt=v=>{let x=tn(ev(v));return x&&x.e?x:Math.trunc(x)};
const ct=(a,l,h)=>a.length>=l&&a.length<=h;
function sd(a,l){if(!ct(a,1,2))return V;let t=tx(ev(a[0]));if(t&&t.e)return t;if(l==2)return t.length;let n=a[1]?wt(a[1]):1;if(n&&n.e)return n;if(n<0)return V;return l?t.slice(0,n):n==0?'':t.slice(-n)}
function pt(a,k){if(!ct(a,1,1))return V;let n=tn(ev(a[0]));if(n&&n.e)return n;n=Math.floor(n);if(n<61||n>2958465)return U;let d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
const ag=(a,m)=>{let x=[];for(let n of a){let q=rc(n);if(q){for(let v of q.v){if(v&&v.e)return v;if(J(v))x.push(v)}}else{let v=tn(ev(n));if(v&&v.e)return v;x.push(v)}}if(m==1&&!x.length)return D;let s=m<2?0:x.length?Math[m==2?'min':'max'](...x):0;for(let v of x)if(m<2)s+=v;return m>1?s:fn(m?s/x.length:s)};
const F={
SUM:a=>ag(a,0),AVERAGE:a=>ag(a,1),MIN:a=>ag(a,2),MAX:a=>ag(a,3),
COUNT:a=>{let n=0;for(let x of a){let q=rc(x);if(q){n+=q.v.filter(J).length;continue}let v=ev(x);n+=J(v)||L(v)||K(v)&&tn(v)!==V?1:0}return n},
IF:a=>{if(!ct(a,2,3))return V;let c=tb(ev(a[0]));if(c&&c.e)return c;return c?ev(a[1]):a[2]?ev(a[2]):false},
VLOOKUP:a=>{if(!ct(a,3,4))return V;let v=ev(a[0]);if(v&&v.e)return v;if(v===null)return A;let q=rc(a[1]);if(!q)return V;let c=wt(a[2]);if(c&&c.e)return c;let p=a[3]?tb(ev(a[3])):1;if(p&&p.e)return p;if(c<1)return V;if(c>q[2]-q[0]+1)return R;let k=lk(v,rc([2,q[0],q[1],q[0],q[3]]).v,p?1:0);if(k<0)return A;return gv(q[0]+c-1,q[1]+k)},
INDEX:a=>{if(!ct(a,2,3))return V;let q=rc(a[0]);if(!q)return V;let r=wt(a[1]);if(r&&r.e)return r;let c=1;if(a[2]){c=wt(a[2]);if(c&&c.e)return c}else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return V;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return R;return gv(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{if(!ct(a,2,3))return V;let v=ev(a[0]);if(v&&v.e)return v;if(v===null)return A;let q=rc(a[1]);if(!q)return V;let t=1;if(a[2]){t=wt(a[2]);if(t&&t.e)return t;t=Math.sign(t)}if(q[1]!=q[3]&&q[0]!=q[2])return A;let k=lk(v,q.v,t);return k<0?A:k+1},
CONCAT:a=>{let s='';for(let x of a){let q=rc(x);for(let v of q?q.v:[ev(x)]){let t=tx(v);if(t&&t.e)return t;s+=t}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>ct(a,1,1)?sd(a,2):V,
DATE:a=>{if(!ct(a,3,3))return V;let p=a.map(wt);for(let v of p)if(v&&v.e)return v;if(p[0]<1900||p[0]>9999)return U;let s=Date.UTC(p[0],p[1]-1,p[2])/864e5+25569;if(s<61||s>2958465)return U;return s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
const ev=n=>{let k=n[0];if(k<4)return[n=>n[1],n=>gv(n[1],n[2]),()=>V,()=>H][k](n);if(k>4&&k<7){let x=tn(ev(n[2]));return x&&x.e?x:k==5?-x||0:x/100}if(k==4)return(F[n[1]]||(()=>H))(n[2]);let a=ev(n[2]),b=ev(n[3]),o=n[1];if(o=='&'){let s=tx(a),t=tx(b);return s&&s.e?s:t&&t.e?t:s+t}if('=<>'.includes(o[0])){if(a&&a.e)return a;if(b&&b.e)return b;let d=od(a,b);return{'=':d==0,'<>':d!=0,'<':d<0,'>':d>0,'<=':d<=0,'>=':d>=0}[o]}let x=tn(a);if(x&&x.e)return x;let y=tn(b);if(y&&y.e)return y;let p={'+':x+y,'-':x-y,'*':x*y,'/':x/y,'^':x**y}[o];if(o=='/'&&y==0)return D;if(o=='^'&&!x&&y<=0)return y?D:U;return fn(p)}
function nm(n,o){let k=n[0];if(k==1){let g=at[n[2]*32+n[1]];g&&g.a&&o.add(g)}else if(k==2){for(let g of fl)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])o.add(g)}else{for(let a of k==4?n[2]:[n[2],n[3]])if(a)nm(a,o)}}
const run=txt=>{at={};fl=[];
for(let l of txt.split('\n')){if(!l)continue;let[q,s]=l.split('\t'),c=q.charCodeAt(0)&31,w=+q.slice(1),f=s[0]=='=';let x={c,r:w,t:q,a:f?ps(s.slice(1)):0,v:f?null:s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s};at[w*32+c]=x;f&&fl.push(x)}
for(let x of fl){let o=new Set();nm(x.a,o);x.d=o}
for(let f of fl){let s=new Set([f]),q=[...f.d];while(v=q.pop()){if(v==f){f.z=1;break}if(!s.has(v)){s.add(v);q.push(...v.d)}}}
return fl.map(x=>(v=gv(x.c,x.r),x.t+'\t'+(v&&v.e?v.e:L(v)?v?'TRUE':'FALSE':K(v)?JSON.stringify(v):v||0)+'\n')).join('')}
for(let id of fs.readdirSync(I)){let p=O+'/'+id;fs.mkdirSync(p,{recursive:true});fs.writeFileSync(p+'/values.txt',run(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
