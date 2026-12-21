import{readdirSync as R,readFileSync as F,writeFileSync as W,mkdirSync as M}from"node:fs";
let f=R("/input")[0],k=r=>r.split("\t")[1]||"",d=c=>c>="/"&&c<":",a=F("/input/"+f,"utf8").split("\n");a.pop();
a.sort((x,y)=>{x=k(x);y=k(y);let i=0,j=0;
while(i<x.length&&j<y.length){let p=x[i],q=y[j];
if(d(p)&&d(q)){let u="",v="";while(d(x[i]))u+=x[i++];while(d(y[j]))v+=y[j++];
while(u[0]=="0")u=u.slice(1);while(v[0]=="0")v=v.slice(1);
if(u.length-v.length)return u.length-v.length;if(u!=v)return u<v?-1:1}
else if(p!=q)return p<q?-1:1;else i++,j++}
return x.length-i-(y.length-j)});
M("/output",{recursive:true});W("/output/"+f.slice(0,-3)+".out",a.join("\n")+"\n");
