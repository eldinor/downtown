import{An as e,Cn as t,Dn as n,En as r,Fn as i,Jn as a,Kn as o,Mn as s,Nn as c,Nt as l,On as u,Pn as d,Tn as f,Wn as p,Xn as m,Yn as h,_n as g,ar as _,bn as v,cn as y,dn as b,fn as x,ft as S,gn as C,hn as w,hr as T,in as ee,ir as E,jn as D,kn as O,ln as k,mn as A,mr as j,nn as M,on as te,or as N,pn as P,sn as F,t as ne,un as I,ur as L,ut as re,vn as R,wn as z,xn as B,yn as V}from"./AssetRegistry-DttX2JRc.js";var H=class e{constructor(e=0,t=0){this.x=e,this.y=t,e!==Math.floor(e)&&(e=Math.floor(e),E.Warn(`x is not an integer, floor(x) used`)),t!==Math.floor(t)&&(t=Math.floor(t),E.Warn(`y is not an integer, floor(y) used`))}clone(){return new e(this.x,this.y)}rotate60About(e){let t=this.x;return this.x=e.x+e.y-this.y,this.y=t+this.y-e.x,this}rotateNeg60About(e){let t=this.x;return this.x=t+this.y-e.y,this.y=e.x+e.y-t,this}rotate120(e,t){e!==Math.floor(e)&&(e=Math.floor(e),E.Warn(`m not an integer only floor(m) used`)),t!==Math.floor(t)&&(t=Math.floor(t),E.Warn(`n not an integer only floor(n) used`));let n=this.x;return this.x=e-n-this.y,this.y=t+n,this}rotateNeg120(e,t){e!==Math.floor(e)&&(e=Math.floor(e),E.Warn(`m is not an integer, floor(m) used`)),t!==Math.floor(t)&&(t=Math.floor(t),E.Warn(`n is not an integer,   floor(n) used`));let n=this.x;return this.x=this.y-t,this.y=e+t-n-this.y,this}toCartesianOrigin(e,t){let n=L.Zero();return n.x=e.x+2*this.x*t+this.y*t,n.y=e.y+Math.sqrt(3)*this.y*t,n}static Zero(){return new e(0,0)}},U=class{constructor(){this.cartesian=[],this.vertices=[],this.max=[],this.min=[],this.closestTo=[],this.innerFacets=[],this.isoVecsABOB=[],this.isoVecsOBOA=[],this.isoVecsBAOA=[],this.vertexTypes=[],this.IDATA=new W(`icosahedron`,`Regular`,[[0,T,-1],[-T,1,0],[-1,0,-T],[1,0,-T],[T,1,0],[0,T,1],[-1,0,T],[-T,-1,0],[0,-T,-1],[T,-1,0],[1,0,T],[0,-T,1]],[[0,2,1],[0,3,2],[0,4,3],[0,5,4],[0,1,5],[7,6,1],[8,7,2],[9,8,3],[10,9,4],[6,10,5],[2,7,1],[3,8,2],[4,9,3],[5,10,4],[1,6,5],[11,6,7],[11,7,8],[11,8,9],[11,9,10],[11,10,6]])}setIndices(){let e=12,t={},n=this.m,r=this.n,i=n;r!==0&&(i=j(n,r));let a=n/i,o=r/i,s,c,l,u,d,f=H.Zero(),p=new H(n,r),m=new H(-r,n+r),h=H.Zero(),g=H.Zero(),_=H.Zero(),v=[],y,b,x,S,C=[],w=this.vertByDist,T=(n,r,i,a)=>{y=n+`|`+i,b=r+`|`+a,y in t||b in t?y in t&&!(b in t)?t[b]=t[y]:b in t&&!(y in t)&&(t[y]=t[b]):(t[y]=e,t[b]=e,e++),w[i][0]>2?C[t[y]]=[-w[i][0],w[i][1],t[y]]:C[t[y]]=[v[w[i][0]],w[i][1],t[y]]};this.IDATA.edgematch=[[1,`B`],[2,`B`],[3,`B`],[4,`B`],[0,`B`],[10,`O`,14,`A`],[11,`O`,10,`A`],[12,`O`,11,`A`],[13,`O`,12,`A`],[14,`O`,13,`A`],[0,`O`],[1,`O`],[2,`O`],[3,`O`],[4,`O`],[19,`B`,5,`A`],[15,`B`,6,`A`],[16,`B`,7,`A`],[17,`B`,8,`A`],[18,`B`,9,`A`]];for(let b=0;b<20;b++){if(v=this.IDATA.face[b],l=v[2],u=v[1],d=v[0],x=f.x+`|`+f.y,y=b+`|`+x,y in t||(t[y]=l,C[l]=[v[w[x][0]],w[x][1]]),x=p.x+`|`+p.y,y=b+`|`+x,y in t||(t[y]=u,C[u]=[v[w[x][0]],w[x][1]]),x=m.x+`|`+m.y,y=b+`|`+x,y in t||(t[y]=d,C[d]=[v[w[x][0]],w[x][1]]),s=this.IDATA.edgematch[b][0],c=this.IDATA.edgematch[b][1],c===`B`)for(let e=1;e<i;e++)g.x=n-e*(a+o),g.y=r+e*a,_.x=-e*o,_.y=e*(a+o),x=g.x+`|`+g.y,S=_.x+`|`+_.y,T(b,s,x,S);if(c===`O`)for(let e=1;e<i;e++)_.x=-e*o,_.y=e*(a+o),h.x=e*a,h.y=e*o,x=_.x+`|`+_.y,S=h.x+`|`+h.y,T(b,s,x,S);if(s=this.IDATA.edgematch[b][2],c=this.IDATA.edgematch[b][3],c&&c===`A`)for(let e=1;e<i;e++)h.x=e*a,h.y=e*o,g.x=n-(i-e)*(a+o),g.y=r+(i-e)*a,x=h.x+`|`+h.y,S=g.x+`|`+g.y,T(b,s,x,S);for(let n=0;n<this.vertices.length;n++)x=this.vertices[n].x+`|`+this.vertices[n].y,y=b+`|`+x,y in t||(t[y]=e++,w[x][0]>2?C[t[y]]=[-w[x][0],w[x][1],t[y]]:C[t[y]]=[v[w[x][0]],w[x][1],t[y]])}this.closestTo=C,this.vecToidx=t}calcCoeffs(){let e=this.m,t=this.n,n=Math.sqrt(3)/3,r=e*e+t*t+e*t;this.coau=(e+t)/r,this.cobu=-t/r,this.coav=-n*(e-t)/r,this.cobv=n*(2*e+t)/r}createInnerFacets(){let e=this.m,t=this.n;for(let n=0;n<t+e+1;n++)for(let e=this.min[n];e<this.max[n]+1;e++)e<this.max[n]&&e<this.max[n+1]+1&&this.innerFacets.push([`|`+e+`|`+n,`|`+e+`|`+(n+1),`|`+(e+1)+`|`+n]),n>0&&e<this.max[n-1]&&e+1<this.max[n]+1&&this.innerFacets.push([`|`+e+`|`+n,`|`+(e+1)+`|`+n,`|`+(e+1)+`|`+(n-1)])}edgeVecsABOB(){let e=this.m,t=this.n,n=new H(-t,e+t);for(let r=1;r<e+t;r++){let e=new H(this.min[r],r),t=new H(this.min[r-1],r-1),i=new H(this.min[r+1],r+1),a=e.clone(),o=t.clone(),s=i.clone();a.rotate60About(n),o.rotate60About(n),s.rotate60About(n);let c=new H(this.max[a.y],a.y),l=new H(this.max[a.y-1],a.y-1),u=new H(this.max[a.y-1]-1,a.y-1);(a.x!==c.x||a.y!==c.y)&&(a.x===l.x?a.y===s.y?(this.vertexTypes.push([1,1,0]),this.isoVecsABOB.push([e,t,l]),this.vertexTypes.push([1,0,1]),this.isoVecsABOB.push([e,l,i])):(this.vertexTypes.push([1,1,0]),this.isoVecsABOB.push([e,t,l]),this.vertexTypes.push([1,0,0]),this.isoVecsABOB.push([e,l,c])):(this.vertexTypes.push([1,0,0]),this.isoVecsABOB.push([e,l,u]),this.vertexTypes.push([1,0,0]),this.isoVecsABOB.push([e,u,c])))}}mapABOBtoOBOA(){let e=new H(0,0);for(let t=0;t<this.isoVecsABOB.length;t++){let n=[];for(let r=0;r<3;r++)e.x=this.isoVecsABOB[t][r].x,e.y=this.isoVecsABOB[t][r].y,this.vertexTypes[t][r]===0&&e.rotateNeg120(this.m,this.n),n.push(e.clone());this.isoVecsOBOA.push(n)}}mapABOBtoBAOA(){let e=new H(0,0);for(let t=0;t<this.isoVecsABOB.length;t++){let n=[];for(let r=0;r<3;r++)e.x=this.isoVecsABOB[t][r].x,e.y=this.isoVecsABOB[t][r].y,this.vertexTypes[t][r]===1&&e.rotate120(this.m,this.n),n.push(e.clone());this.isoVecsBAOA.push(n)}}MapToFace(e,t){let n=this.IDATA.face[e],r=n[2],i=n[1],a=n[0],o=L.FromArray(this.IDATA.vertex[r]),s=L.FromArray(this.IDATA.vertex[i]),c=L.FromArray(this.IDATA.vertex[a]),l=s.subtract(o),u=c.subtract(o),d=l.scale(this.coau).add(u.scale(this.cobu)),f=l.scale(this.coav).add(u.scale(this.cobv)),p=[],m,h;for(let n=0;n<this.cartesian.length;n++)h=d.scale(this.cartesian[n].x).add(f.scale(this.cartesian[n].y)).add(o),p[n]=[h.x,h.y,h.z],m=e+`|`+this.vertices[n].x+`|`+this.vertices[n].y,t.vertex[this.vecToidx[m]]=[h.x,h.y,h.z]}build(e,t){let n=[],r=H.Zero(),i=new H(e,t),a=new H(-t,e+t);n.push(r,i,a);for(let r=t;r<e+1;r++)for(let t=0;t<e+1-r;t++)n.push(new H(t,r));if(t>0){let r=j(e,t),i=e/r,a=t/r;for(let o=1;o<r;o++)n.push(new H(o*i,o*a)),n.push(new H(-o*a,o*(i+a))),n.push(new H(e-o*(i+a),t+o*i));let o=e/t;for(let r=1;r<t;r++)for(let i=0;i<r*o;i++)n.push(new H(i,r)),n.push(new H(i,r).rotate120(e,t)),n.push(new H(i,r).rotateNeg120(e,t))}n.sort((e,t)=>e.x-t.x),n.sort((e,t)=>e.y-t.y);let o=Array(e+t+1),s=Array(e+t+1);for(let e=0;e<o.length;e++)o[e]=1/0,s[e]=-1/0;let c,l,u=n.length;for(let e=0;e<u;e++)l=n[e].x,c=n[e].y,o[c]=Math.min(l,o[c]),s[c]=Math.max(l,s[c]);let d=(n,r)=>{let i=n.clone();return r===`A`&&i.rotateNeg120(e,t),r===`B`&&i.rotate120(e,t),i.x<0?i.y:i.x+i.y},f=[],p=[],m=[],h=[],g={},_=[],v=-1,y=-1;for(let e=0;e<u;e++)f[e]=n[e].toCartesianOrigin(new H(0,0),.5),p[e]=d(n[e],`O`),m[e]=d(n[e],`A`),h[e]=d(n[e],`B`),p[e]===m[e]&&m[e]===h[e]?(v=3,y=p[e]):p[e]===m[e]?(v=4,y=p[e]):m[e]===h[e]?(v=5,y=m[e]):h[e]===p[e]&&(v=6,y=p[e]),p[e]<m[e]&&p[e]<h[e]&&(v=2,y=p[e]),m[e]<p[e]&&m[e]<h[e]&&(v=1,y=m[e]),h[e]<m[e]&&h[e]<p[e]&&(v=0,y=h[e]),_.push([v,y,n[e].x,n[e].y]);_.sort((e,t)=>e[2]-t[2]),_.sort((e,t)=>e[3]-t[3]),_.sort((e,t)=>e[1]-t[1]),_.sort((e,t)=>e[0]-t[0]);for(let e=0;e<_.length;e++)g[_[e][2]+`|`+_[e][3]]=[_[e][0],_[e][1],e];return this.m=e,this.n=t,this.vertices=n,this.vertByDist=g,this.cartesian=f,this.min=o,this.max=s,this}},W=class{constructor(e,t,n,r){this.name=e,this.category=t,this.vertex=n,this.face=r}},G=class e extends W{innerToData(e,t){for(let n=0;n<t.innerFacets.length;n++)this.face.push(t.innerFacets[n].map(n=>t.vecToidx[e+n]))}mapABOBtoDATA(e,t){let n=t.IDATA.edgematch[e][0];for(let r=0;r<t.isoVecsABOB.length;r++){let i=[];for(let a=0;a<3;a++)t.vertexTypes[r][a]===0?i.push(e+`|`+t.isoVecsABOB[r][a].x+`|`+t.isoVecsABOB[r][a].y):i.push(n+`|`+t.isoVecsABOB[r][a].x+`|`+t.isoVecsABOB[r][a].y);this.face.push([t.vecToidx[i[0]],t.vecToidx[i[1]],t.vecToidx[i[2]]])}}mapOBOAtoDATA(e,t){let n=t.IDATA.edgematch[e][0];for(let r=0;r<t.isoVecsOBOA.length;r++){let i=[];for(let a=0;a<3;a++)t.vertexTypes[r][a]===1?i.push(e+`|`+t.isoVecsOBOA[r][a].x+`|`+t.isoVecsOBOA[r][a].y):i.push(n+`|`+t.isoVecsOBOA[r][a].x+`|`+t.isoVecsOBOA[r][a].y);this.face.push([t.vecToidx[i[0]],t.vecToidx[i[1]],t.vecToidx[i[2]]])}}mapBAOAtoDATA(e,t){let n=t.IDATA.edgematch[e][2];for(let r=0;r<t.isoVecsBAOA.length;r++){let i=[];for(let a=0;a<3;a++)t.vertexTypes[r][a]===1?i.push(e+`|`+t.isoVecsBAOA[r][a].x+`|`+t.isoVecsBAOA[r][a].y):i.push(n+`|`+t.isoVecsBAOA[r][a].x+`|`+t.isoVecsBAOA[r][a].y);this.face.push([t.vecToidx[i[0]],t.vecToidx[i[1]],t.vecToidx[i[2]]])}}orderData(e){let t=[];for(let e=0;e<13;e++)t[e]=[];let n=e.closestTo;for(let e=0;e<n.length;e++)n[e][0]>-1?n[e][1]>0&&t[n[e][0]].push([e,n[e][1]]):t[12].push([e,n[e][0]]);let r=[];for(let e=0;e<12;e++)r[e]=e;let i=12;for(let e=0;e<12;e++){t[e].sort((e,t)=>e[1]-t[1]);for(let n=0;n<t[e].length;n++)r[t[e][n][0]]=i++}for(let e=0;e<t[12].length;e++)r[t[12][e][0]]=i++;for(let e=0;e<this.vertex.length;e++)this.vertex[e].push(r[e]);this.vertex.sort((e,t)=>e[3]-t[3]);for(let e=0;e<this.vertex.length;e++)this.vertex[e].pop();for(let e=0;e<this.face.length;e++)for(let t=0;t<this.face[e].length;t++)this.face[e][t]=r[this.face[e][t]];this.sharedNodes=t[12].length,this.poleNodes=this.vertex.length-this.sharedNodes}setOrder(e,t){let n=[],r=[],i=t.pop();r.push(i);let a=this.face[i].indexOf(e);a=(a+2)%3;let o=this.face[i][a];n.push(o);let s=0;for(;t.length>0;)i=t[s],this.face[i].indexOf(o)>-1?(a=(this.face[i].indexOf(o)+1)%3,o=this.face[i][a],n.push(o),r.push(i),t.splice(s,1),s=0):s++;return this.adjacentFaces.push(n),r}toGoldbergPolyhedronData(){let e=new W(`GeoDual`,`Goldberg`,[],[]);e.name=`GD dual`;let t=this.vertex.length,n=Array(t);for(let e=0;e<t;e++)n[e]=[];for(let e=0;e<this.face.length;e++)for(let t=0;t<3;t++)n[this.face[e][t]].push(e);let r,i,a,o,s;this.adjacentFaces=[];for(let t=0;t<n.length;t++){e.face[t]=this.setOrder(t,n[t].concat([]));for(let c of n[t]){r=0,i=0,a=0,o=this.face[c];for(let e=0;e<3;e++)s=this.vertex[o[e]],r+=s[0],i+=s[1],a+=s[2];e.vertex[c]=[r/3,i/3,a/3]}}return e}static BuildGeodesicData(t){let n=new e(`Geodesic-m-n`,`Geodesic`,[[0,T,-1],[-T,1,0],[-1,0,-T],[1,0,-T],[T,1,0],[0,T,1],[-1,0,T],[-T,-1,0],[0,-T,-1],[T,-1,0],[1,0,T],[0,-T,1]],[]);t.setIndices(),t.calcCoeffs(),t.createInnerFacets(),t.edgeVecsABOB(),t.mapABOBtoOBOA(),t.mapABOBtoBAOA();for(let e=0;e<t.IDATA.face.length;e++)t.MapToFace(e,n),n.innerToData(e,t),t.IDATA.edgematch[e][1]===`B`&&n.mapABOBtoDATA(e,t),t.IDATA.edgematch[e][1]===`O`&&n.mapOBOAtoDATA(e,t),t.IDATA.edgematch[e][3]===`A`&&n.mapBAOAtoDATA(e,t);return n.orderData(t),n.vertex=n.vertex.map(function(e){let t=e[0],n=e[1],r=e[2],i=Math.sqrt(t*t+n*n+r*r);return e[0]*=1/i,e[1]*=1/i,e[2]*=1/i,e}),n}};function ie(e,t,n=null){let r=t.m||1;r!==Math.floor(r)&&(r=Math.floor(r),E.Warn(`m not an integer only floor(m) used`));let i=t.n||0;if(i!==Math.floor(i)&&(i=Math.floor(i),E.Warn(`n not an integer only floor(n) used`)),i>r){let e=i;i=r,r=e,E.Warn(`n > m therefore m and n swapped`)}let a=new U;a.build(r,i);let o={custom:G.BuildGeodesicData(a),size:t.size,sizeX:t.sizeX,sizeY:t.sizeY,sizeZ:t.sizeZ,faceUV:t.faceUV,faceColors:t.faceColors,flat:t.flat,updatable:t.updatable,sideOrientation:t.sideOrientation,frontUVs:t.frontUVs,backUVs:t.backUVs};return x(e,o,n)}function ae(e,t){let n=e.size,r=e.sizeX||n||1,i=e.sizeY||n||1,s=e.sizeZ||n||1,c=e.sideOrientation===0?0:e.sideOrientation||a.DEFAULTSIDE,l=[],u=[],d=[],f=[],p=1/0,m=-1/0,h=1/0,g=-1/0;for(let e=0;e<t.vertex.length;e++)p=Math.min(p,t.vertex[e][0]*r),m=Math.max(m,t.vertex[e][0]*r),h=Math.min(h,t.vertex[e][1]*i),g=Math.max(g,t.vertex[e][1]*i);let _=0;for(let e=0;e<t.face.length;e++){let n=t.face[e],a=L.FromArray(t.vertex[n[0]]),c=L.FromArray(t.vertex[n[2]]),v=L.FromArray(t.vertex[n[1]]),y=c.subtract(a),b=v.subtract(a),x=L.Cross(b,y).normalize();for(let e=0;e<n.length;e++){d.push(x.x,x.y,x.z);let a=t.vertex[n[e]];l.push(a[0]*r,a[1]*i,a[2]*s);let c=(a[1]*i-h)/(g-h);f.push((a[0]*r-p)/(m-p),o?1-c:c)}for(let e=0;e<n.length-2;e++)u.push(_,_+e+2,_+e+1);_+=n.length}a._ComputeSides(c,l,u,d,f);let v=new a;return v.positions=l,v.indices=u,v.normals=d,v.uvs=f,v}function oe(e,t,n=null){let r=t.size,i=t.sizeX||r||1,a=t.sizeY||r||1,o=t.sizeZ||r||1,s=t.m||1;s!==Math.floor(s)&&(s=Math.floor(s),E.Warn(`m not an integer only floor(m) used`));let c=t.n||0;if(c!==Math.floor(c)&&(c=Math.floor(c),E.Warn(`n not an integer only floor(n) used`)),c>s){let e=c;c=s,s=e,E.Warn(`n > m therefore m and n swapped`)}let l=new U;l.build(s,c);let u=G.BuildGeodesicData(l),d=u.toGoldbergPolyhedronData(),f=new y(e,n);t.sideOrientation=p._GetDefaultSideOrientation(t.sideOrientation),f._originalBuilderSideOrientation=t.sideOrientation,ae(t,d).applyToMesh(f,t.updatable),f.goldbergData.nbSharedFaces=u.sharedNodes,f.goldbergData.nbUnsharedFaces=u.poleNodes,f.goldbergData.adjacentFaces=u.adjacentFaces,f.goldbergData.nbFaces=f.goldbergData.nbSharedFaces+f.goldbergData.nbUnsharedFaces,f.goldbergData.nbFacesAtPole=(f.goldbergData.nbUnsharedFaces-12)/12;for(let e=0;e<u.vertex.length;e++)f.goldbergData.faceCenters.push(L.FromArray(u.vertex[e])),f.goldbergData.faceCenters[e].x*=i,f.goldbergData.faceCenters[e].y*=a,f.goldbergData.faceCenters[e].z*=o,f.goldbergData.faceColors.push(new N(1,1,1,1));for(let e=0;e<d.face.length;e++){let t=d.face[e],n=L.FromArray(d.vertex[t[0]]),r=L.FromArray(d.vertex[t[2]]),i=L.FromArray(d.vertex[t[1]]),a=r.subtract(n),o=i.subtract(n),s=L.Cross(o,a).normalize(),c=L.Cross(o,s).normalize();f.goldbergData.faceXaxis.push(o.normalize()),f.goldbergData.faceYaxis.push(s),f.goldbergData.faceZaxis.push(c)}return f}var K={CreateBox:O,CreateTiledBox:n,CreateSphere:r,CreateDisc:c,CreateIcoSphere:b,CreateRibbon:d,CreateCylinder:f,CreateTorus:z,CreateTorusKnot:t,CreateLineSystem:v,CreateLines:B,CreateDashedLines:V,ExtrudeShape:w,ExtrudeShapeCustom:C,CreateLathe:A,CreateTiledPlane:u,CreatePlane:i,CreateGround:e,CreateTiledGround:s,CreateGroundFromHeightMap:D,CreatePolygon:g,ExtrudePolygon:R,CreateTube:P,CreatePolyhedron:x,CreateGeodesic:ie,CreateGoldberg:oe,CreateDecal:I,CreateCapsule:k,CreateText:F},q=[{id:`metalWall`,label:`Metal wall`,assetNames:[`Metal_FirstFloor_Wall`]},{id:`metalWindow`,label:`Metal window`,assetNames:[`Metal_FirstFloor_Window`]},{id:`shopfront`,label:`Shopfront`,assetNames:[`Metal_FullWindow`]},{id:`doorLeft`,label:`Entrance · left`,assetNames:[`DoorFrame_Metal_Single`,`Door_2`]},{id:`doorRight`,label:`Entrance · right`,assetNames:[`DoorFrame_Metal_Single`,`Door_1`]},{id:`brickWall`,label:`Brick wall`,assetNames:[`Brick_BottomTrim`]},{id:`brickWindow`,label:`Brick window`,assetNames:[`Brick_Window_Square_Single`]},{id:`trimWall`,label:`Trim wall`,assetNames:[`Trim_FirstFloor_Wall`]},{id:`trimWindow`,label:`Trim window`,assetNames:[`Trim_FirstFloor_Window_001`]},{id:`trimDoor`,label:`Trim entrance`,assetNames:[`DoorFrame_Trim`,`Door_3`]}],J=new Map(q.map(e=>[e.id,e])),Y={brick:{wall:{width:2,sources:[{assetName:`Brick_Plain_3`}]},single:{width:2,sources:[{assetName:`Brick_Window_Square_Single`}]},double:{width:4,sources:[{assetName:`Brick_Inset_Window`}]}},metal:{wall:{width:2,sources:[{assetName:`Metal_Plain_3`}]},single:{width:2,sources:[{assetName:`Metal_Window_Half`}]},double:{width:4,sources:[{assetName:`Metal_Window`}]}},trim:{wall:{width:2,sources:[{assetName:`Trim_Plain_3`}]},single:{width:2,sources:[{assetName:`Trim_Window`}]},double:{width:4,sources:[{assetName:`Trim_Window`,offsetX:-1},{assetName:`Trim_Window`,offsetX:1}]}}},X={brick:{bottom:`Brick_HalfColumn_Bottom`,center:`Brick_HalfColumn_Center`,top:`Brick_HalfColumn_Top`},metal:{bottom:`Metal_Column_Small_Bottom`,center:`Metal_Column_Small_Center`,top:`Metal_Column_Small_Top`},trim:{bottom:`Trim_Column_Bottom`,center:`Trim_Column_Center`,top:`Trim_Column_Top`}},se=`./assets/megakit/models`,Z=2,Q=4;function ce(e){e.innerHTML=`
    <main class="builder-shell">
      <aside class="builder-panel">
        <header class="builder-header">
          <h1>Building builder</h1>
          <span>8 × 8 m</span>
        </header>

        <nav class="builder-tabs" aria-label="Building section">
          <button class="builder-tab is-selected" type="button"
            data-builder-tab="ground" aria-selected="true">
            Ground
          </button>
          <button class="builder-tab" type="button"
            data-builder-tab="upper" aria-selected="false">
            Upper floors
          </button>
        </nav>

        <div class="builder-tab-panel" data-builder-panel="ground">
        <section class="builder-section" aria-labelledby="bay-label">
          <span class="section-label" id="bay-label">Ground-floor bay</span>
          <div class="bay-list" role="group" aria-label="Facade bays">
            ${Array.from({length:Q},(e,t)=>`
                <button class="bay-button${t===0?` is-selected`:``}"
                  type="button" data-ground-bay="${t}" aria-pressed="${t===0}">
                  <span class="bay-index">0${t+1}</span>
                </button>
              `).join(``)}
          </div>
        </section>

        <section class="builder-section" aria-labelledby="module-label">
          <span class="section-label" id="module-label">Ground-floor module</span>
          <div class="module-list">
            ${q.map(e=>`
                  <button class="module-button" type="button"
                    data-module="${e.id}">
                    <strong>${e.label}</strong>
                    <span class="module-meta">2.0 × 3.0 m</span>
                  </button>
                `).join(``)}
          </div>
        </section>

        <section class="builder-section" aria-labelledby="preset-label">
          <span class="section-label" id="preset-label">Ground presets</span>
          <div class="preset-list">
            <button class="preset-button" type="button" data-preset="residential">
              Residential
            </button>
            <button class="preset-button" type="button" data-preset="shop">
              Small shop
            </button>
            <button class="preset-button" type="button" data-preset="showroom">
              Showroom
            </button>
            <button class="preset-button" type="button" data-preset="private">
              Private entry
            </button>
            <button class="preset-button" type="button" data-preset="brick">
              Brick facade
            </button>
            <button class="preset-button" type="button" data-preset="trim">
              Trim facade
            </button>
          </div>
        </section>
        </div>

        <div class="builder-tab-panel" data-builder-panel="upper" hidden>
        <section class="builder-section" aria-labelledby="upper-label">
          <span class="section-label" id="upper-label">Facade material</span>
          <div class="family-list" role="group" aria-label="Facade family">
            ${[`brick`,`metal`,`trim`].map((e,t)=>`
                  <button class="family-button${t===0?` is-selected`:``}"
                    type="button" data-family="${e}" aria-pressed="${t===0}">
                    ${e[0].toUpperCase()}${e.slice(1)}
                  </button>
                `).join(``)}
          </div>
          <label class="toggle-control">
            <span>Facade columns</span>
            <input type="checkbox" data-columns-enabled checked />
          </label>
        </section>

        <section class="builder-section" aria-labelledby="upper-bay-label">
          <span class="section-label" id="upper-bay-label">Upper-floor pattern</span>
          <div class="bay-list" role="group" aria-label="Upper-floor bays">
            ${Array.from({length:Q},(e,t)=>`
                <button class="bay-button${t===0?` is-selected`:``}"
                  type="button" data-upper-bay="${t}" aria-pressed="${t===0}">
                  <span class="bay-index">0${t+1}</span>
                </button>
              `).join(``)}
          </div>
          <div class="upper-module-list" style="margin-top:5px">
            <button class="upper-module-button" type="button" data-upper-module="wall">
              Wall
            </button>
            <button class="upper-module-button" type="button" data-upper-module="single">
              Window
            </button>
            <button class="upper-module-button" type="button" data-upper-module="double">
              Double · 4 m
            </button>
          </div>
          <div class="upper-preset-list">
            <button class="preset-button" type="button" data-upper-preset="regular">
              Regular
            </button>
            <button class="preset-button" type="button" data-upper-preset="center-wide">
              Center wide
            </button>
            <button class="preset-button" type="button" data-upper-preset="twin-wide">
              Twin wide
            </button>
            <button class="preset-button" type="button" data-upper-preset="solid-ends">
              Solid ends
            </button>
          </div>
          <div class="family-list" style="margin-top:5px">
            <button class="family-button is-selected" type="button"
              data-stack-mode="repeat" aria-pressed="true">
              Repeat
            </button>
            <button class="family-button" type="button"
              data-stack-mode="mirror" aria-pressed="false">
              Mirror
            </button>
          </div>
        </section>

        <section class="builder-section" aria-labelledby="height-label">
          <span class="section-label" id="height-label">Height</span>
          <div class="floor-control">
            <label for="floor-count">Repeated upper floors</label>
            <output id="floor-count-output">2</output>
            <input id="floor-count" type="range" min="1" max="6" value="2" />
          </div>
        </section>
        </div>

        <footer class="builder-footer">
          <div class="status" data-status>
            <span class="status-dot"></span>
            <span data-status-text>Loading modules</span>
          </div>
          <div class="footer-actions">
            <a class="back-link" href="./">Back</a>
          </div>
        </footer>
      </aside>

      <section class="viewport" aria-label="3D building preview">
        <canvas id="builderCanvas"></canvas>
        <p class="viewport-note">Orbit: drag · Zoom: wheel</p>
      </section>
    </main>
  `}function le(e){let t=new M(`shell-material`,e);t.diffuseColor=new _(.49,.48,.43),t.specularColor=new _(.08,.08,.07);let n=new M(`floor-material`,e);n.diffuseColor=new _(.26,.28,.25),n.specularColor=_.Black();let r={width:.24,height:3,depth:8},i=[];for(let n of[-4.12,4.12]){let a=K.CreateBox(`side-${n}`,r,e);a.position.set(n,1.5,4),a.material=t,i.push(a)}let a=K.CreateBox(`rear-wall`,{width:8.24,height:3,depth:.24},e);a.position.set(0,1.5,8),a.material=t,i.push(a);let o=K.CreateBox(`building-floor`,{width:8.5,height:.16,depth:8.5},e);o.position.set(0,-.08,4),o.material=n;let s=K.CreateBox(`building-top-cap`,{width:8.5,height:.16,depth:8.5},e);s.position.set(0,3.08,4),s.material=n;let c=K.CreateGround(`ground`,{width:32,height:28},e);return c.position.y=-.17,c.material=n,{walls:i,topCap:s}}function $(e,t){e instanceof h&&(e.position.copyFrom(t),e.rotationQuaternion=null,e.rotation.set(0,0,0))}async function ue(){let e=document.querySelector(`#builder-app`);if(!e)throw Error(`Missing builder mount point.`);ce(e);let t=document.querySelector(`#builderCanvas`);if(!t)throw Error(`Missing builder canvas.`);let n=new ee(t,!0,{antialias:!0,powerPreference:`high-performance`,preserveDrawingBuffer:!1,stencil:!1}),r=new m(n);r.clearColor=new N(.12,.14,.12,1),r.ambientColor=new _(.35,.35,.32),r.environmentTexture=re.CreateFromPrefilteredData(`./assets/megakit/textures/environmentSpecular.env`,r);let i=new te(`builder-camera`,-Math.PI/2,1.2,18,new L(0,4.2,2.2),r);i.lowerRadiusLimit=7,i.upperRadiusLimit=40,i.lowerBetaLimit=.55,i.upperBetaLimit=1.48,i.wheelPrecision=45,i.panningSensibility=0,i.attachControl(t,!0);let a=new l(`sky-light`,new L(.2,1,-.3),r);a.intensity=.65,a.groundColor=new _(.25,.27,.24);let o=new S(`key-light`,new L(-.45,-.8,.55),r);o.position.set(8,12,-8),o.intensity=.75;let s=le(r),c=new ne(r),u=Object.values(Y).flatMap(e=>Object.values(e).flatMap(e=>e.sources.map(e=>e.assetName))),d=Object.values(X).flatMap(e=>Object.values(e)),f=[...new Set([...q.flatMap(e=>e.assetNames),...u,...d])],p=await Promise.all(f.map(async e=>[e,await c.load(e,`${se}/${e}.gltf`)])),g=new Map(p),v=[],y=0,b=[`metalWindow`,`doorLeft`,`metalWindow`,`metalWall`],x=e=>{v[e]?.dispose(!1,!1)},C=e=>{x(e);let t=J.get(b[e]);if(!t)return;let n=new h(`bay-${e}-${t.id}`,r);n.position.x=(e-1.5)*Z;for(let[r,i]of t.assetNames.entries()){let a=g.get(i);if(!a)continue;let o=a.instantiateModelsToScene(n=>`bay-${e}-${t.id}-${n}`,!1,{doNotInstantiate:!1});for(let e of o.rootNodes){let i=t.id===`trimDoor`&&r===1;$(e,new L(i?.5:0,0,r===0?0:-.035)),e.parent=n}}v[e]=n},w=()=>{for(let e of document.querySelectorAll(`[data-ground-bay]`)){let t=Number(e.dataset.groundBay),n=t===y;e.classList.toggle(`is-selected`,n),e.setAttribute(`aria-pressed`,String(n)),e.title=J.get(b[t])?.label??`Empty bay`}},T=e=>{b=[...e];for(let e=0;e<Q;e+=1)C(e);w()};for(let e of document.querySelectorAll(`[data-ground-bay]`))e.addEventListener(`click`,()=>{y=Number(e.dataset.groundBay),w()});for(let e of document.querySelectorAll(`[data-module]`))e.addEventListener(`click`,()=>{b[y]=e.dataset.module,C(y),w()});for(let e of document.querySelectorAll(`[data-preset]`))e.addEventListener(`click`,()=>{switch(e.dataset.preset){case`shop`:T([`shopfront`,`shopfront`,`doorRight`,`metalWall`]);break;case`showroom`:T([`shopfront`,`shopfront`,`shopfront`,`doorRight`]);break;case`private`:T([`metalWall`,`metalWindow`,`doorLeft`,`metalWall`]);break;case`brick`:T([`brickWindow`,`doorLeft`,`brickWindow`,`brickWall`]);break;case`trim`:T([`trimWindow`,`trimDoor`,`trimWindow`,`trimWall`]);break;default:T([`metalWindow`,`doorLeft`,`metalWindow`,`metalWall`])}});let E=`brick`,D=[`single`,`single`,`single`,`single`],O=0,k=2,A=`repeat`,j=!0,M=null,P=e=>{D[e]===`covered`&&e>0?(D[e-1]=`wall`,D[e]=`wall`):D[e]===`double`&&(D[e]=`wall`,e+1<Q&&(D[e+1]=`wall`))},F=()=>{let e=3+k*3;for(let t of s.walls)t.scaling.y=e/3,t.position.y=e/2;s.topCap.position.y=e+.08},I=()=>{M?.dispose(!1,!1),M=new h(`upper-floors`,r);for(let e=0;e<k;e+=1){let t=D.flatMap((t,n)=>{if(t===`covered`)return[];let r=A===`mirror`&&e%2==1,i=t===`double`?2-n:3-n;return[{moduleId:t,bayIndex:r?i:n}]});for(let{moduleId:n,bayIndex:i}of t){let t=Y[E][n],a=t.width===4?(i-1)*Z:(i-1.5)*Z,o=new h(`upper-${e}-${i}-${E}-${n}`,r);o.position.set(a,3+e*3,0),o.parent=M;for(let[n,r]of t.sources.entries()){let t=g.get(r.assetName);if(!t)continue;let a=t.instantiateModelsToScene(t=>`upper-${e}-${i}-${n}-${t}`,!1,{doNotInstantiate:!1});for(let e of a.rootNodes)$(e,new L(r.offsetX??0,0,0)),e.parent=o}}}if(j){let e=X[E],t=[{assetName:e.bottom,y:0},...Array.from({length:k},(t,n)=>({assetName:n===k-1?e.top:e.center,y:3+n*3}))];for(let[e,n]of t.entries()){let t=g.get(n.assetName);if(t)for(let r=0;r<=Q;r+=1){let i=t.instantiateModelsToScene(t=>`column-${e}-${r}-${t}`,!1,{doNotInstantiate:!1});for(let e of i.rootNodes)$(e,new L((r-Q/2)*Z,n.y,-.025)),e.parent=M}}}F()},R=()=>{for(let e of document.querySelectorAll(`[data-upper-bay]`)){let t=Number(e.dataset.upperBay),n=t===O;e.classList.toggle(`is-selected`,n),e.setAttribute(`aria-pressed`,String(n));let r=D[t];e.title=r===`covered`?`Part of double window`:r}for(let e of document.querySelectorAll(`[data-family]`)){let t=e.dataset.family===E;e.classList.toggle(`is-selected`,t),e.setAttribute(`aria-pressed`,String(t))}for(let e of document.querySelectorAll(`[data-stack-mode]`)){let t=e.dataset.stackMode===A;e.classList.toggle(`is-selected`,t),e.setAttribute(`aria-pressed`,String(t))}};for(let e of document.querySelectorAll(`[data-upper-bay]`))e.addEventListener(`click`,()=>{O=Number(e.dataset.upperBay),R()});for(let e of document.querySelectorAll(`[data-family]`))e.addEventListener(`click`,()=>{E=e.dataset.family,I(),R()});let z=document.querySelector(`[data-columns-enabled]`);z?.addEventListener(`change`,()=>{j=z.checked,I()});for(let e of document.querySelectorAll(`[data-upper-module]`))e.addEventListener(`click`,()=>{let t=e.dataset.upperModule;if(t===`double`){let e=Math.min(O,2);P(e),P(e+1),D[e]=`double`,D[e+1]=`covered`,O=e}else P(O),D[O]=t;I(),R()});for(let e of document.querySelectorAll(`[data-upper-preset]`))e.addEventListener(`click`,()=>{switch(e.dataset.upperPreset){case`center-wide`:D=[`single`,`double`,`covered`,`single`];break;case`twin-wide`:D=[`double`,`covered`,`double`,`covered`];break;case`solid-ends`:D=[`wall`,`single`,`single`,`wall`];break;default:D=[`single`,`single`,`single`,`single`]}O=0,I(),R()});for(let e of document.querySelectorAll(`[data-stack-mode]`))e.addEventListener(`click`,()=>{A=e.dataset.stackMode,I(),R()});let B=document.querySelector(`#floor-count`),V=document.querySelector(`#floor-count-output`);B?.addEventListener(`input`,()=>{k=Number(B.value),V&&(V.value=String(k)),I()}),T(b),I(),R();let H=document.querySelector(`[data-status]`),U=document.querySelector(`[data-status-text]`);H?.classList.add(`is-ready`),U&&(U.textContent=`${f.length} sources ready`);for(let e of document.querySelectorAll(`[data-builder-tab]`))e.addEventListener(`click`,()=>{let t=e.dataset.builderTab;for(let e of document.querySelectorAll(`[data-builder-tab]`)){let n=e.dataset.builderTab===t;e.classList.toggle(`is-selected`,n),e.setAttribute(`aria-selected`,String(n))}for(let e of document.querySelectorAll(`[data-builder-panel]`))e.hidden=e.dataset.builderPanel!==t});n.runRenderLoop(()=>r.render());let W=()=>n.resize();window.addEventListener(`resize`,W),window.addEventListener(`beforeunload`,()=>{window.removeEventListener(`resize`,W),c.dispose(),r.dispose(),n.dispose()})}ue().catch(e=>{console.error(e);let t=document.querySelector(`#builder-app`);t&&(t.innerHTML=`
      <main style="padding:32px;font-family:system-ui">
        <p>Building builder failed to start.</p>
        <strong>${e instanceof Error?e.message:`Unknown error`}</strong>
      </main>
    `)});
//# sourceMappingURL=builder-Bf9HEzac.js.map