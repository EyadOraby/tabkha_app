((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,B,E,F,C={
baz(){return new C.vN(null)},
vN:function vN(d){this.a=d},
ajs:function ajs(){},
ajt:function ajt(){},
aju:function aju(){},
Eu:function Eu(d){this.a=d},
aOD:function aOD(){},
aOE:function aOE(){},
PO:function PO(d,e){this.e=d
this.a=e},
aOF:function aOF(d,e){this.a=d
this.b=e},
EV:function EV(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
Et:function Et(d){this.a=d},
aOA:function aOA(){},
aOB:function aOB(){},
aOC:function aOC(){},
Ep:function Ep(d){this.a=d}},D
A=c[0]
B=c[2]
E=c[8]
F=c[14]
C=a.updateHolder(c[4],C)
D=c[15]
C.vN.prototype={
F(d){var x="Deliveries"
return new E.vj(A.G(d,x),A.G(d,"Courier"),A.a([new E.hB(B.dO,A.G(d,x),new C.ajs()),new E.hB(D.us,A.G(d,"Delivered"),new C.ajt()),new E.hB(F.nZ,A.G(d,"Account"),new C.aju())],y.b),null)}}
C.Eu.prototype={
ct(d,e){var x,w,v=null,u=e.bv($.c6(),y.k).c,t=A.T(u).h("a7<1>"),s=t.h("A.E"),r=A.W(new A.a7(u,new C.aOD(),t),s),q=A.W(new A.a7(u,new C.aOE(),t),s)
if(r.length===0&&q.length===0)return new A.k5(B.dO,A.G(d,"Nothing to deliver right now."),A.G(d,"New orders show up here as soon as a kitchen starts cooking them."),v)
u=y.e
t=A.a([],u)
if(q.length!==0){s=A.a([new A.ha(A.G(d,"On the way")+" ("+q.length+")",v,v)],u)
for(x=q.length,w=0;w<q.length;q.length===x||(0,A.q)(q),++w)s.push(new C.PO(q[w],v))
B.b.J(t,s)}if(r.length!==0){u=A.a([new A.ha(A.G(d,"Ready for pickup")+" ("+r.length+")",v,v)],u)
for(s=r.length,w=0;w<r.length;r.length===s||(0,A.q)(r),++w)u.push(new C.PO(r[w],v))
B.b.J(t,u)}return A.aQ(t,B.ax,v,B.l,B.o)}}
C.PO.prototype={
ct(d,e){var x,w,v,u,t=null,s=this.e,r=e.bv($.c6(),y.k).iA(s.b),q=s.r,p=q===B.eG,o=y.e
q=A.aY(A.a([A.K(s.a,t,t,t,t,t,A.cd(d).aJ(15),t,t,t),new A.o5(1,t),new A.yd(q,t)],o),B.u,t,B.l,B.o,0,t)
x=A.G(d,"Pick up from")
if(r==null)w="\u2014"
else{w=A.G(d,r.b)
v=A.eX(d).gde()==="ar"?"\u060c":","
v=w+v+" "+A.G(d,r.x)
w=v}w=A.a([q,new A.O(t,10,t,t),new C.EV(B.dP,x,w,t),new C.EV(B.nY,A.G(d,"Deliver to"),s.d,t)],o)
q=s.y
if(q.length!==0)w.push(new C.EV(B.k5,A.G(d,"Note"),q,t))
w.push(new A.O(t,6,t,t))
q=A.bd(B.o_,(A.f(d).ax.a===B.h?B.i:B.j).x,t,t,18)
x=A.G(d,"Collect")
v=A.dO(s.gpf()+s.f)
s=A.J7(d,s.gS_(),"items")
u=A.ak(t,t,(A.f(d).ax.a===B.h?B.i:B.j).x,t,t,t,t,t,"Rubik",t,t,t,t,t,B.n,t,1.4,!0,t,t,t,t,t,t,t,t)
w.push(A.aY(A.a([q,new A.O(6,t,t,t),A.c8(A.K(x+" "+v+" \xb7 "+s,t,t,t,t,t,u.bF((A.f(d).ax.a===B.h?B.i:B.j).w),t,t,t),1)],o),B.u,t,B.l,B.o,0,t))
w.push(new A.O(t,12,t,t))
if(p)s=(A.f(d).ax.a===B.h?B.i:B.j).y
else s=B.c3
if(p)q=(A.f(d).ax.a===B.h?B.i:B.j).z
else q=B.p
q=A.iF(s,q,new A.D(1/0,50),t,t,t,t)
s=A.bd(p?B.ui:D.Ou,t,t,t,t)
w.push(new A.O(1/0,t,A.IP(s,A.K(p?A.G(d,"Picked up"):A.G(d,"Mark delivered"),t,t,t,t,t,t,t,t,t),new C.aOF(this,e),q),t))
return new A.aJ(new A.a1(0,0,0,12),new A.ei(A.aQ(w,B.O,t,B.l,B.o),B.d_,t,t),t)}}
C.EV.prototype={
F(d){var x,w,v,u=null,t=A.f(d).ax.a===B.h?B.i:B.j
t=A.bd(this.c,t.ay,u,u,20)
x=A.K(this.d,u,u,u,u,u,A.ak(u,u,(A.f(d).ax.a===B.h?B.i:B.j).x,u,u,u,u,u,"Rubik",u,u,u,u,u,B.n,u,1.4,!0,u,u,u,u,u,u,u,u).aJ(12),u,u,u)
w=A.ak(u,u,(A.f(d).ax.a===B.h?B.i:B.j).x,u,u,u,u,u,"Rubik",u,u,u,u,u,B.n,u,1.4,!0,u,u,u,u,u,u,u,u)
v=y.e
return new A.aJ(new A.a1(0,0,0,8),A.aY(A.a([t,new A.O(10,u,u,u),A.c8(A.aQ(A.a([x,A.K(this.e,u,u,u,u,u,w.aGy((A.f(d).ax.a===B.h?B.i:B.j).w,B.bJ),u,u,u)],v),B.O,u,B.l,B.o),1)],v),B.O,u,B.l,B.o,0,u),u)}}
C.Et.prototype={
ct(d,e){var x,w,v,u,t,s,r,q,p=null,o=e.bv($.c6(),y.k).c,n=A.T(o).h("a7<1>"),m=A.W(new A.a7(o,new C.aOA(),n),n.h("A.E"))
B.b.dC(m,new C.aOB())
if(m.length===0)return new A.k5(B.hD,A.G(d,"No deliveries yet."),p,p)
x=B.b.hw(m,0,new C.aOC())
o=y.e
n=A.a([new A.ei(new E.kt(A.G(d,"Cash collected"),A.dO(x),p),B.S,p,p),new A.O(p,12,p,p)],o)
for(w=m.length,v=0;v<m.length;m.length===w||(0,A.q)(m),++v){u=m[v]
t=A.bd(D.us,(A.f(d).ax.a===B.h?B.i:B.j).ay,p,p,p)
s=A.f(d).ax.a===B.h?B.i:B.j
r=A.f(d).ax.a===B.h?B.i:B.j
r=A.K(u.a+" \xb7 "+u.d,p,p,p,p,p,new A.C(!0,s.x,p,"Rubik",p,p,p,B.n,p,p,p,p,1.4,p,p,p,p,p,p,p,p,p,p,p,p,p).bF(r.w),p,p,p)
s=A.dO(u.gpf()+u.f)
q=A.f(d).ax.a===B.h?B.i:B.j
n.push(new A.aJ(new A.a1(0,0,0,10),new A.ei(A.aY(A.a([t,new A.O(10,p,p,p),new A.fI(1,B.bo,r,p),A.K(s,p,p,p,p,p,new A.C(!0,q.w,p,"Rubik",p,p,p,B.bJ,p,-0.2,p,p,1.2,p,p,p,p,p,p,p,p,p,p,p,p,p).aJ(14),p,p,p)],o),B.u,p,B.l,B.o,0,p),new A.a1(14,14,14,14),p,p),p))}return A.aQ(n,B.ax,p,B.l,B.o)}}
C.Ep.prototype={
F(d){var x=null
return A.aQ(A.a([A.K(A.G(d,"View the app as"),x,x,x,x,x,A.cd(d).aJ(18),x,x,x),new A.O(x,12,x,x),new A.ei(D.a2U,new A.a1(12,6,12,6),x,x),new A.O(x,14,x,x),new A.ei(B.m9,new A.a1(16,6,16,6),x,x)],y.e),B.O,x,B.l,B.o)}}
var z=a.updateTypes(["Eu()","Et()","Ep()"])
C.ajs.prototype={
$0(){return D.adc},
$S:z+0}
C.ajt.prototype={
$0(){return D.adb},
$S:z+1}
C.aju.prototype={
$0(){return D.ad7},
$S:z+2}
C.aOD.prototype={
$1(d){return d.r===B.eG},
$S:27}
C.aOE.prototype={
$1(d){return d.r===B.eH},
$S:27}
C.aOF.prototype={
$0(){return this.b.bk($.c6().gcn(),y.j).a5q(this.a.e.a)},
$S:0}
C.aOA.prototype={
$1(d){return d.r===B.bA},
$S:27}
C.aOB.prototype={
$2(d,e){return e.w.aW(0,d.w)},
$S:114}
C.aOC.prototype={
$2(d,e){return d+(e.gpf()+e.f)},
$S:147};(function inheritance(){var x=a.inheritMany
x(A.a5,[C.vN,C.EV,C.Ep])
x(A.n5,[C.ajs,C.ajt,C.aju,C.aOF])
x(A.na,[C.Eu,C.PO,C.Et])
x(A.j8,[C.aOD,C.aOE,C.aOA])
x(A.rh,[C.aOB,C.aOC])})()
A.zr(b.typeUniverse,JSON.parse('{"Eu":{"U":[],"c":[]},"Et":{"U":[],"c":[]},"Ep":{"a5":[],"c":[]},"vN":{"a5":[],"c":[]},"PO":{"U":[],"c":[]},"EV":{"a5":[],"c":[]}}'))
var y={k:A.a4("fJ"),j:A.a4("lZ"),b:A.a4("r<hB>"),e:A.a4("r<c>")};(function constants(){D.Ou=new A.aW(63030,"MaterialIcons",!1)
D.us=new A.aW(983578,"MaterialIcons",!1)
D.a2U=new A.CU(B.h6,null)
D.ad7=new C.Ep(null)
D.adb=new C.Et(null)
D.adc=new C.Eu(null)})()};
(a=>{a["tu4csSmty7ydwzKZtqFJwSTwB7w="]=a.current})($__dart_deferred_initializers__);