((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,B,E,F,C={
bas(){return new C.vD(null)},
vD:function vD(d){this.a=d},
ajr:function ajr(){},
ajs:function ajs(){},
ajt:function ajt(){},
Ep:function Ep(d){this.a=d},
aOD:function aOD(){},
aOE:function aOE(){},
PK:function PK(d,e){this.e=d
this.a=e},
aOF:function aOF(d,e){this.a=d
this.b=e},
EQ:function EQ(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
Eo:function Eo(d){this.a=d},
aOA:function aOA(){},
aOB:function aOB(){},
aOC:function aOC(){},
Ek:function Ek(d){this.a=d}},D
A=c[0]
B=c[2]
E=c[8]
F=c[14]
C=a.updateHolder(c[4],C)
D=c[15]
C.vD.prototype={
F(d){var x="Deliveries"
return new E.v9(A.G(d,x),A.G(d,"Courier"),A.a([new E.hB(B.dO,A.G(d,x),new C.ajr()),new E.hB(D.up,A.G(d,"Delivered"),new C.ajs()),new E.hB(F.nZ,A.G(d,"Account"),new C.ajt())],y.b),null)}}
C.Ep.prototype={
cs(d,e){var x,w,v=null,u=e.bv($.c6(),y.k).c,t=A.T(u).h("a7<1>"),s=t.h("z.E"),r=A.W(new A.a7(u,new C.aOD(),t),s),q=A.W(new A.a7(u,new C.aOE(),t),s)
if(r.length===0&&q.length===0)return new A.k1(B.dO,A.G(d,"Nothing to deliver right now."),A.G(d,"New orders show up here as soon as a kitchen starts cooking them."),v)
u=y.e
t=A.a([],u)
if(q.length!==0){s=A.a([new A.ha(A.G(d,"On the way")+" ("+q.length+")",v,v)],u)
for(x=q.length,w=0;w<q.length;q.length===x||(0,A.q)(q),++w)s.push(new C.PK(q[w],v))
B.b.J(t,s)}if(r.length!==0){u=A.a([new A.ha(A.G(d,"Ready for pickup")+" ("+r.length+")",v,v)],u)
for(s=r.length,w=0;w<r.length;r.length===s||(0,A.q)(r),++w)u.push(new C.PK(r[w],v))
B.b.J(t,u)}return A.aQ(t,B.ax,v,B.l,B.n)}}
C.PK.prototype={
cs(d,e){var x,w,v,u,t=null,s=this.e,r=e.bv($.c6(),y.k).iA(s.b),q=s.r,p=q===B.eF,o=y.e
q=A.aX(A.a([A.K(s.a,t,t,t,t,t,A.cd(d).aN(15),t,t,t),new A.o4(1,t),new A.y6(q,t)],o),B.u,t,B.l,B.n,0,t)
x=A.G(d,"Pick up from")
if(r==null)w="\u2014"
else{w=A.G(d,r.b)
v=A.eX(d).gde()==="ar"?"\u060c":","
v=w+v+" "+A.G(d,r.x)
w=v}w=A.a([q,new A.P(t,10,t,t),new C.EQ(B.dP,x,w,t),new C.EQ(B.nY,A.G(d,"Deliver to"),s.d,t)],o)
q=s.y
if(q.length!==0)w.push(new C.EQ(B.k3,A.G(d,"Note"),q,t))
w.push(new A.P(t,6,t,t))
q=A.be(B.o_,(A.f(d).ax.a===B.h?B.i:B.j).x,t,t,18)
x=A.G(d,"Collect")
v=A.dO(s.gpe()+s.f)
s=A.J2(d,s.gRW(),"items")
u=A.ak(t,t,(A.f(d).ax.a===B.h?B.i:B.j).x,t,t,t,t,t,"Rubik",t,t,t,t,t,B.p,t,1.4,!0,t,t,t,t,t,t,t,t)
w.push(A.aX(A.a([q,new A.P(6,t,t,t),A.c8(A.K(x+" "+v+" \xb7 "+s,t,t,t,t,t,u.bF((A.f(d).ax.a===B.h?B.i:B.j).w),t,t,t),1)],o),B.u,t,B.l,B.n,0,t))
w.push(new A.P(t,12,t,t))
if(p)s=(A.f(d).ax.a===B.h?B.i:B.j).y
else s=B.c3
if(p)q=(A.f(d).ax.a===B.h?B.i:B.j).z
else q=B.o
q=A.iB(s,q,new A.D(1/0,50),t,t,t,t)
s=A.be(p?B.ug:D.Ot,t,t,t,t)
w.push(new A.P(1/0,t,A.IK(s,A.K(p?A.G(d,"Picked up"):A.G(d,"Mark delivered"),t,t,t,t,t,t,t,t,t),new C.aOF(this,e),q),t))
return new A.aJ(new A.a2(0,0,0,12),new A.et(A.aQ(w,B.O,t,B.l,B.n),B.d_,t,t),t)}}
C.EQ.prototype={
F(d){var x,w,v,u=null,t=A.f(d).ax.a===B.h?B.i:B.j
t=A.be(this.c,t.ay,u,u,20)
x=A.K(this.d,u,u,u,u,u,A.ak(u,u,(A.f(d).ax.a===B.h?B.i:B.j).x,u,u,u,u,u,"Rubik",u,u,u,u,u,B.p,u,1.4,!0,u,u,u,u,u,u,u,u).aN(12),u,u,u)
w=A.ak(u,u,(A.f(d).ax.a===B.h?B.i:B.j).x,u,u,u,u,u,"Rubik",u,u,u,u,u,B.p,u,1.4,!0,u,u,u,u,u,u,u,u)
v=y.e
return new A.aJ(new A.a2(0,0,0,8),A.aX(A.a([t,new A.P(10,u,u,u),A.c8(A.aQ(A.a([x,A.K(this.e,u,u,u,u,u,w.aGm((A.f(d).ax.a===B.h?B.i:B.j).w,B.bJ),u,u,u)],v),B.O,u,B.l,B.n),1)],v),B.O,u,B.l,B.n,0,u),u)}}
C.Eo.prototype={
cs(d,e){var x,w,v,u,t,s,r,q,p=null,o=e.bv($.c6(),y.k).c,n=A.T(o).h("a7<1>"),m=A.W(new A.a7(o,new C.aOA(),n),n.h("z.E"))
B.b.dC(m,new C.aOB())
if(m.length===0)return new A.k1(B.hC,A.G(d,"No deliveries yet."),p,p)
x=B.b.hx(m,0,new C.aOC())
o=y.e
n=A.a([new A.et(new E.kq(A.G(d,"Cash collected"),A.dO(x),p),B.S,p,p),new A.P(p,12,p,p)],o)
for(w=m.length,v=0;v<m.length;m.length===w||(0,A.q)(m),++v){u=m[v]
t=A.be(D.up,(A.f(d).ax.a===B.h?B.i:B.j).ay,p,p,p)
s=A.f(d).ax.a===B.h?B.i:B.j
r=A.f(d).ax.a===B.h?B.i:B.j
r=A.K(u.a+" \xb7 "+u.d,p,p,p,p,p,new A.C(!0,s.x,p,"Rubik",p,p,p,B.p,p,p,p,p,1.4,p,p,p,p,p,p,p,p,p,p,p,p,p).bF(r.w),p,p,p)
s=A.dO(u.gpe()+u.f)
q=A.f(d).ax.a===B.h?B.i:B.j
n.push(new A.aJ(new A.a2(0,0,0,10),new A.et(A.aX(A.a([t,new A.P(10,p,p,p),new A.fH(1,B.bo,r,p),A.K(s,p,p,p,p,p,new A.C(!0,q.w,p,"Rubik",p,p,p,B.bJ,p,-0.2,p,p,1.2,p,p,p,p,p,p,p,p,p,p,p,p,p).aN(14),p,p,p)],o),B.u,p,B.l,B.n,0,p),new A.a2(14,14,14,14),p,p),p))}return A.aQ(n,B.ax,p,B.l,B.n)}}
C.Ek.prototype={
F(d){var x=null
return A.aQ(A.a([A.K(A.G(d,"View the app as"),x,x,x,x,x,A.cd(d).aN(18),x,x,x),new A.P(x,12,x,x),new A.et(D.a2R,new A.a2(12,6,12,6),x,x),new A.P(x,14,x,x),new A.et(B.m9,new A.a2(16,6,16,6),x,x)],y.e),B.O,x,B.l,B.n)}}
var z=a.updateTypes(["Ep()","Eo()","Ek()"])
C.ajr.prototype={
$0(){return D.ad9},
$S:z+0}
C.ajs.prototype={
$0(){return D.ad8},
$S:z+1}
C.ajt.prototype={
$0(){return D.ad4},
$S:z+2}
C.aOD.prototype={
$1(d){return d.r===B.eF},
$S:26}
C.aOE.prototype={
$1(d){return d.r===B.eG},
$S:26}
C.aOF.prototype={
$0(){return this.b.bk($.c6().gcn(),y.j).a5l(this.a.e.a)},
$S:0}
C.aOA.prototype={
$1(d){return d.r===B.bA},
$S:26}
C.aOB.prototype={
$2(d,e){return e.w.aW(0,d.w)},
$S:102}
C.aOC.prototype={
$2(d,e){return d+(e.gpe()+e.f)},
$S:154};(function inheritance(){var x=a.inheritMany
x(A.a5,[C.vD,C.EQ,C.Ek])
x(A.n3,[C.ajr,C.ajs,C.ajt,C.aOF])
x(A.n8,[C.Ep,C.PK,C.Eo])
x(A.j6,[C.aOD,C.aOE,C.aOA])
x(A.ra,[C.aOB,C.aOC])})()
A.zk(b.typeUniverse,JSON.parse('{"Ep":{"U":[],"c":[]},"Eo":{"U":[],"c":[]},"Ek":{"a5":[],"c":[]},"vD":{"a5":[],"c":[]},"PK":{"U":[],"c":[]},"EQ":{"a5":[],"c":[]}}'))
var y={k:A.a4("fI"),j:A.a4("lX"),b:A.a4("r<hB>"),e:A.a4("r<c>")};(function constants(){D.Ot=new A.aY(63030,"MaterialIcons",!1)
D.up=new A.aY(983578,"MaterialIcons",!1)
D.a2R=new A.CO(B.iQ,null)
D.ad4=new C.Ek(null)
D.ad8=new C.Eo(null)
D.ad9=new C.Ep(null)})()};
(a=>{a["YoHl1d90GQqEssg3JRxxMvw7LX0="]=a.current})($__dart_deferred_initializers__);