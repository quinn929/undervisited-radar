let f=require('fs'),N=f.readdirSync('/input')[0],G=JSON.parse(f.readFileSync('/input/'+N,'utf8')).games,{min:M,max:X,log:Y,log1p:I}=Math;
let m=a=>{a.sort((a,b)=>a-b);let l=a.length;return l%2?a[l>>1]:l&&(a[l/2-1]+a[l/2])/2};
let w=[.619,-.458,-.382,.466,.305,1.181,1.058,.507,.698,.207,3.439,.254,4.921,1.916];
let p=0,q=0,z=[];
for(let g of G){let d=g.daily_visits,V=g.visits,L=d.length,h=M(3,L),j=M(7,L);
p+=d.slice(-h).reduce((a,b)=>a+b,0)/3;
q+=d.slice(0,j).reduce((a,b)=>a+b,0)/7;
if(V<25000){let m3=m(d.slice(-h)),a=m3+1,mf=m(d.slice(0,j)),b=mf+1,m7=m(d.slice(-j)),k=m7+1,pm=m(d.slice(X(0,L-10),X(0,L-3))),mx=X(...d),l3=X(...d.slice(-h)),e=d[L-1]+1;
let sx=0,sy=0,sxx=0,sxy=0,syy=0,c=0;
for(let i=0;i<L;i++){let y=I(d[i]);sx+=i;sy+=y;sxx+=i*i;sxy+=i*y;syy+=y*y;if(i&&d[i]>d[i-1])c++}
let u=L*sxy-sx*sy,t=L*sxx-sx*sx,n=(L*syy-sy*sy)*t,
F=[I(m3),Y(a/b),Y(a/(pm+1)),Y(k/b),Y((l3+1)/k),u/t,n>1e-9?M(1,X(0,u*u/n)):0,M(g.favorites/X(V,1)*25,6),Y(X(g.avg_session_min,.1)),I(V),+(g.days_since_release<7),Y(e/k),L>1?c/(L-1):0,Y(e/(mx+1))],
s=w.reduce((s,x,j)=>s+x*F[j],-11.5656);
z.push([s,g.id])}}
let r=p/q,K=G.length<100?4:r<1.09?0:r<1.3?3:r<1.55?8:10;
z.sort((a,b)=>b[0]-a[0]);
f.writeFileSync('/output/'+N.replace(/(\.[^.]+)?$/,'.out'),JSON.stringify({ranked:z.slice(0,K).map(a=>a[1])}));
