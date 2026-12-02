import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const F=Math.floor;
const V='#VALUE!',D='#DIV/0!',U='#NUM!',A='#N/A',H='#REF!',C='#CIRC!',W='#NAME?';
const E=c=>({e:c}),e=v=>v?.e!==undefined;
const fin=x=>Number.isFinite(x)?x:E(U);
const cv=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const X=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(?:\$?([A-Z])\$?([1-9]\d{0,2}))|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),:]))/y;
const lex=s=>{let o=[],m;X.lastIndex=0;while(m=X.exec(s))o.push(m[1]!==undefined?['n',+m[1]]:m[2]!==undefined?['s',m[2].slice(1,-1).replaceAll('""','"')]:m[3]!==undefined?['r',m[3]+m[4]]:m[5]!==undefined?['w',m[5].toUpperCase()]:m[6]);return o};
const parse=s=>{let t=lex(s),i=0,RS=[],GS=[];
const op=v=>t[i]==v;
const LV=[['=','<>','<','>','<=','>='],['&'],['+','-'],['*','/'],['^']];
const pr=l=>{let a=l==4?pc():pr(l+1);while(LV[l].includes(t[i])){let o=t[i++];a=['b',o,a,l==4?pc():pr(l+1)]}return a};
const prim=()=>{let x=t[i++];
if(x[0]=='n'||x[0]=='s')return['l',x[1]];
if(x[0]=='r'){let a=cv(x[1]),n;if(!op(':')){n=['r',a[0],a[1]];RS.push(n);return n}i++;let z=t[i++],b=cv(z[1]);n=['g',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])];GS.push(n);return n}
if(x[0]=='w'){if(op('(')){let a=[];for(i++;!op(')');i++){a.push(pr(0));if(!op(','))break}if(!op(')'))throw 0;i++;return['f',x[1],a]}return['l',x[1]=='TRUE'?true:x[1]=='FALSE'?false:E(W)]}
if(x=='('){let y=pr(0);if(!op(')'))throw 0;i++;return y}throw 0};
const pc=()=>{let a=op('-')||op('+')?['u',t[i++],pc()]:prim();while(op('%')){i++;a=['p','%',a]}return a};
let y=pr(0);y.rs=RS;y.gs=GS;return y};
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>typeof v=='number'?v:v===null?0:e(v)?v:typeof v=='boolean'?+v:(m=>m?m[2]?+m[1]/100:+m[1]:E(V))(NT.exec(v));
const S=v=>typeof v=='string'?v:v===null?'':e(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):''+(+v.toPrecision(15));
const B=v=>typeof v=='boolean'?v:e(v)?v:v===null?false:typeof v=='number'?v!==0:(u=>u=='TRUE'?true:u=='FALSE'?false:E(V))(v.toUpperCase());
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const Z=v=>typeof v=='number'?0:typeof v=='string'?'':false;
const ord=(a,b)=>{if(a===null)a=Z(b);if(b===null)b=Z(a);let x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
const dfc=(y,m,d)=>{y-=m<=2?1:0;let q=F(y/400),o=y-q*400;return q*146097+o*365+F(o/4)-F(o/100)+F((153*(m+(m>2?-3:9))+2)/5)+d-1-719468};
const cfd=z=>{z+=719468;let q=F(z/146097),d=z-q*146097,o=F((d-F(d/1460)+F(d/36524)-F(d/146096))/365),y=d-(365*o+F(o/4)-F(o/100)),p=F((5*y+2)/153),m=p+(p<10?3:-9);return[o+q*400+(m<=2?1:0),m,y-F((153*p+2)/5)+1]};
const EP=-25569;
const wb=t=>{
let at=new Map(),od=[];
for(let l of t.split('\n')){if(!l)continue;let b=l.indexOf('\t'),c=l.charCodeAt(0)-64,r=+l.slice(1,b),s=l.slice(b+1),f=s[0]=='=';
let x={f,c,r,ref:l.slice(0,b),a:f?parse(s.slice(1)):0,v:f?undefined:s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s};
at.set(r*32+c,x);if(f)od.push(x)}
const ed=x=>{let o=[];for(let n of x.a.rs){let y=at.get(n[2]*32+n[1]);if(y&&y.f)o.push(y)}for(let q of x.a.gs)for(let y of od)if(y.c>=q[1]&&y.c<=q[3]&&y.r>=q[2]&&y.r<=q[4])o.push(y);return o};
let ci=new Set(),mk=0;
const cy=x=>{mk++;let s=[x];x.m=mk;while(s.length){let v=s.pop();for(let w of ed(v)){if(w===x)return 1;if(w.m!==mk){w.m=mk;s.push(w)}}}return 0};
for(let x of od)if(cy(x))ci.add(x);
const val=(c,r)=>{let x=at.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if(ci.has(x))return E(C);if(x.v===undefined){let v=ev(x.a);x.v=v===null?0:v}return x.v};
const rc=n=>n[0]=='g'?n:n[0]=='r'?['g',n[1],n[2],n[1],n[2]]:0;
const L=q=>{let o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(val(c,r));return o};
const ns=a=>{let o=[];for(let x of a){let q=rc(x);if(q){for(let v of L(q)){if(e(v))return v;if(typeof v=='number')o.push(v)}}else{let v=N(ev(x));if(e(v))return v;o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){let x=l[k];if(x===null||v===null||e(x)||e(v)||rk(x)!=rk(v))continue;let o=ord(x,v);if(t==0){if(!o)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f};
const Y=n=>{let v=N(ev(n));return e(v)?v:Math.trunc(v)};
const sd=(a,l)=>{let t=S(ev(a[0]));if(e(t))return t;let n=a.length==2?Y(a[1]):1;if(e(n))return n;if(n<0)return E(V);return l?t.slice(0,n):n==0?'':t.slice(-n)};
const pt=(a,k)=>{let n=N(ev(a[0]));if(e(n))return n;n=F(n);return n<61||n>2958465?E(U):cfd(n+EP)[k]};
const sm=x=>x.reduce((s,v)=>s+v,0);
const ag=(a,f)=>{let x=ns(a);return e(x)?x:f(x)};
const G={
SUM:a=>ag(a,x=>fin(sm(x))),
AVERAGE:a=>ag(a,x=>x.length?fin(sm(x)/x.length):E(D)),
MIN:a=>ag(a,x=>x.length?Math.min(...x):0),
MAX:a=>ag(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(let x of a){let q=rc(x);if(q){for(let v of L(q))typeof v=='number'&&n++;continue}let v=ev(x);typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&!e(N(v))?n++:0}return n},
IF:a=>{let c=B(ev(a[0]));return e(c)?c:c?ev(a[1]):a.length==3?ev(a[2]):false},
VLOOKUP:a=>{let v=ev(a[0]);if(e(v))return v;if(v===null)return E(A);let q=rc(a[1]);if(!q)return E(V);let c=Y(a[2]);if(e(c))return c;let p=a.length==4?B(ev(a[3])):true;if(e(p))return p;if(c<1||c>q[3]-q[1]+1)return E(c<1?V:H);let k=lk(v,L(['g',q[1],q[2],q[1],q[4]]),p?1:0);return k<0?E(A):val(q[1]+c-1,q[2]+k)},
INDEX:a=>{let q=rc(a[0]);if(!q)return E(V);let r=Y(a[1]);if(e(r))return r;let c=1;if(a.length==3){c=Y(a[2]);if(e(c))return c}else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1||r>q[4]-q[2]+1||c>q[3]-q[1]+1)return E(r<1||c<1?V:H);return val(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{let v=ev(a[0]);if(e(v))return v;if(v===null)return E(A);let q=rc(a[1]);if(!q)return E(V);let t=1;if(a.length==3){t=Y(a[2]);if(e(t))return t;t=Math.sign(t)}if(q[2]!=q[4]&&q[1]!=q[3])return E(A);let k=lk(v,L(q),t);return k<0?E(A):k+1},
CONCAT:a=>{let s='';for(let x of a){let q=rc(x);for(let v of q?L(q):[ev(x)]){let t=S(v);if(e(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),
RIGHT:a=>sd(a,0),
LEN:a=>{let t=S(ev(a[0]));return e(t)?t:t.length},
DATE:a=>{let p=a.map(Y);for(let v of p)if(e(v))return v;if(p[0]<1900||p[0]>9999)return E(U);let o=p[0]*12+p[1]-1,q=F(o/12),s=dfc(q,o-q*12+1,1)+p[2]-1-EP;return s<61||s>2958465?E(U):s},
YEAR:a=>pt(a,0),
MONTH:a=>pt(a,1),
DAY:a=>pt(a,2),
};
const AR={IF:[2,3],VLOOKUP:[3,4],INDEX:[2,3],MATCH:[2,3],LEFT:[1,2],RIGHT:[1,2],LEN:[1,1],DATE:[3,3],YEAR:[1,1],MONTH:[1,1],DAY:[1,1]};
const ev=n=>{switch(n[0]){
case'l':return n[1];case'r':return val(n[1],n[2]);case'g':return E(V);
case'u':{let v=ev(n[2]);if(n[1]=='+')return v;let x=N(v);return e(x)?x:-x}
case'p':{let x=N(ev(n[2]));return e(x)?x:x/100}
case'f':{if(!Object.hasOwn(G,n[1]))return E(W);let r=AR[n[1]];if(r&&(n[2].length<r[0]||n[2].length>r[1]))return E(V);return G[n[1]](n[2])}
default:return bn(n[1],ev(n[2]),ev(n[3]))}};
const bn=(o,a,b)=>{if(o=='&'){let s=S(a);if(e(s))return s;let t=S(b);return e(t)?t:s+t}
if('=<>'.includes(o[0])){if(e(a))return a;if(e(b))return b;let d=ord(a,b);return o=='='?d==0:o=='<>'?d!=0:o=='<'?d<0:o=='>'?d>0:o=='<='?d<=0:d>=0}
let x=N(a);if(e(x))return x;let y=N(b);if(e(y))return y;
let z={'+':x+y,'-':x-y,'*':x*y}[o];if(z!==undefined)return fin(z);
if(o=='/')return y==0?E(D):fin(x/y);
if(x==0&&y==0)return E(U);if(x==0&&y<0)return E(D);
let p=Math.pow(x,y);return Number.isNaN(p)?E(U):fin(p)};
const fm=v=>e(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):String(v||0);
return od.map(x=>x.ref+'\t'+fm(val(x.c,x.r))+'\n').join('')};
for(let x of fs.readdirSync(I).sort()){fs.mkdirSync(O+'/'+x,{recursive:true});fs.writeFileSync(O+'/'+x+'/values.txt',wb(fs.readFileSync(I+'/'+x+'/workbook.txt','utf8')))}
