(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const u of l)if(u.type==="childList")for(const h of u.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&s(h)}).observe(document,{childList:!0,subtree:!0});function i(l){const u={};return l.integrity&&(u.integrity=l.integrity),l.referrerPolicy&&(u.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?u.credentials="include":l.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function s(l){if(l.ep)return;l.ep=!0;const u=i(l);fetch(l.href,u)}})();var dd={exports:{}},ul={};var Mv;function cE(){if(Mv)return ul;Mv=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(s,l,u){var h=null;if(u!==void 0&&(h=""+u),l.key!==void 0&&(h=""+l.key),"key"in l){u={};for(var d in l)d!=="key"&&(u[d]=l[d])}else u=l;return l=u.ref,{$$typeof:o,type:s,key:h,ref:l!==void 0?l:null,props:u}}return ul.Fragment=e,ul.jsx=i,ul.jsxs=i,ul}var Ev;function uE(){return Ev||(Ev=1,dd.exports=cE()),dd.exports}var _t=uE(),pd={exports:{}},ce={};var Tv;function fE(){if(Tv)return ce;Tv=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),u=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),g=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),_=Symbol.for("react.lazy"),p=Symbol.for("react.activity"),y=Symbol.for("react.view_transition"),S=Symbol.iterator;function E(F){return F===null||typeof F!="object"?null:(F=S&&F[S]||F["@@iterator"],typeof F=="function"?F:null)}var A={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,x={};function z(F,ht,et){this.props=F,this.context=ht,this.refs=x,this.updater=et||A}z.prototype.isReactComponent={},z.prototype.setState=function(F,ht){if(typeof F!="object"&&typeof F!="function"&&F!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,F,ht,"setState")},z.prototype.forceUpdate=function(F){this.updater.enqueueForceUpdate(this,F,"forceUpdate")};function L(){}L.prototype=z.prototype;function D(F,ht,et){this.props=F,this.context=ht,this.refs=x,this.updater=et||A}var H=D.prototype=new L;H.constructor=D,M(H,z.prototype),H.isPureReactComponent=!0;var I=Array.isArray;function P(){}var X={H:null,A:null,T:null,S:null},w=Object.prototype.hasOwnProperty;function C(F,ht,et){var lt=et.ref;return{$$typeof:o,type:F,key:ht,ref:lt!==void 0?lt:null,props:et}}function N(F,ht){return C(F.type,ht,F.props)}function Y(F){return typeof F=="object"&&F!==null&&F.$$typeof===o}function it(F){var ht={"=":"=0",":":"=2"};return"$"+F.replace(/[=:]/g,function(et){return ht[et]})}var st=/\/+/g;function rt(F,ht){return typeof F=="object"&&F!==null&&F.key!=null?it(""+F.key):ht.toString(36)}function G(F){switch(F.status){case"fulfilled":return F.value;case"rejected":throw F.reason;default:switch(typeof F.status=="string"?F.then(P,P):(F.status="pending",F.then(function(ht){F.status==="pending"&&(F.status="fulfilled",F.value=ht)},function(ht){F.status==="pending"&&(F.status="rejected",F.reason=ht)})),F.status){case"fulfilled":return F.value;case"rejected":throw F.reason}}throw F}function $(F,ht,et,lt,Z){var xt=typeof F;(xt==="undefined"||xt==="boolean")&&(F=null);var At=!1;if(F===null)At=!0;else switch(xt){case"bigint":case"string":case"number":At=!0;break;case"object":switch(F.$$typeof){case o:case e:At=!0;break;case _:return At=F._init,$(At(F._payload),ht,et,lt,Z)}}if(At)return Z=Z(F),At=lt===""?"."+rt(F,0):lt,I(Z)?(et="",At!=null&&(et=At.replace(st,"$&/")+"/"),$(Z,ht,et,"",function(B){return B})):Z!=null&&(Y(Z)&&(Z=N(Z,et+(Z.key==null||F&&F.key===Z.key?"":(""+Z.key).replace(st,"$&/")+"/")+At)),ht.push(Z)),1;At=0;var Tt=lt===""?".":lt+":";if(I(F))for(var qt=0;qt<F.length;qt++)lt=F[qt],xt=Tt+rt(lt,qt),At+=$(lt,ht,et,xt,Z);else if(qt=E(F),typeof qt=="function")for(F=qt.call(F),qt=0;!(lt=F.next()).done;)lt=lt.value,xt=Tt+rt(lt,qt++),At+=$(lt,ht,et,xt,Z);else if(xt==="object"){if(typeof F.then=="function")return $(G(F),ht,et,lt,Z);throw ht=String(F),Error("Objects are not valid as a React child (found: "+(ht==="[object Object]"?"object with keys {"+Object.keys(F).join(", ")+"}":ht)+"). If you meant to render a collection of children, use an array instead.")}return At}function W(F,ht,et){if(F==null)return F;var lt=[],Z=0;return $(F,lt,"","",function(xt){return ht.call(et,xt,Z++)}),lt}function vt(F){if(F._status===-1){var ht=F._result,et=ht();et.then(function(lt){(F._status===0||F._status===-1)&&(F._status=1,F._result=lt,et.status===void 0&&(et.status="fulfilled",et.value=lt))},function(lt){(F._status===0||F._status===-1)&&(F._status=2,F._result=lt,et.status===void 0&&(et.status="rejected",et.reason=lt))}),F._status===-1&&(F._status=0,F._result=et)}if(F._status===1)return F._result.default;throw F._result}var Mt=typeof reportError=="function"?reportError:function(F){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var ht=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof F=="object"&&F!==null&&typeof F.message=="string"?String(F.message):String(F),error:F});if(!window.dispatchEvent(ht))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",F);return}console.error(F)};function Ht(F){var ht=X.T,et={};et.types=ht!==null?ht.types:null,X.T=et;try{var lt=F(),Z=X.S;Z!==null&&Z(et,lt),typeof lt=="object"&&lt!==null&&typeof lt.then=="function"&&lt.then(P,Mt)}catch(xt){Mt(xt)}finally{ht!==null&&et.types!==null&&(ht.types=et.types),X.T=ht}}function ae(F){var ht=X.T;if(ht!==null){var et=ht.types;et===null?ht.types=[F]:et.indexOf(F)===-1&&et.push(F)}else Ht(ae.bind(null,F))}var fe={map:W,forEach:function(F,ht,et){W(F,function(){ht.apply(this,arguments)},et)},count:function(F){var ht=0;return W(F,function(){ht++}),ht},toArray:function(F){return W(F,function(ht){return ht})||[]},only:function(F){if(!Y(F))throw Error("React.Children.only expected to receive a single React element child.");return F}};return ce.Activity=p,ce.Children=fe,ce.Component=z,ce.Fragment=i,ce.Profiler=l,ce.PureComponent=D,ce.StrictMode=s,ce.Suspense=g,ce.ViewTransition=y,ce.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=X,ce.__COMPILER_RUNTIME={__proto__:null,c:function(F){return X.H.useMemoCache(F)}},ce.addTransitionType=ae,ce.cache=function(F){return function(){return F.apply(null,arguments)}},ce.cacheSignal=function(){return null},ce.cloneElement=function(F,ht,et){if(F==null)throw Error("The argument must be a React element, but you passed "+F+".");var lt=M({},F.props),Z=F.key;if(ht!=null)for(xt in ht.key!==void 0&&(Z=""+ht.key),ht)!w.call(ht,xt)||xt==="key"||xt==="__self"||xt==="__source"||xt==="ref"&&ht.ref===void 0||(lt[xt]=ht[xt]);var xt=arguments.length-2;if(xt===1)lt.children=et;else if(1<xt){for(var At=Array(xt),Tt=0;Tt<xt;Tt++)At[Tt]=arguments[Tt+2];lt.children=At}return C(F.type,Z,lt)},ce.createContext=function(F){return F={$$typeof:h,_currentValue:F,_currentValue2:F,_threadCount:0,Provider:null,Consumer:null},F.Provider=F,F.Consumer={$$typeof:u,_context:F},F},ce.createElement=function(F,ht,et){var lt,Z={},xt=null;if(ht!=null)for(lt in ht.key!==void 0&&(xt=""+ht.key),ht)w.call(ht,lt)&&lt!=="key"&&lt!=="__self"&&lt!=="__source"&&(Z[lt]=ht[lt]);var At=arguments.length-2;if(At===1)Z.children=et;else if(1<At){for(var Tt=Array(At),qt=0;qt<At;qt++)Tt[qt]=arguments[qt+2];Z.children=Tt}if(F&&F.defaultProps)for(lt in At=F.defaultProps,At)Z[lt]===void 0&&(Z[lt]=At[lt]);return C(F,xt,Z)},ce.createRef=function(){return{current:null}},ce.forwardRef=function(F){return{$$typeof:d,render:F}},ce.isValidElement=Y,ce.lazy=function(F){return{$$typeof:_,_payload:{_status:-1,_result:F},_init:vt}},ce.memo=function(F,ht){return{$$typeof:m,type:F,compare:ht===void 0?null:ht}},ce.startTransition=Ht,ce.unstable_useCacheRefresh=function(){return X.H.useCacheRefresh()},ce.use=function(F){return X.H.use(F)},ce.useActionState=function(F,ht,et){return X.H.useActionState(F,ht,et)},ce.useCallback=function(F,ht){return X.H.useCallback(F,ht)},ce.useContext=function(F){return X.H.useContext(F)},ce.useDebugValue=function(){},ce.useDeferredValue=function(F,ht){return X.H.useDeferredValue(F,ht)},ce.useEffect=function(F,ht){return X.H.useEffect(F,ht)},ce.useEffectEvent=function(F){return X.H.useEffectEvent(F)},ce.useId=function(){return X.H.useId()},ce.useImperativeHandle=function(F,ht,et){return X.H.useImperativeHandle(F,ht,et)},ce.useInsertionEffect=function(F,ht){return X.H.useInsertionEffect(F,ht)},ce.useLayoutEffect=function(F,ht){return X.H.useLayoutEffect(F,ht)},ce.useMemo=function(F,ht){return X.H.useMemo(F,ht)},ce.useOptimistic=function(F,ht){return X.H.useOptimistic(F,ht)},ce.useReducer=function(F,ht,et){return X.H.useReducer(F,ht,et)},ce.useRef=function(F){return X.H.useRef(F)},ce.useState=function(F){return X.H.useState(F)},ce.useSyncExternalStore=function(F,ht,et){return X.H.useSyncExternalStore(F,ht,et)},ce.useTransition=function(){return X.H.useTransition()},ce.version="19.3.1",ce}var bv;function qp(){return bv||(bv=1,pd.exports=fE()),pd.exports}var We=qp(),md={exports:{}},fl={},gd={exports:{}},_d={};var Av;function hE(){return Av||(Av=1,(function(o){function e(G,$){var W=G.length;G.push($);t:for(;0<W;){var vt=W-1>>>1,Mt=G[vt];if(0<l(Mt,$))G[vt]=$,G[W]=Mt,W=vt;else break t}}function i(G){return G.length===0?null:G[0]}function s(G){if(G.length===0)return null;var $=G[0],W=G.pop();if(W!==$){G[0]=W;t:for(var vt=0,Mt=G.length,Ht=Mt>>>1;vt<Ht;){var ae=2*(vt+1)-1,fe=G[ae],F=ae+1,ht=G[F];if(0>l(fe,W))F<Mt&&0>l(ht,fe)?(G[vt]=ht,G[F]=W,vt=F):(G[vt]=fe,G[ae]=W,vt=ae);else if(F<Mt&&0>l(ht,W))G[vt]=ht,G[F]=W,vt=F;else break t}}return $}function l(G,$){var W=G.sortIndex-$.sortIndex;return W!==0?W:G.id-$.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var u=performance;o.unstable_now=function(){return u.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var g=[],m=[],_=1,p=null,y=3,S=!1,E=!1,A=!1,M=!1,x=typeof setTimeout=="function"?setTimeout:null,z=typeof clearTimeout=="function"?clearTimeout:null,L=typeof setImmediate<"u"?setImmediate:null;function D(G){for(var $=i(m);$!==null;){if($.callback===null)s(m);else if($.startTime<=G)s(m),$.sortIndex=$.expirationTime,e(g,$);else break;$=i(m)}}function H(G){if(A=!1,D(G),!E)if(i(g)!==null)E=!0,I||(I=!0,Y());else{var $=i(m);$!==null&&rt(H,$.startTime-G)}}var I=!1,P=-1,X=5,w=-1;function C(){return M?!0:!(o.unstable_now()-w<X)}function N(){if(M=!1,I){var G=o.unstable_now();w=G;var $=!0;try{t:{E=!1,A&&(A=!1,z(P),P=-1),S=!0;var W=y;try{e:{for(D(G),p=i(g);p!==null&&!(p.expirationTime>G&&C());){var vt=p.callback;if(typeof vt=="function"){p.callback=null,y=p.priorityLevel;var Mt=vt(p.expirationTime<=G);if(G=o.unstable_now(),typeof Mt=="function"){p.callback=Mt,D(G),$=!0;break e}p===i(g)&&s(g),D(G)}else s(g);p=i(g)}if(p!==null)$=!0;else{var Ht=i(m);Ht!==null&&rt(H,Ht.startTime-G),$=!1}}break t}finally{p=null,y=W,S=!1}$=void 0}}finally{$?Y():I=!1}}}var Y;if(typeof L=="function")Y=function(){L(N)};else if(typeof MessageChannel<"u"){var it=new MessageChannel,st=it.port2;it.port1.onmessage=N,Y=function(){st.postMessage(null)}}else Y=function(){x(N,0)};function rt(G,$){P=x(function(){G(o.unstable_now())},$)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(G){G.callback=null},o.unstable_forceFrameRate=function(G){0>G||125<G?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):X=0<G?Math.floor(1e3/G):5},o.unstable_getCurrentPriorityLevel=function(){return y},o.unstable_next=function(G){switch(y){case 1:case 2:case 3:var $=3;break;default:$=y}var W=y;y=$;try{return G()}finally{y=W}},o.unstable_requestPaint=function(){M=!0},o.unstable_runWithPriority=function(G,$){switch(G){case 1:case 2:case 3:case 4:case 5:break;default:G=3}var W=y;y=G;try{return $()}finally{y=W}},o.unstable_scheduleCallback=function(G,$,W){var vt=o.unstable_now();switch(typeof W=="object"&&W!==null?(W=W.delay,W=typeof W=="number"&&0<W?vt+W:vt):W=vt,G){case 1:var Mt=-1;break;case 2:Mt=250;break;case 5:Mt=1073741823;break;case 4:Mt=1e4;break;default:Mt=5e3}return Mt=W+Mt,G={id:_++,callback:$,priorityLevel:G,startTime:W,expirationTime:Mt,sortIndex:-1},W>vt?(G.sortIndex=W,e(m,G),i(g)===null&&G===i(m)&&(A?(z(P),P=-1):A=!0,rt(H,W-vt))):(G.sortIndex=Mt,e(g,G),E||S||(E=!0,I||(I=!0,Y()))),G},o.unstable_shouldYield=C,o.unstable_wrapCallback=function(G){var $=y;return function(){var W=y;y=$;try{return G.apply(this,arguments)}finally{y=W}}}})(_d)),_d}var Rv;function dE(){return Rv||(Rv=1,gd.exports=hE()),gd.exports}var vd={exports:{}},Un={};var Cv;function pE(){if(Cv)return Un;Cv=1;var o=qp();function e(_){var p="https://react.dev/errors/"+_;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var y=2;y<arguments.length;y++)p+="&args[]="+encodeURIComponent(arguments[y])}return"Minified React error #"+_+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),u=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(_,p,y){var S=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:S==null?null:S===h?h:""+S,children:_,containerInfo:p,implementation:y}}var g=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function m(_,p){if(_==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return Un.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Un.browser=function(_){return{$$typeof:u,_reason:_}},Un.createPortal=function(_,p){var y=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(e(299));return d(_,p,null,y)},Un.flushSync=function(_){var p=g.T,y=s.p;try{if(g.T=null,s.p=2,_)return _()}finally{g.T=p,s.p=y,s.d.f()}},Un.preconnect=function(_,p){typeof _=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,s.d.C(_,p))},Un.prefetchDNS=function(_){typeof _=="string"&&s.d.D(_)},Un.preinit=function(_,p){if(typeof _=="string"&&p&&typeof p.as=="string"){var y=p.as,S=m(y,p.crossOrigin),E=typeof p.integrity=="string"?p.integrity:void 0,A=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;y==="style"?s.d.S(_,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:S,integrity:E,fetchPriority:A}):y==="script"&&s.d.X(_,{crossOrigin:S,integrity:E,fetchPriority:A,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},Un.preinitModule=function(_,p){if(typeof _=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var y=m(p.as,p.crossOrigin);s.d.M(_,{crossOrigin:y,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}}else p==null&&s.d.M(_)},Un.preload=function(_,p){if(typeof _=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var y=p.as,S=m(y,p.crossOrigin);s.d.L(_,y,{crossOrigin:S,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},Un.preloadModule=function(_,p){if(typeof _=="string")if(p){var y=m(p.as,p.crossOrigin);s.d.m(_,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:y,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}else s.d.m(_)},Un.requestFormReset=function(_){s.d.r(_)},Un.unstable_batchedUpdates=function(_,p){return _(p)},Un.useFormState=function(_,p,y){return g.H.useFormState(_,p,y)},Un.useFormStatus=function(){return g.H.useHostTransitionStatus()},Un.version="19.3.1",Un}var wv;function mE(){if(wv)return vd.exports;wv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),vd.exports=pE(),vd.exports}var Dv;function gE(){if(Dv)return fl;Dv=1;var o=dE(),e=qp(),i=mE();function s(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function u(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function h(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function d(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function g(t){if(u(t)!==t)throw Error(s(188))}function m(t){var n=t.alternate;if(!n){if(n=u(t),n===null)throw Error(s(188));return n!==t?null:t}for(var a=t,r=n;;){var c=a.return;if(c===null)break;var f=c.alternate;if(f===null){if(r=c.return,r!==null){a=r;continue}break}if(c.child===f.child){for(f=c.child;f;){if(f===a)return g(c),t;if(f===r)return g(c),n;f=f.sibling}throw Error(s(188))}if(a.return!==r.return)a=c,r=f;else{for(var v=!1,T=c.child;T;){if(T===a){v=!0,a=c,r=f;break}if(T===r){v=!0,r=c,a=f;break}T=T.sibling}if(!v){for(T=f.child;T;){if(T===a){v=!0,a=f,r=c;break}if(T===r){v=!0,r=f,a=c;break}T=T.sibling}if(!v)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?t:n}function _(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=_(t),n!==null)return n;t=t.sibling}return null}function p(t,n,a,r,c,f){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,r,c,f)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&p(t.child,n,a,r,c,f))return!0;t=t.sibling}return!1}function y(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function S(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function E(t){var n=[null,null],a=y(t);return a===null||A(n,t,a.child,{foundSelf:!1}),n}function A(t,n,a,r){for(;a!==null;){if(a===n)r.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(r.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&A(t,n,a.child,r))return!0;a=a.sibling}return!1}function M(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var x=null,z=null;function L(t,n,a){return t===a?!0:t===n?(x=t,!0):!1}function D(t,n,a){return t===a?(z=t,!1):t===n?(z!==null&&(x=t),!0):!1}function H(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function I(t,n,a){for(var r=0,c=t;c;c=a(c))r++;c=0;for(var f=n;f;f=a(f))c++;for(;0<r-c;)t=a(t),r--;for(;0<c-r;)n=a(n),c--;for(;r--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var P=Object.assign,X=Symbol.for("react.element"),w=Symbol.for("react.transitional.element"),C=Symbol.for("react.portal"),N=Symbol.for("react.fragment"),Y=Symbol.for("react.strict_mode"),it=Symbol.for("react.profiler"),st=Symbol.for("react.consumer"),rt=Symbol.for("react.context"),G=Symbol.for("react.forward_ref"),$=Symbol.for("react.suspense"),W=Symbol.for("react.suspense_list"),vt=Symbol.for("react.memo"),Mt=Symbol.for("react.lazy"),Ht=Symbol.for("react.activity"),ae=Symbol.for("react.legacy_hidden"),fe=Symbol.for("react.memo_cache_sentinel"),F=Symbol.for("react.view_transition"),ht=Symbol.for("react.recoverable"),et=Symbol.iterator;function lt(t){return t===null||typeof t!="object"?null:(t=et&&t[et]||t["@@iterator"],typeof t=="function"?t:null)}var Z=Symbol.for("react.client.reference");function xt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Z?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case N:return"Fragment";case it:return"Profiler";case Y:return"StrictMode";case $:return"Suspense";case W:return"SuspenseList";case Ht:return"Activity";case F:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case C:return"Portal";case rt:return t.displayName||"Context";case st:return(t._context.displayName||"Context")+".Consumer";case G:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case vt:return n=t.displayName||null,n!==null?n:xt(t.type)||"Memo";case Mt:n=t._payload,t=t._init;try{return xt(t(n))}catch{}}return null}var At=Array.isArray,Tt=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,qt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,B={pending:!1,data:null,method:null,action:null},He=[],oe=-1;function Jt(t){return{current:t}}function Lt(t){0>oe||(t.current=He[oe],He[oe]=null,oe--)}function se(t,n){oe++,He[oe]=t.current,t.current=n}var Ft=Jt(null),le=Jt(null),Ye=Jt(null),je=Jt(null);function U(t,n){switch(se(Ye,n),se(le,t),se(Ft,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?N0(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=N0(n),t=U0(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Lt(Ft),se(Ft,t)}function b(){Lt(Ft),Lt(le),Lt(Ye)}function ot(t){var n=t.memoizedState;n!==null&&(Xr._currentValue=n.memoizedState,se(je,t)),n=Ft.current;var a=U0(n,t.type);n!==a&&(se(le,t),se(Ft,a))}function mt(t){le.current===t&&(Lt(Ft),Lt(le)),je.current===t&&(Lt(je),Xr._currentValue=B)}var St,dt;function Xt(t){if(St===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);St=n&&n[1]||"",dt=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+St+t+dt}var wt=!1;function jt(t,n){if(!t||wt)return"";wt=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var gt=function(){throw Error()};if(Object.defineProperty(gt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(gt,[])}catch(Ut){var j=Ut}Reflect.construct(t,[],gt)}else{try{gt.call()}catch(Ut){j=Ut}gt=!1;try{var at=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),gt=!0,new t}finally{gt&&(at!==void 0?Object.defineProperty(t.prototype,"props",at):delete t.prototype.props)}}}else{try{throw Error()}catch(Ut){j=Ut}(gt=t())&&typeof gt.catch=="function"&&gt.catch(function(){})}}catch(Ut){if(Ut&&j&&typeof Ut.stack=="string")return[Ut.stack,j.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var c=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");c&&c.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=r.DetermineComponentFrameRoot(),v=f[0],T=f[1];if(v&&T){var O=v.split(`
`),Q=T.split(`
`);for(c=r=0;r<O.length&&!O[r].includes("DetermineComponentFrameRoot");)r++;for(;c<Q.length&&!Q[c].includes("DetermineComponentFrameRoot");)c++;if(r===O.length||c===Q.length)for(r=O.length-1,c=Q.length-1;1<=r&&0<=c&&O[r]!==Q[c];)c--;for(;1<=r&&0<=c;r--,c--)if(O[r]!==Q[c]){if(r!==1||c!==1)do if(r--,c--,0>c||O[r]!==Q[c]){var ct=`
`+O[r].replace(" at new "," at ");return t.displayName&&ct.includes("<anonymous>")&&(ct=ct.replace("<anonymous>",t.displayName)),ct}while(1<=r&&0<=c);break}}}finally{wt=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Xt(a):""}function Qt(t,n){switch(t.tag){case 26:case 27:case 5:return Xt(t.type);case 16:return Xt("Lazy");case 13:return t.child!==n&&n!==null?Xt("Suspense Fallback"):Xt("Suspense");case 19:return Xt("SuspenseList");case 0:case 15:return jt(t.type,!1);case 11:return jt(t.type.render,!1);case 1:return jt(t.type,!0);case 31:return Xt("Activity");case 30:return Xt("ViewTransition");default:return""}}function Rt(t){try{var n="",a=null;do n+=Qt(t,a),a=t,t=t.return;while(t);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var Ot=Object.prototype.hasOwnProperty,ie=o.unstable_scheduleCallback,Kt=o.unstable_cancelCallback,Pt=o.unstable_shouldYield,he=o.unstable_requestPaint,k=o.unstable_now,Ct=o.unstable_getCurrentPriorityLevel,Nt=o.unstable_ImmediatePriority,Vt=o.unstable_UserBlockingPriority,Et=o.unstable_NormalPriority,yt=o.unstable_LowPriority,Wt=o.unstable_IdlePriority,ue=o.log,Ge=o.unstable_setDisableYieldValue,Ee=null,tn=null;function gn(t){if(typeof ue=="function"&&Ge(t),tn&&typeof tn.setStrictMode=="function")try{tn.setStrictMode(Ee,t)}catch{}}var On=Math.clz32?Math.clz32:Ul,aa=Math.log,xo=Math.LN2;function Ul(t){return t>>>=0,t===0?32:31-(aa(t)/xo|0)|0}var ys=256,sa=262144,xs=4194304;function pi(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function Ss(t,n,a){var r=t.pendingLanes;if(r===0)return 0;var c=0,f=t.suspendedLanes,v=t.pingedLanes;t=t.warmLanes;var T=r&134217727;return T!==0?(r=T&~f,r!==0?c=pi(r):(v&=T,v!==0?c=pi(v):a||(a=T&~t,a!==0&&(c=pi(a))))):(T=r&~f,T!==0?c=pi(T):v!==0?c=pi(v):a||(a=r&~t,a!==0&&(c=pi(a)))),c===0?0:n!==0&&n!==c&&(n&f)===0&&(f=c&-c,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:c}function Ua(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function Ll(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var r=31-On(a),c=1<<r;n|=t[r],a&=~c}return n}function Hu(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ol(){var t=xs;return xs<<=1,(xs&62914560)===0&&(xs=4194304),t}function So(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function Ms(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Gu(t,n,a,r,c,f){var v=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var T=t.entanglements,O=t.expirationTimes,Q=t.hiddenUpdates;for(a=v&~a;0<a;){var ct=31-On(a),gt=1<<ct;T[ct]=0,O[ct]=-1;var j=Q[ct];if(j!==null)for(Q[ct]=null,ct=0;ct<j.length;ct++){var at=j[ct];at!==null&&(at.lane&=-536870913)}a&=~gt}r!==0&&R(t,r,0),f!==0&&c===0&&t.tag!==0&&(t.suspendedLanes|=f&~(v&~n))}function R(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var r=31-On(n);t.entangledLanes|=n,t.entanglements[r]=t.entanglements[r]|1073741824|a&261930}function J(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var r=31-On(a),c=1<<r;c&n|t[r]&n&&(t[r]|=n),a&=~c}}function ut(t,n){var a=n&-n;return a=(a&42)!==0?1:ft(a),(a&(t.suspendedLanes|n))!==0?0:a}function ft(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function tt(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function bt(){var t=qt.p;return t!==0?t:(t=window.event,t===void 0?32:mv(t.type))}function zt(t,n){var a=qt.p;try{return qt.p=t,n()}finally{qt.p=a}}var Bt=Math.random().toString(36).slice(2),Dt="__reactFiber$"+Bt,kt="__reactProps$"+Bt,ne="__reactContainer$"+Bt,te="__reactEvents$"+Bt,xe="__reactListeners$"+Bt,Pe="__reactHandles$"+Bt,Je="__reactResources$"+Bt,Ue="__reactMarker$"+Bt,Ce="__reactLoad$"+Bt;function ee(t){delete t[Dt],delete t[kt],delete t[xe],delete t[Pe]}function Le(t){var n;if(n=t[Dt])return n;for(var a=t.parentNode;a;){if(n=a[ne]||a[Dt]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=Z0(t);t!==null;){if(a=t[Dt])return a;t=Z0(t)}return n}t=a,a=t.parentNode}return null}function _e(t){if(t=t[Dt]||t[ne]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function _n(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(s(33))}function ei(t){var n=t[Je];return n||(n=t[Je]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function we(t){t[Ue]=!0}function La(t){t[Ce]=void 0}var Ze=new Set,Fn={};function un(t,n){an(t,n),an(t+"Capture",n)}function an(t,n){for(Fn[t]=n,t=0;t<n.length;t++)Ze.add(n[t])}var Pn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),rr={},Hi={};function Cx(t){return Ot.call(Hi,t)?!0:Ot.call(rr,t)?!1:Pn.test(t)?Hi[t]=!0:(rr[t]=!0,!1)}var De=!1;function _m(){var t=De;return De=!1,t}function Pl(t,n,a){if(Cx(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function zl(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function ra(t,n,a,r){if(r===null)t.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,r)}}function ni(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function vm(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function wx(t,n,a){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var c=r.get,f=r.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return c.call(this)},set:function(v){a=""+v,f.call(this,v)}}),Object.defineProperty(t,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(v){a=""+v},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function Vu(t){if(!t._valueTracker){var n=vm(t)?"checked":"value";t._valueTracker=wx(t,n,""+t[n])}}function ym(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return t&&(r=vm(t)?t.checked?"true":"false":t.value),t=r,t!==a?(n.setValue(t),!0):!1}var Dx=/[\n"\\]/g;function mi(t){return t.replace(Dx,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Xu(t,n,a,r,c,f,v,T){t.name="",v!=null&&typeof v!="function"&&typeof v!="symbol"&&typeof v!="boolean"?t.type=v:t.removeAttribute("type"),n!=null?v==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+ni(n)):t.value!==""+ni(n)&&(t.value=""+ni(n)):v!=="submit"&&v!=="reset"||t.removeAttribute("value"),n!=null?v==="number"&&t.value==n?ku(t,ni(t.value)):ku(t,ni(n)):a!=null?ku(t,ni(a)):r!=null&&t.removeAttribute("value"),c==null&&f!=null&&(t.defaultChecked=!!f),c!=null&&(t.checked=c&&typeof c!="function"&&typeof c!="symbol"),T!=null&&typeof T!="function"&&typeof T!="symbol"&&typeof T!="boolean"?t.name=""+ni(T):t.removeAttribute("name")}function xm(t,n,a,r,c,f,v,T){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(t.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){Vu(t);return}a=a!=null?""+ni(a):"",n=n!=null?""+ni(n):a,T||n===t.value||(t.value=n),t.defaultValue=n}r=r??c,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=T?t.checked:!!r,t.defaultChecked=!!r,v!=null&&typeof v!="function"&&typeof v!="symbol"&&typeof v!="boolean"&&(t.name=v),Vu(t)}function ku(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function or(t,n,a,r){if(t=t.options,n){n={};for(var c=0;c<a.length;c++)n["$"+a[c]]=!0;for(a=0;a<t.length;a++)c=n.hasOwnProperty("$"+t[a].value),t[a].selected!==c&&(t[a].selected=c),c&&r&&(t[a].defaultSelected=!0)}else{for(a=""+ni(a),n=null,c=0;c<t.length;c++){if(t[c].value===a){t[c].selected=!0,r&&(t[c].defaultSelected=!0);return}n!==null||t[c].disabled||(n=t[c])}n!==null&&(n.selected=!0)}}function Sm(t,n,a){if(n!=null&&(n=""+ni(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+ni(a):""}function Mm(t,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(At(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=ni(n),t.defaultValue=a,r=t.textContent,r===a&&r!==""&&r!==null&&(t.value=r),Vu(t)}function lr(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var Nx=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Em(t,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":r?t.setProperty(n,a):typeof a!="number"||a===0||Nx.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function Tm(t,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(t=t.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="",De=!0);for(var c in n)r=n[c],n.hasOwnProperty(c)&&a[c]!==r&&(Em(t,c,r),De=!0)}else for(var f in n)n.hasOwnProperty(f)&&Em(t,f,n[f])}function Yu(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ux=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Lx=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Il(t){return Lx.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Gi(){}var qu=null;function Wu(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var cr=null,ur=null;function bm(t){var n=_e(t);if(n&&(t=n.stateNode)){var a=t[kt]||null;t:switch(t=n.stateNode,n.type){case"input":if(Xu(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+mi(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==t&&r.form===t.form){var c=r[kt]||null;if(!c)throw Error(s(90));Xu(r,c.value,c.defaultValue,c.defaultValue,c.checked,c.defaultChecked,c.type,c.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===t.form&&ym(r)}break t;case"textarea":Sm(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&or(t,!!a.multiple,n,!1)}}}var ju=!1;function Am(t,n,a){if(ju)return t(n,a);ju=!0;try{var r=t(n);return r}finally{if(ju=!1,(cr!==null||ur!==null)&&(Ic(),cr&&(n=cr,t=ur,ur=cr=null,bm(n),t)))for(n=0;n<t.length;n++)bm(t[n])}}function Mo(t,n){var a=t.stateNode;if(a===null)return null;var r=a[kt]||null;if(r===null)return null;a=r[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var oa=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Zu=!1;if(oa)try{var Eo={};Object.defineProperty(Eo,"passive",{get:function(){Zu=!0}}),window.addEventListener("test",Eo,Eo),window.removeEventListener("test",Eo,Eo)}catch{Zu=!1}var Oa=null,Ku=null,Bl=null;function Rm(){if(Bl)return Bl;var t,n=Ku,a=n.length,r,c="value"in Oa?Oa.value:Oa.textContent,f=c.length;for(t=0;t<a&&n[t]===c[t];t++);var v=a-t;for(r=1;r<=v&&n[a-r]===c[f-r];r++);return Bl=c.slice(t,1<r?1-r:void 0)}function Fl(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Hl(){return!0}function Cm(){return!1}function Hn(t){function n(a,r,c,f,v){this._reactName=a,this._targetInst=c,this.type=r,this.nativeEvent=f,this.target=v,this.currentTarget=null;for(var T in t)t.hasOwnProperty(T)&&(a=t[T],this[T]=a?a(f):f[T]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?Hl:Cm,this.isPropagationStopped=Cm,this}return P(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Hl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Hl)},persist:function(){},isPersistent:Hl}),n}var Pa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Gl=Hn(Pa),To=P({},Pa,{view:0,detail:0}),Ox=Hn(To),Qu,Ju,bo,Vl=P({},To,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:tf,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==bo&&(bo&&t.type==="mousemove"?(Qu=t.screenX-bo.screenX,Ju=t.screenY-bo.screenY):Ju=Qu=0,bo=t),Qu)},movementY:function(t){return"movementY"in t?t.movementY:Ju}}),wm=Hn(Vl),Px=P({},Vl,{dataTransfer:0}),zx=Hn(Px),Ix=P({},To,{relatedTarget:0}),$u=Hn(Ix),Bx=P({},Pa,{animationName:0,elapsedTime:0,pseudoElement:0}),Fx=Hn(Bx),Hx=P({},Pa,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Gx=Hn(Hx),Vx=P({},Pa,{data:0}),Dm=Hn(Vx),Xx={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},kx={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Yx={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function qx(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=Yx[t])?!!n[t]:!1}function tf(){return qx}var Wx=P({},To,{key:function(t){if(t.key){var n=Xx[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Fl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?kx[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:tf,charCode:function(t){return t.type==="keypress"?Fl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Fl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),jx=Hn(Wx),Zx=P({},Vl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Nm=Hn(Zx),Kx=P({},Pa,{submitter:0}),Qx=Hn(Kx),Jx=P({},To,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:tf}),$x=Hn(Jx),tS=P({},Pa,{propertyName:0,elapsedTime:0,pseudoElement:0}),eS=Hn(tS),nS=P({},Vl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),iS=Hn(nS),aS=P({},Pa,{newState:0,oldState:0,source:0}),sS=Hn(aS),rS=[9,13,27,32],ef=oa&&"CompositionEvent"in window,Ao=null;oa&&"documentMode"in document&&(Ao=document.documentMode);var oS=oa&&"TextEvent"in window&&!Ao,Um=oa&&(!ef||Ao&&8<Ao&&11>=Ao),Lm=" ",Om=!1;function Pm(t,n){switch(t){case"keyup":return rS.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function zm(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var fr=!1;function lS(t,n){switch(t){case"compositionend":return zm(n);case"keypress":return n.which!==32?null:(Om=!0,Lm);case"textInput":return t=n.data,t===Lm&&Om?null:t;default:return null}}function cS(t,n){if(fr)return t==="compositionend"||!ef&&Pm(t,n)?(t=Rm(),Bl=Ku=Oa=null,fr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Um&&n.locale!=="ko"?null:n.data;default:return null}}var uS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Im(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!uS[t.type]:n==="textarea"}function Bm(t,n,a,r){cr?ur?ur.push(r):ur=[r]:cr=r,n=Xc(n,"onChange"),0<n.length&&(a=new Gl("onChange","change",null,a,r),t.push({event:a,listeners:n}))}var Ro=null,Co=null;function fS(t){b0(t,0)}function Xl(t){var n=_n(t);if(ym(n))return t}function Fm(t,n){if(t==="change")return n}var Hm=!1;if(oa){var nf;if(oa){var af="oninput"in document;if(!af){var Gm=document.createElement("div");Gm.setAttribute("oninput","return;"),af=typeof Gm.oninput=="function"}nf=af}else nf=!1;Hm=nf&&(!document.documentMode||9<document.documentMode)}function Vm(){Ro&&(Ro.detachEvent("onpropertychange",Xm),Co=Ro=null)}function Xm(t){if(t.propertyName==="value"&&Xl(Co)){var n=[];Bm(n,Co,t,Wu(t)),Am(fS,n)}}function hS(t,n,a){t==="focusin"?(Vm(),Ro=n,Co=a,Ro.attachEvent("onpropertychange",Xm)):t==="focusout"&&Vm()}function dS(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Xl(Co)}function pS(t,n){if(t==="click")return Xl(n)}function mS(t,n){if(t==="input"||t==="change")return Xl(n)}function gS(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var ii=typeof Object.is=="function"?Object.is:gS;function wo(t,n){if(ii(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var c=a[r];if(!Ot.call(n,c)||!ii(t[c],n[c]))return!1}return!0}function sf(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function km(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Ym(t,n){var a=km(t);t=0;for(var r;a;){if(a.nodeType===3){if(r=t+a.textContent.length,t<=n&&r>=n)return{node:a,offset:n-t};t=r}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=km(a)}}function qm(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?qm(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function Wm(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=sf(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=sf(t.document)}return n}function rf(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var _S=oa&&"documentMode"in document&&11>=document.documentMode,hr=null,of=null,Do=null,lf=!1;function jm(t,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;lf||hr==null||hr!==sf(r)||(r=hr,"selectionStart"in r&&rf(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Do&&wo(Do,r)||(Do=r,r=Xc(of,"onSelect"),0<r.length&&(n=new Gl("onSelect","select",null,n,a),t.push({event:n,listeners:r}),n.target=hr)))}function Es(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var dr={animationend:Es("Animation","AnimationEnd"),animationiteration:Es("Animation","AnimationIteration"),animationstart:Es("Animation","AnimationStart"),transitionrun:Es("Transition","TransitionRun"),transitionstart:Es("Transition","TransitionStart"),transitioncancel:Es("Transition","TransitionCancel"),transitionend:Es("Transition","TransitionEnd")},cf={},Zm={};oa&&(Zm=document.createElement("div").style,"AnimationEvent"in window||(delete dr.animationend.animation,delete dr.animationiteration.animation,delete dr.animationstart.animation),"TransitionEvent"in window||delete dr.transitionend.transition);function Ts(t){if(cf[t])return cf[t];if(!dr[t])return t;var n=dr[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in Zm)return cf[t]=n[a];return t}var Km=Ts("animationend"),Qm=Ts("animationiteration"),Jm=Ts("animationstart"),vS=Ts("transitionrun"),yS=Ts("transitionstart"),xS=Ts("transitioncancel"),$m=Ts("transitionend"),tg=new Map,uf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");uf.push("scrollEnd");function Ri(t,n){tg.set(t,n),un(n,[t])}var SS=0;function la(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Ni.identifierPrefix;var a=SS++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function eg(t){if(t==null||typeof t=="string")return t;var n=null,a=Lr;if(a!==null)for(var r=0;r<a.length;r++){var c=t[a[r]];if(c!=null){if(c==="none")return"none";n=n==null?c:n+(" "+c)}}return n??t.default}function ca(t,n){return t=eg(t),n=eg(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var kl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},gi=[],pr=0,ff=0;function Yl(){for(var t=pr,n=ff=pr=0;n<t;){var a=gi[n];gi[n++]=null;var r=gi[n];gi[n++]=null;var c=gi[n];gi[n++]=null;var f=gi[n];if(gi[n++]=null,r!==null&&c!==null){var v=r.pending;v===null?c.next=c:(c.next=v.next,v.next=c),r.pending=c}f!==0&&ng(a,c,f)}}function ql(t,n,a,r){gi[pr++]=t,gi[pr++]=n,gi[pr++]=a,gi[pr++]=r,ff|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function hf(t,n,a,r){return ql(t,n,a,r),Wl(t)}function bs(t,n){return ql(t,null,null,n),Wl(t)}function ng(t,n,a){t.lanes|=a;var r=t.alternate;r!==null&&(r.lanes|=a);for(var c=!1,f=t.return;f!==null;)f.childLanes|=a,r=f.alternate,r!==null&&(r.childLanes|=a),f.tag===22&&(t=f.stateNode,t===null||t._visibility&1||(c=!0)),t=f,f=f.return;return t.tag===3?(f=t.stateNode,c&&n!==null&&(c=31-On(a),t=f.hiddenUpdates,r=t[c],r===null?t[c]=[n]:r.push(n),n.lane=a|536870912),f):null}function Wl(t){if(50<Jo)throw Jo=0,zc=null,Error(s(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var mr={};function MS(t,n,a,r){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function qn(t,n,a,r){return new MS(t,n,a,r)}function df(t){return t=t.prototype,!(!t||!t.isReactComponent)}function ua(t,n){var a=t.alternate;return a===null?(a=qn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function ig(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function jl(t,n,a,r,c,f){var v=0;if(r=t,typeof r=="function")df(r)&&(v=1);else if(typeof r=="string")v=KM(t,a,Ft.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(r){case Ht:return t=qn(31,a,n,c),t.elementType=Ht,t.lanes=f,t;case N:return As(a.children,c,f,n);case Y:v=8,c|=24;break;case it:return t=qn(12,a,n,c|2),t.elementType=it,t.lanes=f,t;case $:return t=qn(13,a,n,c),t.elementType=$,t.lanes=f,t;case W:return t=qn(19,a,n,c),t.elementType=W,t.lanes=f,t;case ae:case F:return t=c|32,t=qn(30,a,n,t),t.elementType=F,t.lanes=f,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case rt:v=10;break t;case st:v=9;break t;case G:v=11;break t;case vt:v=14;break t;case Mt:v=16,r=null;break t}v=29,a=Error(s(130,t===null?"null":typeof t,"")),r=null}return n=qn(v,a,n,c),n.elementType=t,n.type=r,n.lanes=f,n}function As(t,n,a,r){return t=qn(7,t,r,n),t.lanes=a,t}function pf(t,n,a){return t=qn(6,t,null,n),t.lanes=a,t}function ag(t){var n=qn(18,null,null,0);return n.stateNode=t,n}function mf(t,n,a){return n=qn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var sg=new WeakMap;function _i(t,n){if(typeof t=="object"&&t!==null){var a=sg.get(t);return a!==void 0?a:(n={value:t,source:n,stack:Rt(n)},sg.set(t,n),n)}return{value:t,source:n,stack:Rt(n)}}var gr=[],_r=0,Zl=null,No=0,vi=[],yi=0,za=null,Vi=1,Xi="";function fa(t,n){gr[_r++]=No,gr[_r++]=Zl,Zl=t,No=n}function rg(t,n,a){vi[yi++]=Vi,vi[yi++]=Xi,vi[yi++]=za,za=t;var r=Vi;t=Xi;var c=32-On(r)-1;r&=~(1<<c),a+=1;var f=32-On(n)+c;if(30<f){var v=c-c%5;f=(r&(1<<v)-1).toString(32),r>>=v,c-=v,Vi=1<<32-On(n)+c|a<<c|r,Xi=f+t}else Vi=1<<f|a<<c|r,Xi=t}function Kl(t){t.return!==null&&(fa(t,1),rg(t,1,0))}function gf(t){for(;t===Zl;)Zl=gr[--_r],gr[_r]=null,No=gr[--_r],gr[_r]=null;for(;t===za;)za=vi[--yi],vi[yi]=null,Xi=vi[--yi],vi[yi]=null,Vi=vi[--yi],vi[yi]=null}function og(t,n){vi[yi++]=Vi,vi[yi++]=Xi,vi[yi++]=za,Vi=n.id,Xi=n.overflow,za=t}var En=null,Ke=null,ve=!1,Ia=null,xi=!1,_f=Error(s(519));function Ba(t){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Uo(_i(n,t)),_f}function lg(t){var n=t.stateNode,a=t.type,r=t.memoizedProps;switch(n[Dt]=t,n[kt]=r,a){case"dialog":Me("cancel",n),Me("close",n);break;case"iframe":case"object":case"embed":Me("load",n);break;case"video":case"audio":for(a=0;a<tl.length;a++)Me(tl[a],n);break;case"source":Me("error",n);break;case"img":case"image":case"link":Me("error",n),Me("load",n);break;case"details":Me("toggle",n);break;case"input":Me("invalid",n),xm(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":Me("invalid",n);break;case"textarea":Me("invalid",n),Mm(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||w0(n.textContent,a)?(r.popover!=null&&(Me("beforetoggle",n),Me("toggle",n)),r.onScroll!=null&&Me("scroll",n),r.onScrollEnd!=null&&Me("scrollend",n),r.onClick!=null&&(n.onclick=Gi),n=!0):n=!1,n||Ba(t,!0)}function Ql(t){for(En=t.return;En;)switch(En.tag){case 5:case 31:case 13:xi=!1;return;case 27:case 3:xi=!0;return;default:En=En.return}}function vr(t){if(t!==En)return!1;if(!ve)return Ql(t),ve=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||Wh(t.type,t.memoizedProps)),a=!a),a&&Ke&&Ba(t),Ql(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Ke=j0(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Ke=j0(t)}else n===27?(n=Ke,ts(t.type)?(t=nd,nd=null,Ke=t):Ke=n):Ke=En?Mi(t.stateNode.nextSibling):null;return!0}function Rs(){Ke=En=null,ve=!1}function vf(){var t=Ia;return t!==null&&(Zn===null?Zn=t:Zn.push.apply(Zn,t),Ia=null),t}function Uo(t){Ia===null?Ia=[t]:Ia.push(t)}var yf=Jt(null),Cs=null,ha=null;function Fa(t,n,a){se(yf,n._currentValue),n._currentValue=a}function da(t){t._currentValue=yf.current,Lt(yf)}function Jl(t,n,a){for(;t!==null;){var r=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),t===a)break;t=t.return}}function xf(t,n,a,r){var c=t.child;for(c!==null&&(c.return=t);c!==null;){var f=c.dependencies;if(f!==null){var v=c.child;f=f.firstContext;t:for(;f!==null;){var T=f;f=c;for(var O=0;O<n.length;O++)if(T.context===n[O]){f.lanes|=a,T=f.alternate,T!==null&&(T.lanes|=a),Jl(f.return,a,t),r||(v=null);break t}f=T.next}}else if(c.tag===18){if(v=c.return,v===null)throw Error(s(341));v.lanes|=a,f=v.alternate,f!==null&&(f.lanes|=a),Jl(v,a,t),v=null}else c.tag===13&&c.memoizedState!==null&&c.memoizedState.dehydrated===null?(c.lanes|=a,v=c.alternate,v!==null&&(v.lanes|=a),Jl(c.return,a,t),v=c.child,v=v!==null?v.sibling:null):v=c.child;if(v!==null)v.return=c;else for(v=c;v!==null;){if(v===t){v=null;break}if(c=v.sibling,c!==null){c.return=v.return,v=c;break}v=v.return}c=v}}function ws(t,n,a,r){t=null;for(var c=n,f=!1;c!==null;){if(!f){if((c.flags&524288)!==0)f=!0;else if((c.flags&262144)!==0)break}if(c.tag===10){var v=c.alternate;if(v===null)throw Error(s(387));if(v=v.memoizedProps,v!==null){var T=c.type;ii(c.pendingProps.value,v.value)||(t!==null?t.push(T):t=[T])}}else if(c===je.current){if(v=c.alternate,v===null)throw Error(s(387));v.memoizedState.memoizedState!==c.memoizedState.memoizedState&&(t!==null?t.push(Xr):t=[Xr])}c=c.return}return t!==null&&xf(n,t,a,r),n.flags|=262144,t!==null}function $l(t){for(t=t.firstContext;t!==null;){if(!ii(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Ds(t){Cs=t,ha=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Rn(t){return cg(Cs,t)}function tc(t,n){return Cs===null&&Ds(t),cg(t,n)}function cg(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},ha===null){if(t===null)throw Error(s(308));ha=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else ha=ha.next=n;return a}var ES=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,r){t.push(r)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},TS=o.unstable_scheduleCallback,bS=o.unstable_NormalPriority,fn={$$typeof:rt,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Sf(){return{controller:new ES,data:new Map,refCount:0}}function Lo(t){t.refCount--,t.refCount===0&&TS(bS,function(){t.controller.abort()})}function ug(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var r=n[t];a.indexOf(r)===-1&&a.push(r)}}}var Oo=null;function AS(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var Po=null,Mf=0,Ns=0,yr=null;function RS(t,n){if(Po===null){var a=Po=[];Mf=0,Ns=Bh(),yr={status:"pending",value:void 0,then:function(r){a.push(r)}}}return Mf++,n.then(fg,fg),n}function fg(){if(--Mf===0&&(Oo=null,Po!==null)){yr!==null&&(yr.status="fulfilled");var t=Po;Po=null,Ns=0,yr=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function CS(t,n){var a=[],r={status:"pending",value:null,reason:null,then:function(c){a.push(c)}};return t.then(function(){r.status="fulfilled",r.value=n;for(var c=0;c<a.length;c++)(0,a[c])(n)},function(c){for(r.status="rejected",r.reason=c,c=0;c<a.length;c++)(0,a[c])(void 0)}),r}var hg=Tt.S;Tt.S=function(t,n){if(a0=k(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&RS(t,n),Oo!==null)for(var a=Ir;a!==null;)ug(a,Oo),a=a.next;if(a=t.types,a!==null){for(var r=Ir;r!==null;)ug(r,a),r=r.next;if(Ns!==0){r=Oo,r===null&&(r=Oo=[]);for(var c=0;c<a.length;c++){var f=a[c];r.indexOf(f)===-1&&r.push(f)}}}hg!==null&&hg(t,n)};var Us=Jt(null);function Ef(){var t=Us.current;return t!==null?t:qe.pooledCache}function ec(t,n){n===null?se(Us,Us.current):se(Us,n.pool)}function dg(){var t=Ef();return t===null?null:{parent:fn._currentValue,pool:t}}var xr=Error(s(460)),Tf=Error(s(474)),nc=Error(s(542)),ic={then:function(){}};function pg(t){return t=t.status,t==="fulfilled"||t==="rejected"}function mg(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Gi,Gi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,_g(t),t===void 0&&!("reason"in n)?Error(s(600)):t;default:if(typeof n.status=="string")n.then(Gi,Gi);else{if(t=qe,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=n,t.status="pending",t.then(function(r){if(n.status==="pending"){var c=n;c.status="fulfilled",c.value=r}},function(r){if(n.status==="pending"){var c=n;c.status="rejected",c.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,_g(t),t}throw Os=n,xr}}function Ls(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Os=a,xr):a}}var Os=null;function gg(){if(Os===null)throw Error(s(459));var t=Os;return Os=null,t}function _g(t){if(t===xr||t===nc)throw Error(s(483))}var Sr=null,zo=0;function ac(t){var n=zo;return zo+=1,Sr===null&&(Sr=[]),mg(Sr,t,n)}function Ha(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function sc(t,n){throw n.$$typeof===X?Error(s(525)):(t=Object.prototype.toString.call(n),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function vg(t){function n(K,V){if(t){var nt=K.deletions;nt===null?(K.deletions=[V],K.flags|=16):nt.push(V)}}function a(K,V){if(!t)return null;for(;V!==null;)n(K,V),V=V.sibling;return null}function r(K){for(var V=new Map;K!==null;)K.key===null?V.set(K.index,K):V.set(K.key,K),K=K.sibling;return V}function c(K,V){return K=ua(K,V),K.index=0,K.sibling=null,K}function f(K,V,nt){return K.index=nt,t?(nt=K.alternate,nt!==null?(nt=nt.index,nt<V?(K.flags|=2,V):nt):(K.flags|=134217730,V)):(K.flags|=1048576,V)}function v(K){return t&&K.alternate===null&&(K.flags|=134217730),K}function T(K,V,nt,pt){return V===null||V.tag!==6?(V=pf(nt,K.mode,pt),V.return=K,V):(V=c(V,nt),V.return=K,V)}function O(K,V,nt,pt){var Gt=nt.type;return Gt===N?(K=ct(K,V,nt.props.children,pt,nt.key),Ha(K,nt),K):V!==null&&(V.elementType===Gt||typeof Gt=="object"&&Gt!==null&&Gt.$$typeof===Mt&&Ls(Gt)===V.type)?(V=c(V,nt.props),Ha(V,nt),V.return=K,V):(V=jl(nt.type,nt.key,nt.props,null,K.mode,pt),Ha(V,nt),V.return=K,V)}function Q(K,V,nt,pt){return V===null||V.tag!==4||V.stateNode.containerInfo!==nt.containerInfo||V.stateNode.implementation!==nt.implementation?(V=mf(nt,K.mode,pt),V.return=K,V):(V=c(V,nt.children||[]),V.return=K,V)}function ct(K,V,nt,pt,Gt){return V===null||V.tag!==7?(V=As(nt,K.mode,pt,Gt),V.return=K,V):(V=c(V,nt),V.return=K,V)}function gt(K,V,nt){if(typeof V=="string"&&V!==""||typeof V=="number"||typeof V=="bigint")return V=pf(""+V,K.mode,nt),V.return=K,V;if(typeof V=="object"&&V!==null){switch(V.$$typeof){case w:return nt=jl(V.type,V.key,V.props,null,K.mode,nt),Ha(nt,V),nt.return=K,nt;case C:return V=mf(V,K.mode,nt),V.return=K,V;case Mt:return V=Ls(V),gt(K,V,nt)}if(At(V)||lt(V))return V=As(V,K.mode,nt,null),V.return=K,V;if(typeof V.then=="function")return gt(K,ac(V),nt);if(V.$$typeof===rt)return gt(K,tc(K,V),nt);sc(K,V)}return null}function j(K,V,nt,pt){var Gt=V!==null?V.key:null;if(typeof nt=="string"&&nt!==""||typeof nt=="number"||typeof nt=="bigint")return Gt!==null?null:T(K,V,""+nt,pt);if(typeof nt=="object"&&nt!==null){switch(nt.$$typeof){case w:return nt.key===Gt?O(K,V,nt,pt):null;case C:return nt.key===Gt?Q(K,V,nt,pt):null;case Mt:return nt=Ls(nt),j(K,V,nt,pt)}if(At(nt)||lt(nt))return Gt!==null?null:ct(K,V,nt,pt,null);if(typeof nt.then=="function")return j(K,V,ac(nt),pt);if(nt.$$typeof===rt)return j(K,V,tc(K,nt),pt);sc(K,nt)}return null}function at(K,V,nt,pt,Gt){if(typeof pt=="string"&&pt!==""||typeof pt=="number"||typeof pt=="bigint")return K=K.get(nt)||null,T(V,K,""+pt,Gt);if(typeof pt=="object"&&pt!==null){switch(pt.$$typeof){case w:return K=K.get(pt.key===null?nt:pt.key)||null,O(V,K,pt,Gt);case C:return K=K.get(pt.key===null?nt:pt.key)||null,Q(V,K,pt,Gt);case Mt:return pt=Ls(pt),at(K,V,nt,pt,Gt)}if(At(pt)||lt(pt))return K=K.get(nt)||null,ct(V,K,pt,Gt,null);if(typeof pt.then=="function")return at(K,V,nt,ac(pt),Gt);if(pt.$$typeof===rt)return at(K,V,nt,tc(V,pt),Gt);sc(V,pt)}return null}function Ut(K,V,nt,pt){for(var Gt=null,be=null,$t=V,re=V=0,pn=null;$t!==null&&re<nt.length;re++){$t.index>re?(pn=$t,$t=null):pn=$t.sibling;var Ae=j(K,$t,nt[re],pt);if(Ae===null){$t===null&&($t=pn);break}t&&$t&&Ae.alternate===null&&n(K,$t),V=f(Ae,V,re),be===null?Gt=Ae:be.sibling=Ae,be=Ae,$t=pn}if(re===nt.length)return a(K,$t),ve&&fa(K,re),Gt;if($t===null){for(;re<nt.length;re++)$t=gt(K,nt[re],pt),$t!==null&&(V=f($t,V,re),be===null?Gt=$t:be.sibling=$t,be=$t);return ve&&fa(K,re),Gt}for($t=r($t);re<nt.length;re++)pn=at($t,K,re,nt[re],pt),pn!==null&&(t&&(Ae=pn.alternate,Ae!==null&&$t.delete(Ae.key===null?re:Ae.key)),V=f(pn,V,re),be===null?Gt=pn:be.sibling=pn,be=pn);return t&&$t.forEach(function(ss){return n(K,ss)}),ve&&fa(K,re),Gt}function Yt(K,V,nt,pt){if(nt==null)throw Error(s(151));for(var Gt=null,be=null,$t=V,re=V=0,pn=null,Ae=nt.next();$t!==null&&!Ae.done;re++,Ae=nt.next()){$t.index>re?(pn=$t,$t=null):pn=$t.sibling;var ss=j(K,$t,Ae.value,pt);if(ss===null){$t===null&&($t=pn);break}t&&$t&&ss.alternate===null&&n(K,$t),V=f(ss,V,re),be===null?Gt=ss:be.sibling=ss,be=ss,$t=pn}if(Ae.done)return a(K,$t),ve&&fa(K,re),Gt;if($t===null){for(;!Ae.done;re++,Ae=nt.next())Ae=gt(K,Ae.value,pt),Ae!==null&&(V=f(Ae,V,re),be===null?Gt=Ae:be.sibling=Ae,be=Ae);return ve&&fa(K,re),Gt}for($t=r($t);!Ae.done;re++,Ae=nt.next())Ae=at($t,K,re,Ae.value,pt),Ae!==null&&(t&&(pn=Ae.alternate,pn!==null&&$t.delete(pn.key===null?re:pn.key)),V=f(Ae,V,re),be===null?Gt=Ae:be.sibling=Ae,be=Ae);return t&&$t.forEach(function(lE){return n(K,lE)}),ve&&fa(K,re),Gt}function pe(K,V,nt,pt){if(typeof nt=="object"&&nt!==null&&nt.type===N&&nt.key===null&&nt.props.ref===void 0&&(nt=nt.props.children),typeof nt=="object"&&nt!==null){switch(nt.$$typeof){case w:t:{for(var Gt=nt.key;V!==null;){if(V.key===Gt){if(Gt=nt.type,Gt===N){if(V.tag===7){a(K,V.sibling),pt=c(V,nt.props.children),Ha(pt,nt),pt.return=K,K=pt;break t}}else if(V.elementType===Gt||typeof Gt=="object"&&Gt!==null&&Gt.$$typeof===Mt&&Ls(Gt)===V.type){a(K,V.sibling),pt=c(V,nt.props),Ha(pt,nt),pt.return=K,K=pt;break t}a(K,V);break}else n(K,V);V=V.sibling}nt.type===N?(pt=As(nt.props.children,K.mode,pt,nt.key),Ha(pt,nt),pt.return=K,K=pt):(pt=jl(nt.type,nt.key,nt.props,null,K.mode,pt),Ha(pt,nt),pt.return=K,K=pt)}return v(K);case C:t:{for(Gt=nt.key;V!==null;){if(V.key===Gt)if(V.tag===4&&V.stateNode.containerInfo===nt.containerInfo&&V.stateNode.implementation===nt.implementation){a(K,V.sibling),pt=c(V,nt.children||[]),pt.return=K,K=pt;break t}else{a(K,V);break}else n(K,V);V=V.sibling}pt=mf(nt,K.mode,pt),pt.return=K,K=pt}return v(K);case Mt:return nt=Ls(nt),pe(K,V,nt,pt)}if(At(nt))return Ut(K,V,nt,pt);if(lt(nt)){if(Gt=lt(nt),typeof Gt!="function")throw Error(s(150));return nt=Gt.call(nt),Yt(K,V,nt,pt)}if(typeof nt.then=="function")return pe(K,V,ac(nt),pt);if(nt.$$typeof===rt)return pe(K,V,tc(K,nt),pt);sc(K,nt)}return typeof nt=="string"&&nt!==""||typeof nt=="number"||typeof nt=="bigint"?(nt=""+nt,V!==null&&V.tag===6?(a(K,V.sibling),pt=c(V,nt),pt.return=K,K=pt):(a(K,V),pt=pf(nt,K.mode,pt),pt.return=K,K=pt),v(K)):a(K,V)}return function(K,V,nt,pt){try{zo=0;var Gt=pe(K,V,nt,pt);return Sr=null,Gt}catch($t){if($t===xr||$t===nc)throw $t;var be=qn(29,$t,null,K.mode);return be.lanes=pt,be.return=K,be}}}var Ps=vg(!0),yg=vg(!1),Ga=!1;function bf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Af(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Va(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Xa(t,n,a){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(Oe&2)!==0){var c=r.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),r.pending=n,n=Wl(t),ng(t,null,a),n}return ql(t,r,n,a),Wl(t)}function Io(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,J(t,a)}}function Rf(t,n){var a=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var c=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var v={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?c=f=v:f=f.next=v,a=a.next}while(a!==null);f===null?c=f=n:f=f.next=n}else c=f=n;a={baseState:r.baseState,firstBaseUpdate:c,lastBaseUpdate:f,shared:r.shared,callbacks:r.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var Cf=!1;function Bo(){if(Cf){var t=yr;if(t!==null)throw t}}function Fo(t,n,a,r){Cf=!1;var c=t.updateQueue;Ga=!1;var f=c.firstBaseUpdate,v=c.lastBaseUpdate,T=c.shared.pending;if(T!==null){c.shared.pending=null;var O=T,Q=O.next;O.next=null,v===null?f=Q:v.next=Q,v=O;var ct=t.alternate;ct!==null&&(ct=ct.updateQueue,T=ct.lastBaseUpdate,T!==v&&(T===null?ct.firstBaseUpdate=Q:T.next=Q,ct.lastBaseUpdate=O))}if(f!==null){var gt=c.baseState;v=0,ct=Q=O=null,T=f;do{var j=T.lane&-536870913,at=j!==T.lane;if(at?(Te&j)===j:(r&j)===j){j!==0&&j===Ns&&(Cf=!0),ct!==null&&(ct=ct.next={lane:0,tag:T.tag,payload:T.payload,callback:null,next:null});t:{var Ut=t,Yt=T;j=n;var pe=a;switch(Yt.tag){case 1:if(Ut=Yt.payload,typeof Ut=="function"){gt=Ut.call(pe,gt,j);break t}gt=Ut;break t;case 3:Ut.flags=Ut.flags&-65537|128;case 0:if(Ut=Yt.payload,j=typeof Ut=="function"?Ut.call(pe,gt,j):Ut,j==null)break t;gt=P({},gt,j);break t;case 2:Ga=!0}}j=T.callback,j!==null&&(t.flags|=64,at&&(t.flags|=8192),at=c.callbacks,at===null?c.callbacks=[j]:at.push(j))}else at={lane:j,tag:T.tag,payload:T.payload,callback:T.callback,next:null},ct===null?(Q=ct=at,O=gt):ct=ct.next=at,v|=j;if(T=T.next,T===null){if(T=c.shared.pending,T===null)break;at=T,T=at.next,at.next=null,c.lastBaseUpdate=at,c.shared.pending=null}}while(!0);ct===null&&(O=gt),c.baseState=O,c.firstBaseUpdate=Q,c.lastBaseUpdate=ct,f===null&&(c.shared.lanes=0),Ka|=v,t.lanes=v,t.memoizedState=gt}}function xg(t,n){if(typeof t!="function")throw Error(s(191,t));t.call(n)}function Sg(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)xg(a[t],n)}var ka=Jt(null),rc=Jt(0);function Mg(t,n){t=va,se(rc,t),se(ka,n),va=t|n.baseLanes}function wf(){se(rc,va),se(ka,ka.current)}function Df(){va=rc.current,Lt(ka),Lt(rc)}var Cn=Jt(null),zn=null;function Ya(t){var n=t.alternate;se(wn,wn.current&1),se(Cn,t),zn===null&&(n===null||ka.current!==null||n.memoizedState!==null)&&(zn=t)}function Nf(t){se(wn,wn.current),se(Cn,t),zn===null&&(zn=t)}function Eg(t){t.tag===22?(se(wn,wn.current),se(Cn,t),zn===null&&(zn=t)):qa()}function qa(){se(wn,wn.current),se(Cn,Cn.current)}function ai(t){Lt(Cn),zn===t&&(zn=null),Lt(wn)}var wn=Jt(0);function Ho(t,n){se(Cn,Cn.current),se(wn,n)}function Uf(t){Lt(wn),Lt(Cn),zn===t&&(zn=null)}function oc(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||td(a)||ed(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var pa=0,de=null,Ve=null,hn=null,lc=!1,Mr=!1,zs=!1,cc=0,Go=0,Er=null,wS=0;function sn(){throw Error(s(321))}function Lf(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!ii(t[a],n[a]))return!1;return!0}function Of(t,n,a,r,c,f){return pa=f,de=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Tt.H=t===null||t.memoizedState===null?r_:o_,zs=!1,f=a(r,c),zs=!1,Mr&&(f=bg(n,a,r,c)),Tg(t),f}function Tg(t){Tt.H=gc;var n=Ve!==null&&Ve.next!==null;if(pa=0,hn=Ve=de=null,lc=!1,Go=0,Er=null,n)throw Error(s(300));t===null||dn||(t=t.dependencies,t!==null&&$l(t)&&(dn=!0))}function bg(t,n,a,r){de=t;var c=0;do{if(Mr&&(Er=null),Go=0,Mr=!1,25<=c)throw Error(s(301));if(c+=1,hn=Ve=null,t.updateQueue!=null){var f=t.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}Tt.H=IS,f=n(a,r)}while(Mr);return f}function DS(){var t=Tt.H,n=t.useState()[0];return n=typeof n.then=="function"?Vo(n):n,t=t.useState()[0],(Ve!==null?Ve.memoizedState:null)!==t&&(de.flags|=1024),n}function Pf(){var t=cc!==0;return cc=0,t}function zf(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function If(t){if(lc){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}lc=!1}pa=0,hn=Ve=de=null,Mr=!1,Go=cc=0,Er=null}function Gn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return hn===null?de.memoizedState=hn=t:hn=hn.next=t,hn}function cn(){if(Ve===null){var t=de.alternate;t=t!==null?t.memoizedState:null}else t=Ve.next;var n=hn===null?de.memoizedState:hn.next;if(n!==null)hn=n,Ve=t;else{if(t===null)throw de.alternate===null?Error(s(467)):Error(s(310));Ve=t,t={memoizedState:Ve.memoizedState,baseState:Ve.baseState,baseQueue:Ve.baseQueue,queue:Ve.queue,next:null},hn===null?de.memoizedState=hn=t:hn=hn.next=t}return hn}function uc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Vo(t){var n=Go;return Go+=1,Er===null&&(Er=[]),t=mg(Er,t,n),n=de,(hn===null?n.memoizedState:hn.next)===null&&(n=n.alternate,Tt.H=n===null||n.memoizedState===null?r_:o_),t}function fc(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Vo(t);if(t.$$typeof===ht)return;if(t.$$typeof===rt)return Rn(t)}throw Error(s(438,String(t)))}function Bf(t){var n=null,a=de.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=de.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(c){return c.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=uc(),de.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),r=0;r<t;r++)a[r]=fe;return n.index++,a}function ma(t,n){return typeof n=="function"?n(t):n}function hc(t){var n=cn();return Ff(n,Ve,t)}function Ff(t,n,a){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var c=t.baseQueue,f=r.pending;if(f!==null){if(c!==null){var v=c.next;c.next=f.next,f.next=v}n.baseQueue=c=f,r.pending=null}if(f=t.baseState,c===null)t.memoizedState=f;else{n=c.next;var T=v=null,O=null,Q=n,ct=!1;do{var gt=Q.lane&-536870913;if(gt!==Q.lane?(Te&gt)===gt:(pa&gt)===gt){var j=Q.revertLane;if(j===0)O!==null&&(O=O.next={lane:0,revertLane:0,gesture:null,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null}),gt===Ns&&(ct=!0);else if((pa&j)===j){Q=Q.next,j===Ns&&(ct=!0);continue}else gt={lane:0,revertLane:Q.revertLane,gesture:null,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null},O===null?(T=O=gt,v=f):O=O.next=gt,de.lanes|=j,Ka|=j;gt=Q.action,zs&&a(f,gt),f=Q.hasEagerState?Q.eagerState:a(f,gt)}else j={lane:gt,revertLane:Q.revertLane,gesture:Q.gesture,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null},O===null?(T=O=j,v=f):O=O.next=j,de.lanes|=gt,Ka|=gt;Q=Q.next}while(Q!==null&&Q!==n);if(O===null?v=f:O.next=T,!ii(f,t.memoizedState)&&(dn=!0,ct&&(a=yr,a!==null)))throw a;t.memoizedState=f,t.baseState=v,t.baseQueue=O,r.lastRenderedState=f}return c===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function Hf(t){var n=cn(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=t;var r=a.dispatch,c=a.pending,f=n.memoizedState;if(c!==null){a.pending=null;var v=c=c.next;do f=t(f,v.action),v=v.next;while(v!==c);ii(f,n.memoizedState)||(dn=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,r]}function Ag(t,n,a){var r=de,c=cn(),f=ve;if(f){if(a===void 0)throw Error(s(407));a=a()}else a=n();var v=!ii((Ve||c).memoizedState,a);if(v&&(c.memoizedState=a,dn=!0),c=c.queue,Xf(wg.bind(null,r,c,t),[t]),t=c.getSnapshot!==n||v||hn!==null&&(hn.memoizedState.tag&1)!==0,Tr(t?9:8,{destroy:void 0},Cg.bind(null,r,c,a,n),null),t){if(r.flags|=2048,qe===null)throw Error(s(349));f||(pa&127)!==0||Rg(r,n,a)}return a}function Rg(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=de.updateQueue,n===null?(n=uc(),de.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function Cg(t,n,a,r){n.value=a,n.getSnapshot=r,Dg(n)&&Ng(t)}function wg(t,n,a){return a(function(){Dg(n)&&Ng(t)})}function Dg(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!ii(t,a)}catch{return!0}}function Ng(t){var n=bs(t,2);n!==null&&Kn(n,t,2)}function Gf(t){var n=Gn();if(typeof t=="function"){var a=t;if(t=a(),zs){gn(!0);try{a()}finally{gn(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ma,lastRenderedState:t},n}function Ug(t,n,a,r){return t.baseState=a,Ff(t,Ve,typeof r=="function"?r:ma)}function NS(t,n,a,r,c){if(mc(t))throw Error(s(485));if(t=n.action,t!==null){var f={payload:c,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(v){f.listeners.push(v)}};Tt.T!==null?a(!0):f.isTransition=!1,r(f),a=n.pending,a===null?(f.next=n.pending=f,Lg(n,f)):(f.next=a.next,n.pending=a.next=f)}}function Lg(t,n){var a=n.action,r=n.payload,c=t.state;if(n.isTransition){var f=Tt.T,v={};v.types=f!==null?f.types:null,Tt.T=v;try{var T=a(c,r),O=Tt.S;O!==null&&O(v,T),Og(t,n,T)}catch(Q){Vf(t,n,Q)}finally{f!==null&&v.types!==null&&(f.types=v.types),Tt.T=f}}else try{f=a(c,r),Og(t,n,f)}catch(Q){Vf(t,n,Q)}}function Og(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){Pg(t,n,r)},function(r){return Vf(t,n,r)}):Pg(t,n,a)}function Pg(t,n,a){n.status="fulfilled",n.value=a,zg(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,Lg(t,a)))}function Vf(t,n,a){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,zg(n),n=n.next;while(n!==r)}t.action=null}function zg(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function Ig(t,n){return n}function Bg(t,n){if(ve){var a=qe.formState;if(a!==null){t:{var r=de;if(ve){if(Ke){e:{for(var c=Ke,f=xi;c.nodeType!==8;){if(!f){c=null;break e}if(c=Mi(c.nextSibling),c===null){c=null;break e}}f=c.data,c=f==="F!"||f==="F"?c:null}if(c){Ke=Mi(c.nextSibling),r=c.data==="F!";break t}}Ba(r)}r=!1}r&&(n=a[0])}}return a=Gn(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ig,lastRenderedState:n},a.queue=r,a=i_.bind(null,de,r),r.dispatch=a,r=Gf(!1),f=jf.bind(null,de,!1,r.queue),r=Gn(),c={state:n,dispatch:null,action:t,pending:null},r.queue=c,a=NS.bind(null,de,c,f,a),c.dispatch=a,r.memoizedState=t,[n,a,!1]}function Fg(t){var n=cn();return Hg(n,Ve,t)}function Hg(t,n,a){if(n=Ff(t,n,Ig)[0],t=hc(ma)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=Vo(n)}catch(v){throw v===xr?nc:v}else r=n;n=cn();var c=n.queue,f=c.dispatch;return a!==n.memoizedState&&(de.flags|=2048,Tr(9,{destroy:void 0},US.bind(null,c,a),null)),[r,f,t]}function US(t,n){t.action=n}function Gg(t){var n=cn(),a=Ve;if(a!==null)return Hg(n,a,t);cn(),n=n.memoizedState,a=cn();var r=a.queue.dispatch;return a.memoizedState=t,[n,r,!1]}function Tr(t,n,a,r){return t={tag:t,create:a,deps:r,inst:n,next:null},n=de.updateQueue,n===null&&(n=uc(),de.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(r=a.next,a.next=t,t.next=r,n.lastEffect=t),t}function Vg(){return cn().memoizedState}function dc(t,n,a,r){var c=Gn();de.flags|=t,c.memoizedState=Tr(1|n,{destroy:void 0},a,r===void 0?null:r)}function pc(t,n,a,r){var c=cn();r=r===void 0?null:r;var f=c.memoizedState.inst;Ve!==null&&r!==null&&Lf(r,Ve.memoizedState.deps)?c.memoizedState=Tr(n,f,a,r):(de.flags|=t,c.memoizedState=Tr(1|n,f,a,r))}function Xg(t,n){dc(8390656,8,t,n)}function Xf(t,n){pc(2048,8,t,n)}function LS(t){de.flags|=4;var n=de.updateQueue;if(n===null)n=uc(),de.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function kg(t){var n=cn().memoizedState;return LS({ref:n,nextImpl:t}),function(){if((Oe&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function Yg(t,n){return pc(4,2,t,n)}function qg(t,n){return pc(4,4,t,n)}function Wg(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function jg(t,n,a){a=a!=null?a.concat([t]):null,pc(4,4,Wg.bind(null,n,t),a)}function kf(){}function Zg(t,n){var a=cn();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&Lf(n,r[1])?r[0]:(a.memoizedState=[t,n],t)}function Kg(t,n){var a=cn();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&Lf(n,r[1]))return r[0];if(r=t(),zs){gn(!0);try{t()}finally{gn(!1)}}return a.memoizedState=[r,n],r}function Yf(t,n,a){return a===void 0||(pa&1073741824)!==0&&(Te&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=r0(),de.lanes|=t,Ka|=t,a)}function Qg(t,n,a,r){return ii(a,n)?a:ka.current!==null?(t=Yf(t,a,r),ii(t,n)||(dn=!0),t):(pa&106)===0||(pa&1073741824)!==0&&(Te&261930)===0?(dn=!0,t.memoizedState=a):(t=r0(),de.lanes|=t,Ka|=t,n)}function Jg(t,n,a,r,c){var f=qt.p;qt.p=f!==0&&8>f?f:8;var v=Tt.T,T={};T.types=v!==null?v.types:null,Tt.T=T,jf(t,!1,n,a);try{var O=c(),Q=Tt.S;if(Q!==null&&Q(T,O),O!==null&&typeof O=="object"&&typeof O.then=="function"){var ct=CS(O,r);Xo(t,n,ct,li(t))}else Xo(t,n,r,li(t))}catch(gt){Xo(t,n,{then:function(){},status:"rejected",reason:gt},li())}finally{qt.p=f,v!==null&&T.types!==null&&(v.types=T.types),Tt.T=v}}function OS(){}function qf(t,n,a,r){if(t.tag!==5)throw Error(s(476));var c=$g(t).queue;Jg(t,c,n,B,a===null?OS:function(){return t_(t),a(r)})}function $g(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:B,baseState:B,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ma,lastRenderedState:B},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ma,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function t_(t){var n=$g(t);n.next===null&&(n=t.alternate.memoizedState),Xo(t,n.next.queue,{},li())}function Wf(){return Rn(Xr)}function e_(){return cn().memoizedState}function n_(){return cn().memoizedState}function PS(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=li();t=Va(a);var r=Xa(n,t,a);r!==null&&(Kn(r,n,a),Io(r,n,a)),n={cache:Sf()},t.payload=n;return}n=n.return}}function zS(t,n,a){var r=li();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},mc(t)?a_(n,a):(a=hf(t,n,a,r),a!==null&&(Kn(a,t,r),s_(a,n,r)))}function i_(t,n,a){var r=li();Xo(t,n,a,r)}function Xo(t,n,a,r){var c={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(mc(t))a_(n,c);else{var f=t.alternate;if(t.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var v=n.lastRenderedState,T=f(v,a);if(c.hasEagerState=!0,c.eagerState=T,ii(T,v))return ql(t,n,c,0),qe===null&&Yl(),!1}catch{}if(a=hf(t,n,c,r),a!==null)return Kn(a,t,r),s_(a,n,r),!0}return!1}function jf(t,n,a,r){if(r={lane:2,revertLane:Bh(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},mc(t)){if(n)throw Error(s(479))}else n=hf(t,a,r,2),n!==null&&Kn(n,t,2)}function mc(t){var n=t.alternate;return t===de||n!==null&&n===de}function a_(t,n){Mr=lc=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function s_(t,n,a){if((a&4194048)!==0){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,J(t,a)}}var gc={readContext:Rn,use:fc,useCallback:sn,useContext:sn,useEffect:sn,useImperativeHandle:sn,useLayoutEffect:sn,useInsertionEffect:sn,useMemo:sn,useReducer:sn,useRef:sn,useState:sn,useDebugValue:sn,useDeferredValue:sn,useTransition:sn,useSyncExternalStore:sn,useId:sn,useHostTransitionStatus:sn,useFormState:sn,useActionState:sn,useOptimistic:sn,useMemoCache:sn,useCacheRefresh:sn,useEffectEvent:sn},r_={readContext:Rn,use:fc,useCallback:function(t,n){return Gn().memoizedState=[t,n===void 0?null:n],t},useContext:Rn,useEffect:Xg,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,dc(4194308,4,Wg.bind(null,n,t),a)},useLayoutEffect:function(t,n){return dc(4194308,4,t,n)},useInsertionEffect:function(t,n){dc(4,2,t,n)},useMemo:function(t,n){var a=Gn();n=n===void 0?null:n;var r=t();if(zs){gn(!0);try{t()}finally{gn(!1)}}return a.memoizedState=[r,n],r},useReducer:function(t,n,a){var r=Gn();if(a!==void 0){var c=a(n);if(zs){gn(!0);try{a(n)}finally{gn(!1)}}}else c=n;return r.memoizedState=r.baseState=c,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:c},r.queue=t,t=t.dispatch=zS.bind(null,de,t),[r.memoizedState,t]},useRef:function(t){var n=Gn();return t={current:t},n.memoizedState=t},useState:function(t){t=Gf(t);var n=t.queue,a=i_.bind(null,de,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:kf,useDeferredValue:function(t,n){var a=Gn();return Yf(a,t,n)},useTransition:function(){var t=Gf(!1);return t=Jg.bind(null,de,t.queue,!0,!1),Gn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var r=de,c=Gn();if(ve){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),qe===null)throw Error(s(349));(Te&127)!==0||Rg(r,n,a)}c.memoizedState=a;var f={value:a,getSnapshot:n};return c.queue=f,Xg(wg.bind(null,r,f,t),[t]),r.flags|=2048,Tr(9,{destroy:void 0},Cg.bind(null,r,f,a,n),null),a},useId:function(){var t=Gn(),n=qe.identifierPrefix;if(ve){var a=Xi,r=Vi;a=(r&~(1<<32-On(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=cc++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=wS++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:Wf,useFormState:Bg,useActionState:Bg,useOptimistic:function(t){var n=Gn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=jf.bind(null,de,!0,a),a.dispatch=n,[t,n]},useMemoCache:Bf,useCacheRefresh:function(){return Gn().memoizedState=PS.bind(null,de)},useEffectEvent:function(t){var n=Gn(),a={impl:t};return n.memoizedState=a,function(){if((Oe&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},o_={readContext:Rn,use:fc,useCallback:Zg,useContext:Rn,useEffect:Xf,useImperativeHandle:jg,useInsertionEffect:Yg,useLayoutEffect:qg,useMemo:Kg,useReducer:hc,useRef:Vg,useState:function(){return hc(ma)},useDebugValue:kf,useDeferredValue:function(t,n){var a=cn();return Qg(a,Ve.memoizedState,t,n)},useTransition:function(){var t=hc(ma)[0],n=cn().memoizedState;return[typeof t=="boolean"?t:Vo(t),n]},useSyncExternalStore:Ag,useId:e_,useHostTransitionStatus:Wf,useFormState:Fg,useActionState:Fg,useOptimistic:function(t,n){var a=cn();return Ug(a,Ve,t,n)},useMemoCache:Bf,useCacheRefresh:n_,useEffectEvent:kg},IS={readContext:Rn,use:fc,useCallback:Zg,useContext:Rn,useEffect:Xf,useImperativeHandle:jg,useInsertionEffect:Yg,useLayoutEffect:qg,useMemo:Kg,useReducer:Hf,useRef:Vg,useState:function(){return Hf(ma)},useDebugValue:kf,useDeferredValue:function(t,n){var a=cn();return Ve===null?Yf(a,t,n):Qg(a,Ve.memoizedState,t,n)},useTransition:function(){var t=Hf(ma)[0],n=cn().memoizedState;return[typeof t=="boolean"?t:Vo(t),n]},useSyncExternalStore:Ag,useId:e_,useHostTransitionStatus:Wf,useFormState:Gg,useActionState:Gg,useOptimistic:function(t,n){var a=cn();return Ve!==null?Ug(a,Ve,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:Bf,useCacheRefresh:n_,useEffectEvent:kg};function Zf(t,n,a,r){n=t.memoizedState,a=a(r,n),a=a==null?n:P({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var Kf={enqueueSetState:function(t,n,a){t=t._reactInternals;var r=li(),c=Va(r);c.payload=n,a!=null&&(c.callback=a),n=Xa(t,c,r),n!==null&&(Kn(n,t,r),Io(n,t,r))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var r=li(),c=Va(r);c.tag=1,c.payload=n,a!=null&&(c.callback=a),n=Xa(t,c,r),n!==null&&(Kn(n,t,r),Io(n,t,r))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=li(),r=Va(a);r.tag=2,n!=null&&(r.callback=n),n=Xa(t,r,a),n!==null&&(Kn(n,t,a),Io(n,t,a))}};function l_(t,n,a,r,c,f,v){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,f,v):n.prototype&&n.prototype.isPureReactComponent?!wo(a,r)||!wo(c,f):!0}function c_(t,n,a,r){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==t&&Kf.enqueueReplaceState(n,n.state,null)}function Is(t,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(t=t.defaultProps){a===n&&(a=P({},a));for(var c in t)a[c]===void 0&&(a[c]=t[c])}return a}function u_(t){kl(t)}function f_(t){console.error(t)}function h_(t){kl(t)}function _c(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function d_(t,n,a){try{var r=t.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(c){setTimeout(function(){throw c})}}function Qf(t,n,a){return a=Va(a),a.tag=3,a.payload={element:null},a.callback=function(){_c(t,n)},a}function p_(t){return t=Va(t),t.tag=3,t}function m_(t,n,a,r){var c=a.type.getDerivedStateFromError;if(typeof c=="function"){var f=r.value;t.payload=function(){return c(f)},t.callback=function(){d_(n,a,r)}}var v=a.stateNode;v!==null&&typeof v.componentDidCatch=="function"&&(t.callback=function(){d_(n,a,r),typeof c!="function"&&(Qa===null?Qa=new Set([this]):Qa.add(this));var T=r.stack;this.componentDidCatch(r.value,{componentStack:T!==null?T:""})})}function BS(t,n,a,r,c){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&ws(n,a,c,!0),a=Cn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return zn===null?Bc():a.alternate===null&&rn===0&&(rn=3),a.flags&=-257,a.flags|=65536,a.lanes=c,r===ic?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),Ph(t,r,c)),!1;case 22:return a.flags|=65536,r===ic?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),Ph(t,r,c)),!1}throw Error(s(435,a.tag))}return Ph(t,r,c),Bc(),!1}if(ve)return n=Cn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=c,r!==_f&&(t=Error(s(422),{cause:r}),Uo(_i(t,a)))):(r!==_f&&(n=Error(s(423),{cause:r}),Uo(_i(n,a))),t=t.current.alternate,t.flags|=65536,c&=-c,t.lanes|=c,r=_i(r,a),c=Qf(t.stateNode,r,c),Rf(t,c),rn!==4&&(rn=2)),!1;var f=Error(s(520),{cause:r});if(f=_i(f,a),Qo===null?Qo=[f]:Qo.push(f),rn!==4&&(rn=2),n===null)return!0;r=_i(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=c&-c,a.lanes|=t,t=Qf(a.stateNode,r,t),Rf(a,t),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(Qa===null||!Qa.has(f))))return a.flags|=65536,c&=-c,a.lanes|=c,c=p_(c),m_(c,t,a,r),Rf(a,c),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var Jf=Error(s(461)),dn=!1;function vn(t,n,a,r){n.child=t===null?yg(n,null,a,r):Ps(n,t.child,a,r)}function g_(t,n,a,r,c){a=a.render;var f=n.ref;if("ref"in r){var v={};for(var T in r)T!=="ref"&&(v[T]=r[T])}else v=r;return Ds(n),r=Of(t,n,a,v,f,c),T=Pf(),t!==null&&!dn?(zf(t,n,c),ga(t,n,c)):(ve&&T&&Kl(n),n.flags|=1,vn(t,n,r,c),n.child)}function __(t,n,a,r,c){if(t===null){var f=a.type;return typeof f=="function"&&!df(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,v_(t,n,f,r,c)):(t=jl(a.type,null,r,n,n.mode,c),t.ref=n.ref,t.return=n,n.child=t)}if(f=t.child,!rh(t,c)){var v=f.memoizedProps;if(a=a.compare,a=a!==null?a:wo,a(v,r)&&t.ref===n.ref)return ga(t,n,c)}return n.flags|=1,t=ua(f,r),t.ref=n.ref,t.return=n,n.child=t}function v_(t,n,a,r,c){if(t!==null){var f=t.memoizedProps;if(wo(f,r)&&t.ref===n.ref)if(dn=!1,n.pendingProps=r=f,rh(t,c))(t.flags&131072)!==0&&(dn=!0);else return n.lanes=t.lanes,ga(t,n,c)}return $f(t,n,a,r,c)}function y_(t,n,a,r){var c=r.children,f=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,t!==null){for(r=n.child=t.child,c=0;r!==null;)c=c|r.lanes|r.childLanes,r=r.sibling;r=c&~f}else r=0,n.child=null;return x_(t,n,f,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&ec(n,f!==null?f.cachePool:null),f!==null?Mg(n,f):wf(),Eg(n);else return r=n.lanes=536870912,x_(t,n,f!==null?f.baseLanes|a:a,a,r)}else f!==null?(ec(n,f.cachePool),Mg(n,f),qa(),n.memoizedState=null):(t!==null&&ec(n,null),wf(),qa());return vn(t,n,c,a),n.child}function ko(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function x_(t,n,a,r,c){var f=Ef();return f=f===null?null:{parent:fn._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},t!==null&&ec(n,null),wf(),Eg(n),t!==null&&ws(t,n,r,!0),n.childLanes=c,null}function vc(t,n){return n=yc({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function S_(t,n,a){return Ps(n,t.child,null,a),t=vc(n,n.pendingProps),t.flags|=2,ai(n),n.memoizedState=null,t}function FS(t,n,a){var r=n.pendingProps,c=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(ve){if(r.mode==="hidden")return t=vc(n,r),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},ko(null,t);if(Nf(n),(t=Ke)?(t=W0(t,xi),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:za!==null?{id:Vi,overflow:Xi}:null,retryLane:536870912,hydrationErrors:null},a=ag(t),a.return=n,n.child=a,En=n,Ke=null)):t=null,t===null)throw Ba(n);return n.lanes=536870912,null}return vc(n,r)}var f=t.memoizedState;if(f!==null){var v=f.dehydrated;if(Nf(n),c)if(n.flags&256)n.flags&=-257,n=S_(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(s(558));else if(dn||ws(t,n,a,!1),c=(a&t.childLanes)!==0,dn||c){if(ka.current===null){if(r=qe,r!==null&&(v=ut(r,a),v!==0&&v!==f.retryLane))throw f.retryLane=v,bs(t,v),Kn(r,t,v),Jf;Bc()}n=S_(t,n,a)}else t=f.treeContext,Ke=Mi(v.nextSibling),En=n,ve=!0,Ia=null,xi=!1,t!==null&&og(n,t),n=vc(n,r),n.flags|=134221824;return n}return t=ua(t.child,{mode:r.mode,children:r.children}),t.ref=n.ref,n.child=t,t.return=n,t}function br(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function $f(t,n,a,r,c){return Ds(n),a=Of(t,n,a,r,void 0,c),r=Pf(),t!==null&&!dn?(zf(t,n,c),ga(t,n,c)):(ve&&r&&Kl(n),n.flags|=1,vn(t,n,a,c),n.child)}function M_(t,n,a,r,c,f){return Ds(n),n.updateQueue=null,a=bg(n,r,a,c),Tg(t),r=Pf(),t!==null&&!dn?(zf(t,n,f),ga(t,n,f)):(ve&&r&&Kl(n),n.flags|=1,vn(t,n,a,f),n.child)}function E_(t,n,a,r,c){if(Ds(n),n.stateNode===null){var f=mr,v=a.contextType;typeof v=="object"&&v!==null&&(f=Rn(v)),f=new a(r,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=Kf,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=r,f.state=n.memoizedState,f.refs={},bf(n),v=a.contextType,f.context=typeof v=="object"&&v!==null?Rn(v):mr,f.state=n.memoizedState,v=a.getDerivedStateFromProps,typeof v=="function"&&(Zf(n,a,v,r),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(v=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),v!==f.state&&Kf.enqueueReplaceState(f,f.state,null),Fo(n,r,f,c),Bo(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(t===null){f=n.stateNode;var T=n.memoizedProps,O=Is(a,T);f.props=O;var Q=f.context,ct=a.contextType;v=mr,typeof ct=="object"&&ct!==null&&(v=Rn(ct));var gt=a.getDerivedStateFromProps;ct=typeof gt=="function"||typeof f.getSnapshotBeforeUpdate=="function",T=n.pendingProps!==T,ct||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(T||Q!==v)&&c_(n,f,r,v),Ga=!1;var j=n.memoizedState;f.state=j,Fo(n,r,f,c),Bo(),Q=n.memoizedState,T||j!==Q||Ga?(typeof gt=="function"&&(Zf(n,a,gt,r),Q=n.memoizedState),(O=Ga||l_(n,a,O,r,j,Q,v))?(ct||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=Q),f.props=r,f.state=Q,f.context=v,r=O):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{f=n.stateNode,Af(t,n),v=n.memoizedProps,ct=Is(a,v),f.props=ct,gt=n.pendingProps,j=f.context,Q=a.contextType,O=mr,typeof Q=="object"&&Q!==null&&(O=Rn(Q)),T=a.getDerivedStateFromProps,(Q=typeof T=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(v!==gt||j!==O)&&c_(n,f,r,O),Ga=!1,j=n.memoizedState,f.state=j,Fo(n,r,f,c),Bo();var at=n.memoizedState;v!==gt||j!==at||Ga||t!==null&&t.dependencies!==null&&$l(t.dependencies)?(typeof T=="function"&&(Zf(n,a,T,r),at=n.memoizedState),(ct=Ga||l_(n,a,ct,r,j,at,O)||t!==null&&t.dependencies!==null&&$l(t.dependencies))?(Q||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(r,at,O),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(r,at,O)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||v===t.memoizedProps&&j===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||v===t.memoizedProps&&j===t.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=at),f.props=r,f.state=at,f.context=O,r=ct):(typeof f.componentDidUpdate!="function"||v===t.memoizedProps&&j===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||v===t.memoizedProps&&j===t.memoizedState||(n.flags|=1024),r=!1)}return f=r,br(t,n),r=(n.flags&128)!==0,f||r?(f=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,t!==null&&r?(n.child=Ps(n,t.child,null,c),n.child=Ps(n,null,a,c)):vn(t,n,a,c),n.memoizedState=f.state,t=n.child):t=ga(t,n,c),t}function T_(t,n,a,r){return Rs(),n.flags|=256,vn(t,n,a,r),n.child}var th={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function eh(t){return{baseLanes:t,cachePool:dg()}}function nh(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=oi),t}function b_(t,n,a){var r=n.pendingProps,c=!1,f=(n.flags&128)!==0,v;if((v=f)||(v=t!==null&&t.memoizedState===null?!1:(wn.current&2)!==0),v&&(c=!0,n.flags&=-129),v=(n.flags&32)!==0,n.flags&=-33,t===null){if(ve){if(c?Ya(n):qa(),(t=Ke)?(t=W0(t,xi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:za!==null?{id:Vi,overflow:Xi}:null,retryLane:536870912,hydrationErrors:null},a=ag(t),a.return=n,n.child=a,En=n,Ke=null)):t=null,t===null)throw Ba(n);return ed(t)?n.lanes=32:n.lanes=536870912,null}return f=r.children,r=r.fallback,c?(qa(),c=n.mode,f=yc({mode:"hidden",children:f},c),r=As(r,c,a,null),f.return=n,r.return=n,f.sibling=r,n.child=f,r=n.child,r.memoizedState=eh(a),r.childLanes=nh(t,v,a),n.memoizedState=th,ko(null,r)):(Ya(n),ih(n,f))}var T=t.memoizedState;if(T!==null){var O=T.dehydrated;if(O!==null)return HS(t,n,f,v,r,O,T,a)}return c?(qa(),c=r.fallback,f=n.mode,T=t.child,O=T.sibling,r=ua(T,{mode:"hidden",children:r.children}),r.subtreeFlags=T.subtreeFlags&1206910976,O!==null?c=ua(O,c):(c=As(c,f,a,null),c.flags|=2),c.return=n,r.return=n,r.sibling=c,n.child=r,ko(null,r),r=n.child,c=t.child.memoizedState,c===null?c=eh(a):(f=c.cachePool,f!==null?(T=fn._currentValue,f=f.parent!==T?{parent:T,pool:T}:f):f=dg(),c={baseLanes:c.baseLanes|a,cachePool:f}),r.memoizedState=c,r.childLanes=nh(t,v,a),n.memoizedState=th,ko(t.child,r)):(Ya(n),a=t.child,t=a.sibling,a=ua(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,t!==null&&(v=n.deletions,v===null?(n.deletions=[t],n.flags|=16):v.push(t)),n.child=a,n.memoizedState=null,a)}function ih(t,n){return n=yc({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function yc(t,n){return t=qn(22,t,null,n),t.lanes=0,t}function xc(t,n,a){return Ps(n,t.child,null,a),t=ih(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function HS(t,n,a,r,c,f,v,T){if(a)return n.flags&256?(Ya(n),n.flags&=-257,xc(t,n,T)):n.memoizedState!==null?(qa(),n.child=t.child,n.flags|=128,null):(qa(),f=c.fallback,v=n.mode,c=yc({mode:"visible",children:c.children},v),f=As(f,v,T,null),f.flags|=2,c.return=n,f.return=n,c.sibling=f,n.child=c,Ps(n,t.child,null,T),c=n.child,c.memoizedState=eh(T),c.childLanes=nh(t,r,T),n.memoizedState=th,ko(null,c));if(Ya(n),ed(f)){if(r=f.nextSibling&&f.nextSibling.dataset,r)var O=r.dgst;return r=O,r!==""&&(c=Error(s(419)),c.stack="",c.digest=r,Uo({value:c,source:null,stack:null})),xc(t,n,T)}if(dn||ws(t,n,T,!1),r=(T&t.childLanes)!==0,dn||r){if(ka.current!==null)return xc(t,n,T);if(r=qe,r!==null&&(c=ut(r,T),c!==0&&c!==v.retryLane))throw v.retryLane=c,bs(t,c),Kn(r,t,c),Jf;return td(f)||Bc(),xc(t,n,T)}return td(f)?(n.flags|=192,n.child=t.child,null):(t=v.treeContext,Ke=Mi(f.nextSibling),En=n,ve=!0,Ia=null,xi=!1,t!==null&&og(n,t),n=ih(n,c.children),n.flags|=134221824,n)}function A_(t,n,a){t.lanes|=n;var r=t.alternate;r!==null&&(r.lanes|=n),Jl(t.return,n,a)}function R_(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&oc(a)===null&&(n=t),t=t.sibling}return n}function Sc(t,n,a,r,c,f){var v=t.memoizedState;v===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:c,treeForkCount:f}:(v.isBackwards=n,v.rendering=null,v.renderingStartTime=0,v.last=r,v.tail=a,v.tailMode=c,v.treeForkCount=f)}function ah(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function sh(t,n,a){var r=n.pendingProps,c=r.revealOrder,f=r.tail;r=r.children;var v=wn.current;if(n.flags&128)return Ho(n,v),null;var T=(v&2)!==0;if(T?(v=v&1|2,n.flags|=128):v&=1,Ho(n,v),c==="backwards"&&t!==null?(ah(t),vn(t,n,r,a),ah(t)):vn(t,n,r,a),r=ve?No:0,!T&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&A_(t,a,n);else if(t.tag===19)A_(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(c){case"backwards":a=R_(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null,ah(n)),Sc(n,!0,c,null,f,r);break;case"unstable_legacy-backwards":for(a=null,c=n.child,n.child=null;c!==null;){if(t=c.alternate,t!==null&&oc(t)===null){n.child=c;break}t=c.sibling,c.sibling=a,a=c,c=t}Sc(n,!0,a,null,f,r);break;case"together":Sc(n,!1,null,null,void 0,r);break;case"independent":n.memoizedState=null;break;default:a=R_(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null),Sc(n,!1,c,a,f,r)}return n.child}function C_(t,n,a){var r=n.pendingProps;return Fa(n,n.type,r.value),vn(t,n,r.children,a),n.child}function ga(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),Ka|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(ws(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(s(153));if(n.child!==null){for(t=n.child,a=ua(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=ua(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function rh(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&$l(t)))}function GS(t,n,a){switch(n.tag){case 3:U(n,n.stateNode.containerInfo),Fa(n,fn,t.memoizedState.cache),Rs();break;case 27:case 5:ot(n);break;case 4:U(n,n.stateNode.containerInfo);break;case 10:Fa(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Nf(n),null;break;case 13:var r=n.memoizedState;if(r!==null){if(r.dehydrated!==null)return Ya(n),n.flags|=128,null;r=ws(t,n,a,!1);var c=n.child.childLanes;return r||(a&c)!==0?b_(t,n,a):(Ya(n),t=ga(t,n,a),t!==null?t.sibling:null)}Ya(n);break;case 19:if(n.flags&128)return sh(t,n,a);if(c=(t.flags&128)!==0,r=(a&n.childLanes)!==0,r||(ws(t,n,a,!1),r=(a&n.childLanes)!==0),c){if(r)return sh(t,n,a);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),Ho(n,wn.current),r)break;return null;case 22:return n.lanes=0,y_(t,n,a,n.pendingProps);case 24:Fa(n,fn,t.memoizedState.cache)}return ga(t,n,a)}function w_(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)dn=!0;else{if(!rh(t,a)&&(n.flags&128)===0)return dn=!1,GS(t,n,a);dn=(t.flags&131072)!==0}else dn=!1,ve&&(n.flags&1048576)!==0&&rg(n,No,n.index);switch(n.lanes=0,n.tag){case 16:t:{var r=n.pendingProps;if(t=Ls(n.elementType),n.type=t,typeof t=="function")df(t)?(r=Is(t,r),n.tag=1,n=E_(null,n,t,r,a)):(n.tag=0,n=$f(null,n,t,r,a));else{if(t!=null){var c=t.$$typeof;if(c===G){n.tag=11,n=g_(null,n,t,r,a);break t}else if(c===vt){n.tag=14,n=__(null,n,t,r,a);break t}else if(c===rt){n.tag=10,n.type=t,n=C_(null,n,a);break t}}throw n=xt(t)||t,Error(s(306,n,""))}}return n;case 0:return $f(t,n,n.type,n.pendingProps,a);case 1:return r=n.type,c=Is(r,n.pendingProps),E_(t,n,r,c,a);case 3:t:{if(U(n,n.stateNode.containerInfo),t===null)throw Error(s(387));r=n.pendingProps;var f=n.memoizedState;c=f.element,Af(t,n),Fo(n,r,null,a);var v=n.memoizedState;if(r=v.cache,Fa(n,fn,r),r!==f.cache&&xf(n,[fn],a,!0),Bo(),r=v.element,f.isDehydrated)if(f={element:r,isDehydrated:!1,cache:v.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=T_(t,n,r,a);break t}else if(r!==c){c=_i(Error(s(424)),n),Uo(c),n=T_(t,n,r,a);break t}else for(t=n.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,Ke=Mi(t.firstChild),En=n,ve=!0,Ia=null,xi=!0,a=yg(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling;else{if(Rs(),r===c){n=ga(t,n,a);break t}vn(t,n,r,a)}n=n.child}return n;case 26:return br(t,n),t===null?(a=tv(n.type,null,n.pendingProps,null))?n.memoizedState=a:ve||(n.stateNode=L0(n.type,n.pendingProps,Ye.current,n)):n.memoizedState=tv(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return ot(n),t===null&&ve&&(r=n.stateNode=K0(n.type,n.pendingProps,Ye.current),En=n,xi=!0,c=Ke,ts(n.type)?(nd=c,Ke=Mi(r.firstChild)):Ke=c),vn(t,n,n.pendingProps.children,a),br(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&ve&&((c=r=Ke)&&(r=PM(r,n.type,n.pendingProps,xi),r!==null?(n.stateNode=r,En=n,Ke=Mi(r.firstChild),xi=!1,c=!0):c=!1),c||Ba(n)),ot(n),c=n.type,f=n.pendingProps,v=t!==null?t.memoizedProps:null,r=f.children,Wh(c,f)?r=null:v!==null&&Wh(c,v)&&(n.flags|=32),n.memoizedState!==null&&(c=Of(t,n,DS,null,null,a),Xr._currentValue=c),br(t,n),vn(t,n,r,a),n.child;case 6:return t===null&&ve&&((t=a=Ke)&&(a=zM(a,n.pendingProps,xi),a!==null?(n.stateNode=a,En=n,Ke=null,t=!0):t=!1),t||Ba(n)),null;case 13:return b_(t,n,a);case 4:return U(n,n.stateNode.containerInfo),r=n.pendingProps,t===null?n.child=Ps(n,null,r,a):vn(t,n,r,a),n.child;case 11:return g_(t,n,n.type,n.pendingProps,a);case 7:return r=n.pendingProps,br(t,n),vn(t,n,r,a),n.child;case 8:return vn(t,n,n.pendingProps.children,a),n.child;case 12:return vn(t,n,n.pendingProps.children,a),n.child;case 10:return C_(t,n,a);case 9:return c=n.type._context,r=n.pendingProps.children,Ds(n),c=Rn(c),r=r(c),n.flags|=1,vn(t,n,r,a),n.child;case 14:return __(t,n,n.type,n.pendingProps,a);case 15:return v_(t,n,n.type,n.pendingProps,a);case 19:return sh(t,n,a);case 31:return FS(t,n,a);case 22:return y_(t,n,a,n.pendingProps);case 24:return Ds(n),r=Rn(fn),t===null?(c=Ef(),c===null&&(c=qe,f=Sf(),c.pooledCache=f,f.refCount++,f!==null&&(c.pooledCacheLanes|=a),c=f),n.memoizedState={parent:r,cache:c},bf(n),Fa(n,fn,c)):((t.lanes&a)!==0&&(Af(t,n),Fo(n,null,null,a),Bo()),c=t.memoizedState,f=n.memoizedState,c.parent!==r?(c={parent:r,cache:r},n.memoizedState=c,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=c),Fa(n,fn,r)):(r=f.cache,Fa(n,fn,r),r!==c.cache&&xf(n,[fn],a,!0))),vn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=n.pendingProps,r.name!=null&&r.name!=="auto"?n.flags|=t===null?18882560:18874368:ve&&Kl(n),t!==null&&t.memoizedProps.name!==r.name?n.flags|=4194816:br(t,n),vn(t,n,r.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function _a(t){t.flags|=4}function oh(t,n,a,r,c){var f;if((f=(t.mode&32)!==0)&&(f=a===null?av(n,r):av(n,r)&&(r.src!==a.src||r.srcSet!==a.srcSet)),f){if(t.flags|=16777216,(c&335544128)===c)if(t.stateNode.complete)t.flags|=8192;else if(u0())t.flags|=8192;else throw Os=ic,Tf}else t.flags&=-16777217}function D_(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!sv(n))if(u0())t.flags|=8192;else throw Os=ic,Tf}function Mc(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Ol():536870912,t.lanes|=n,Dr|=n)}function Yo(t,n){if(!ve)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function Qe(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,r=0;if(n)for(var c=t.child;c!==null;)a|=c.lanes|c.childLanes,r|=c.subtreeFlags&1206910976,r|=c.flags&1206910976,c.return=t,c=c.sibling;else for(c=t.child;c!==null;)a|=c.lanes|c.childLanes,r|=c.subtreeFlags,r|=c.flags,c.return=t,c=c.sibling;return t.subtreeFlags|=r,t.childLanes=a,n}function VS(t,n,a){var r=n.pendingProps;switch(gf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Qe(n),null;case 1:return Qe(n),null;case 3:return a=n.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),da(fn),b(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(vr(n)?_a(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,vf())),Qe(n),null;case 26:var c=n.type,f=n.memoizedState;return t===null?(_a(n),f!==null?(Qe(n),D_(n,f)):(Qe(n),oh(n,c,null,r,a))):f?f!==t.memoizedState?(_a(n),Qe(n),D_(n,f)):(Qe(n),n.flags&=-16777217):(t=t.memoizedProps,t!==r&&_a(n),Qe(n),oh(n,c,t,r,a)),null;case 27:if(mt(n),a=Ye.current,c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&_a(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Qe(n),n.subtreeFlags&=-33554433,null}t=Ft.current,vr(n)?lg(n):(t=K0(c,r,a),n.stateNode=t,_a(n))}return Qe(n),n.subtreeFlags&=-33554433,null;case 5:if(mt(n),c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&_a(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Qe(n),n.subtreeFlags&=-33554433,null}if(f=Ft.current,vr(n))lg(n);else{var v=nl(Ye.current);switch(f){case 1:f=v.createElementNS("http://www.w3.org/2000/svg",c);break;case 2:f=v.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;default:switch(c){case"svg":f=v.createElementNS("http://www.w3.org/2000/svg",c);break;case"math":f=v.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;case"script":f=v.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof r.is=="string"?v.createElement("select",{is:r.is}):v.createElement("select"),r.multiple?f.multiple=!0:r.size&&(f.size=r.size);break;default:f=typeof r.is=="string"?v.createElement(c,{is:r.is}):v.createElement(c)}}f[Dt]=n,f[kt]=r;t:for(v=n.child;v!==null;){if(v.tag===5||v.tag===6)f.appendChild(v.stateNode);else if(v.tag!==4&&v.tag!==27&&v.child!==null){v.child.return=v,v=v.child;continue}if(v===n)break t;for(;v.sibling===null;){if(v.return===null||v.return===n)break t;v=v.return}v.sibling.return=v.return,v=v.sibling}n.stateNode=f;t:switch(Nn(f,c,r),c){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&_a(n)}}return Qe(n),n.subtreeFlags&=-33554433,oh(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==r&&_a(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(t=Ye.current,vr(n)){if(t=n.stateNode,a=n.memoizedProps,r=null,c=En,c!==null)switch(c.tag){case 27:case 5:r=c.memoizedProps}t[Dt]=n,t=!!(t.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||w0(t.nodeValue,a)),t||Ba(n,!0)}else t=nl(t).createTextNode(r),t[Dt]=n,n.stateNode=t}return Qe(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(r=vr(n),a!==null){if(t===null){if(!r)throw Error(s(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[Dt]=n}else Rs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Qe(n),t=!1}else a=vf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(ai(n),n):(ai(n),null);if((n.flags&128)!==0)throw Error(s(558))}return Qe(n),null;case 13:if(r=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(c=vr(n),r!==null&&r.dehydrated!==null){if(t===null){if(!c)throw Error(s(318));if(c=n.memoizedState,c=c!==null?c.dehydrated:null,!c)throw Error(s(317));c[Dt]=n}else Rs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Qe(n),c=!1}else c=vf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=c),c=!0;if(!c)return n.flags&256?(ai(n),n):(ai(n),null)}return ai(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,t=t!==null&&t.memoizedState!==null,a&&(r=n.child,c=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(c=r.alternate.memoizedState.cachePool.pool),f=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(f=r.memoizedState.cachePool.pool),f!==c&&(r.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),Mc(n,n.updateQueue),Qe(n),null);case 4:return b(),t===null&&Vh(n.stateNode.containerInfo),n.flags|=67108864,Qe(n),null;case 10:return da(n.type),Qe(n),null;case 19:if(Uf(n),r=n.memoizedState,r===null)return Qe(n),null;if(c=(n.flags&128)!==0,f=r.rendering,f===null)if(c)Yo(r,!1);else{if(rn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(f=oc(t),f!==null){for(n.flags|=128,Yo(r,!1),t=f.updateQueue,n.updateQueue=t,Mc(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)ig(a,t),a=a.sibling;return Ho(n,wn.current&1|2),ve&&fa(n,r.treeForkCount),n.child}t=t.sibling}r.tail!==null&&k()>Oc&&(n.flags|=128,c=!0,Yo(r,!1),n.lanes=4194304)}else{if(!c)if(t=oc(f),t!==null){if(n.flags|=128,c=!0,t=t.updateQueue,n.updateQueue=t,Mc(n,t),Yo(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!f.alternate&&!ve)return Qe(n),null}else 2*k()-r.renderingStartTime>Oc&&a!==536870912&&(n.flags|=128,c=!0,Yo(r,!1),n.lanes=4194304);r.isBackwards?(f.sibling=n.child,n.child=f):(t=r.last,t!==null?t.sibling=f:n.child=f,r.last=f)}if(r.tail!==null){t=r.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return r.rendering=t,r.tail=t.sibling,r.renderingStartTime=k(),t.sibling=null,f=wn.current,f=c?f&1|2:f&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!a||ve?Ho(n,f):(a=f,se(Cn,n),se(wn,a),zn===null&&(zn=n)),ve&&fa(n,r.treeForkCount),t}return Qe(n),null;case 22:case 23:return ai(n),Df(),r=n.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(Qe(n),n.subtreeFlags&6&&(n.flags|=8192)):Qe(n),a=n.updateQueue,a!==null&&Mc(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),t!==null&&Lt(Us),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),da(fn),Qe(n),null;case 25:return null;case 30:return n.flags|=33554432,Qe(n),null}throw Error(s(156,n.tag))}function XS(t,n){switch(gf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return da(fn),b(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return mt(n),null;case 31:if(n.memoizedState!==null){if(ai(n),n.alternate===null)throw Error(s(340));Rs()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(ai(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(s(340));Rs()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return Uf(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return b(),null;case 10:return da(n.type),null;case 22:case 23:return ai(n),Df(),t!==null&&Lt(Us),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return da(fn),null;case 25:return null;default:return null}}function N_(t,n){switch(gf(n),n.tag){case 3:da(fn),b();break;case 26:case 27:case 5:mt(n);break;case 4:b();break;case 31:n.memoizedState!==null&&ai(n);break;case 13:ai(n);break;case 19:Uf(n);break;case 10:da(n.type);break;case 22:case 23:ai(n),Df(),t!==null&&Lt(Us);break;case 24:da(fn)}}function qo(t,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var c=r.next;a=c;do{if((a.tag&t)===t){r=void 0;var f=a.create,v=a.inst;r=f(),v.destroy=r}a=a.next}while(a!==c)}}catch(T){Be(n,n.return,T)}}function Wa(t,n,a){try{var r=n.updateQueue,c=r!==null?r.lastEffect:null;if(c!==null){var f=c.next;r=f;do{if((r.tag&t)===t){var v=r.inst,T=v.destroy;if(T!==void 0){v.destroy=void 0,c=n;var O=a,Q=T;try{Q()}catch(ct){Be(c,O,ct)}}}r=r.next}while(r!==f)}}catch(ct){Be(n,n.return,ct)}}function U_(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{Sg(n,a)}catch(r){Be(t,t.return,r)}}}function L_(t,n,a){a.props=Is(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(r){Be(t,n,r)}}function ki(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:var c=t.stateNode,f=la(t.memoizedProps,c);(c.ref===null||c.ref.name!==f)&&(c.ref=H0(f)),r=c.ref;break;case 7:if(t.stateNode===null){var v=new ci(t);p(t.child,!1,LM,v,void 0,void 0),t.stateNode=v}r=t.stateNode;break;default:r=t.stateNode}typeof a=="function"?t.refCleanup=a(r):a.current=r}}catch(T){Be(t,n,T)}}function Dn(t,n){var a=t.ref,r=t.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(c){Be(t,n,c)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(c){Be(t,n,c)}else a.current=null}function Ec(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)q0(t.stateNode,n[a])}function O_(t){for(var n=t.return;n!==null&&(ch(n)&&q0(t.stateNode,n.stateNode),!lh(n));)n=n.return}function Wo(t){for(var n=t.return;n!==null&&(ch(n)&&OM(t.stateNode,n.stateNode),!lh(n));)n=n.return}function lh(t){return t.tag===5||t.tag===3||t.tag===27}function ch(t){return t&&t.tag===7&&t.stateNode!==null}function uh(t){var n=t.type,a=t.memoizedProps,r=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break t;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(c){Be(t,t.return,c)}}function fh(t,n,a){try{var r=t.stateNode;mM(r,t.type,a,n),r[kt]=n}catch(c){Be(t,t.return,c)}}function P_(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&ts(t.type)||t.tag===4}function hh(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||P_(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&ts(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function dh(t,n,a,r){var c=t.tag;if(c===5||c===6)c=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(c,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(c),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Gi)),Ec(t,r),De=!0;else if(c!==4&&(c===27&&(Ec(t,r),r=null,ts(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(dh(t,n,a,r),t=t.sibling;t!==null;)dh(t,n,a,r),t=t.sibling}function Tc(t,n,a,r){var c=t.tag;if(c===5||c===6)c=t.stateNode,n?a.insertBefore(c,n):a.appendChild(c),Ec(t,r),De=!0;else if(c!==4&&(c===27&&(Ec(t,r),r=null,ts(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(Tc(t,n,a,r),t=t.sibling;t!==null;)Tc(t,n,a,r),t=t.sibling}function z_(t){var n=t.stateNode,a=t.memoizedProps;try{for(var r=t.type,c=n.attributes;c.length;)n.removeAttributeNode(c[0]);Nn(n,r,a),n[Dt]=t,n[kt]=a}catch(f){Be(t,t.return,f)}}var bc=!1,si=null;function I_(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(bc=!0)}var Yi=null;function B_(){var t=Yi;return Yi=null,t}var Wn=0;function Ar(t,n,a,r,c){return Wn=0,F_(t.child,n,a,r,c)}function F_(t,n,a,r,c){for(var f=!1;t!==null;){if(t.tag===5){var v=t.stateNode;if(r!==null){var T=Kh(v);r.push(T),T.view&&(f=!0)}else f||Kh(v).view&&(f=!0);bc=!0,B0(v,Wn===0?n:n+"_"+Wn,a),Wn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&c||F_(t.child,n,a,r,c)&&(f=!0));t=t.sibling}return f}function qi(t,n){for(;t!==null;)t.tag===5?F0(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||qi(t.child,n)),t=t.sibling}function Ac(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Ac(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=ca(n.default,n.share),n!=="none"&&(Ar(t,a,n,null,!1)||qi(t.child,!1))}t=t.sibling}}function ph(t,n){if(t.tag===30){var a=t.stateNode,r=t.memoizedProps,c=la(r,a),f=ca(r.default,a.paired?r.share:r.enter);f!=="none"?Ar(t,c,f,null,!1)?(Ac(t),a.paired||n||Or(t,r.onEnter)):qi(t.child,!1):Ac(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)ph(t,n),t=t.sibling;else Ac(t)}function mh(t){if(si!==null&&si.size!==0){var n=si;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,r=a.name;if(r!=null&&r!=="auto"){var c=n.get(r);if(c!==void 0){var f=ca(a.default,a.share);if(f!=="none"&&(Ar(t,r,f,null,!1)?(f=t.stateNode,c.paired=f,f.paired=c,Or(t,a.onShare)):qi(t.child,!1)),n.delete(r),n.size===0)break}}}mh(t)}t=t.sibling}}}function gh(t){if(t.tag===30){var n=t.memoizedProps,a=la(n,t.stateNode),r=si!==null?si.get(a):void 0,c=ca(n.default,r!==void 0?n.share:n.exit);c!=="none"&&(Ar(t,a,c,null,!1)?r!==void 0?(c=t.stateNode,r.paired=c,c.paired=r,si.delete(a),Or(t,n.onShare)):Or(t,n.onExit):qi(t.child,!1)),si!==null&&mh(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)gh(t),t=t.sibling;else si!==null&&mh(t)}function H_(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=la(n,t.stateNode);n=ca(n.default,n.update),t.flags&=-5,n!=="none"&&Ar(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&H_(t);t=t.sibling}}function _h(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,qi(t.child,!1))}_h(t)}t=t.sibling}}function Rc(t){if(t.tag===30)t.stateNode.paired=null,qi(t.child,!1),_h(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Rc(t),t=t.sibling;else _h(t)}function G_(t){for(t=t.child;t!==null;)t.tag===30?qi(t.child,!1):(t.subtreeFlags&33554432)!==0&&G_(t),t=t.sibling}function vh(t,n,a,r,c,f,v){for(var T=!1;n!==null;){if(n.tag===5){var O=n.stateNode;if(f!==null&&Wn<f.length){var Q=f[Wn],ct=Kh(O);(Q.view||ct.view)&&(T=!0);var gt;if(gt=(t.flags&4)===0)if(ct.clip)gt=!0;else{gt=Q.rect;var j=ct.rect;gt=gt.y!==j.y||gt.x!==j.x||gt.height!==j.height||gt.width!==j.width}gt&&(t.flags|=4),ct.abs?ct=!Q.abs:(Q=Q.rect,ct=ct.rect,ct=Q.height!==ct.height||Q.width!==ct.width),ct&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&B0(O,Wn===0?a:a+"_"+Wn,c),T&&(t.flags&4)!==0||(Yi===null&&(Yi=[]),Yi.push(O,Wn===0?r:r+"_"+Wn,n.memoizedProps)),Wn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&v?t.flags|=n.flags&32:vh(t,n.child,a,r,c,f,v)&&(T=!0));n=n.sibling}return T}function V_(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,r=t.stateNode,c=la(a,r),f=ca(a.default,a.update),v;v=t.memoizedState,t.memoizedState=null,r=t;var T=t.child;Wn=0,c=vh(r,T,c,c,f,v,!1),(t.flags&4)!==0&&c&&Or(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&V_(t);t=t.sibling}}var Tn=!1,ze=!1,Wi=!1,yh=!1,X_=typeof WeakSet=="function"?WeakSet:Set,bn=null,ji=!1,jo=!1,Cc=!1,xh=!1;function kS(t,n,a){if(t=t.containerInfo,Yh=kr,t=Wm(t),rf(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else t:{r=(r=t.ownerDocument)&&r.defaultView||window;var c=r.getSelection&&r.getSelection();if(c&&c.rangeCount!==0){r=c.anchorNode;var f=c.anchorOffset,v=c.focusNode;c=c.focusOffset;try{r.nodeType,v.nodeType}catch{r=null;break t}var T=0,O=-1,Q=-1,ct=0,gt=0,j=t,at=null;e:for(;;){for(var Ut;j!==r||f!==0&&j.nodeType!==3||(O=T+f),j!==v||c!==0&&j.nodeType!==3||(Q=T+c),j.nodeType===3&&(T+=j.nodeValue.length),(Ut=j.firstChild)!==null;)at=j,j=Ut;for(;;){if(j===t)break e;if(at===r&&++ct===f&&(O=T),at===v&&++gt===c&&(Q=T),(Ut=j.nextSibling)!==null)break;j=at,at=j.parentNode}j=Ut}r=O===-1||Q===-1?null:{start:O,end:Q}}else r=null}r=r||{start:0,end:0}}else r=null;for(qh={focusedElem:t,selectionRange:r},kr=!1,a=(a&335544064)===a,bn=n,n=a?9270:1024;bn!==null;){if(t=bn,a&&(r=t.deletions,r!==null))for(f=0;f<r.length;f++)a&&gh(r[f]);if(t.alternate===null&&(t.flags&2)!==0)a&&I_(t),wc(a);else{if(t.tag===22){if(r=t.alternate,t.memoizedState!==null){r!==null&&r.memoizedState===null&&a&&gh(r),wc(a);continue}else if(r!==null&&r.memoizedState!==null){a&&I_(t),wc(a);continue}}r=t.child,(t.subtreeFlags&n)!==0&&r!==null?(r.return=t,bn=r):(a&&H_(t),wc(a))}}si=null}function wc(t){for(;bn!==null;){var n=bn,a=t,r=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((c&1024)!==0&&r!==null){a=void 0,c=r.memoizedProps,r=r.memoizedState;var f=n.stateNode;try{var v=Is(n.type,c);a=f.getSnapshotBeforeUpdate(v,r),f.__reactInternalSnapshotBeforeUpdate=a}catch(T){Be(n,n.return,T)}}break;case 3:if((c&1024)!==0){if(r=n.stateNode.containerInfo,a=r.nodeType,a===9)$h(r);else if(a===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":$h(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&r!==null&&(a=la(r.memoizedProps,r.stateNode),c=n.memoizedProps,c=ca(c.default,c.update),c!=="none"&&Ar(r,a,c,r.memoizedState=[],!0));break;default:if((c&1024)!==0)throw Error(s(163))}if(r=n.sibling,r!==null){r.return=n.return,bn=r;break}bn=n.return}}function k_(t,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:Zi(t,a),r&4&&qo(5,a);break;case 1:if(Zi(t,a),r&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(v){Be(a,a.return,v)}else{var c=Is(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(c,n,t.__reactInternalSnapshotBeforeUpdate)}catch(v){Be(a,a.return,v)}}r&64&&U_(a),r&512&&ki(a,a.return);break;case 3:if(Zi(t,a),r&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{Sg(t,n)}catch(v){Be(a,a.return,v)}}break;case 27:n===null&&r&4&&z_(a);case 26:case 5:Zi(t,a),n===null&&r&4&&uh(a),r&512&&ki(a,a.return);break;case 12:Zi(t,a);break;case 31:Zi(t,a),r&4&&j_(t,a);break;case 13:Zi(t,a),r&4&&Z_(t,a),r&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=nM.bind(null,a),IM(t,a))));break;case 22:if(r=a.memoizedState!==null||Tn,!r){var f=n!==null&&n.memoizedState!==null||ze;n=Tn,c=ze,Tn=r,(ze=f)&&!c?(r=2,(a.subtreeFlags&8772)!==0&&(r|=1),Di(t,a,r)):Zi(t,a),Tn=n,ze=c}break;case 30:Zi(t,a),r&512&&ki(a,a.return);break;case 7:r&512&&ki(a,a.return);default:Zi(t,a)}}function Sh(t,n){for(t=t.child;t!==null;)Y_(t,n),t=t.sibling}function Y_(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var r=a.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var c=t.stateNode,f=t.memoizedProps.style,v=f!=null&&f.hasOwnProperty("display")?f.display:null;c.style.display=v==null||typeof v=="boolean"?"":(""+v).trim()}}catch(O){Be(t,t.return,O)}Mh(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,De=!0}catch(O){Be(t,t.return,O)}break;case 18:try{var T=t.stateNode;n?I0(T,!0):I0(t.stateNode,!1)}catch(O){Be(t,t.return,O)}break;case 22:case 23:t.memoizedState===null&&Sh(t,n);break;default:Sh(t,n)}}function Mh(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,r=n;switch(a.tag){case 4:Y_(a,r);break t;case 22:a.memoizedState===null&&Mh(a,r);break t;default:Mh(a,r)}}t=t.sibling}}function q_(t){var n=t.alternate;n!==null&&(t.alternate=null,q_(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&ee(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var $e=null,jn=!1;function Ci(t,n,a){for(a=a.child;a!==null;)W_(t,n,a),a=a.sibling}function W_(t,n,a){if(tn&&typeof tn.onCommitFiberUnmount=="function")try{tn.onCommitFiberUnmount(Ee,a)}catch{}switch(a.tag){case 26:ze||Dn(a,n),Ci(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!ze&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:ze||Dn(a,n),Wo(a);var r=$e,c=jn;ts(a.type)&&($e=a.stateNode,jn=!1),Ci(t,n,a),Q0(a.stateNode,a.type,a.memoizedProps),$e=r,jn=c;break;case 5:ze||Dn(a,n),Wo(a);case 6:if(a.tag===6&&Wo(a),r=$e,c=jn,$e=null,Ci(t,n,a),$e=r,jn=c,$e!==null)if(jn)try{($e.nodeType===9?$e.body:$e.nodeName==="HTML"?$e.ownerDocument.body:$e).removeChild(a.stateNode),De=!0}catch(f){Be(a,n,f)}else try{$e.removeChild(a.stateNode),De=!0}catch(f){Be(a,n,f)}break;case 18:$e!==null&&(jn?(t=$e,z0(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Yr(t)):z0($e,a.stateNode));break;case 4:r=$e,c=jn,$e=a.stateNode.containerInfo,jn=!0,Ci(t,n,a),$e=r,jn=c;break;case 0:case 11:case 14:case 15:Wa(2,a,n),ze||Wa(4,a,n),Ci(t,n,a);break;case 1:ze||(Dn(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&L_(a,n,r)),Ci(t,n,a);break;case 21:Ci(t,n,a);break;case 22:ze=(r=ze)||a.memoizedState!==null,Ci(t,n,a),ze=r;break;case 30:Dn(a,n),Ci(t,n,a);break;case 7:ze||Dn(a,n),Ci(t,n,a);break;default:Ci(t,n,a)}}function j_(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Yr(t)}catch(a){Be(n,n.return,a)}}}function Z_(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Yr(t)}catch(a){Be(n,n.return,a)}}function YS(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new X_),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new X_),n;default:throw Error(s(435,t.tag))}}function Dc(t,n){var a=YS(t);n.forEach(function(r){if(!a.has(r)){a.add(r);var c=iM.bind(null,t,r);r.then(c,c)}})}function Vn(t,n,a){var r=n.deletions;if(r!==null)for(var c=0;c<r.length;c++){var f=r[c],v=t,T=n,O=T;t:for(;O!==null;){switch(O.tag){case 27:if(ts(O.type)){$e=O.stateNode,jn=!1;break t}break;case 5:$e=O.stateNode,jn=!1;break t;case 3:case 4:$e=O.stateNode.containerInfo,jn=!0;break t}O=O.return}if($e===null)throw Error(s(160));W_(v,T,f),$e=null,jn=!1,v=f.alternate,v!==null&&(v.return=null),f.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)K_(n,t,a),n=n.sibling}var wi=null;function K_(t,n,a){var r=t.alternate,c=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(c&4&&(r=t.updateQueue,r=r!==null?r.events:null,r!==null))for(var f=0;f<r.length;f++){var v=r[f];v.ref.impl=v.nextImpl}Vn(n,t,a),Xn(t),c&4&&(Wa(3,t,t.return),qo(3,t),Wa(5,t,t.return));break;case 1:Vn(n,t,a),Xn(t),c&512&&(ze||r===null||Dn(r,r.return)),c&64&&Tn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(f=wi,Vn(n,t,a),Xn(t),c&512&&(ze||r===null||Dn(r,r.return)),c&4)if(c=r!==null?r.memoizedState:null,a=t.memoizedState,r===null)if(a===null)if(t.stateNode===null)if(Tn)t.stateNode=L0(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,c=f.ownerDocument||f;e:switch(n){case"title":r=c.getElementsByTagName("title")[0],(!r||r[Ue]||r[Dt]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=c.createElement(n),c.head.insertBefore(r,c.querySelector("head > title"))),Nn(r,n,a),r[Dt]=t,we(r),n=r;break t;case"link":if(f=iv("link","href",c).get(n+(a.href||""))){for(v=0;v<f.length;v++)if(r=f[v],r.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&r.getAttribute("rel")===(a.rel==null?null:a.rel)&&r.getAttribute("title")===(a.title==null?null:a.title)&&r.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){f.splice(v,1);break e}}r=c.createElement(n),Nn(r,n,a),c.head.appendChild(r);break;case"meta":if(f=iv("meta","content",c).get(n+(a.content||""))){for(v=0;v<f.length;v++)if(r=f[v],r.getAttribute("content")===(a.content==null?null:""+a.content)&&r.getAttribute("name")===(a.name==null?null:a.name)&&r.getAttribute("property")===(a.property==null?null:a.property)&&r.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&r.getAttribute("charset")===(a.charSet==null?null:a.charSet)){f.splice(v,1);break e}}r=c.createElement(n),Nn(r,n,a),c.head.appendChild(r);break;default:throw Error(s(468,n))}r[Dt]=t,we(r),n=r}t.stateNode=n}else Tn||rd(f,t.type,t.stateNode);else t.stateNode=nv(f,a,t.memoizedProps);else c!==a?(c===null?(n=r.stateNode,n===null||ze||n.parentNode.removeChild(n)):c.count--,a===null?Tn||rd(f,t.type,t.stateNode):nv(f,a,t.memoizedProps)):a===null&&t.stateNode!==null&&fh(t,t.memoizedProps,r.memoizedProps);break;case 27:Vn(n,t,a),Xn(t),c&512&&(ze||r===null||Dn(r,r.return)),r!==null&&c&4&&fh(t,t.memoizedProps,r.memoizedProps);break;case 5:if(f=Wi,Wi=!1,Vn(n,t,a),Wi=f,Xn(t),c&512&&(ze||r===null||Dn(r,r.return)),t.flags&32){n=t.stateNode;try{lr(n,""),De=!0}catch(ct){Be(t,t.return,ct)}}c&4&&t.stateNode!=null&&(n=t.memoizedProps,fh(t,n,r!==null?r.memoizedProps:n)),c&1024&&(yh=!0);break;case 6:if(Vn(n,t,a),Xn(t),c&4){if(t.stateNode===null)throw Error(s(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,De=!0}catch(ct){Be(t,t.return,ct)}}break;case 3:if(De=!1,Yc=null,f=wi,wi=il(n.containerInfo),Vn(n,t,a),wi=f,Xn(t),c&4&&r!==null&&r.memoizedState.isDehydrated)try{Yr(n.containerInfo)}catch(ct){Be(t,t.return,ct)}yh&&(yh=!1,Q_(t)),De=!1;break;case 4:c=Wi,Wi=Tn,r=_m(),f=wi,wi=il(t.stateNode.containerInfo),Vn(n,t,a),Xn(t),wi=f,De&&jo&&(Cc=!0),De=r,Wi=c;break;case 12:Vn(n,t,a),Xn(t);break;case 31:Vn(n,t,a),Xn(t),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Dc(t,n)));break;case 13:Vn(n,t,a),Xn(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(Lc=k()),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Dc(t,n)));break;case 22:f=t.memoizedState!==null,v=r!==null&&r.memoizedState!==null;var T=Tn,O=ze,Q=Wi;Tn=T||f,Wi=Q||f,ze=O||v,Vn(n,t,a),ze=O,Wi=Q,Tn=T,Xn(t),c&8192&&(n=t.stateNode,n._visibility=f?n._visibility&-2:n._visibility|1,!f||r===null||v||Tn||ze||(n=v||ze,a=Tn,r=ze,Tn=f||Tn,ze=n,ja(t,2),Tn=a,ze=r),!f&&Wi||Sh(t,f)),c&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Dc(t,a))));break;case 19:Vn(n,t,a),Xn(t),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Dc(t,n)));break;case 30:c&512&&(ze||r===null||Dn(r,r.return)),c=_m(),f=jo,v=(a&335544064)===a,T=t.memoizedProps,jo=v&&ca(T.default,T.update)!=="none",Vn(n,t,a),Xn(t),v&&r!==null&&De&&(t.flags|=4),jo=f,De=c;break;case 21:break;case 7:c&512&&(ze||r===null||Dn(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=t);default:Vn(n,t,a),Xn(t)}}function Xn(t){var n=t.flags;if(n&2){try{for(var a,r=t.return;r!==null;){if(P_(r)){a=r;break}r=r.return}r=null;for(var c=t.return;c!==null;){if(ch(c)){var f=c.stateNode;r===null?r=[f]:r.push(f)}if(lh(c))break;c=c.return}var v=r;if(a==null)throw Error(s(160));switch(a.tag){case 27:var T=a.stateNode,O=hh(t);Tc(t,O,T,v);break;case 5:var Q=a.stateNode;a.flags&32&&(lr(Q,""),a.flags&=-33);var ct=hh(t);Tc(t,ct,Q,v);break;case 3:case 4:var gt=a.stateNode.containerInfo,j=hh(t);dh(t,j,gt,v);break;default:throw Error(s(161))}}catch(at){Be(t,t.return,at)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function Q_(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;Q_(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,kr=!0,n.reset(),kr=!1),t=t.sibling}}function Rr(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)J_(n,t),n=n.sibling;else V_(n)}function J_(t,n){var a=t.alternate;if(a===null)ph(t,!1);else switch(t.tag){case 3:if(xh=ji=!1,B_(),Rr(n,t),!ji&&!Cc){if(t=Yi,t!==null)for(var r=0;r<t.length;r+=3){a=t[r];var c=t[r+1];F0(a,t[r+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+c+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),xh=!0}Yi=null;break;case 5:Rr(n,t);break;case 4:r=ji,ji=!1,Rr(n,t),ji&&(Cc=!0),ji=r;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?ph(t,!1):Rr(n,t));break;case 30:r=ji,c=B_(),ji=!1,Rr(n,t),ji&&(t.flags|=4);var f=t.memoizedProps,v=t.stateNode;n=la(f,v),v=la(a.memoizedProps,v);var T=ca(f.default,f.update);T==="none"?n=!1:(f=a.memoizedState,a.memoizedState=null,a=t.child,Wn=0,n=vh(t,a,n,v,T,f,!0),Wn!==(f===null?0:f.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Or(t,t.memoizedProps.onUpdate),Yi=c):c!==null&&(c.push.apply(c,Yi),Yi=c),ji=(t.flags&32)!==0?!0:r;break;default:Rr(n,t)}}function Zi(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)k_(t,n.alternate,n),n=n.sibling}function ja(t,n){for(t=t.child;t!==null;){var a=t,r=n;switch(a.tag){case 0:case 11:case 14:case 15:Wa(4,a,a.return),ja(a,r);break;case 1:Dn(a,a.return);var c=a.stateNode;typeof c.componentWillUnmount=="function"&&L_(a,a.return,c),ja(a,r);break;case 27:(r&2)!==0&&Q0(a.stateNode,a.type,a.memoizedProps);case 5:Dn(a,a.return),a.tag!==5&&a.tag!==27||Wo(a),ja(a,r);break;case 6:Wo(a);break;case 26:Dn(a,a.return),c=a.stateNode,a.memoizedState!==null||c===null||ze||c.parentNode.removeChild(c),ja(a,r);break;case 22:a.memoizedState===null&&ja(a,r);break;case 30:Dn(a,a.return),ja(a,r);break;case 7:Dn(a,a.return);default:ja(a,r)}t=t.sibling}}function Di(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var r=n.alternate,c=t,f=n,v=f.flags,T=(a&1)!==0;switch(f.tag){case 0:case 11:case 15:Di(c,f,a),qo(4,f);break;case 1:if(Di(c,f,a),r=f,c=r.stateNode,typeof c.componentDidMount=="function")try{c.componentDidMount()}catch(ct){Be(r,r.return,ct)}if(r=f,c=r.updateQueue,c!==null){var O=r.stateNode;try{var Q=c.shared.hiddenCallbacks;if(Q!==null)for(c.shared.hiddenCallbacks=null,c=0;c<Q.length;c++)xg(Q[c],O)}catch(ct){Be(r,r.return,ct)}}T&&v&64&&U_(f),ki(f,f.return);break;case 27:(a&2)!==0&&z_(f);case 5:f.tag!==5&&f.tag!==27||O_(f),Di(c,f,a),T&&r===null&&v&4&&uh(f),ki(f,f.return);break;case 6:O_(f);break;case 26:O=f.stateNode,f.memoizedState!==null||O===null||Tn||rd(il(O.ownerDocument),f.type,O),Di(c,f,a),T&&r===null&&v&4&&uh(f),ki(f,f.return);break;case 12:Di(c,f,a);break;case 31:Di(c,f,a),T&&v&4&&j_(c,f);break;case 13:Di(c,f,a),T&&v&4&&Z_(c,f);break;case 22:f.memoizedState===null&&Di(c,f,a),ki(f,f.return);break;case 30:Di(c,f,a),ki(f,f.return);break;case 7:ki(f,f.return);default:Di(c,f,a)}n=n.sibling}}function Eh(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Lo(a))}function Th(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Lo(t))}function Si(t,n,a,r){var c=(a&335544064)===a;if(n.subtreeFlags&(c?10262:10256))for(n=n.child;n!==null;)$_(t,n,a,r),n=n.sibling;else c&&G_(n)}function $_(t,n,a,r){var c=(a&335544064)===a;c&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Rc(n);var f=n.flags;switch(n.tag){case 0:case 11:case 15:Si(t,n,a,r),f&2048&&qo(9,n);break;case 1:Si(t,n,a,r);break;case 3:Si(t,n,a,r),c&&xh&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),f&2048&&(f=null,n.alternate!==null&&(f=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==f&&(n.refCount++,f!=null&&Lo(f)));break;case 12:if(f&2048){Si(t,n,a,r),f=n.stateNode;try{var v=n.memoizedProps,T=v.id,O=v.onPostCommit;typeof O=="function"&&O(T,n.alternate===null?"mount":"update",f.passiveEffectDuration,-0)}catch(Q){Be(n,n.return,Q)}}else Si(t,n,a,r);break;case 31:Si(t,n,a,r);break;case 13:Si(t,n,a,r);break;case 23:break;case 22:v=n.stateNode,T=n.alternate,n.memoizedState!==null?(c&&T!==null&&T.memoizedState===null&&Rc(T),v._visibility&2?Si(t,n,a,r):Zo(t,n)):(c&&T!==null&&T.memoizedState!==null&&Rc(n),v._visibility&2?Si(t,n,a,r):(v._visibility|=2,Cr(t,n,a,r,(n.subtreeFlags&10256)!==0||!1))),f&2048&&Eh(T,n);break;case 24:Si(t,n,a,r),f&2048&&Th(n.alternate,n);break;case 30:c&&(f=n.alternate,f!==null&&(qi(f.child,!0),qi(n.child,!0))),Si(t,n,a,r);break;default:Si(t,n,a,r)}}function Cr(t,n,a,r,c){for(c=c&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=t,v=n,T=a,O=r,Q=v.flags;switch(v.tag){case 0:case 11:case 15:Cr(f,v,T,O,c),qo(8,v);break;case 23:break;case 22:var ct=v.stateNode;v.memoizedState!==null?ct._visibility&2?Cr(f,v,T,O,c):Zo(f,v):(ct._visibility|=2,Cr(f,v,T,O,c)),c&&Q&2048&&Eh(v.alternate,v);break;case 24:Cr(f,v,T,O,c),c&&Q&2048&&Th(v.alternate,v);break;default:Cr(f,v,T,O,c)}n=n.sibling}}function Zo(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,r=n,c=r.flags;switch(r.tag){case 22:Zo(a,r),c&2048&&Eh(r.alternate,r);break;case 24:Zo(a,r),c&2048&&Th(r.alternate,r);break;default:Zo(a,r)}n=n.sibling}}var Bs=8192;function Fs(t,n,a){if(t.subtreeFlags&Bs)for(t=t.child;t!==null;)t0(t,n,a),t=t.sibling}function t0(t,n,a){switch(t.tag){case 26:Fs(t,n,a),t.flags&Bs&&(t.memoizedState!==null?QM(a,wi,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&ov(a,t)));break;case 5:Fs(t,n,a),t.flags&Bs&&(t=t.stateNode,(n&335544128)===n&&ov(a,t));break;case 3:case 4:var r=wi;wi=il(t.stateNode.containerInfo),Fs(t,n,a),wi=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=Bs,Bs=16777216,Fs(t,n,a),Bs=r):Fs(t,n,a));break;case 30:if((t.flags&Bs)!==0&&(r=t.memoizedProps.name,r!=null&&r!=="auto")){var c=t.stateNode;c.paired=null,si===null&&(si=new Map),si.set(r,c)}Fs(t,n,a);break;default:Fs(t,n,a)}}function e0(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function Ko(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];bn=r,i0(r,t)}e0(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)n0(t),t=t.sibling}function n0(t){switch(t.tag){case 0:case 11:case 15:Ko(t),t.flags&2048&&Wa(9,t,t.return);break;case 3:Ko(t);break;case 12:Ko(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Nc(t)):Ko(t);break;default:Ko(t)}}function Nc(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];bn=r,i0(r,t)}e0(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:Wa(8,n,n.return),Nc(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Nc(n));break;default:Nc(n)}t=t.sibling}}function i0(t,n){for(;bn!==null;){var a=bn;switch(a.tag){case 0:case 11:case 15:Wa(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Lo(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,bn=r;else t:for(a=t;bn!==null;){r=bn;var c=r.sibling,f=r.return;if(q_(r),r===a){bn=null;break t}if(c!==null){c.return=f,bn=c;break t}bn=f}}}var qS={getCacheForType:function(t){var n=Rn(fn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return Rn(fn).controller.signal}},WS=typeof WeakMap=="function"?WeakMap:Map,Oe=0,qe=null,Se=null,Te=0,Ie=0,ri=null,Za=!1,wr=!1,bh=!1,va=0,rn=0,Ka=0,Hs=0,Uc=0,oi=0,Dr=0,Qo=null,Zn=null,Ah=!1,Lc=0,a0=0,Oc=1/0,Pc=null,Qa=null,en=0,Ni=null,Gs=null,Ki=0,Rh=0,Ch=null,s0=null,Nr=null,Ur=null,Lr=null,Jo=0,zc=null;function li(){return(Oe&2)!==0&&Te!==0?Te&-Te:Tt.T!==null?Bh():bt()}function r0(){if(oi===0)if((Te&536870912)===0||ve){var t=sa;sa<<=1,(sa&3932160)===0&&(sa=262144),oi=t}else oi=536870912;return t=Cn.current,t!==null&&(t.flags|=32),oi}function Or(t,n){if(n!=null){var a=t.stateNode,r=a.ref;r===null&&(r=a.ref=H0(la(t.memoizedProps,a))),Ur===null&&(Ur=[]),Ur.push(n.bind(null,r))}}function Kn(t,n,a){(t===qe&&(Ie===2||Ie===9)||t.cancelPendingCommit!==null)&&(Pr(t,0),Ja(t,Te,oi,!1)),Ms(t,a),((Oe&2)===0||t!==qe)&&(t===qe&&((Oe&2)===0&&(Hs|=a),rn===4&&Ja(t,Te,oi,!1)),Qi(t))}function o0(t,n,a){if((Oe&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&t.expiredLanes)===0||Ua(t,n),c=r?KS(t,n):Dh(t,n,!0),f=r;do{if(c===0){wr&&!r&&Ja(t,n,0,!1);break}else{if(a=t.current.alternate,f&&!jS(a)){c=Dh(t,n,!1),f=!1;continue}if(c===2){if(f=n,t.errorRecoveryDisabledLanes&f)var v=0;else v=t.pendingLanes&-536870913,v=v!==0?v:v&536870912?536870912:0;if(v!==0){n=v;t:{var T=t;c=Qo;var O=T.current.memoizedState.isDehydrated;if(O&&(Pr(T,v).flags|=256),v=Dh(T,v,!1),v!==2&&v!==6){if(bh&&!O){T.errorRecoveryDisabledLanes|=f,Hs|=f,c=4;break t}f=Zn,Zn=c,f!==null&&(Zn===null?Zn=f:Zn.push.apply(Zn,f))}c=v}if(f=!1,c!==2)continue}}if(c===1){Pr(t,0),Ja(t,n,0,!0);break}t:{switch(r=t,f=c,f){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:Ja(r,n,oi,!Za);break t;case 2:Zn=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(c=Lc+300-k(),10<c)){if(Ja(r,n,oi,!Za),Ss(r,0,!0)!==0)break t;Ki=n,r.timeoutHandle=Zh(l0.bind(null,r,a,Zn,Pc,Ah,n,oi,Hs,Dr,Za,f,"Throttled",-0,0),c);break t}l0(r,a,Zn,Pc,Ah,n,oi,Hs,Dr,Za,f,null,-0,0)}}break}while(!0);Qi(t)}function l0(t,n,a,r,c,f,v,T,O,Q,ct,gt,j,at){t.timeoutHandle=-1;var Ut=n.subtreeFlags,Yt=(f&335544064)===f;if(gt=null,(Yt||Ut&8192||(Ut&16785408)===16785408)&&(gt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Gi},si=null,t0(n,f,gt),Yt&&(Ut=gt,Yt=t.containerInfo,Yt=(Yt.nodeType===9?Yt:Yt.ownerDocument).__reactViewTransition,Yt!=null&&(Ut.count++,Ut.waitingForViewTransition=!0,Ut=rl.bind(Ut),Yt.finished.then(Ut,Ut))),Ut=(f&62914560)===f?Lc-k():(f&4194048)===f?a0-k():0,Ut=JM(gt,Ut),Ut!==null)){Ki=f,t.cancelPendingCommit=Ut(g0.bind(null,t,n,f,a,r,c,v,T,O,Q,ct,gt,null,j,at)),Ja(t,f,v,!Q);return}g0(t,n,f,a,r,c,v,T,O,Q,ct,gt)}function jS(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var c=a[r],f=c.getSnapshot;c=c.value;try{if(!ii(f(),c))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Ja(t,n,a,r){n=Ll(t,n),n&=~Uc,n&=~Hs,t.suspendedLanes|=n,t.pingedLanes&=~n,r&&(t.warmLanes|=n),r=t.expirationTimes;for(var c=n;0<c;){var f=31-On(c),v=1<<f;r[f]=-1,c&=~v}a!==0&&R(t,a,n)}function Ic(){return(Oe&6)===0?($o(0),!1):!0}function wh(){if(Se!==null){if(Ie===0)var t=Se.return;else t=Se,ha=Cs=null,If(t),Sr=null,zo=0,t=Se;for(;t!==null;)N_(t.alternate,t),t=t.return;Se=null}}function Pr(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,vM(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),Ki=0,wh(),qe=t,Se=a=ua(t.current,null),Te=n,Ie=0,ri=null,Za=!1,wr=Ua(t,n),bh=!1,Dr=oi=Uc=Hs=Ka=rn=0,Zn=Qo=null,Ah=!1,va=Ll(t,n),Yl(),a}function c0(t,n){de=null,Tt.H=gc,n===xr||n===nc?(n=gg(),Ie=3):n===Tf?(n=gg(),Ie=4):Ie=n===Jf?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,ri=n,Se===null&&(rn=1,_c(t,_i(n,t.current)))}function u0(){var t=Cn.current;return t===null?!0:(Te&4194048)===Te?zn===null:(Te&62914560)===Te||(Te&536870912)!==0?t===zn:!1}function f0(){var t=Tt.H;return Tt.H=gc,t===null?gc:t}function h0(){var t=Tt.A;return Tt.A=qS,t}function Bc(){rn=4,Za||(Te&4194048)!==Te&&Cn.current!==null||(wr=!0),(Ka&134217727)===0&&(Hs&134217727)===0||qe===null||Ja(qe,Te,oi,!1)}function Dh(t,n,a){var r=Oe;Oe|=2;var c=f0(),f=h0();(qe!==t||Te!==n)&&(Pc=null,Pr(t,n)),n=!1;var v=rn;t:do try{if(Ie!==0&&Se!==null){var T=Se,O=ri;switch(Ie){case 8:wh(),v=6;break t;case 3:case 2:case 9:case 6:Cn.current===null&&(n=!0);var Q=Ie;if(Ie=0,ri=null,zr(t,T,O,Q),a&&wr){v=0;break t}break;default:Q=Ie,Ie=0,ri=null,zr(t,T,O,Q)}}ZS(),v=rn;break}catch(ct){c0(t,ct)}while(!0);return n&&t.shellSuspendCounter++,ha=Cs=null,Oe=r,Tt.H=c,Tt.A=f,Se===null&&(qe=null,Te=0,Yl()),v}function ZS(){for(;Se!==null;)d0(Se)}function KS(t,n){var a=Oe;Oe|=2;var r=f0(),c=h0();qe!==t||Te!==n?(Pc=null,Oc=k()+500,Pr(t,n)):wr=Ua(t,n);t:do try{if(Ie!==0&&Se!==null){n=Se;var f=ri;e:switch(Ie){case 1:Ie=0,ri=null,zr(t,n,f,1);break;case 2:case 9:if(pg(f)){Ie=0,ri=null,p0(n);break}n=function(){Ie!==2&&Ie!==9||qe!==t||(Ie=7),Qi(t)},f.then(n,n);break t;case 3:Ie=7;break t;case 4:Ie=5;break t;case 7:pg(f)?(Ie=0,ri=null,p0(n)):(Ie=0,ri=null,zr(t,n,f,7));break;case 5:var v=null;switch(Se.tag){case 26:v=Se.memoizedState;case 5:case 27:var T=Se;if(v?sv(v):T.stateNode.complete){Ie=0,ri=null;var O=T.sibling;if(O!==null)Se=O;else{var Q=T.return;Q!==null?(Se=Q,Fc(Q)):Se=null}break e}}Ie=0,ri=null,zr(t,n,f,5);break;case 6:Ie=0,ri=null,zr(t,n,f,6);break;case 8:wh(),rn=6;break t;default:throw Error(s(462))}}QS();break}catch(ct){c0(t,ct)}while(!0);return ha=Cs=null,Tt.H=r,Tt.A=c,Oe=a,Se!==null?0:(qe=null,Te=0,Yl(),rn)}function QS(){for(;Se!==null&&!Pt();)d0(Se)}function d0(t){var n=w_(t.alternate,t,va);t.memoizedProps=t.pendingProps,n===null?Fc(t):Se=n}function p0(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=M_(a,n,n.pendingProps,n.type,void 0,Te);break;case 11:n=M_(a,n,n.pendingProps,n.type.render,n.ref,Te);break;case 5:If(n);var r=n;r===En&&(ve?(Ql(r),r.tag===5&&r.stateNode!=null&&(Ke=r.stateNode)):(Ql(r),ve=!0));default:N_(a,n),n=Se=ig(n,va),n=w_(a,n,va)}t.memoizedProps=t.pendingProps,n===null?Fc(t):Se=n}function zr(t,n,a,r){ha=Cs=null,If(n),Sr=null,zo=0;var c=n.return;try{if(BS(t,c,n,a,Te)){rn=1,_c(t,_i(a,t.current)),Se=null;return}}catch(f){if(c!==null)throw Se=c,f;rn=1,_c(t,_i(a,t.current)),Se=null;return}n.flags&32768?(ve||r===1?t=!0:wr||(Te&536870912)!==0?t=!1:(Za=t=!0,(r===2||r===9||r===3||r===6)&&(r=Cn.current,r!==null&&r.tag===13&&(r.flags|=16384))),m0(n,t)):Fc(n)}function Fc(t){var n=t;do{if((n.flags&32768)!==0){m0(n,Za);return}t=n.return;var a=VS(n.alternate,n,va);if(a!==null){Se=a;return}if(n=n.sibling,n!==null){Se=n;return}Se=n=t}while(n!==null);rn===0&&(rn=5)}function m0(t,n){do{var a=XS(t.alternate,t);if(a!==null){a.flags&=32767,Se=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){Se=t;return}Se=t=a}while(t!==null);rn=6,Se=null}function g0(t,n,a,r,c,f,v,T,O,Q,ct,gt){t.cancelPendingCommit=null;do Hc();while(en!==0);if((Oe&6)!==0)throw Error(s(327));if(n!==null){if(n===t.current)throw Error(s(177));t===qe&&(Se=qe=null,Te=0),Gs=n,Ni=t,Ki=a,Ch=c,s0=r,JS(t,n,a,v,T,O,gt)}}function JS(t,n,a,r,c,f,v){var T=n.lanes|n.childLanes;if(Rh=T,T|=ff,Gu(t,a,T,r,c,f),Ur=null,(a&335544064)===a?(Lr=AS(t),r=10262):(Lr=null,r=10256),(n.subtreeFlags&r)!==0||(n.flags&r)!==0?(t.callbackNode=null,t.callbackPriority=0,aM(Et,function(){return Oh(),null})):(t.callbackNode=null,t.callbackPriority=0),bc=!1,r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=Tt.T,Tt.T=null,c=qt.p,qt.p=2,f=Oe,Oe|=4;try{kS(t,n,a)}finally{Oe=f,qt.p=c,Tt.T=r}}en=1,bc?Nr=TM(v,t.containerInfo,Lr,Nh,Uh,tM,Lh,Oh,$S):(Nh(),Uh(),Lh())}function $S(t){if(en!==0){var n=Ni.onRecoverableError;n(t,{componentStack:null})}}function tM(){en===3&&(en=0,J_(Gs,Ni),en=4)}function Nh(){if(en===1){en=0;var t=Ni,n=Gs,a=Ki,r=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||r){r=Tt.T,Tt.T=null;var c=qt.p;qt.p=2;var f=Oe;Oe|=4;try{jo=Cc=!1,K_(n,t,a),a=qh;var v=Wm(t.containerInfo),T=a.focusedElem,O=a.selectionRange;if(v!==T&&T&&T.ownerDocument&&qm(T.ownerDocument.documentElement,T)){if(O!==null&&rf(T)){var Q=O.start,ct=O.end;if(ct===void 0&&(ct=Q),"selectionStart"in T)T.selectionStart=Q,T.selectionEnd=Math.min(ct,T.value.length);else{var gt=T.ownerDocument||document,j=gt&&gt.defaultView||window;if(j.getSelection){var at=j.getSelection(),Ut=T.textContent.length,Yt=Math.min(O.start,Ut),pe=O.end===void 0?Yt:Math.min(O.end,Ut);!at.extend&&Yt>pe&&(v=pe,pe=Yt,Yt=v);var K=Ym(T,Yt),V=Ym(T,pe);if(K&&V&&(at.rangeCount!==1||at.anchorNode!==K.node||at.anchorOffset!==K.offset||at.focusNode!==V.node||at.focusOffset!==V.offset)){var nt=gt.createRange();nt.setStart(K.node,K.offset),at.removeAllRanges(),Yt>pe?(at.addRange(nt),at.extend(V.node,V.offset)):(nt.setEnd(V.node,V.offset),at.addRange(nt))}}}}for(gt=[],at=T;at=at.parentNode;)at.nodeType===1&&gt.push({element:at,left:at.scrollLeft,top:at.scrollTop});for(typeof T.focus=="function"&&T.focus(),T=0;T<gt.length;T++){var pt=gt[T];pt.element.scrollLeft=pt.left,pt.element.scrollTop=pt.top}}kr=!!Yh,qh=Yh=null}finally{Oe=f,qt.p=c,Tt.T=r}}t.current=n,en=2}}function Uh(){if(en===2){en=0;var t=Ni,n=Gs,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=Tt.T,Tt.T=null;var r=qt.p;qt.p=2;var c=Oe;Oe|=4;try{k_(t,n.alternate,n)}finally{Oe=c,qt.p=r,Tt.T=a}}en=3}}function Lh(){if(en===4||en===3){en=0;var t=Nr;Nr=null,he();var n=Ni,a=Gs,r=Ki,c=s0,f=(r&335544064)===r?10262:10256;if((a.subtreeFlags&f)!==0||(a.flags&f)!==0?en=5:(en=0,Gs=Ni=null,_0(n,n.pendingLanes)),f=n.pendingLanes,f===0&&(Qa=null),tt(r),a=a.stateNode,tn&&typeof tn.onCommitFiberRoot=="function")try{tn.onCommitFiberRoot(Ee,a,void 0,(a.current.flags&128)===128)}catch{}if(c!==null){a=Tt.T,f=qt.p,qt.p=2,Tt.T=null;try{for(var v=n.onRecoverableError,T=0;T<c.length;T++){var O=c[T];v(O.value,{componentStack:O.stack})}}finally{Tt.T=a,qt.p=f}}if(c=Ur,v=Lr,Lr=null,c!==null&&(Ur=null,v===null&&(v=[]),t!==null))for(O=0;O<c.length;O++)a=(0,c[O])(v),a!==void 0&&t.finished.finally(a);(Ki&3)!==0&&Hc(),Qi(n),f=n.pendingLanes,(r&261930)!==0&&(f&42)!==0?n===zc?Jo++:(Jo=0,zc=n):(Jo=0,zc=null),$o(0)}}function _0(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Lo(n)))}function Hc(){return Nr!==null&&(Nr.skipTransition(),Nr=null),Nh(),Uh(),Lh(),Oh()}function Oh(){if(en!==5)return!1;var t=Ni,n=Rh;Rh=0;var a=tt(Ki),r=Tt.T,c=qt.p;try{qt.p=32>a?32:a,Tt.T=null,a=Ch,Ch=null;var f=Ni,v=Ki;if(en=0,Gs=Ni=null,Ki=0,(Oe&6)!==0)throw Error(s(331));var T=Oe;if(Oe|=4,n0(f.current),$_(f,f.current,v,a),Oe=T,$o(0,!1),tn&&typeof tn.onPostCommitFiberRoot=="function")try{tn.onPostCommitFiberRoot(Ee,f)}catch{}return!0}finally{qt.p=c,Tt.T=r,_0(t,n)}}function v0(t,n,a){n=_i(a,n),n=Qf(t.stateNode,n,2),t=Xa(t,n,2),t!==null&&(Ms(t,2),Qi(t))}function Be(t,n,a){if(t.tag===3)v0(t,t,a);else for(;n!==null;){if(n.tag===3){v0(n,t,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Qa===null||!Qa.has(r))){t=_i(a,t),a=p_(2),r=Xa(n,a,2),r!==null&&(m_(a,r,n,t),Ms(r,2),Qi(r));break}}n=n.return}}function Ph(t,n,a){var r=t.pingCache;if(r===null){r=t.pingCache=new WS;var c=new Set;r.set(n,c)}else c=r.get(n),c===void 0&&(c=new Set,r.set(n,c));c.has(a)||(bh=!0,c.add(a),t=eM.bind(null,t,n,a),n.then(t,t))}function eM(t,n,a){var r=t.pingCache;r!==null&&r.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,qe===t&&(Te&a)===a&&((rn===4||rn===3&&(Te&62914560)===Te&&300>k()-Lc)&&(Oe&2)===0?Pr(t,0):Uc|=a,Dr===Te&&(Dr=0)),Qi(t)}function y0(t,n){n===0&&(n=Ol()),t=bs(t,n),t!==null&&(Ms(t,n),Qi(t))}function nM(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),y0(t,a)}function iM(t,n){var a=0;switch(t.tag){case 31:case 13:var r=t.stateNode,c=t.memoizedState;c!==null&&(a=c.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),y0(t,a)}function aM(t,n){return ie(t,n)}var Ir=null,Br=null,zh=!1,Gc=!1,Ih=!1,$a=0;function Qi(t){t!==Br&&t.next===null&&(Br===null?Ir=Br=t:Br=Br.next=t),Gc=!0,zh||(zh=!0,rM())}function $o(t,n){if(!Ih&&Gc){Ih=!0;do for(var a=!1,r=Ir;r!==null;){if(t!==0){var c=r.pendingLanes;if(c===0)var f=0;else{var v=r.suspendedLanes,T=r.pingedLanes;f=(1<<31-On(42|t)+1)-1,f&=c&~(v&~T),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,E0(r,f))}else f=Te,f=Ss(r,r===qe?f:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(f&3)===0||Ua(r,f)||(a=!0,E0(r,f));r=r.next}while(a);Ih=!1}}function sM(){x0()}function x0(){Gc=zh=!1;var t=0;$a!==0&&_M()&&(t=$a);for(var n=k(),a=null,r=Ir;r!==null;){var c=r.next,f=S0(r,n);f===0?(r.next=null,a===null?Ir=c:a.next=c,c===null&&(Br=a)):(a=r,(t!==0||(f&3)!==0)&&(Gc=!0)),r=c}en!==0&&en!==5||$o(t),$a!==0&&($a=0)}function S0(t,n){for(var a=t.suspendedLanes,r=t.pingedLanes,c=t.expirationTimes,f=t.pendingLanes&-62914561;0<f;){var v=31-On(f),T=1<<v,O=c[v];O===-1?((T&a)===0||(T&r)!==0)&&(c[v]=Hu(T,n)):O<=n&&(t.expiredLanes|=T),f&=~T}if(n=qe,a=Te,a=Ss(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,a===0||t===n&&(Ie===2||Ie===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&Kt(r),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Ua(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(r!==null&&Kt(r),tt(a)){case 2:case 8:a=Vt;break;case 32:a=Et;break;case 268435456:a=Wt;break;default:a=Et}return r=M0.bind(null,t),a=ie(a,r),t.callbackPriority=n,t.callbackNode=a,n}return r!==null&&r!==null&&Kt(r),t.callbackPriority=2,t.callbackNode=null,2}function M0(t,n){if(en!==0&&en!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Hc()&&t.callbackNode!==a)return null;var r=Te;return r=Ss(t,t===qe?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(o0(t,r,n),S0(t,k()),t.callbackNode!=null&&t.callbackNode===a?M0.bind(null,t):null)}function E0(t,n){if(Hc())return null;o0(t,n,!0)}function rM(){yM(function(){(Oe&6)!==0?ie(Nt,sM):x0()})}function Bh(){if($a===0){var t=Ns;t===0&&(t=ys,ys<<=1,(ys&261888)===0&&(ys=256)),$a=t}return $a}function T0(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Il(t)}function oM(t,n,a,r,c){if(n==="submit"&&a&&a.stateNode===c){var f=T0((c[kt]||null).action),v=r.submitter;v&&(n=(n=v[kt]||null)?T0(n.formAction):v.getAttribute("formAction"),n!==null&&(f=n,v=null));var T=new Gl("action","action",null,r,c);t.push({event:T,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if($a!==0){var O=new FormData(c,v);qf(a,{pending:!0,data:O,method:c.method,action:f},null,O)}}else typeof f=="function"&&(T.preventDefault(),O=new FormData(c,v),qf(a,{pending:!0,data:O,method:c.method,action:f},f,O))},currentTarget:c}]})}}for(var Fh=0;Fh<uf.length;Fh++){var Hh=uf[Fh],lM=Hh.toLowerCase(),cM=Hh[0].toUpperCase()+Hh.slice(1);Ri(lM,"on"+cM)}Ri(Km,"onAnimationEnd"),Ri(Qm,"onAnimationIteration"),Ri(Jm,"onAnimationStart"),Ri("dblclick","onDoubleClick"),Ri("focusin","onFocus"),Ri("focusout","onBlur"),Ri(vS,"onTransitionRun"),Ri(yS,"onTransitionStart"),Ri(xS,"onTransitionCancel"),Ri($m,"onTransitionEnd"),an("onMouseEnter",["mouseout","mouseover"]),an("onMouseLeave",["mouseout","mouseover"]),an("onPointerEnter",["pointerout","pointerover"]),an("onPointerLeave",["pointerout","pointerover"]),un("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),un("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),un("onBeforeInput",["compositionend","keypress","textInput","paste"]),un("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),un("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),un("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var tl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),uM=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(tl));function b0(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var r=t[a],c=r.event;r=r.listeners;t:{var f=void 0;if(n)for(var v=r.length-1;0<=v;v--){var T=r[v],O=T.instance,Q=T.currentTarget;if(T=T.listener,O!==f&&c.isPropagationStopped())break t;f=T,c.currentTarget=Q;try{f(c)}catch(ct){kl(ct)}c.currentTarget=null,f=O}else for(v=0;v<r.length;v++){if(T=r[v],O=T.instance,Q=T.currentTarget,T=T.listener,O!==f&&c.isPropagationStopped())break t;f=T,c.currentTarget=Q;try{f(c)}catch(ct){kl(ct)}c.currentTarget=null,f=O}}}}function Me(t,n){var a=n[te];a===void 0&&(a=n[te]=new Set);var r=t+"__bubble";a.has(r)||(A0(n,t,2,!1),a.add(r))}function Gh(t,n,a){var r=0;n&&(r|=4),A0(a,t,r,n)}var Vc="_reactListening"+Math.random().toString(36).slice(2);function Vh(t){if(!t[Vc]){t[Vc]=!0,Ze.forEach(function(a){a!=="selectionchange"&&(uM.has(a)||Gh(a,!1,t),Gh(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Vc]||(n[Vc]=!0,Gh("selectionchange",!1,n))}}function A0(t,n,a,r){switch(mv(n)){case 2:var c=nE;break;case 8:c=iE;break;default:c=ld}a=c.bind(null,n,a,t),c=void 0,!Zu||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),r?c!==void 0?t.addEventListener(n,a,{capture:!0,passive:c}):t.addEventListener(n,a,!0):c!==void 0?t.addEventListener(n,a,{passive:c}):t.addEventListener(n,a,!1)}function Xh(t,n,a,r,c){var f=r;if((n&1)===0&&(n&2)===0&&r!==null)t:for(;;){if(r===null)return;var v=r.tag;if(v===3||v===4){var T=r.stateNode.containerInfo;if(T===c)break;if(v===4)for(v=r.return;v!==null;){var O=v.tag;if((O===3||O===4)&&v.stateNode.containerInfo===c)return;v=v.return}for(;T!==null;){if(v=Le(T),v===null)return;if(O=v.tag,O===5||O===6||O===26||O===27){r=f=v;continue t}T=T.parentNode}}r=r.return}Am(function(){var Q=f,ct=Wu(a),gt=[];t:{var j=tg.get(t);if(j!==void 0){var at=Gl,Ut=t;switch(t){case"keypress":if(Fl(a)===0)break t;case"keydown":case"keyup":at=jx;break;case"focusin":Ut="focus",at=$u;break;case"focusout":Ut="blur",at=$u;break;case"beforeblur":case"afterblur":at=$u;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":at=wm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":at=zx;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":at=$x;break;case Km:case Qm:case Jm:at=Fx;break;case $m:at=eS;break;case"scroll":case"scrollend":at=Ox;break;case"wheel":at=iS;break;case"copy":case"cut":case"paste":at=Gx;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":at=Nm;break;case"submit":at=Qx;break;case"toggle":case"beforetoggle":at=sS}var Yt=(n&4)!==0,pe=!Yt&&(t==="scroll"||t==="scrollend"),K=Yt?j!==null?j+"Capture":null:j;Yt=[];for(var V=Q,nt;V!==null;){var pt=V;if(nt=pt.stateNode,pt=pt.tag,pt!==5&&pt!==26&&pt!==27||nt===null||K===null||(pt=Mo(V,K),pt!=null&&Yt.push(el(V,pt,nt))),pe)break;V=V.return}0<Yt.length&&(j=new at(j,Ut,null,a,ct),gt.push({event:j,listeners:Yt}))}}if((n&7)===0){t:{if(at=t==="mouseover"||t==="pointerover",j=t==="mouseout"||t==="pointerout",at&&a!==qu&&(Ut=a.relatedTarget||a.fromElement)&&(Le(Ut)||Ut[ne]))break t;(j||at)&&(Ut=ct.window===ct?ct:(at=ct.ownerDocument)?at.defaultView||at.parentWindow:window,j?(at=a.relatedTarget||a.toElement,j=Q,at=at?Le(at):null,at!==null&&(pe=u(at),Yt=at.tag,at!==pe||Yt!==5&&Yt!==27&&Yt!==6)&&(at=null)):(j=null,at=Q),j!==at&&(Yt=wm,pt="onMouseLeave",K="onMouseEnter",V="mouse",(t==="pointerout"||t==="pointerover")&&(Yt=Nm,pt="onPointerLeave",K="onPointerEnter",V="pointer"),pe=j==null?Ut:_n(j),nt=at==null?Ut:_n(at),Ut=new Yt(pt,V+"leave",j,a,ct),Ut.target=pe,Ut.relatedTarget=nt,pt=null,Le(ct)===Q&&(Yt=new Yt(K,V+"enter",at,a,ct),Yt.target=nt,Yt.relatedTarget=pe,pt=Yt),pe=pt,Yt=j&&at?I(j,at,fM):null,j!==null&&R0(gt,Ut,j,Yt,!1),at!==null&&pe!==null&&R0(gt,pe,at,Yt,!0)))}t:{if(j=Q?_n(Q):window,at=j.nodeName&&j.nodeName.toLowerCase(),at==="select"||at==="input"&&j.type==="file")var Gt=Fm;else if(Im(j))if(Hm)Gt=mS;else{Gt=dS;var be=hS}else at=j.nodeName,!at||at.toLowerCase()!=="input"||j.type!=="checkbox"&&j.type!=="radio"?Q&&Yu(Q.elementType)&&(Gt=Fm):Gt=pS;if(Gt&&(Gt=Gt(t,Q))){Bm(gt,Gt,a,ct);break t}be&&be(t,j,Q)}switch(be=Q?_n(Q):window,t){case"focusin":(Im(be)||be.contentEditable==="true")&&(hr=be,of=Q,Do=null);break;case"focusout":Do=of=hr=null;break;case"mousedown":lf=!0;break;case"contextmenu":case"mouseup":case"dragend":lf=!1,jm(gt,a,ct);break;case"selectionchange":if(_S)break;case"keydown":case"keyup":jm(gt,a,ct)}var $t;if(ef)t:{switch(t){case"compositionstart":var re="onCompositionStart";break t;case"compositionend":re="onCompositionEnd";break t;case"compositionupdate":re="onCompositionUpdate";break t}re=void 0}else fr?Pm(t,a)&&(re="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(re="onCompositionStart");re&&(Um&&a.locale!=="ko"&&(fr||re!=="onCompositionStart"?re==="onCompositionEnd"&&fr&&($t=Rm()):(Oa=ct,Ku="value"in Oa?Oa.value:Oa.textContent,fr=!0)),be=Xc(Q,re),0<be.length&&(re=new Dm(re,t,null,a,ct),gt.push({event:re,listeners:be}),$t?re.data=$t:($t=zm(a),$t!==null&&(re.data=$t)))),($t=oS?lS(t,a):cS(t,a))&&(re=Xc(Q,"onBeforeInput"),0<re.length&&(be=new Dm("onBeforeInput","beforeinput",null,a,ct),gt.push({event:be,listeners:re}),be.data=$t)),oM(gt,t,Q,a,ct)}b0(gt,n)})}function el(t,n,a){return{instance:t,listener:n,currentTarget:a}}function Xc(t,n){for(var a=n+"Capture",r=[];t!==null;){var c=t,f=c.stateNode;if(c=c.tag,c!==5&&c!==26&&c!==27||f===null||(c=Mo(t,a),c!=null&&r.unshift(el(t,c,f)),c=Mo(t,n),c!=null&&r.push(el(t,c,f))),t.tag===3)return r;t=t.return}return[]}function fM(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function R0(t,n,a,r,c){for(var f=n._reactName,v=[];a!==null&&a!==r;){var T=a,O=T.alternate,Q=T.stateNode;if(T=T.tag,O!==null&&O===r)break;T!==5&&T!==26&&T!==27||Q===null||(O=Q,c?(Q=Mo(a,f),Q!=null&&v.unshift(el(a,Q,O))):c||(Q=Mo(a,f),Q!=null&&v.push(el(a,Q,O)))),a=a.return}v.length!==0&&t.push({event:n,listeners:v})}var hM=/\r\n?/g,dM=/\u0000|\uFFFD/g;function C0(t){return(typeof t=="string"?t:""+t).replace(hM,`
`).replace(dM,"")}function w0(t,n){return n=C0(n),C0(t)===n}function Fe(t,n,a,r,c,f){switch(a){case"children":if(typeof r=="string")n==="body"||n==="textarea"&&r===""||lr(t,r);else if(typeof r=="number"||typeof r=="bigint")n!=="body"&&lr(t,""+r);else return;break;case"className":zl(t,"class",r);break;case"tabIndex":zl(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":zl(t,a,r);break;case"style":Tm(t,r,f);return;case"data":if(n!=="object"){zl(t,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Il(r),t.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&Fe(t,n,"name",c.name,c,null),Fe(t,n,"formEncType",c.formEncType,c,null),Fe(t,n,"formMethod",c.formMethod,c,null),Fe(t,n,"formTarget",c.formTarget,c,null)):(Fe(t,n,"encType",c.encType,c,null),Fe(t,n,"method",c.method,c,null),Fe(t,n,"target",c.target,c,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Il(r),t.setAttribute(a,r);break;case"onClick":r!=null&&(t.onclick=Gi);return;case"onScroll":r!=null&&Me("scroll",t);return;case"onScrollEnd":r!=null&&Me("scrollend",t);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(c.children!=null)throw Error(s(60));f?.__html!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}a=Il(r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":r===!0?t.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(a,r):t.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(a):t.setAttribute(a,r);break;case"popover":Me("beforetoggle",t),Me("toggle",t),Pl(t,"popover",r);break;case"xlinkActuate":ra(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":ra(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":ra(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":ra(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":ra(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":ra(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":ra(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":ra(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":ra(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":Pl(t,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=Ux.get(a)||a,Pl(t,a,r);else return}De=!0}function kh(t,n,a,r,c,f){switch(a){case"style":Tm(t,r,f);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(c.children!=null)throw Error(s(60));f?.__html!==a&&(t.innerHTML=a)}}break;case"children":if(typeof r=="string")lr(t,r);else if(typeof r=="number"||typeof r=="bigint")lr(t,""+r);else return;break;case"onScroll":r!=null&&Me("scroll",t);return;case"onScrollEnd":r!=null&&Me("scrollend",t);return;case"onClick":r!=null&&(t.onclick=Gi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Fn.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(c=a.endsWith("Capture"),f=a.slice(2,c?a.length-7:void 0),n=t[kt]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(f,n,c),typeof r=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(f,r,c);break t}De=!0,a in t?t[a]=r:r===!0?t.setAttribute(a,""):Pl(t,a,r)}return}De=!0}function Nn(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Me("error",t),Me("load",t);var r=!1,c=!1,f;for(f in a)if(a.hasOwnProperty(f)){var v=a[f];if(v!=null)switch(f){case"src":r=!0;break;case"srcSet":c=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Fe(t,n,f,v,a,null)}}c&&Fe(t,n,"srcSet",a.srcSet,a,null),r&&Fe(t,n,"src",a.src,a,null);return;case"input":Me("invalid",t);var T=f=v=c=null,O=null,Q=null;for(r in a)if(a.hasOwnProperty(r)){var ct=a[r];if(ct!=null)switch(r){case"name":c=ct;break;case"type":v=ct;break;case"checked":O=ct;break;case"defaultChecked":Q=ct;break;case"value":f=ct;break;case"defaultValue":T=ct;break;case"children":case"dangerouslySetInnerHTML":if(ct!=null)throw Error(s(137,n));break;default:Fe(t,n,r,ct,a,null)}}xm(t,f,T,O,Q,v,c,!1);return;case"select":Me("invalid",t),r=v=f=null;for(c in a)if(a.hasOwnProperty(c)&&(T=a[c],T!=null))switch(c){case"value":f=T;break;case"defaultValue":v=T;break;case"multiple":r=T;default:Fe(t,n,c,T,a,null)}n=f,a=v,t.multiple=!!r,n!=null?or(t,!!r,n,!1):a!=null&&or(t,!!r,a,!0);return;case"textarea":Me("invalid",t),f=c=r=null;for(v in a)if(a.hasOwnProperty(v)&&(T=a[v],T!=null))switch(v){case"value":r=T;break;case"defaultValue":c=T;break;case"children":f=T;break;case"dangerouslySetInnerHTML":if(T!=null)throw Error(s(91));break;default:Fe(t,n,v,T,a,null)}Mm(t,r,c,f);return;case"option":for(O in a)a.hasOwnProperty(O)&&(r=a[O],r!=null)&&(O==="selected"?t.selected=r&&typeof r!="function"&&typeof r!="symbol":Fe(t,n,O,r,a,null));return;case"dialog":Me("beforetoggle",t),Me("toggle",t),Me("cancel",t),Me("close",t);break;case"iframe":case"object":Me("load",t);break;case"video":case"audio":for(r=0;r<tl.length;r++)Me(tl[r],t);break;case"image":Me("error",t),Me("load",t);break;case"details":Me("toggle",t);break;case"embed":case"source":case"link":Me("error",t),Me("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(Q in a)if(a.hasOwnProperty(Q)&&(r=a[Q],r!=null))switch(Q){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Fe(t,n,Q,r,a,null)}return;default:if(Yu(n)){for(ct in a)a.hasOwnProperty(ct)&&(r=a[ct],r!==void 0&&kh(t,n,ct,r,a,void 0));return}}for(T in a)a.hasOwnProperty(T)&&(r=a[T],r!=null&&Fe(t,n,T,r,a,null))}var pM={};function mM(t,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var c=null,f=null,v=null,T=null,O=null,Q=null,ct=null;for(at in a){var gt=a[at];if(a.hasOwnProperty(at)&&gt!=null)switch(at){case"checked":break;case"value":break;case"defaultValue":O=gt;default:r.hasOwnProperty(at)||Fe(t,n,at,null,r,gt)}}for(var j in r){var at=r[j];if(gt=a[j],r.hasOwnProperty(j)&&(at!=null||gt!=null))switch(j){case"type":at!==gt&&(De=!0),f=at;break;case"name":at!==gt&&(De=!0),c=at;break;case"checked":at!==gt&&(De=!0),Q=at;break;case"defaultChecked":at!==gt&&(De=!0),ct=at;break;case"value":at!==gt&&(De=!0),v=at;break;case"defaultValue":at!==gt&&(De=!0),T=at;break;case"children":case"dangerouslySetInnerHTML":if(at!=null)throw Error(s(137,n));break;default:at!==gt&&Fe(t,n,j,at,r,gt)}}Xu(t,v,T,O,Q,ct,f,c);return;case"select":at=v=T=j=null;for(f in a)if(O=a[f],a.hasOwnProperty(f)&&O!=null)switch(f){case"value":break;case"multiple":at=O;default:r.hasOwnProperty(f)||Fe(t,n,f,null,r,O)}for(c in r)if(f=r[c],O=a[c],r.hasOwnProperty(c)&&(f!=null||O!=null))switch(c){case"value":f!==O&&(De=!0),j=f;break;case"defaultValue":f!==O&&(De=!0),T=f;break;case"multiple":f!==O&&(De=!0),v=f;default:f!==O&&Fe(t,n,c,f,r,O)}n=T,a=v,r=at,j!=null?or(t,!!a,j,!1):!!r!=!!a&&(n!=null?or(t,!!a,n,!0):or(t,!!a,a?[]:"",!1));return;case"textarea":at=j=null;for(T in a)if(c=a[T],a.hasOwnProperty(T)&&c!=null&&!r.hasOwnProperty(T))switch(T){case"value":break;case"children":break;default:Fe(t,n,T,null,r,c)}for(v in r)if(c=r[v],f=a[v],r.hasOwnProperty(v)&&(c!=null||f!=null))switch(v){case"value":c!==f&&(De=!0),j=c;break;case"defaultValue":c!==f&&(De=!0),at=c;break;case"children":break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(s(91));break;default:c!==f&&Fe(t,n,v,c,r,f)}Sm(t,j,at);return;case"option":for(var Ut in a)j=a[Ut],a.hasOwnProperty(Ut)&&j!=null&&!r.hasOwnProperty(Ut)&&(Ut==="selected"?t.selected=!1:Fe(t,n,Ut,null,r,j));for(O in r)j=r[O],at=a[O],r.hasOwnProperty(O)&&j!==at&&(j!=null||at!=null)&&(O==="selected"?(j!==at&&(De=!0),t.selected=j&&typeof j!="function"&&typeof j!="symbol"):Fe(t,n,O,j,r,at));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Yt in a)j=a[Yt],a.hasOwnProperty(Yt)&&j!=null&&!r.hasOwnProperty(Yt)&&Fe(t,n,Yt,null,r,j);for(Q in r)if(j=r[Q],at=a[Q],r.hasOwnProperty(Q)&&j!==at&&(j!=null||at!=null))switch(Q){case"children":case"dangerouslySetInnerHTML":if(j!=null)throw Error(s(137,n));break;default:Fe(t,n,Q,j,r,at)}return;default:if(Yu(n)){for(var pe in a)j=a[pe],a.hasOwnProperty(pe)&&j!==void 0&&!r.hasOwnProperty(pe)&&kh(t,n,pe,void 0,r,j);for(ct in r)j=r[ct],at=a[ct],!r.hasOwnProperty(ct)||j===at||j===void 0&&at===void 0||kh(t,n,ct,j,r,at);return}}for(var K in a)j=a[K],a.hasOwnProperty(K)&&j!=null&&!r.hasOwnProperty(K)&&Fe(t,n,K,null,r,j);for(gt in r)j=r[gt],at=a[gt],!r.hasOwnProperty(gt)||j===at||j==null&&at==null||Fe(t,n,gt,j,r,at)}function D0(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function gM(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var c=a[r],f=c.transferSize,v=c.initiatorType,T=c.duration;if(f&&T&&D0(v)){for(v=0,T=c.responseEnd,r+=1;r<a.length;r++){var O=a[r],Q=O.startTime;if(Q>T)break;var ct=O.transferSize,gt=O.initiatorType;ct&&D0(gt)&&(O=O.responseEnd,v+=ct*(O<T?1:(T-Q)/(O-Q)))}if(--r,n+=8*(f+v)/(c.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Yh=null,qh=null;function nl(t){return t.nodeType===9?t:t.ownerDocument}function N0(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function U0(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function L0(t,n,a,r){return a=nl(a).createElement(t),a[Dt]=r,a[kt]=n,Nn(a,t,n),we(a),a}function Wh(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var jh=null;function _M(){var t=window.event;return t&&t.type==="popstate"?t===jh?!1:(jh=t,!0):(jh=null,!1)}var Zh=typeof setTimeout=="function"?setTimeout:void 0,vM=typeof clearTimeout=="function"?clearTimeout:void 0,O0=typeof Promise=="function"?Promise:void 0,P0=typeof requestAnimationFrame=="function"?requestAnimationFrame:Zh,yM=typeof queueMicrotask=="function"?queueMicrotask:typeof O0<"u"?function(t){return O0.resolve(null).then(t).catch(xM)}:Zh;function xM(t){setTimeout(function(){throw t})}function ts(t){return t==="head"}function z0(t,n){var a=n,r=0;do{var c=a.nextSibling;if(t.removeChild(a),c&&c.nodeType===8)if(a=c.data,a==="/$"||a==="/&"){if(r===0){t.removeChild(c),Yr(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")id(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,id(a);for(var f=a.firstChild;f;){var v=f.nextSibling,T=f.nodeName;f[Ue]||T==="SCRIPT"||T==="STYLE"||T==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=v}}else a==="body"&&id(t.ownerDocument.body);a=c}while(a);Yr(n)}function I0(t,n){var a=t;t=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=r}while(a)}function B0(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var r=1;else for(var c=r=0;c<n.length;c++){var f=n[c];0<f.width&&0<f.height&&r++}r===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function F0(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function SM(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function Kh(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return SM(n,a,t)}function MM(t){return t.documentElement.clientHeight}function EM(t){this.addEventListener("load",t),this.addEventListener("error",t)}function TM(t,n,a,r,c,f,v,T,O){var Q=n.nodeType===9?n:n.ownerDocument;try{var ct=Q.startViewTransition({update:function(){var j=Q.defaultView,at=j.navigation&&j.navigation.transition,Ut=Q.fonts.status;r();var Yt=[];if(Ut==="loaded"&&(MM(Q),Q.fonts.status==="loading"&&Yt.push(Q.fonts.ready)),Ut=Yt.length,t!==null)for(var pe=t.suspenseyImages,K=0,V=0;V<pe.length;V++){var nt=pe[V];if(!nt.complete){var pt=nt.getBoundingClientRect();if(0<pt.bottom&&0<pt.right&&pt.top<j.innerHeight&&pt.left<j.innerWidth){if(K+=rv(nt),K>qc){Yt.length=Ut;break}nt=new Promise(EM.bind(nt)),Yt.push(nt)}}}if(0<Yt.length)return j=Promise.race([Promise.all(Yt),new Promise(function(Gt){return setTimeout(Gt,500)})]).then(c,c),(at?Promise.allSettled([at.finished,j]):j).then(f,f);if(c(),at)return at.finished.then(f,f);f()},types:a});Q.__reactViewTransition=ct;var gt=[];return ct.ready.then(function(){for(var j=Q.documentElement.getAnimations({subtree:!0}),at=0;at<j.length;at++){var Ut=j[at],Yt=Ut.effect,pe=Yt.pseudoElement;if(pe!=null&&pe.startsWith("::view-transition")){gt.push(Ut),Ut=Yt.getKeyframes();for(var K=pe=void 0,V=!0,nt=0;nt<Ut.length;nt++){var pt=Ut[nt],Gt=pt.width;if(pe===void 0)pe=Gt;else if(pe!==Gt){V=!1;break}if(Gt=pt.height,K===void 0)K=Gt;else if(K!==Gt){V=!1;break}delete pt.width,delete pt.height,pt.transform==="none"&&delete pt.transform}V&&pe!==void 0&&K!==void 0&&(Yt.setKeyframes(Ut),V=getComputedStyle(Yt.target,Yt.pseudoElement),V.width!==pe||V.height!==K)&&(V=Ut[0],V.width=pe,V.height=K,V=Ut[Ut.length-1],V.width=pe,V.height=K,Yt.setKeyframes(Ut))}}v()},function(j){Q.__reactViewTransition===ct&&(Q.__reactViewTransition=null);try{typeof j=="object"&&j!==null&&j.name==="InvalidStateError"&&(j.message==="View transition was skipped because document visibility state is hidden."||j.message==="Skipping view transition because document visibility state has become hidden."||j.message==="Skipping view transition because viewport size changed."||j.message==="Transition was aborted because of invalid state")&&(j=null),j!==null&&O(j)}finally{r(),c(),v()}}),ct.finished.finally(function(){for(var j=0;j<gt.length;j++)gt[j].cancel();Q.__reactViewTransition===ct&&(Q.__reactViewTransition=null),T()}),ct}catch{return r(),c(),v(),null}}function Vs(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}Vs.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:P({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},Vs.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),r=[],c=0;c<a.length;c++){var f=a[c].effect;f!==null&&f.target===t&&f.pseudoElement===n&&r.push(a[c])}return r},Vs.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function H0(t){return{name:t,group:new Vs("group",t),imagePair:new Vs("image-pair",t),old:new Vs("old",t),new:new Vs("new",t)}}function ci(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}ci.prototype.addEventListener=function(t,n,a){var r=null,c=null;if(!(a!=null&&typeof a!="boolean"&&(r=a.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var f=this._eventListeners;if(V0(f,t,n,a)===-1){var v=this,T=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(T=function(O){v.removeEventListener(t,n,a),typeof n=="function"?n.call(this,O):n.handleEvent(O)}),r!==null&&(c=v.removeEventListener.bind(v,t,n,a),r.addEventListener("abort",c,{once:!0}),c=r.removeEventListener.bind(r,"abort",c)),r=Fr(a),f.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:T,cleanup:c}),p(this._fragmentFiber.child,!1,bM,t,T,r)}this._eventListeners=f}};function bM(t,n,a,r){return M(t).addEventListener(n,a,r),!1}ci.prototype.removeEventListener=function(t,n,a){var r=this._eventListeners;if(r!==null&&(n=V0(r,t,n,a),n!==-1)){var c=r[n];a=c.attachedListener;var f=c.cleanup;c=Fr(c.optionsOrUseCapture),p(this._fragmentFiber.child,!1,AM,t,a,c),r.splice(n,1),f!==null&&f()}};function AM(t,n,a,r){return M(t).removeEventListener(n,a,r),!1}function Fr(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function G0(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function V0(t,n,a,r){if(t.length===0)return-1;r=G0(r);for(var c=0;c<t.length;c++){var f=t[c];if(f.type===n&&f.listener===a&&G0(f.optionsOrUseCapture)===r)return c}return-1}ci.prototype.dispatchEvent=function(t){var n=y(this._fragmentFiber);if(n===null)return!0;n=M(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var r=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var c=0;c<a.length;c++){var f=a[c];r.addEventListener(f.type,f.attachedListener,Fr(f.optionsOrUseCapture))}if(n.appendChild(r),t=r.dispatchEvent(t),a)for(c=0;c<a.length;c++)f=a[c],r.removeEventListener(f.type,f.attachedListener,Fr(f.optionsOrUseCapture));return n.removeChild(r),t}return n.dispatchEvent(t)},ci.prototype.focus=function(t){p(this._fragmentFiber.child,!0,X0,t,void 0,void 0)};function X0(t,n){return t.tag===6?!1:(t=M(t),BM(t,n))}ci.prototype.focusLast=function(t){var n=[];p(this._fragmentFiber.child,!0,Qh,n,void 0,void 0);for(var a=n.length-1;0<=a&&!X0(n[a],t);a--);};function Qh(t,n){return n.push(t),!1}ci.prototype.blur=function(){var t=y(this._fragmentFiber);t!==null&&(t=M(t),t=nl(t).activeElement,t!==null&&p(this._fragmentFiber.child,!1,RM,t,void 0,void 0))};function RM(t,n){return t.tag===6?!1:(t=M(t),t===n||t.contains(n)?(n.blur(),!0):!1)}ci.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),p(this._fragmentFiber.child,!1,CM,t,void 0,void 0)};function CM(t,n){return t.tag===6||(t=M(t),n.observe(t)),!1}ci.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),p(this._fragmentFiber.child,!1,wM,t,void 0,void 0);for(var a=n=0;a<Ui.length;a++){var r=Ui[a];r.fragmentInstance===this&&r.observer===t?t.unobserve(r.instance):Ui[n++]=r}Ui.length=n}};function wM(t,n){return t.tag===6||(t=M(t),n.unobserve(t)),!1}var Ui=[],Jh=!1;function DM(t,n,a){Ui.push({fragmentInstance:t,observer:n,instance:a}),Jh||(Jh=!0,FM(function(){Jh=!1;var r=Ui;Ui=[];for(var c=0;c<r.length;c++){var f=r[c];f.observer.unobserve(f.instance)}}))}ci.prototype.getClientRects=function(){var t=[];return p(this._fragmentFiber.child,!1,NM,t,void 0,void 0),t};function NM(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=M(t),n.push.apply(n,t.getClientRects());return!1}ci.prototype.getRootNode=function(t){var n=y(this._fragmentFiber);return n===null?this:M(n).getRootNode(t)},ci.prototype.compareDocumentPosition=function(t){var n=y(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];p(this._fragmentFiber.child,!1,Qh,a,void 0,void 0);var r=M(n);if(a.length===0){if(a=r,S(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var c=r=a.compareDocumentPosition(t);return a===t?c=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=E(n)[1],a===null?c=Node.DOCUMENT_POSITION_PRECEDING:(t=M(a).compareDocumentPosition(t),c=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),c|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=M(a[0]),c=M(a[a.length-1]);var f=S(this._fragmentFiber)?n.parentElement:r;if(f==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=f.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,f=f.compareDocumentPosition(c)&Node.DOCUMENT_POSITION_CONTAINED_BY;var v=n.compareDocumentPosition(t),T=c.compareDocumentPosition(t),O=v&Node.DOCUMENT_POSITION_CONTAINED_BY||T&Node.DOCUMENT_POSITION_CONTAINED_BY;return T=r&&f&&v&Node.DOCUMENT_POSITION_FOLLOWING&&T&Node.DOCUMENT_POSITION_PRECEDING,n=r&&n===t||f&&c===t||O||T?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&n===t||!f&&c===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:v,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||UM(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function UM(t,n,a,r,c){var f=Le(c);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!f)t:{for(;f!==null;){if(f.tag===7&&(f===n||f.alternate===n)){a=!0;break t}f=f.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(f===null)return f=c.ownerDocument,c===f||c===f.documentElement||c===f.body;t:{for(f=n,n=y(n);f!==null;){if(!(f.tag!==5&&f.tag!==3&&f.tag!==27||f!==n&&f.alternate!==n)){f=!0;break t}f=f.return}f=!1}return f}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!f)&&!(n=f===a)&&(n=I(a,f,H),n===null?n=!1:(p(n,!0,L,f,a),f=x,x=null,n=f!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!f)&&!(n=f===r)&&(n=I(r,f,H),n===null?n=!1:(p(n,!0,D,f,r),f=x,z=x=null,n=f!==null)),n):!1}function k0(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}ci.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var n=[];p(this._fragmentFiber.child,!1,Qh,n,void 0,void 0);var a=t!==!1;if(n.length===0){var r=E(this._fragmentFiber);if(r=a?r[1]||r[0]||y(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){t=M(r),k0(t,a);return}if(r=M(r),r.nodeType!==9){if(r.nodeType===11){a="host"in r?r.host:null,a!==null&&a.scrollIntoView(t);return}r.scrollIntoView(t)}}for(r=a?n.length-1:0;r!==(a?-1:n.length);){var c=n[r];c.tag===6?(c=M(c),k0(c,a)):M(c).scrollIntoView(t),r+=a?-1:1}};function LM(t,n){return t=M(t),Y0(t,n),!1}function Y0(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function q0(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var c=a[r];t.addEventListener(c.type,c.attachedListener,Fr(c.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){for(var v=0,T=0;T<Ui.length;T++){var O=Ui[T];(O.fragmentInstance!==n||O.observer!==f||O.instance!==t)&&(Ui[v++]=O)}Ui.length=v,f.observe(t)}),Y0(t,n))}function OM(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var c=a[r];t.removeEventListener(c.type,c.attachedListener,Fr(c.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){typeof f.rootMargin=="string"?DM(n,f,t):f.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function $h(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":$h(a),ee(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function PM(t,n,a,r){for(;t.nodeType===1;){var c=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[Ue])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(f=t.getAttribute("rel"),f==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(f!==c.rel||t.getAttribute("href")!==(c.href==null||c.href===""?null:c.href)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin)||t.getAttribute("title")!==(c.title==null?null:c.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(f=t.getAttribute("src"),(f!==(c.src==null?null:c.src)||t.getAttribute("type")!==(c.type==null?null:c.type)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin))&&f&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var f=c.name==null?null:""+c.name;if(c.type==="hidden"&&t.getAttribute("name")===f)return t}else return t;if(t=Mi(t.nextSibling),t===null)break}return null}function zM(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=Mi(t.nextSibling),t===null))return null;return t}function W0(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=Mi(t.nextSibling),t===null))return null;return t}function td(t){return t.data==="$?"||t.data==="$~"}function ed(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function IM(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function Mi(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var nd=null;function j0(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return Mi(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function Z0(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function BM(t,n){function a(){r=!0}if(t.ownerDocument.activeElement===t)return!0;var r=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return r}function FM(t){P0(function(){P0(function(n){return t(n)})})}function K0(t,n,a){switch(n=nl(a),t){case"html":if(t=n.documentElement,!t)throw Error(s(452));return t;case"head":if(t=n.head,!t)throw Error(s(453));return t;case"body":if(t=n.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function Q0(t,n,a){for(var r in a){var c=a[r];a.hasOwnProperty(r)&&c!=null&&Fe(t,n,r,null,pM,c)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Gi&&(t.onclick=null),ee(t)}function id(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);ee(t)}var Ei=new Map,J0=new Set;function il(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var ya=qt.d;qt.d={f:HM,r:GM,D:VM,C:XM,L:kM,m:YM,X:WM,S:qM,M:jM};function HM(){var t=ya.f(),n=Ic();return t||n}function GM(t){var n=_e(t);n!==null&&n.tag===5&&n.type==="form"?t_(n):ya.r(t)}var Hr=typeof document>"u"?null:document;function $0(t,n,a){var r=Hr;if(r&&typeof n=="string"&&n){var c=mi(n);c='link[rel="'+t+'"][href="'+c+'"]',typeof a=="string"&&(c+='[crossorigin="'+a+'"]'),J0.has(c)||(J0.add(c),t={rel:t,crossOrigin:a,href:n},r.querySelector(c)===null&&(n=r.createElement("link"),Nn(n,"link",t),we(n),r.head.appendChild(n)))}}function VM(t){ya.D(t),$0("dns-prefetch",t,null)}function XM(t,n){ya.C(t,n),$0("preconnect",t,n)}function kM(t,n,a){ya.L(t,n,a);var r=Hr;if(r&&t&&n){var c='link[rel="preload"][as="'+mi(n)+'"]';n==="image"&&a&&a.imageSrcSet?(c+='[imagesrcset="'+mi(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(c+='[imagesizes="'+mi(a.imageSizes)+'"]')):c+='[href="'+mi(t)+'"]';var f=c;switch(n){case"style":f=Gr(t);break;case"script":f=Vr(t)}if(!(Ei.has(f)||(t=P({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),Ei.set(f,t),r.querySelector(c)!==null||n==="style"&&r.querySelector(al(f))||n==="script"&&r.querySelector(sl(f))))){var v=r.createElement("link");Nn(v,"link",t),n==="style"&&(v[Ce]=!0,v.onload=v.onerror=function(){La(v)}),we(v),r.head.appendChild(v)}}}function YM(t,n){ya.m(t,n);var a=Hr;if(a&&t){var r=n&&typeof n.as=="string"?n.as:"script",c='link[rel="modulepreload"][as="'+mi(r)+'"][href="'+mi(t)+'"]',f=c;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=Vr(t)}if(!Ei.has(f)&&(t=P({rel:"modulepreload",href:t},n),Ei.set(f,t),a.querySelector(c)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(sl(f)))return}r=a.createElement("link"),Nn(r,"link",t),we(r),a.head.appendChild(r)}}}function qM(t,n,a){ya.S(t,n,a);var r=Hr;if(r&&t){var c=ei(r).hoistableStyles,f=Gr(t);n=n||"default";var v=c.get(f);if(!v){var T={loading:0,preload:null};if(v=r.querySelector(al(f)))T.loading=5;else{t=P({rel:"stylesheet",href:t,"data-precedence":n},a),(a=Ei.get(f))&&ad(t,a);var O=v=r.createElement("link");we(O),Nn(O,"link",t),O._p=new Promise(function(Q,ct){O.onload=Q,O.onerror=ct}),O.addEventListener("load",function(){T.loading|=1}),O.addEventListener("error",function(){T.loading|=2}),T.loading|=4,kc(v,n,r)}v={type:"stylesheet",instance:v,count:1,state:T},c.set(f,v)}}}function WM(t,n){ya.X(t,n);var a=Hr;if(a&&t){var r=ei(a).hoistableScripts,c=Vr(t),f=r.get(c);f||(f=a.querySelector(sl(c)),f||(t=P({src:t,async:!0},n),(n=Ei.get(c))&&sd(t,n),f=a.createElement("script"),we(f),Nn(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(c,f))}}function jM(t,n){ya.M(t,n);var a=Hr;if(a&&t){var r=ei(a).hoistableScripts,c=Vr(t),f=r.get(c);f||(f=a.querySelector(sl(c)),f||(t=P({src:t,async:!0,type:"module"},n),(n=Ei.get(c))&&sd(t,n),f=a.createElement("script"),we(f),Nn(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(c,f))}}function tv(t,n,a,r){var c=(c=Ye.current)?il(c):null;if(!c)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Gr(a.href),n=ei(c).hoistableStyles,r=n.get(a),r||(r={type:"style",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Gr(a.href);var f=ei(c).hoistableStyles,v=f.get(t);if(v||(c=c.ownerDocument||c,v={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(t,v),(f=c.querySelector(al(t)))?f._p||(v.instance=f,v.state.loading=5):(f=Ei.get(t),f||(f={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Ei.set(t,f)),ZM(c,t,f,v.state))),n&&r===null)throw Error(s(528,""));return v}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Vr(a),n=ei(c).hoistableScripts,r=n.get(a),r||(r={type:"script",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function Gr(t){return'href="'+mi(t)+'"'}function al(t){return'link[rel="stylesheet"]['+t+"]"}function ev(t){return P({},t,{"data-precedence":t.precedence,precedence:null})}function ZM(t,n,a,r){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Ce]!==!0){r.loading=1;return}}else n=t.createElement("link"),n[Ce]=!0,n.onload=n.onerror=La.bind(null,n),Nn(n,"link",a),we(n),t.head.appendChild(n);r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2})}function Vr(t){return'[src="'+mi(t)+'"]'}function sl(t){return"script[async]"+t}function nv(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=t.querySelector('style[data-href~="'+mi(a.href)+'"]');if(r)return n.instance=r,we(r),r;var c=P({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),we(r),Nn(r,"style",c),kc(r,a.precedence,t),n.instance=r;case"stylesheet":c=Gr(a.href);var f=t.querySelector(al(c));if(f)return n.state.loading|=4,n.instance=f,we(f),f;r=ev(a),(c=Ei.get(c))&&ad(r,c),f=(t.ownerDocument||t).createElement("link"),we(f);var v=f;return v._p=new Promise(function(T,O){v.onload=T,v.onerror=O}),Nn(f,"link",r),n.state.loading|=4,kc(f,a.precedence,t),n.instance=f;case"script":return f=Vr(a.src),(c=t.querySelector(sl(f)))?(n.instance=c,we(c),c):(r=a,(c=Ei.get(f))&&(r=P({},a),sd(r,c)),t=t.ownerDocument||t,c=t.createElement("script"),we(c),Nn(c,"link",r),t.head.appendChild(c),n.instance=c);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,kc(r,a.precedence,t));return n.instance}function kc(t,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),c=r.length?r[r.length-1]:null,f=c,v=0;v<r.length;v++){var T=r[v];if(T.dataset.precedence===n)f=T;else if(f!==c)break}f?f.parentNode.insertBefore(t,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function ad(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function sd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var Yc=null;function iv(t,n,a){if(Yc===null){var r=new Map,c=Yc=new Map;c.set(a,r)}else c=Yc,r=c.get(a),r||(r=new Map,c.set(a,r));if(r.has(t))return r;for(r.set(t,null),a=a.getElementsByTagName(t),c=0;c<a.length;c++){var f=a[c];if(!(f[Ue]||f[Dt]||t==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var v=f.getAttribute(n)||"";v=t+v;var T=r.get(v);T?T.push(f):r.set(v,[f])}}return r}function rd(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function KM(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;return n.rel==="stylesheet"?(t=n.disabled,typeof n.precedence=="string"&&t==null):!0;case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function av(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function sv(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function rv(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function ov(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=rv(n),t.suspenseyImages.push(n)),t=$M.bind(t),n.decode().then(t,t))}function QM(t,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var c=Gr(r.href),f=n.querySelector(al(c));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=rl.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=f,we(f);return}f=n.ownerDocument||n,r=ev(r),(c=Ei.get(c))&&ad(r,c),f=f.createElement("link"),we(f);var v=f;v._p=new Promise(function(T,O){v.onload=T,v.onerror=O}),Nn(f,"link",r),a.instance=f}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=rl.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var qc=0;function JM(t,n){return t.stylesheets&&t.count===0&&jc(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var r=setTimeout(function(){if(t.stylesheets&&jc(t,t.stylesheets),t.unsuspend){var f=t.unsuspend;t.unsuspend=null,f()}},6e4+n);0<t.imgBytes&&qc===0&&(qc=62500*gM());var c=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&jc(t,t.stylesheets),t.unsuspend)){var f=t.unsuspend;t.unsuspend=null,f()}},(t.imgBytes>qc?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(c)}}:null}function lv(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)jc(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function rl(){this.count--,lv(this)}function $M(){this.imgCount--,lv(this)}var Wc=null;function jc(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Wc=new Map,n.forEach(tE,t),Wc=null,rl.call(t))}function tE(t,n){if(!(n.state.loading&4)){var a=Wc.get(t);if(a)var r=a.get(null);else{a=new Map,Wc.set(t,a);for(var c=t.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<c.length;f++){var v=c[f];(v.nodeName==="LINK"||v.getAttribute("media")!=="not all")&&(a.set(v.dataset.precedence,v),r=v)}r&&a.set(null,r)}c=n.instance,v=c.getAttribute("data-precedence"),f=a.get(v)||r,f===r&&a.set(null,c),a.set(v,c),this.count++,r=rl.bind(this),c.addEventListener("load",r),c.addEventListener("error",r),f?f.parentNode.insertBefore(c,f.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(c,t.firstChild)),n.state.loading|=4}}var Xr={$$typeof:rt,Provider:null,Consumer:null,_currentValue:B,_currentValue2:B,_threadCount:0};function eE(t,n,a,r,c,f,v,T,O){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=So(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=So(0),this.hiddenUpdates=So(null),this.identifierPrefix=r,this.onUncaughtError=c,this.onCaughtError=f,this.onRecoverableError=v,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=O,this.transitionTypes=null,this.incompleteTransitions=new Map}function cv(t,n,a,r,c,f,v,T,O,Q,ct,gt){return t=new eE(t,n,a,v,O,Q,ct,gt,T),n=1,f===!0&&(n|=24),f=qn(3,null,null,n),t.current=f,f.stateNode=t,n=Sf(),n.refCount++,t.pooledCache=n,n.refCount++,f.memoizedState={element:r,isDehydrated:a,cache:n},bf(f),t}function uv(t){return t?(t=mr,t):mr}function fv(t,n,a,r,c,f){c=uv(c),r.context===null?r.context=c:r.pendingContext=c,r=Va(n),r.payload={element:a},f=f===void 0?null:f,f!==null&&(r.callback=f),a=Xa(t,r,n),a!==null&&(Kn(a,t,n),Io(a,t,n))}function hv(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function od(t,n){hv(t,n),(t=t.alternate)&&hv(t,n)}function dv(t){if(t.tag===13||t.tag===31){var n=bs(t,67108864);n!==null&&Kn(n,t,67108864),od(t,67108864)}}function pv(t){if(t.tag===13||t.tag===31){var n=li();n=ft(n);var a=bs(t,n);a!==null&&Kn(a,t,n),od(t,n)}}var kr=!0;function nE(t,n,a,r){var c=Tt.T;Tt.T=null;var f=qt.p;try{qt.p=2,ld(t,n,a,r)}finally{qt.p=f,Tt.T=c}}function iE(t,n,a,r){var c=Tt.T;Tt.T=null;var f=qt.p;try{qt.p=8,ld(t,n,a,r)}finally{qt.p=f,Tt.T=c}}function ld(t,n,a,r){if(kr){var c=cd(r);if(c===null)Xh(t,n,r,Zc,a),gv(t,r);else if(sE(c,t,n,a,r))r.stopPropagation();else if(gv(t,r),n&4&&-1<aE.indexOf(t)){for(;c!==null;){var f=_e(c);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var v=pi(f.pendingLanes);if(v!==0){var T=f;for(T.pendingLanes|=2,T.entangledLanes|=2;v;){var O=1<<31-On(v);T.entanglements[1]|=O,v&=~O}Qi(f),(Oe&6)===0&&(Oc=k()+500,$o(0))}}break;case 31:case 13:T=bs(f,2),T!==null&&Kn(T,f,2),Ic(),od(f,2)}if(f=cd(r),f===null&&Xh(t,n,r,Zc,a),f===c)break;c=f}c!==null&&r.stopPropagation()}else Xh(t,n,r,null,a)}}function cd(t){return t=Wu(t),ud(t)}var Zc=null;function ud(t){if(Zc=null,t=Le(t),t!==null){var n=u(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=h(n),t!==null)return t;t=null}else if(a===31){if(t=d(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return Zc=t,null}function mv(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Ct()){case Nt:return 2;case Vt:return 8;case Et:case yt:return 32;case Wt:return 268435456;default:return 32}default:return 32}}var fd=!1,es=null,ns=null,is=null,ol=new Map,ll=new Map,as=[],aE="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function gv(t,n){switch(t){case"focusin":case"focusout":es=null;break;case"dragenter":case"dragleave":ns=null;break;case"mouseover":case"mouseout":is=null;break;case"pointerover":case"pointerout":ol.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":ll.delete(n.pointerId)}}function cl(t,n,a,r,c,f){return t===null||t.nativeEvent!==f?(t={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:f,targetContainers:[c]},n!==null&&(n=_e(n),n!==null&&dv(n)),t):(t.eventSystemFlags|=r,n=t.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),t)}function sE(t,n,a,r,c){switch(n){case"focusin":return es=cl(es,t,n,a,r,c),!0;case"dragenter":return ns=cl(ns,t,n,a,r,c),!0;case"mouseover":return is=cl(is,t,n,a,r,c),!0;case"pointerover":var f=c.pointerId;return ol.set(f,cl(ol.get(f)||null,t,n,a,r,c)),!0;case"gotpointercapture":return f=c.pointerId,ll.set(f,cl(ll.get(f)||null,t,n,a,r,c)),!0}return!1}function _v(t){var n=Le(t.target);if(n!==null){var a=u(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){t.blockedOn=n,zt(t.priority,function(){pv(a)});return}}else if(n===31){if(n=d(a),n!==null){t.blockedOn=n,zt(t.priority,function(){pv(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Kc(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=cd(t.nativeEvent);if(a===null){a=t.nativeEvent;var r=new a.constructor(a.type,a);qu=r,a.target.dispatchEvent(r),qu=null}else return n=_e(a),n!==null&&dv(n),t.blockedOn=a,!1;n.shift()}return!0}function vv(t,n,a){Kc(t)&&a.delete(n)}function rE(){fd=!1,es!==null&&Kc(es)&&(es=null),ns!==null&&Kc(ns)&&(ns=null),is!==null&&Kc(is)&&(is=null),ol.forEach(vv),ll.forEach(vv)}function Qc(t,n){t.blockedOn===n&&(t.blockedOn=null,fd||(fd=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,rE)))}var Jc=null;function yv(t){Jc!==t&&(Jc=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Jc===t&&(Jc=null);for(var n=0;n<t.length;n+=3){var a=t[n],r=t[n+1],c=t[n+2];if(typeof r!="function"){if(ud(r||a)===null)continue;break}var f=_e(a);f!==null&&(t.splice(n,3),n-=3,qf(f,{pending:!0,data:c,method:a.method,action:r},r,c))}}))}function Yr(t){function n(O){return Qc(O,t)}es!==null&&Qc(es,t),ns!==null&&Qc(ns,t),is!==null&&Qc(is,t),ol.forEach(n),ll.forEach(n);for(var a=0;a<as.length;a++){var r=as[a];r.blockedOn===t&&(r.blockedOn=null)}for(;0<as.length&&(a=as[0],a.blockedOn===null);)_v(a),a.blockedOn===null&&as.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var c=a[r],f=a[r+1],v=c[kt]||null;if(typeof f=="function")v||yv(a);else if(v){var T=null;if(f&&f.hasAttribute("formAction")){if(c=f,v=f[kt]||null)T=v.formAction;else if(ud(c)!==null)continue}else T=v.action;typeof T=="function"?a[r+1]=T:(a.splice(r,3),r-=3),yv(a)}}}function xv(){function t(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(v){return c=v})},focusReset:"manual",scroll:"manual"})}function n(){c!==null&&(c(),c=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,c=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),c!==null&&(c(),c=null)}}}function hd(t){this._internalRoot=t}$c.prototype.render=hd.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=li();fv(a,r,t,n,null,null)},$c.prototype.unmount=hd.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;fv(t.current,2,null,t,null,null),Ic(),n[ne]=null}};function $c(t){this._internalRoot=t}$c.prototype.unstable_scheduleHydration=function(t){if(t){var n=bt();t={blockedOn:null,target:t,priority:n};for(var a=0;a<as.length&&n!==0&&n<as[a].priority;a++);as.splice(a,0,t),a===0&&_v(t)}};var Sv=e.version;if(Sv!=="19.3.1")throw Error(s(527,Sv,"19.3.1"));qt.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=m(n),t=t!==null?_(t):null,t=t===null?null:t.stateNode,t};var oE={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Tt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var tu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!tu.isDisabled&&tu.supportsFiber)try{Ee=tu.inject(oE),tn=tu}catch{}}return fl.createRoot=function(t,n){if(!l(t))throw Error(s(299));var a=!1,r="",c=u_,f=f_,v=h_;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(c=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(v=n.onRecoverableError)),n=cv(t,1,!1,null,null,a,r,null,c,f,v,xv),t[ne]=n.current,Vh(t),new hd(n)},fl.hydrateRoot=function(t,n,a){if(!l(t))throw Error(s(299));var r=!1,c="",f=u_,v=f_,T=h_,O=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(c=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(v=a.onCaughtError),a.onRecoverableError!==void 0&&(T=a.onRecoverableError),a.formState!==void 0&&(O=a.formState)),n=cv(t,1,!0,n,a??null,r,c,O,f,v,T,xv),n.context=uv(null),a=n.current,r=li(),r=ft(r),c=Va(r),c.callback=null,Xa(a,c,r),a=r,n.current.lanes=a,Ms(n,a),Qi(n),t[ne]=n.current,Vh(t),new $c(n)},fl.version="19.3.1",fl}var Nv;function _E(){if(Nv)return md.exports;Nv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),md.exports=gE(),md.exports}var vE=_E();const Fy=[[1,6],[2,6],[3,6],[4,6],[5,6],[6,5],[6,4],[6,3],[6,2],[6,1],[6,0],[7,0],[8,0],[8,1],[8,2],[8,3],[8,4],[8,5],[9,6],[10,6],[11,6],[12,6],[13,6],[14,6],[14,7],[14,8],[13,8],[12,8],[11,8],[10,8],[9,8],[8,9],[8,10],[8,11],[8,12],[8,13],[8,14],[7,14],[6,14],[6,13],[6,12],[6,11],[6,10],[6,9],[5,8],[4,8],[3,8],[2,8],[1,8],[0,8],[0,7],[0,6]].map(([o,e])=>({x:o,y:e})),Hy=new Set([0,8,13,21,26,34,39,47]),Wp={3:22,6:45,12:61,25:49,38:78,42:58,63:81,74:94},jp={98:19,93:33,87:53,72:29,66:47,55:32,39:16,24:8},bi=o=>{if(o===0)return{x:-.6,y:9};const e=Math.floor((o-1)/10),i=(o-1)%10;return{x:e%2===0?i:9-i,y:9-e}};function tp(o,e,i){if(e<0){const l=[[2,2],[12,2],[12,12],[2,12]];return{x:l[o][0]+i%2*1.5-.75,y:l[o][1]+Math.floor(i/2)*1.5-.75}}if(e<=50)return Fy[(o*13+e)%52];const s=e-50;return[{x:s,y:7},{x:7,y:s},{x:14-s,y:7},{x:7,y:14-s}][o]}const Uv={indonesia:["Aceh","Medan","Padang","Pekanbaru","Palembang","Jakarta","Bandung","Semarang","Yogyakarta","Surabaya","Denpasar","Pontianak","Balikpapan","Banjarmasin","Makassar","Manado","Ambon","Ternate","Kupang","Jayapura"],world:["Lisbon","Madrid","Paris","London","Rome","Cairo","Nairobi","Cape Town","Dubai","Delhi","Bangkok","Singapore","Seoul","Tokyo","Sydney","Auckland","Toronto","New York","Lima","Rio"],metro:["Studio","Townhouse","Villa","Apartment","Loft","Café","Retail","Office","Mall","Hotel","Resort","Cinema","Warehouse","Factory","Tech Hub","Research Lab","Marina","Convention Hall","Business Tower","Landmark"]},yE=["start","property","fund","property","hub","property","chance","property","tax","property","rest","property","utility","property","market","property","hub","property","fund","property","detention","property","chance","property","hub","property","utility","property","tax","property","rest","property","fund","property","hub","property","market","property","chance","property"];function Du(o){let e=0;return yE.map(i=>{if(i==="property"){const s=e++;return{kind:i,name:(Uv[o]||Uv.indonesia)[s],price:160+s*20,district:Math.floor(s/5)}}return{kind:i,name:{start:"Start",chance:"Chance",fund:"Community Fund",hub:"Business Hub",tax:"Tax",utility:"Utility",rest:"Rest",detention:"Detention",market:"Market"}[i]}})}function Zp(o){const e=o%40;return e<=10?{x:10-e,y:10}:e<=20?{x:0,y:20-e}:e<=30?{x:e-20,y:0}:{x:10,y:e-30}}function Kp(o){return o==="ludo"?15:o==="snakes"?10:11}function Nu(o,e){return o===2?e*2:e}const xE=["red","blue","green","gold"];function SE(o){const e=o.game==="ludo"?4:6;if(!Number.isInteger(o.players)||o.players<2||o.players>e)throw new Error("Invalid player count");const i=["You","Raka","Maya","Bima","Sari","Leo"],s=Array.from({length:o.players},(l,u)=>({id:u,name:o.mode==="local"?"Player "+(u+1):i[u],color:xE[u%4],bot:o.mode==="ai"&&u>0,pieces:o.game==="ludo"?[-1,-1,-1,-1]:[0],cash:2400,cycles:0}));return{version:1,config:o,players:s,active:0,phase:"roll",dice:[],extra:!1,sixes:0,owners:{},pending:null,winner:null,log:["Match started"],turn:1}}const ep=o=>o.reduce((e,i)=>e+i,0),Gy=o=>o.config.game==="property"?2:1;function ME(o){const e=new Uint32Array(1);return Array.from({length:Gy(o)},()=>{do crypto.getRandomValues(e);while(e[0]>=4294967292);return e[0]%6+1})}function er(o){if(o.config.game!=="ludo"||o.phase!=="select")return[];const e=ep(o.dice);return o.players[o.active].pieces.flatMap((i,s)=>i<0?e===6?[s]:[]:i<56&&i+e<=56?[s]:[])}function di(o,e){o.log=[e,...o.log].slice(0,100)}function Zs(o){if(o.winner!==null){o.phase="done";return}o.extra||(o.active=(o.active+1)%o.players.length,o.sixes=0,o.turn++),o.extra=!1,o.pending=null,o.phase="roll"}function Lv(o,e){o.winner=e.id,di(o,e.name+" wins!"),Zs(o)}function Ov(o,e){if(o.phase==="done")return o;const i=structuredClone(o),s=i.players[i.active],l=i.config.game;if(e.type==="roll"){if(i.phase!=="roll"||e.dice.length!==Gy(i)||e.dice.some(_=>!Number.isInteger(_)||_<1||_>6))return o;i.dice=e.dice;const u=ep(i.dice);if(i.extra=l==="property"?u===12:u===6,di(i,s.name+" rolled "+i.dice.join(" + ")),l==="ludo")return i.sixes=u===6?i.sixes+1:0,i.sixes===3?(i.extra=!1,di(i,"Third six: turn ends"),Zs(i),i):(i.phase="select",er(i).length||(di(i,"No legal move"),Zs(i)),i);if(l==="snakes"){const _=s.pieces[0]+u;if(_<=100){s.pieces[0]=_;const p=Wp[_]??jp[_];p&&(s.pieces[0]=p,di(i,(p>_?"Ladder ":"Snake ")+_+" → "+p))}else di(i,"Exact finish required");return s.pieces[0]===100?Lv(i,s):Zs(i),i}const h=s.pieces[0],d=h+u;s.pieces[0]=d%40,d>=40&&(s.cash+=200,s.cycles++,di(i,s.name+" completed a cycle (+200 CR)"));const g=Du(i.config.theme)[s.pieces[0]],m=i.owners[s.pieces[0]];if(g.kind==="property"&&m===void 0&&s.cycles>=i.config.purchaseCycles&&s.cash>=g.price)return i.phase="buy",i.pending=s.pieces[0],i;if(m!==void 0&&m!==s.id){const _=Math.min(s.cash,Math.round(g.price*.12));s.cash-=_,i.players[m].cash+=_,di(i,s.name+" paid "+_+" CR rent")}if(g.kind==="tax"){const _=Math.min(s.cash,100);s.cash-=_,di(i,"Tax: "+_+" CR")}return g.kind==="hub"&&(s.cash+=80,di(i,"Business Hub: +80 CR")),(g.kind==="chance"||g.kind==="fund")&&di(i,"Card deck planned for JOB 03"),g.kind==="detention"&&di(i,"Detention rules planned for JOB 03"),Zs(i),i}if(e.type==="move"){if(!er(i).includes(e.piece))return o;const u=s.pieces[e.piece],h=u<0?0:u+ep(i.dice);if(s.pieces[e.piece]=h,h<=50){const d=(Nu(i.players.length,s.id)*13+h)%52;if(!Hy.has(d))for(const g of i.players)g.id!==s.id&&(g.pieces=g.pieces.map(m=>m>=0&&m<=50&&(Nu(i.players.length,g.id)*13+m)%52===d?-1:m))}return s.pieces.every(d=>d===56)?Lv(i,s):Zs(i),i}if(e.type==="buy"&&i.phase==="buy"&&i.pending!==null){const u=Du(i.config.theme)[i.pending].price;return e.accept&&s.cash>=u&&i.owners[i.pending]===void 0&&(s.cash-=u,i.owners[i.pending]=s.id,di(i,s.name+" purchased property for "+u+" CR")),Zs(i),i}return o}const Vy=[{id:"royal",game:"ludo",name:"Royal Kingdom",sub:"Four realms. One crown.",ground:"#587e5e",accent:"#d6aa65",sky:"#a2c8cc",tile:"#f4e7cf",dark:"#334d37",material:"stone"},{id:"classic-ludo",game:"ludo",name:"Classic",sub:"The timeless challenge",ground:"#754e3a",accent:"#e6bb76",sky:"#b4a385",tile:"#f6e8ce",dark:"#3d2920",material:"wood"},{id:"galactic",game:"ludo",name:"Galactic Race",sub:"Across four star systems",ground:"#1b2648",accent:"#78e2fa",sky:"#263060",tile:"#d9f4ff",dark:"#111b3d",material:"metal"},{id:"jungle",game:"snakes",name:"Jungle Expedition",sub:"Climb through the canopy",ground:"#43734e",accent:"#e4a855",sky:"#a0caa8",tile:"#e6ecc7",dark:"#254b32",material:"wood"},{id:"classic-snakes",game:"snakes",name:"Classic",sub:"The original race",ground:"#896446",accent:"#e3b86d",sky:"#ad9573",tile:"#fff1d2",dark:"#543722",material:"wood"},{id:"dragon",game:"snakes",name:"Dragon Valley",sub:"A mountain of surprises",ground:"#8e7161",accent:"#edc77e",sky:"#c3a8a0",tile:"#f0dfc8",dark:"#592f36",material:"stone"},{id:"indonesia",game:"property",name:"Indonesia",sub:"Explore the archipelago",ground:"#238a8b",accent:"#dfb45e",sky:"#96d2d1",tile:"#fff1d6",dark:"#254e59",material:"wood"},{id:"world",game:"property",name:"World Cities",sub:"Build a global portfolio",ground:"#698eaa",accent:"#f5cf7b",sky:"#c0d8e9",tile:"#f9edcc",dark:"#294864",material:"wood"},{id:"metro",game:"property",name:"Metropolitan",sub:"Develop a city",ground:"#6d8994",accent:"#f0cd78",sky:"#aebfca",tile:"#eaf0e9",dark:"#263d49",material:"metal"}],hl={ludo:{name:"Ludo",desc:"Race your pieces home",max:4},snakes:{name:"Snakes & Ladders",desc:"Climb to the finish",max:6},property:{name:"Property Empire",desc:"Build your empire",max:6}},Qp=o=>Vy.find(e=>e.id===o),Ra=["#d74d40","#3e90d6","#42a769","#e9b637"],Pv=["#368999","#c45b69","#daaa39","#5c9b75"],zu=(o,e)=>o.config.game==="ludo"?Ra[Nu(o.players.length,e)]:[...Ra,"#9a68ce","#e38036"][e];function Jp(o){return o.players.flatMap(e=>e.pieces.map((i,s)=>({...o.config.game==="ludo"?tp(Nu(o.players.length,e.id),i,s):o.config.game==="snakes"?bi(i):Zp(i),player:e.id,piece:s,color:zu(o,e.id)})))}function Xy(o,e){const i=[],s=e.x-o.x,l=e.y-o.y,u=Math.hypot(s,l);for(let h=0;h<=50;h++){const d=h/50,g=Math.sin(d*Math.PI*4)*Math.sin(d*Math.PI)*Math.min(.65,u*.13);i.push({x:o.x+d*s-l/u*g,y:o.y+d*l+s/u*g})}return i}function rs(o,e,i,s,l,u,h="#74725c"){o.fillStyle=u,o.fillRect(e,i,s,l),o.strokeStyle=h,o.lineWidth=.018,o.strokeRect(e,i,s,l)}function ui(o,e,i,s,l=.23,u="#263143",h="600"){o.fillStyle=u,o.font=h+" "+l+"px Georgia, serif",o.textAlign="center",o.textBaseline="middle",o.fillText(e,i,s)}function ky(o,e,i=!0,s=!0){const l=Kp(e.config.game),u=o.getContext("2d"),h=Qp(e.config.theme),d=o.width/l;if(u.setTransform(d,0,0,d,0,0),u.fillStyle=h.tile,u.fillRect(0,0,l,l),e.config.game==="ludo"){[[0,0],[9,0],[9,9],[0,9]].forEach(([_,p],y)=>{rs(u,_,p,6,6,Ra[y]),rs(u,_+.7,p+.7,4.6,4.6,h.tile),u.strokeStyle="#0002",u.lineWidth=.07,u.strokeRect(_+.85,p+.85,4.3,4.3);for(let S=0;S<4;S++){const E=tp(y,-1,S);u.beginPath(),u.arc(E.x+.5,E.y+.5,.43,0,Math.PI*2),u.fillStyle=Ra[y]+"55",u.fill(),u.strokeStyle=Ra[y],u.stroke()}}),Fy.forEach((_,p)=>{rs(u,_.x,_.y,1,1,p%13===0?Ra[p/13]:h.tile),Hy.has(p)&&ui(u,"✦",_.x+.5,_.y+.5,.48,"#5d6e66")});for(let _=0;_<4;_++)for(let p=51;p<=55;p++){const y=tp(_,p,0);rs(u,y.x,y.y,1,1,Ra[_])}[[[6,6],[6,9],[7.5,7.5]],[[6,6],[9,6],[7.5,7.5]],[[9,6],[9,9],[7.5,7.5]],[[6,9],[9,9],[7.5,7.5]]].forEach((_,p)=>{u.beginPath(),_.forEach(([y,S],E)=>E?u.lineTo(y,S):u.moveTo(y,S)),u.closePath(),u.fillStyle=Ra[p],u.fill()}),ui(u,"♛",7.5,7.5,1,"#fff4bd")}else if(e.config.game==="snakes"){for(let g=1;g<=100;g++){const m=bi(g);rs(u,m.x,m.y,1,1,g===100?"#e5ba5e":(m.x+m.y)%2===0?h.tile:"#a6c69c","#829470"),ui(u,String(g),m.x+.25,m.y+.25,.28,"#243c36")}s&&(Object.entries(Wp).forEach(([g,m])=>{const _=bi(+g),p=bi(m),y=p.x-_.x,S=p.y-_.y,E=Math.hypot(y,S),A={x:-S/E*.12,y:y/E*.12};u.strokeStyle="#8c5b2c",u.lineWidth=.075,u.lineCap="round";for(const M of[-1,1])u.beginPath(),u.moveTo(_.x+.5+A.x*M,_.y+.5+A.y*M),u.lineTo(p.x+.5+A.x*M,p.y+.5+A.y*M),u.stroke();for(let M=0;M<=Math.floor(E*3);M++){let x=M/Math.floor(E*3);u.beginPath(),u.moveTo(_.x+.5+y*x-A.x,_.y+.5+S*x-A.y),u.lineTo(_.x+.5+y*x+A.x,_.y+.5+S*x+A.y),u.stroke()}}),Object.entries(jp).forEach(([g,m],_)=>{const p=Xy(bi(+g),bi(m));u.beginPath(),p.forEach((S,E)=>E?u.lineTo(S.x+.5,S.y+.5):u.moveTo(S.x+.5,S.y+.5)),u.strokeStyle=["#3d8051","#ad6548","#7960a2","#cd9b38"][_%4],u.lineWidth=.19,u.lineCap="round",u.stroke();const y=p[0];u.fillStyle=u.strokeStyle,u.beginPath(),u.ellipse(y.x+.5,y.y+.5,.19,.14,0,0,Math.PI*2),u.fill(),u.fillStyle="#fff";for(const S of[-1,1])u.beginPath(),u.arc(y.x+.5+S*.07,y.y+.47,.035,0,Math.PI*2),u.fill()}))}else{u.fillStyle=h.ground,u.fillRect(0,0,l,l),u.fillStyle="#e9e5cf",u.font="bold .56px Georgia",u.textAlign="center",u.fillText("PROPERTY EMPIRE",5.5,4.1),ui(u,h.name.toUpperCase(),5.5,4.65,.3,"#fff5dd");for(let m=0;m<8;m++)u.fillStyle=["#c9e0ac","#a7c788","#d4dbac"][m%3],u.beginPath(),u.ellipse(2.5+m%4*1.8,2.1+Math.floor(m/4)*5,.65,.25,m%3*.6,0,2*Math.PI),u.fill();rs(u,3.15,5.5,1.9,1.05,"#d6ad72"),rs(u,5.95,5.5,1.9,1.05,"#a8d6d6"),ui(u,"CHANCE",4.1,6,.23),ui(u,"COMMUNITY",6.9,5.85,.19),ui(u,"FUND",6.9,6.16,.19);const g={start:"➜",chance:"?",fund:"✦",hub:"▦",tax:"%⬩",utility:"⚡",rest:"◇",detention:"▥",market:"▤"};Du(e.config.theme).forEach((m,_)=>{const p=Zp(_);if(rs(u,p.x,p.y,1,1,h.tile),m.kind==="property"){u.fillStyle=Pv[m.district],u.fillRect(p.x,p.y,.99,.13),ui(u,"▥",p.x+.5,p.y+.38,.35,Pv[m.district]),ui(u,m.name,p.x+.5,p.y+.67,m.name.length>10?.12:.16),ui(u,m.price+" CR",p.x+.5,p.y+.86,.14);const y=e.owners[_];y!==void 0&&(u.fillStyle=zu(e,y),u.fillRect(p.x+.05,p.y+.15,.18,.18))}else ui(u,g[m.kind],p.x+.5,p.y+.38,.35,h.dark),m.name.split(" ").forEach((S,E)=>ui(u,S,p.x+.5,p.y+.65+E*.16,.15))})}if(i){const g=Jp(e);for(const m of g){const _=g.filter(E=>E.x===m.x&&E.y===m.y),p=_.indexOf(m),y=_.length>1?(p-(_.length-1)/2)*.18:0,S=e.config.game==="ludo"?.25:.29;u.beginPath(),u.arc(m.x+.5+y,m.y+.5,S,0,Math.PI*2),u.fillStyle=m.color,u.fill(),u.lineWidth=.06,u.strokeStyle=m.player===e.active&&(e.phase!=="select"||er(e).includes(m.piece))?"#fff5b8":"#253e36",u.stroke(),ui(u,String(m.player+1),m.x+.5+y,m.y+.5,.25,"white")}}}const $p="180",lo={ROTATE:0,DOLLY:1,PAN:2},ro={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},EE=0,zv=1,TE=2,Yy=1,qy=2,Aa=3,_s=0,ti=1,Ca=2,ms=0,co=1,Iv=2,Bv=3,Fv=4,bE=5,Qs=100,AE=101,RE=102,CE=103,wE=104,DE=200,NE=201,UE=202,LE=203,np=204,ip=205,OE=206,PE=207,zE=208,IE=209,BE=210,FE=211,HE=212,GE=213,VE=214,ap=0,sp=1,rp=2,fo=3,op=4,lp=5,cp=6,up=7,Wy=0,XE=1,kE=2,gs=0,YE=1,qE=2,WE=3,jE=4,ZE=5,KE=6,QE=7,jy=300,ho=301,po=302,fp=303,hp=304,Iu=306,dp=1e3,$s=1001,pp=1002,Bi=1003,JE=1004,eu=1005,$i=1006,yd=1007,tr=1008,na=1009,Zy=1010,Ky=1011,El=1012,tm=1013,nr=1014,wa=1015,Cl=1016,em=1017,nm=1018,Tl=1020,Qy=35902,Jy=35899,$y=1021,tx=1022,Ii=1023,bl=1026,Al=1027,ex=1028,im=1029,nx=1030,am=1031,sm=1033,Tu=33776,bu=33777,Au=33778,Ru=33779,mp=35840,gp=35841,_p=35842,vp=35843,yp=36196,xp=37492,Sp=37496,Mp=37808,Ep=37809,Tp=37810,bp=37811,Ap=37812,Rp=37813,Cp=37814,wp=37815,Dp=37816,Np=37817,Up=37818,Lp=37819,Op=37820,Pp=37821,zp=36492,Ip=36494,Bp=36495,Fp=36283,Hp=36284,Gp=36285,Vp=36286,$E=3200,tT=3201,ix=0,eT=1,ps="",$n="srgb",mo="srgb-linear",Uu="linear",Xe="srgb",qr=7680,Hv=519,nT=512,iT=513,aT=514,ax=515,sT=516,rT=517,oT=518,lT=519,Gv=35044,Vv="300 es",ta=2e3,Lu=2001;class sr{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(i)===-1&&s[e].push(i)}hasEventListener(e,i){const s=this._listeners;return s===void 0?!1:s[e]!==void 0&&s[e].indexOf(i)!==-1}removeEventListener(e,i){const s=this._listeners;if(s===void 0)return;const l=s[e];if(l!==void 0){const u=l.indexOf(i);u!==-1&&l.splice(u,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const s=i[e.type];if(s!==void 0){e.target=this;const l=s.slice(0);for(let u=0,h=l.length;u<h;u++)l[u].call(this,e);e.target=null}}}const In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Cu=Math.PI/180,Xp=180/Math.PI;function wl(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(In[o&255]+In[o>>8&255]+In[o>>16&255]+In[o>>24&255]+"-"+In[e&255]+In[e>>8&255]+"-"+In[e>>16&15|64]+In[e>>24&255]+"-"+In[i&63|128]+In[i>>8&255]+"-"+In[i>>16&255]+In[i>>24&255]+In[s&255]+In[s>>8&255]+In[s>>16&255]+In[s>>24&255]).toLowerCase()}function ye(o,e,i){return Math.max(e,Math.min(i,o))}function cT(o,e){return(o%e+e)%e}function xd(o,e,i){return(1-i)*o+i*e}function dl(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Qn(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const uT={DEG2RAD:Cu};class Zt{constructor(e=0,i=0){Zt.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,s=this.y,l=e.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=ye(this.x,e.x,i.x),this.y=ye(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=ye(this.x,e,i),this.y=ye(this.y,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(ye(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(ye(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y;return i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const s=Math.cos(i),l=Math.sin(i),u=this.x-e.x,h=this.y-e.y;return this.x=u*s-h*l+e.x,this.y=u*l+h*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ir{constructor(e=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=s,this._w=l}static slerpFlat(e,i,s,l,u,h,d){let g=s[l+0],m=s[l+1],_=s[l+2],p=s[l+3];const y=u[h+0],S=u[h+1],E=u[h+2],A=u[h+3];if(d===0){e[i+0]=g,e[i+1]=m,e[i+2]=_,e[i+3]=p;return}if(d===1){e[i+0]=y,e[i+1]=S,e[i+2]=E,e[i+3]=A;return}if(p!==A||g!==y||m!==S||_!==E){let M=1-d;const x=g*y+m*S+_*E+p*A,z=x>=0?1:-1,L=1-x*x;if(L>Number.EPSILON){const H=Math.sqrt(L),I=Math.atan2(H,x*z);M=Math.sin(M*I)/H,d=Math.sin(d*I)/H}const D=d*z;if(g=g*M+y*D,m=m*M+S*D,_=_*M+E*D,p=p*M+A*D,M===1-d){const H=1/Math.sqrt(g*g+m*m+_*_+p*p);g*=H,m*=H,_*=H,p*=H}}e[i]=g,e[i+1]=m,e[i+2]=_,e[i+3]=p}static multiplyQuaternionsFlat(e,i,s,l,u,h){const d=s[l],g=s[l+1],m=s[l+2],_=s[l+3],p=u[h],y=u[h+1],S=u[h+2],E=u[h+3];return e[i]=d*E+_*p+g*S-m*y,e[i+1]=g*E+_*y+m*p-d*S,e[i+2]=m*E+_*S+d*y-g*p,e[i+3]=_*E-d*p-g*y-m*S,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,s,l){return this._x=e,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const s=e._x,l=e._y,u=e._z,h=e._order,d=Math.cos,g=Math.sin,m=d(s/2),_=d(l/2),p=d(u/2),y=g(s/2),S=g(l/2),E=g(u/2);switch(h){case"XYZ":this._x=y*_*p+m*S*E,this._y=m*S*p-y*_*E,this._z=m*_*E+y*S*p,this._w=m*_*p-y*S*E;break;case"YXZ":this._x=y*_*p+m*S*E,this._y=m*S*p-y*_*E,this._z=m*_*E-y*S*p,this._w=m*_*p+y*S*E;break;case"ZXY":this._x=y*_*p-m*S*E,this._y=m*S*p+y*_*E,this._z=m*_*E+y*S*p,this._w=m*_*p-y*S*E;break;case"ZYX":this._x=y*_*p-m*S*E,this._y=m*S*p+y*_*E,this._z=m*_*E-y*S*p,this._w=m*_*p+y*S*E;break;case"YZX":this._x=y*_*p+m*S*E,this._y=m*S*p+y*_*E,this._z=m*_*E-y*S*p,this._w=m*_*p-y*S*E;break;case"XZY":this._x=y*_*p-m*S*E,this._y=m*S*p-y*_*E,this._z=m*_*E+y*S*p,this._w=m*_*p+y*S*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const s=i/2,l=Math.sin(s);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,s=i[0],l=i[4],u=i[8],h=i[1],d=i[5],g=i[9],m=i[2],_=i[6],p=i[10],y=s+d+p;if(y>0){const S=.5/Math.sqrt(y+1);this._w=.25/S,this._x=(_-g)*S,this._y=(u-m)*S,this._z=(h-l)*S}else if(s>d&&s>p){const S=2*Math.sqrt(1+s-d-p);this._w=(_-g)/S,this._x=.25*S,this._y=(l+h)/S,this._z=(u+m)/S}else if(d>p){const S=2*Math.sqrt(1+d-s-p);this._w=(u-m)/S,this._x=(l+h)/S,this._y=.25*S,this._z=(g+_)/S}else{const S=2*Math.sqrt(1+p-s-d);this._w=(h-l)/S,this._x=(u+m)/S,this._y=(g+_)/S,this._z=.25*S}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let s=e.dot(i)+1;return s<1e-8?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ye(this.dot(e),-1,1)))}rotateTowards(e,i){const s=this.angleTo(e);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const s=e._x,l=e._y,u=e._z,h=e._w,d=i._x,g=i._y,m=i._z,_=i._w;return this._x=s*_+h*d+l*m-u*g,this._y=l*_+h*g+u*d-s*m,this._z=u*_+h*m+s*g-l*d,this._w=h*_-s*d-l*g-u*m,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);const s=this._x,l=this._y,u=this._z,h=this._w;let d=h*e._w+s*e._x+l*e._y+u*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=h,this._x=s,this._y=l,this._z=u,this;const g=1-d*d;if(g<=Number.EPSILON){const S=1-i;return this._w=S*h+i*this._w,this._x=S*s+i*this._x,this._y=S*l+i*this._y,this._z=S*u+i*this._z,this.normalize(),this}const m=Math.sqrt(g),_=Math.atan2(m,d),p=Math.sin((1-i)*_)/m,y=Math.sin(i*_)/m;return this._w=h*p+this._w*y,this._x=s*p+this._x*y,this._y=l*p+this._y*y,this._z=u*p+this._z*y,this._onChangeCallback(),this}slerpQuaternions(e,i,s){return this.copy(e).slerp(i,s)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),u=Math.sqrt(s);return this.set(l*Math.sin(e),l*Math.cos(e),u*Math.sin(i),u*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class q{constructor(e=0,i=0,s=0){q.prototype.isVector3=!0,this.x=e,this.y=i,this.z=s}set(e,i,s){return s===void 0&&(s=this.z),this.x=e,this.y=i,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(Xv.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(Xv.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,s=this.y,l=this.z,u=e.elements;return this.x=u[0]*i+u[3]*s+u[6]*l,this.y=u[1]*i+u[4]*s+u[7]*l,this.z=u[2]*i+u[5]*s+u[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,u=e.elements,h=1/(u[3]*i+u[7]*s+u[11]*l+u[15]);return this.x=(u[0]*i+u[4]*s+u[8]*l+u[12])*h,this.y=(u[1]*i+u[5]*s+u[9]*l+u[13])*h,this.z=(u[2]*i+u[6]*s+u[10]*l+u[14])*h,this}applyQuaternion(e){const i=this.x,s=this.y,l=this.z,u=e.x,h=e.y,d=e.z,g=e.w,m=2*(h*l-d*s),_=2*(d*i-u*l),p=2*(u*s-h*i);return this.x=i+g*m+h*p-d*_,this.y=s+g*_+d*m-u*p,this.z=l+g*p+u*_-h*m,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,s=this.y,l=this.z,u=e.elements;return this.x=u[0]*i+u[4]*s+u[8]*l,this.y=u[1]*i+u[5]*s+u[9]*l,this.z=u[2]*i+u[6]*s+u[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=ye(this.x,e.x,i.x),this.y=ye(this.y,e.y,i.y),this.z=ye(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=ye(this.x,e,i),this.y=ye(this.y,e,i),this.z=ye(this.z,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(ye(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const s=e.x,l=e.y,u=e.z,h=i.x,d=i.y,g=i.z;return this.x=l*g-u*d,this.y=u*h-s*g,this.z=s*d-l*h,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const s=e.dot(this)/i;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return Sd.copy(this).projectOnVector(e),this.sub(Sd)}reflect(e){return this.sub(Sd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(ye(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y,l=this.z-e.z;return i*i+s*s+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,s){const l=Math.sin(i)*e;return this.x=l*Math.sin(s),this.y=Math.cos(i)*e,this.z=l*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,s){return this.x=e*Math.sin(i),this.y=s,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(e),this.y=i,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Sd=new q,Xv=new ir;class me{constructor(e,i,s,l,u,h,d,g,m){me.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,s,l,u,h,d,g,m)}set(e,i,s,l,u,h,d,g,m){const _=this.elements;return _[0]=e,_[1]=l,_[2]=d,_[3]=i,_[4]=u,_[5]=g,_[6]=s,_[7]=h,_[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(e,i,s){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,u=this.elements,h=s[0],d=s[3],g=s[6],m=s[1],_=s[4],p=s[7],y=s[2],S=s[5],E=s[8],A=l[0],M=l[3],x=l[6],z=l[1],L=l[4],D=l[7],H=l[2],I=l[5],P=l[8];return u[0]=h*A+d*z+g*H,u[3]=h*M+d*L+g*I,u[6]=h*x+d*D+g*P,u[1]=m*A+_*z+p*H,u[4]=m*M+_*L+p*I,u[7]=m*x+_*D+p*P,u[2]=y*A+S*z+E*H,u[5]=y*M+S*L+E*I,u[8]=y*x+S*D+E*P,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[1],l=e[2],u=e[3],h=e[4],d=e[5],g=e[6],m=e[7],_=e[8];return i*h*_-i*d*m-s*u*_+s*d*g+l*u*m-l*h*g}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],u=e[3],h=e[4],d=e[5],g=e[6],m=e[7],_=e[8],p=_*h-d*m,y=d*g-_*u,S=m*u-h*g,E=i*p+s*y+l*S;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const A=1/E;return e[0]=p*A,e[1]=(l*m-_*s)*A,e[2]=(d*s-l*h)*A,e[3]=y*A,e[4]=(_*i-l*g)*A,e[5]=(l*u-d*i)*A,e[6]=S*A,e[7]=(s*g-m*i)*A,e[8]=(h*i-s*u)*A,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,s,l,u,h,d){const g=Math.cos(u),m=Math.sin(u);return this.set(s*g,s*m,-s*(g*h+m*d)+h+e,-l*m,l*g,-l*(-m*h+g*d)+d+i,0,0,1),this}scale(e,i){return this.premultiply(Md.makeScale(e,i)),this}rotate(e){return this.premultiply(Md.makeRotation(-e)),this}translate(e,i){return this.premultiply(Md.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<9;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Md=new me;function sx(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function Ou(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function fT(){const o=Ou("canvas");return o.style.display="block",o}const kv={};function Rl(o){o in kv||(kv[o]=!0,console.warn(o))}function hT(o,e,i){return new Promise(function(s,l){function u(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(u,i);break;default:s()}}setTimeout(u,i)})}const Yv=new me().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qv=new me().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function dT(){const o={enabled:!0,workingColorSpace:mo,spaces:{},convert:function(l,u,h){return this.enabled===!1||u===h||!u||!h||(this.spaces[u].transfer===Xe&&(l.r=Da(l.r),l.g=Da(l.g),l.b=Da(l.b)),this.spaces[u].primaries!==this.spaces[h].primaries&&(l.applyMatrix3(this.spaces[u].toXYZ),l.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===Xe&&(l.r=uo(l.r),l.g=uo(l.g),l.b=uo(l.b))),l},workingToColorSpace:function(l,u){return this.convert(l,this.workingColorSpace,u)},colorSpaceToWorking:function(l,u){return this.convert(l,u,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===ps?Uu:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,u=this.workingColorSpace){return l.fromArray(this.spaces[u].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,u,h){return l.copy(this.spaces[u].toXYZ).multiply(this.spaces[h].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(l,u){return Rl("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(l,u)},toWorkingColorSpace:function(l,u){return Rl("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(l,u)}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[mo]:{primaries:e,whitePoint:s,transfer:Uu,toXYZ:Yv,fromXYZ:qv,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:$n},outputColorSpaceConfig:{drawingBufferColorSpace:$n}},[$n]:{primaries:e,whitePoint:s,transfer:Xe,toXYZ:Yv,fromXYZ:qv,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:$n}}}),o}const Ne=dT();function Da(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function uo(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Wr;class pT{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let s;if(e instanceof HTMLCanvasElement)s=e;else{Wr===void 0&&(Wr=Ou("canvas")),Wr.width=e.width,Wr.height=e.height;const l=Wr.getContext("2d");e instanceof ImageData?l.putImageData(e,0,0):l.drawImage(e,0,0,e.width,e.height),s=Wr}return s.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=Ou("canvas");i.width=e.width,i.height=e.height;const s=i.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const l=s.getImageData(0,0,e.width,e.height),u=l.data;for(let h=0;h<u.length;h++)u[h]=Da(u[h]/255)*255;return s.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(Da(i[s]/255)*255):i[s]=Da(i[s]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let mT=0;class rm{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:mT++}),this.uuid=wl(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?e.set(i.videoWidth,i.videoHeight,0):i instanceof VideoFrame?e.set(i.displayHeight,i.displayWidth,0):i!==null?e.set(i.width,i.height,i.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let u;if(Array.isArray(l)){u=[];for(let h=0,d=l.length;h<d;h++)l[h].isDataTexture?u.push(Ed(l[h].image)):u.push(Ed(l[h]))}else u=Ed(l);s.url=u}return i||(e.images[this.uuid]=s),s}}function Ed(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?pT.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let gT=0;const Td=new q;class Yn extends sr{constructor(e=Yn.DEFAULT_IMAGE,i=Yn.DEFAULT_MAPPING,s=$s,l=$s,u=$i,h=tr,d=Ii,g=na,m=Yn.DEFAULT_ANISOTROPY,_=ps){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gT++}),this.uuid=wl(),this.name="",this.source=new rm(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=u,this.minFilter=h,this.anisotropy=m,this.format=d,this.internalFormat=null,this.type=g,this.offset=new Zt(0,0),this.repeat=new Zt(1,1),this.center=new Zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new me,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=_,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Td).x}get height(){return this.source.getSize(Td).y}get depth(){return this.source.getSize(Td).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const i in e){const s=e[i];if(s===void 0){console.warn(`THREE.Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Texture.setValues(): property '${i}' does not exist.`);continue}l&&s&&l.isVector2&&s.isVector2||l&&s&&l.isVector3&&s.isVector3||l&&s&&l.isMatrix3&&s.isMatrix3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==jy)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case dp:e.x=e.x-Math.floor(e.x);break;case $s:e.x=e.x<0?0:1;break;case pp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case dp:e.y=e.y-Math.floor(e.y);break;case $s:e.y=e.y<0?0:1;break;case pp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Yn.DEFAULT_IMAGE=null;Yn.DEFAULT_MAPPING=jy;Yn.DEFAULT_ANISOTROPY=1;class ln{constructor(e=0,i=0,s=0,l=1){ln.prototype.isVector4=!0,this.x=e,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,s,l){return this.x=e,this.y=i,this.z=s,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,u=this.w,h=e.elements;return this.x=h[0]*i+h[4]*s+h[8]*l+h[12]*u,this.y=h[1]*i+h[5]*s+h[9]*l+h[13]*u,this.z=h[2]*i+h[6]*s+h[10]*l+h[14]*u,this.w=h[3]*i+h[7]*s+h[11]*l+h[15]*u,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,s,l,u;const g=e.elements,m=g[0],_=g[4],p=g[8],y=g[1],S=g[5],E=g[9],A=g[2],M=g[6],x=g[10];if(Math.abs(_-y)<.01&&Math.abs(p-A)<.01&&Math.abs(E-M)<.01){if(Math.abs(_+y)<.1&&Math.abs(p+A)<.1&&Math.abs(E+M)<.1&&Math.abs(m+S+x-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const L=(m+1)/2,D=(S+1)/2,H=(x+1)/2,I=(_+y)/4,P=(p+A)/4,X=(E+M)/4;return L>D&&L>H?L<.01?(s=0,l=.707106781,u=.707106781):(s=Math.sqrt(L),l=I/s,u=P/s):D>H?D<.01?(s=.707106781,l=0,u=.707106781):(l=Math.sqrt(D),s=I/l,u=X/l):H<.01?(s=.707106781,l=.707106781,u=0):(u=Math.sqrt(H),s=P/u,l=X/u),this.set(s,l,u,i),this}let z=Math.sqrt((M-E)*(M-E)+(p-A)*(p-A)+(y-_)*(y-_));return Math.abs(z)<.001&&(z=1),this.x=(M-E)/z,this.y=(p-A)/z,this.z=(y-_)/z,this.w=Math.acos((m+S+x-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=ye(this.x,e.x,i.x),this.y=ye(this.y,e.y,i.y),this.z=ye(this.z,e.z,i.z),this.w=ye(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=ye(this.x,e,i),this.y=ye(this.y,e,i),this.z=ye(this.z,e,i),this.w=ye(this.w,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(ye(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this.w=e.w+(i.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class _T extends sr{constructor(e=1,i=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$i,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},s),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=s.depth,this.scissor=new ln(0,0,e,i),this.scissorTest=!1,this.viewport=new ln(0,0,e,i);const l={width:e,height:i,depth:s.depth},u=new Yn(l);this.textures=[];const h=s.count;for(let d=0;d<h;d++)this.textures[d]=u.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview}_setTextureOptions(e={}){const i={minFilter:$i,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(i.mapping=e.mapping),e.wrapS!==void 0&&(i.wrapS=e.wrapS),e.wrapT!==void 0&&(i.wrapT=e.wrapT),e.wrapR!==void 0&&(i.wrapR=e.wrapR),e.magFilter!==void 0&&(i.magFilter=e.magFilter),e.minFilter!==void 0&&(i.minFilter=e.minFilter),e.format!==void 0&&(i.format=e.format),e.type!==void 0&&(i.type=e.type),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(i.colorSpace=e.colorSpace),e.flipY!==void 0&&(i.flipY=e.flipY),e.generateMipmaps!==void 0&&(i.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(i.internalFormat=e.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(i)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,s=1){if(this.width!==e||this.height!==i||this.depth!==s){this.width=e,this.height=i,this.depth=s;for(let l=0,u=this.textures.length;l<u;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=s,this.textures[l].isArrayTexture=this.textures[l].image.depth>1;this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},e.textures[i].image);this.textures[i].source=new rm(l)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ar extends _T{constructor(e=1,i=1,s={}){super(e,i,s),this.isWebGLRenderTarget=!0}}class rx extends Yn{constructor(e=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Bi,this.minFilter=Bi,this.wrapR=$s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class vT extends Yn{constructor(e=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Bi,this.minFilter=Bi,this.wrapR=$s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Dl{constructor(e=new q(1/0,1/0,1/0),i=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i+=3)this.expandByPoint(Li.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,s=e.count;i<s;i++)this.expandByPoint(Li.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const s=Li.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const u=s.getAttribute("position");if(i===!0&&u!==void 0&&e.isInstancedMesh!==!0)for(let h=0,d=u.count;h<d;h++)e.isMesh===!0?e.getVertexPosition(h,Li):Li.fromBufferAttribute(u,h),Li.applyMatrix4(e.matrixWorld),this.expandByPoint(Li);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),nu.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),nu.copy(s.boundingBox)),nu.applyMatrix4(e.matrixWorld),this.union(nu)}const l=e.children;for(let u=0,h=l.length;u<h;u++)this.expandByObject(l[u],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Li),Li.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,s;return e.normal.x>0?(i=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),i<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(pl),iu.subVectors(this.max,pl),jr.subVectors(e.a,pl),Zr.subVectors(e.b,pl),Kr.subVectors(e.c,pl),os.subVectors(Zr,jr),ls.subVectors(Kr,Zr),Xs.subVectors(jr,Kr);let i=[0,-os.z,os.y,0,-ls.z,ls.y,0,-Xs.z,Xs.y,os.z,0,-os.x,ls.z,0,-ls.x,Xs.z,0,-Xs.x,-os.y,os.x,0,-ls.y,ls.x,0,-Xs.y,Xs.x,0];return!bd(i,jr,Zr,Kr,iu)||(i=[1,0,0,0,1,0,0,0,1],!bd(i,jr,Zr,Kr,iu))?!1:(au.crossVectors(os,ls),i=[au.x,au.y,au.z],bd(i,jr,Zr,Kr,iu))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Li).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Li).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(xa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xa),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const xa=[new q,new q,new q,new q,new q,new q,new q,new q],Li=new q,nu=new Dl,jr=new q,Zr=new q,Kr=new q,os=new q,ls=new q,Xs=new q,pl=new q,iu=new q,au=new q,ks=new q;function bd(o,e,i,s,l){for(let u=0,h=o.length-3;u<=h;u+=3){ks.fromArray(o,u);const d=l.x*Math.abs(ks.x)+l.y*Math.abs(ks.y)+l.z*Math.abs(ks.z),g=e.dot(ks),m=i.dot(ks),_=s.dot(ks);if(Math.max(-Math.max(g,m,_),Math.min(g,m,_))>d)return!1}return!0}const yT=new Dl,ml=new q,Ad=new q;class om{constructor(e=new q,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const s=this.center;i!==void 0?s.copy(i):yT.setFromPoints(e).getCenter(s);let l=0;for(let u=0,h=e.length;u<h;u++)l=Math.max(l,s.distanceToSquared(e[u]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const s=this.center.distanceToSquared(e);return i.copy(e),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ml.subVectors(e,this.center);const i=ml.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(ml,l/s),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ad.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ml.copy(e.center).add(Ad)),this.expandByPoint(ml.copy(e.center).sub(Ad))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Sa=new q,Rd=new q,su=new q,cs=new q,Cd=new q,ru=new q,wd=new q;class lm{constructor(e=new q,i=new q(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Sa)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=Sa.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(Sa.copy(this.origin).addScaledVector(this.direction,i),Sa.distanceToSquared(e))}distanceSqToSegment(e,i,s,l){Rd.copy(e).add(i).multiplyScalar(.5),su.copy(i).sub(e).normalize(),cs.copy(this.origin).sub(Rd);const u=e.distanceTo(i)*.5,h=-this.direction.dot(su),d=cs.dot(this.direction),g=-cs.dot(su),m=cs.lengthSq(),_=Math.abs(1-h*h);let p,y,S,E;if(_>0)if(p=h*g-d,y=h*d-g,E=u*_,p>=0)if(y>=-E)if(y<=E){const A=1/_;p*=A,y*=A,S=p*(p+h*y+2*d)+y*(h*p+y+2*g)+m}else y=u,p=Math.max(0,-(h*y+d)),S=-p*p+y*(y+2*g)+m;else y=-u,p=Math.max(0,-(h*y+d)),S=-p*p+y*(y+2*g)+m;else y<=-E?(p=Math.max(0,-(-h*u+d)),y=p>0?-u:Math.min(Math.max(-u,-g),u),S=-p*p+y*(y+2*g)+m):y<=E?(p=0,y=Math.min(Math.max(-u,-g),u),S=y*(y+2*g)+m):(p=Math.max(0,-(h*u+d)),y=p>0?u:Math.min(Math.max(-u,-g),u),S=-p*p+y*(y+2*g)+m);else y=h>0?-u:u,p=Math.max(0,-(h*y+d)),S=-p*p+y*(y+2*g)+m;return s&&s.copy(this.origin).addScaledVector(this.direction,p),l&&l.copy(Rd).addScaledVector(su,y),S}intersectSphere(e,i){Sa.subVectors(e.center,this.origin);const s=Sa.dot(this.direction),l=Sa.dot(Sa)-s*s,u=e.radius*e.radius;if(l>u)return null;const h=Math.sqrt(u-l),d=s-h,g=s+h;return g<0?null:d<0?this.at(g,i):this.at(d,i)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/i;return s>=0?s:null}intersectPlane(e,i){const s=this.distanceToPlane(e);return s===null?null:this.at(s,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let s,l,u,h,d,g;const m=1/this.direction.x,_=1/this.direction.y,p=1/this.direction.z,y=this.origin;return m>=0?(s=(e.min.x-y.x)*m,l=(e.max.x-y.x)*m):(s=(e.max.x-y.x)*m,l=(e.min.x-y.x)*m),_>=0?(u=(e.min.y-y.y)*_,h=(e.max.y-y.y)*_):(u=(e.max.y-y.y)*_,h=(e.min.y-y.y)*_),s>h||u>l||((u>s||isNaN(s))&&(s=u),(h<l||isNaN(l))&&(l=h),p>=0?(d=(e.min.z-y.z)*p,g=(e.max.z-y.z)*p):(d=(e.max.z-y.z)*p,g=(e.min.z-y.z)*p),s>g||d>l)||((d>s||s!==s)&&(s=d),(g<l||l!==l)&&(l=g),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(e){return this.intersectBox(e,Sa)!==null}intersectTriangle(e,i,s,l,u){Cd.subVectors(i,e),ru.subVectors(s,e),wd.crossVectors(Cd,ru);let h=this.direction.dot(wd),d;if(h>0){if(l)return null;d=1}else if(h<0)d=-1,h=-h;else return null;cs.subVectors(this.origin,e);const g=d*this.direction.dot(ru.crossVectors(cs,ru));if(g<0)return null;const m=d*this.direction.dot(Cd.cross(cs));if(m<0||g+m>h)return null;const _=-d*cs.dot(wd);return _<0?null:this.at(_/h,u)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class nn{constructor(e,i,s,l,u,h,d,g,m,_,p,y,S,E,A,M){nn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,s,l,u,h,d,g,m,_,p,y,S,E,A,M)}set(e,i,s,l,u,h,d,g,m,_,p,y,S,E,A,M){const x=this.elements;return x[0]=e,x[4]=i,x[8]=s,x[12]=l,x[1]=u,x[5]=h,x[9]=d,x[13]=g,x[2]=m,x[6]=_,x[10]=p,x[14]=y,x[3]=S,x[7]=E,x[11]=A,x[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new nn().fromArray(this.elements)}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(e){const i=this.elements,s=e.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,s){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(e,i,s){return this.set(e.x,i.x,s.x,0,e.y,i.y,s.y,0,e.z,i.z,s.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,s=e.elements,l=1/Qr.setFromMatrixColumn(e,0).length(),u=1/Qr.setFromMatrixColumn(e,1).length(),h=1/Qr.setFromMatrixColumn(e,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*u,i[5]=s[5]*u,i[6]=s[6]*u,i[7]=0,i[8]=s[8]*h,i[9]=s[9]*h,i[10]=s[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,s=e.x,l=e.y,u=e.z,h=Math.cos(s),d=Math.sin(s),g=Math.cos(l),m=Math.sin(l),_=Math.cos(u),p=Math.sin(u);if(e.order==="XYZ"){const y=h*_,S=h*p,E=d*_,A=d*p;i[0]=g*_,i[4]=-g*p,i[8]=m,i[1]=S+E*m,i[5]=y-A*m,i[9]=-d*g,i[2]=A-y*m,i[6]=E+S*m,i[10]=h*g}else if(e.order==="YXZ"){const y=g*_,S=g*p,E=m*_,A=m*p;i[0]=y+A*d,i[4]=E*d-S,i[8]=h*m,i[1]=h*p,i[5]=h*_,i[9]=-d,i[2]=S*d-E,i[6]=A+y*d,i[10]=h*g}else if(e.order==="ZXY"){const y=g*_,S=g*p,E=m*_,A=m*p;i[0]=y-A*d,i[4]=-h*p,i[8]=E+S*d,i[1]=S+E*d,i[5]=h*_,i[9]=A-y*d,i[2]=-h*m,i[6]=d,i[10]=h*g}else if(e.order==="ZYX"){const y=h*_,S=h*p,E=d*_,A=d*p;i[0]=g*_,i[4]=E*m-S,i[8]=y*m+A,i[1]=g*p,i[5]=A*m+y,i[9]=S*m-E,i[2]=-m,i[6]=d*g,i[10]=h*g}else if(e.order==="YZX"){const y=h*g,S=h*m,E=d*g,A=d*m;i[0]=g*_,i[4]=A-y*p,i[8]=E*p+S,i[1]=p,i[5]=h*_,i[9]=-d*_,i[2]=-m*_,i[6]=S*p+E,i[10]=y-A*p}else if(e.order==="XZY"){const y=h*g,S=h*m,E=d*g,A=d*m;i[0]=g*_,i[4]=-p,i[8]=m*_,i[1]=y*p+A,i[5]=h*_,i[9]=S*p-E,i[2]=E*p-S,i[6]=d*_,i[10]=A*p+y}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(xT,e,ST)}lookAt(e,i,s){const l=this.elements;return fi.subVectors(e,i),fi.lengthSq()===0&&(fi.z=1),fi.normalize(),us.crossVectors(s,fi),us.lengthSq()===0&&(Math.abs(s.z)===1?fi.x+=1e-4:fi.z+=1e-4,fi.normalize(),us.crossVectors(s,fi)),us.normalize(),ou.crossVectors(fi,us),l[0]=us.x,l[4]=ou.x,l[8]=fi.x,l[1]=us.y,l[5]=ou.y,l[9]=fi.y,l[2]=us.z,l[6]=ou.z,l[10]=fi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,u=this.elements,h=s[0],d=s[4],g=s[8],m=s[12],_=s[1],p=s[5],y=s[9],S=s[13],E=s[2],A=s[6],M=s[10],x=s[14],z=s[3],L=s[7],D=s[11],H=s[15],I=l[0],P=l[4],X=l[8],w=l[12],C=l[1],N=l[5],Y=l[9],it=l[13],st=l[2],rt=l[6],G=l[10],$=l[14],W=l[3],vt=l[7],Mt=l[11],Ht=l[15];return u[0]=h*I+d*C+g*st+m*W,u[4]=h*P+d*N+g*rt+m*vt,u[8]=h*X+d*Y+g*G+m*Mt,u[12]=h*w+d*it+g*$+m*Ht,u[1]=_*I+p*C+y*st+S*W,u[5]=_*P+p*N+y*rt+S*vt,u[9]=_*X+p*Y+y*G+S*Mt,u[13]=_*w+p*it+y*$+S*Ht,u[2]=E*I+A*C+M*st+x*W,u[6]=E*P+A*N+M*rt+x*vt,u[10]=E*X+A*Y+M*G+x*Mt,u[14]=E*w+A*it+M*$+x*Ht,u[3]=z*I+L*C+D*st+H*W,u[7]=z*P+L*N+D*rt+H*vt,u[11]=z*X+L*Y+D*G+H*Mt,u[15]=z*w+L*it+D*$+H*Ht,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[4],l=e[8],u=e[12],h=e[1],d=e[5],g=e[9],m=e[13],_=e[2],p=e[6],y=e[10],S=e[14],E=e[3],A=e[7],M=e[11],x=e[15];return E*(+u*g*p-l*m*p-u*d*y+s*m*y+l*d*S-s*g*S)+A*(+i*g*S-i*m*y+u*h*y-l*h*S+l*m*_-u*g*_)+M*(+i*m*p-i*d*S-u*h*p+s*h*S+u*d*_-s*m*_)+x*(-l*d*_-i*g*p+i*d*y+l*h*p-s*h*y+s*g*_)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,s){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=s),this}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],u=e[3],h=e[4],d=e[5],g=e[6],m=e[7],_=e[8],p=e[9],y=e[10],S=e[11],E=e[12],A=e[13],M=e[14],x=e[15],z=p*M*m-A*y*m+A*g*S-d*M*S-p*g*x+d*y*x,L=E*y*m-_*M*m-E*g*S+h*M*S+_*g*x-h*y*x,D=_*A*m-E*p*m+E*d*S-h*A*S-_*d*x+h*p*x,H=E*p*g-_*A*g-E*d*y+h*A*y+_*d*M-h*p*M,I=i*z+s*L+l*D+u*H;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/I;return e[0]=z*P,e[1]=(A*y*u-p*M*u-A*l*S+s*M*S+p*l*x-s*y*x)*P,e[2]=(d*M*u-A*g*u+A*l*m-s*M*m-d*l*x+s*g*x)*P,e[3]=(p*g*u-d*y*u-p*l*m+s*y*m+d*l*S-s*g*S)*P,e[4]=L*P,e[5]=(_*M*u-E*y*u+E*l*S-i*M*S-_*l*x+i*y*x)*P,e[6]=(E*g*u-h*M*u-E*l*m+i*M*m+h*l*x-i*g*x)*P,e[7]=(h*y*u-_*g*u+_*l*m-i*y*m-h*l*S+i*g*S)*P,e[8]=D*P,e[9]=(E*p*u-_*A*u-E*s*S+i*A*S+_*s*x-i*p*x)*P,e[10]=(h*A*u-E*d*u+E*s*m-i*A*m-h*s*x+i*d*x)*P,e[11]=(_*d*u-h*p*u-_*s*m+i*p*m+h*s*S-i*d*S)*P,e[12]=H*P,e[13]=(_*A*l-E*p*l+E*s*y-i*A*y-_*s*M+i*p*M)*P,e[14]=(E*d*l-h*A*l-E*s*g+i*A*g+h*s*M-i*d*M)*P,e[15]=(h*p*l-_*d*l+_*s*g-i*p*g-h*s*y+i*d*y)*P,this}scale(e){const i=this.elements,s=e.x,l=e.y,u=e.z;return i[0]*=s,i[4]*=l,i[8]*=u,i[1]*=s,i[5]*=l,i[9]*=u,i[2]*=s,i[6]*=l,i[10]*=u,i[3]*=s,i[7]*=l,i[11]*=u,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(e,i,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const s=Math.cos(i),l=Math.sin(i),u=1-s,h=e.x,d=e.y,g=e.z,m=u*h,_=u*d;return this.set(m*h+s,m*d-l*g,m*g+l*d,0,m*d+l*g,_*d+s,_*g-l*h,0,m*g-l*d,_*g+l*h,u*g*g+s,0,0,0,0,1),this}makeScale(e,i,s){return this.set(e,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,i,s,l,u,h){return this.set(1,s,u,0,e,1,h,0,i,l,1,0,0,0,0,1),this}compose(e,i,s){const l=this.elements,u=i._x,h=i._y,d=i._z,g=i._w,m=u+u,_=h+h,p=d+d,y=u*m,S=u*_,E=u*p,A=h*_,M=h*p,x=d*p,z=g*m,L=g*_,D=g*p,H=s.x,I=s.y,P=s.z;return l[0]=(1-(A+x))*H,l[1]=(S+D)*H,l[2]=(E-L)*H,l[3]=0,l[4]=(S-D)*I,l[5]=(1-(y+x))*I,l[6]=(M+z)*I,l[7]=0,l[8]=(E+L)*P,l[9]=(M-z)*P,l[10]=(1-(y+A))*P,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,s){const l=this.elements;let u=Qr.set(l[0],l[1],l[2]).length();const h=Qr.set(l[4],l[5],l[6]).length(),d=Qr.set(l[8],l[9],l[10]).length();this.determinant()<0&&(u=-u),e.x=l[12],e.y=l[13],e.z=l[14],Oi.copy(this);const m=1/u,_=1/h,p=1/d;return Oi.elements[0]*=m,Oi.elements[1]*=m,Oi.elements[2]*=m,Oi.elements[4]*=_,Oi.elements[5]*=_,Oi.elements[6]*=_,Oi.elements[8]*=p,Oi.elements[9]*=p,Oi.elements[10]*=p,i.setFromRotationMatrix(Oi),s.x=u,s.y=h,s.z=d,this}makePerspective(e,i,s,l,u,h,d=ta,g=!1){const m=this.elements,_=2*u/(i-e),p=2*u/(s-l),y=(i+e)/(i-e),S=(s+l)/(s-l);let E,A;if(g)E=u/(h-u),A=h*u/(h-u);else if(d===ta)E=-(h+u)/(h-u),A=-2*h*u/(h-u);else if(d===Lu)E=-h/(h-u),A=-h*u/(h-u);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return m[0]=_,m[4]=0,m[8]=y,m[12]=0,m[1]=0,m[5]=p,m[9]=S,m[13]=0,m[2]=0,m[6]=0,m[10]=E,m[14]=A,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(e,i,s,l,u,h,d=ta,g=!1){const m=this.elements,_=2/(i-e),p=2/(s-l),y=-(i+e)/(i-e),S=-(s+l)/(s-l);let E,A;if(g)E=1/(h-u),A=h/(h-u);else if(d===ta)E=-2/(h-u),A=-(h+u)/(h-u);else if(d===Lu)E=-1/(h-u),A=-u/(h-u);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return m[0]=_,m[4]=0,m[8]=0,m[12]=y,m[1]=0,m[5]=p,m[9]=0,m[13]=S,m[2]=0,m[6]=0,m[10]=E,m[14]=A,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<16;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e[i+9]=s[9],e[i+10]=s[10],e[i+11]=s[11],e[i+12]=s[12],e[i+13]=s[13],e[i+14]=s[14],e[i+15]=s[15],e}}const Qr=new q,Oi=new nn,xT=new q(0,0,0),ST=new q(1,1,1),us=new q,ou=new q,fi=new q,Wv=new nn,jv=new ir;class ia{constructor(e=0,i=0,s=0,l=ia.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,s,l=this._order){return this._x=e,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,s=!0){const l=e.elements,u=l[0],h=l[4],d=l[8],g=l[1],m=l[5],_=l[9],p=l[2],y=l[6],S=l[10];switch(i){case"XYZ":this._y=Math.asin(ye(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-_,S),this._z=Math.atan2(-h,u)):(this._x=Math.atan2(y,m),this._z=0);break;case"YXZ":this._x=Math.asin(-ye(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(d,S),this._z=Math.atan2(g,m)):(this._y=Math.atan2(-p,u),this._z=0);break;case"ZXY":this._x=Math.asin(ye(y,-1,1)),Math.abs(y)<.9999999?(this._y=Math.atan2(-p,S),this._z=Math.atan2(-h,m)):(this._y=0,this._z=Math.atan2(g,u));break;case"ZYX":this._y=Math.asin(-ye(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(y,S),this._z=Math.atan2(g,u)):(this._x=0,this._z=Math.atan2(-h,m));break;case"YZX":this._z=Math.asin(ye(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(-_,m),this._y=Math.atan2(-p,u)):(this._x=0,this._y=Math.atan2(d,S));break;case"XZY":this._z=Math.asin(-ye(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(y,m),this._y=Math.atan2(d,u)):(this._x=Math.atan2(-_,S),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,s){return Wv.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Wv,i,s)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return jv.setFromEuler(this),this.setFromQuaternion(jv,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ia.DEFAULT_ORDER="XYZ";class cm{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let MT=0;const Zv=new q,Jr=new ir,Ma=new nn,lu=new q,gl=new q,ET=new q,TT=new ir,Kv=new q(1,0,0),Qv=new q(0,1,0),Jv=new q(0,0,1),$v={type:"added"},bT={type:"removed"},$r={type:"childadded",child:null},Dd={type:"childremoved",child:null};class Ln extends sr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:MT++}),this.uuid=wl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ln.DEFAULT_UP.clone();const e=new q,i=new ia,s=new ir,l=new q(1,1,1);function u(){s.setFromEuler(i,!1)}function h(){i.setFromQuaternion(s,void 0,!1)}i._onChange(u),s._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new nn},normalMatrix:{value:new me}}),this.matrix=new nn,this.matrixWorld=new nn,this.matrixAutoUpdate=Ln.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new cm,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return Jr.setFromAxisAngle(e,i),this.quaternion.multiply(Jr),this}rotateOnWorldAxis(e,i){return Jr.setFromAxisAngle(e,i),this.quaternion.premultiply(Jr),this}rotateX(e){return this.rotateOnAxis(Kv,e)}rotateY(e){return this.rotateOnAxis(Qv,e)}rotateZ(e){return this.rotateOnAxis(Jv,e)}translateOnAxis(e,i){return Zv.copy(e).applyQuaternion(this.quaternion),this.position.add(Zv.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(Kv,e)}translateY(e){return this.translateOnAxis(Qv,e)}translateZ(e){return this.translateOnAxis(Jv,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ma.copy(this.matrixWorld).invert())}lookAt(e,i,s){e.isVector3?lu.copy(e):lu.set(e,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),gl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ma.lookAt(gl,lu,this.up):Ma.lookAt(lu,gl,this.up),this.quaternion.setFromRotationMatrix(Ma),l&&(Ma.extractRotation(l.matrixWorld),Jr.setFromRotationMatrix(Ma),this.quaternion.premultiply(Jr.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent($v),$r.child=e,this.dispatchEvent($r),$r.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(bT),Dd.child=e,this.dispatchEvent(Dd),Dd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ma.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ma.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ma),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent($v),$r.child=e,this.dispatchEvent($r),$r.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const h=this.children[s].getObjectByProperty(e,i);if(h!==void 0)return h}}getObjectsByProperty(e,i,s=[]){this[e]===i&&s.push(this);const l=this.children;for(let u=0,h=l.length;u<h;u++)l[u].getObjectsByProperty(e,i,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gl,e,ET),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gl,TT,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(e)}updateWorldMatrix(e,i){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let u=0,h=l.length;u<h;u++)l[u].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",s={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(d=>({...d})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(e),l.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function u(d,g){return d[g.uuid]===void 0&&(d[g.uuid]=g.toJSON(e)),g.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=u(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const g=d.shapes;if(Array.isArray(g))for(let m=0,_=g.length;m<_;m++){const p=g[m];u(e.shapes,p)}else u(e.shapes,g)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(u(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let g=0,m=this.material.length;g<m;g++)d.push(u(e.materials,this.material[g]));l.material=d}else l.material=u(e.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){const g=this.animations[d];l.animations.push(u(e.animations,g))}}if(i){const d=h(e.geometries),g=h(e.materials),m=h(e.textures),_=h(e.images),p=h(e.shapes),y=h(e.skeletons),S=h(e.animations),E=h(e.nodes);d.length>0&&(s.geometries=d),g.length>0&&(s.materials=g),m.length>0&&(s.textures=m),_.length>0&&(s.images=_),p.length>0&&(s.shapes=p),y.length>0&&(s.skeletons=y),S.length>0&&(s.animations=S),E.length>0&&(s.nodes=E)}return s.object=l,s;function h(d){const g=[];for(const m in d){const _=d[m];delete _.metadata,g.push(_)}return g}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let s=0;s<e.children.length;s++){const l=e.children[s];this.add(l.clone())}return this}}Ln.DEFAULT_UP=new q(0,1,0);Ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Pi=new q,Ea=new q,Nd=new q,Ta=new q,to=new q,eo=new q,ty=new q,Ud=new q,Ld=new q,Od=new q,Pd=new ln,zd=new ln,Id=new ln;class zi{constructor(e=new q,i=new q,s=new q){this.a=e,this.b=i,this.c=s}static getNormal(e,i,s,l){l.subVectors(s,i),Pi.subVectors(e,i),l.cross(Pi);const u=l.lengthSq();return u>0?l.multiplyScalar(1/Math.sqrt(u)):l.set(0,0,0)}static getBarycoord(e,i,s,l,u){Pi.subVectors(l,i),Ea.subVectors(s,i),Nd.subVectors(e,i);const h=Pi.dot(Pi),d=Pi.dot(Ea),g=Pi.dot(Nd),m=Ea.dot(Ea),_=Ea.dot(Nd),p=h*m-d*d;if(p===0)return u.set(0,0,0),null;const y=1/p,S=(m*g-d*_)*y,E=(h*_-d*g)*y;return u.set(1-S-E,E,S)}static containsPoint(e,i,s,l){return this.getBarycoord(e,i,s,l,Ta)===null?!1:Ta.x>=0&&Ta.y>=0&&Ta.x+Ta.y<=1}static getInterpolation(e,i,s,l,u,h,d,g){return this.getBarycoord(e,i,s,l,Ta)===null?(g.x=0,g.y=0,"z"in g&&(g.z=0),"w"in g&&(g.w=0),null):(g.setScalar(0),g.addScaledVector(u,Ta.x),g.addScaledVector(h,Ta.y),g.addScaledVector(d,Ta.z),g)}static getInterpolatedAttribute(e,i,s,l,u,h){return Pd.setScalar(0),zd.setScalar(0),Id.setScalar(0),Pd.fromBufferAttribute(e,i),zd.fromBufferAttribute(e,s),Id.fromBufferAttribute(e,l),h.setScalar(0),h.addScaledVector(Pd,u.x),h.addScaledVector(zd,u.y),h.addScaledVector(Id,u.z),h}static isFrontFacing(e,i,s,l){return Pi.subVectors(s,i),Ea.subVectors(e,i),Pi.cross(Ea).dot(l)<0}set(e,i,s){return this.a.copy(e),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(e,i,s,l){return this.a.copy(e[i]),this.b.copy(e[s]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,s,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Pi.subVectors(this.c,this.b),Ea.subVectors(this.a,this.b),Pi.cross(Ea).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return zi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return zi.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,s,l,u){return zi.getInterpolation(e,this.a,this.b,this.c,i,s,l,u)}containsPoint(e){return zi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return zi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const s=this.a,l=this.b,u=this.c;let h,d;to.subVectors(l,s),eo.subVectors(u,s),Ud.subVectors(e,s);const g=to.dot(Ud),m=eo.dot(Ud);if(g<=0&&m<=0)return i.copy(s);Ld.subVectors(e,l);const _=to.dot(Ld),p=eo.dot(Ld);if(_>=0&&p<=_)return i.copy(l);const y=g*p-_*m;if(y<=0&&g>=0&&_<=0)return h=g/(g-_),i.copy(s).addScaledVector(to,h);Od.subVectors(e,u);const S=to.dot(Od),E=eo.dot(Od);if(E>=0&&S<=E)return i.copy(u);const A=S*m-g*E;if(A<=0&&m>=0&&E<=0)return d=m/(m-E),i.copy(s).addScaledVector(eo,d);const M=_*E-S*p;if(M<=0&&p-_>=0&&S-E>=0)return ty.subVectors(u,l),d=(p-_)/(p-_+(S-E)),i.copy(l).addScaledVector(ty,d);const x=1/(M+A+y);return h=A*x,d=y*x,i.copy(s).addScaledVector(to,h).addScaledVector(eo,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const ox={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fs={h:0,s:0,l:0},cu={h:0,s:0,l:0};function Bd(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class Re{constructor(e,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,s)}set(e,i,s){if(i===void 0&&s===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=$n){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ne.colorSpaceToWorking(this,i),this}setRGB(e,i,s,l=Ne.workingColorSpace){return this.r=e,this.g=i,this.b=s,Ne.colorSpaceToWorking(this,l),this}setHSL(e,i,s,l=Ne.workingColorSpace){if(e=cT(e,1),i=ye(i,0,1),s=ye(s,0,1),i===0)this.r=this.g=this.b=s;else{const u=s<=.5?s*(1+i):s+i-s*i,h=2*s-u;this.r=Bd(h,u,e+1/3),this.g=Bd(h,u,e),this.b=Bd(h,u,e-1/3)}return Ne.colorSpaceToWorking(this,l),this}setStyle(e,i=$n){function s(u){u!==void 0&&parseFloat(u)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let u;const h=l[1],d=l[2];switch(h){case"rgb":case"rgba":if(u=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(u[4]),this.setRGB(Math.min(255,parseInt(u[1],10))/255,Math.min(255,parseInt(u[2],10))/255,Math.min(255,parseInt(u[3],10))/255,i);if(u=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(u[4]),this.setRGB(Math.min(100,parseInt(u[1],10))/100,Math.min(100,parseInt(u[2],10))/100,Math.min(100,parseInt(u[3],10))/100,i);break;case"hsl":case"hsla":if(u=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(u[4]),this.setHSL(parseFloat(u[1])/360,parseFloat(u[2])/100,parseFloat(u[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const u=l[1],h=u.length;if(h===3)return this.setRGB(parseInt(u.charAt(0),16)/15,parseInt(u.charAt(1),16)/15,parseInt(u.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(u,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=$n){const s=ox[e.toLowerCase()];return s!==void 0?this.setHex(s,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Da(e.r),this.g=Da(e.g),this.b=Da(e.b),this}copyLinearToSRGB(e){return this.r=uo(e.r),this.g=uo(e.g),this.b=uo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=$n){return Ne.workingToColorSpace(Bn.copy(this),e),Math.round(ye(Bn.r*255,0,255))*65536+Math.round(ye(Bn.g*255,0,255))*256+Math.round(ye(Bn.b*255,0,255))}getHexString(e=$n){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Ne.workingColorSpace){Ne.workingToColorSpace(Bn.copy(this),i);const s=Bn.r,l=Bn.g,u=Bn.b,h=Math.max(s,l,u),d=Math.min(s,l,u);let g,m;const _=(d+h)/2;if(d===h)g=0,m=0;else{const p=h-d;switch(m=_<=.5?p/(h+d):p/(2-h-d),h){case s:g=(l-u)/p+(l<u?6:0);break;case l:g=(u-s)/p+2;break;case u:g=(s-l)/p+4;break}g/=6}return e.h=g,e.s=m,e.l=_,e}getRGB(e,i=Ne.workingColorSpace){return Ne.workingToColorSpace(Bn.copy(this),i),e.r=Bn.r,e.g=Bn.g,e.b=Bn.b,e}getStyle(e=$n){Ne.workingToColorSpace(Bn.copy(this),e);const i=Bn.r,s=Bn.g,l=Bn.b;return e!==$n?`color(${e} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(e,i,s){return this.getHSL(fs),this.setHSL(fs.h+e,fs.s+i,fs.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,s){return this.r=e.r+(i.r-e.r)*s,this.g=e.g+(i.g-e.g)*s,this.b=e.b+(i.b-e.b)*s,this}lerpHSL(e,i){this.getHSL(fs),e.getHSL(cu);const s=xd(fs.h,cu.h,i),l=xd(fs.s,cu.s,i),u=xd(fs.l,cu.l,i);return this.setHSL(s,l,u),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,s=this.g,l=this.b,u=e.elements;return this.r=u[0]*i+u[3]*s+u[6]*l,this.g=u[1]*i+u[4]*s+u[7]*l,this.b=u[2]*i+u[5]*s+u[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Bn=new Re;Re.NAMES=ox;let AT=0;class Nl extends sr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:AT++}),this.uuid=wl(),this.name="",this.type="Material",this.blending=co,this.side=_s,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=np,this.blendDst=ip,this.blendEquation=Qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Re(0,0,0),this.blendAlpha=0,this.depthFunc=fo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qr,this.stencilZFail=qr,this.stencilZPass=qr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const s=e[i];if(s===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==co&&(s.blending=this.blending),this.side!==_s&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==np&&(s.blendSrc=this.blendSrc),this.blendDst!==ip&&(s.blendDst=this.blendDst),this.blendEquation!==Qs&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==fo&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Hv&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==qr&&(s.stencilFail=this.stencilFail),this.stencilZFail!==qr&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==qr&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(u){const h=[];for(const d in u){const g=u[d];delete g.metadata,h.push(g)}return h}if(i){const u=l(e.textures),h=l(e.images);u.length>0&&(s.textures=u),h.length>0&&(s.images=h)}return s}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let u=0;u!==l;++u)s[u]=i[u].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class lx extends Nl{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ia,this.combine=Wy,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const mn=new q,uu=new Zt;let RT=0;class ea{constructor(e,i,s=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:RT++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=s,this.usage=Gv,this.updateRanges=[],this.gpuType=wa,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,s){e*=this.itemSize,s*=i.itemSize;for(let l=0,u=this.itemSize;l<u;l++)this.array[e+l]=i.array[s+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)uu.fromBufferAttribute(this,i),uu.applyMatrix3(e),this.setXY(i,uu.x,uu.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)mn.fromBufferAttribute(this,i),mn.applyMatrix3(e),this.setXYZ(i,mn.x,mn.y,mn.z);return this}applyMatrix4(e){for(let i=0,s=this.count;i<s;i++)mn.fromBufferAttribute(this,i),mn.applyMatrix4(e),this.setXYZ(i,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)mn.fromBufferAttribute(this,i),mn.applyNormalMatrix(e),this.setXYZ(i,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)mn.fromBufferAttribute(this,i),mn.transformDirection(e),this.setXYZ(i,mn.x,mn.y,mn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let s=this.array[e*this.itemSize+i];return this.normalized&&(s=dl(s,this.array)),s}setComponent(e,i,s){return this.normalized&&(s=Qn(s,this.array)),this.array[e*this.itemSize+i]=s,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=dl(i,this.array)),i}setX(e,i){return this.normalized&&(i=Qn(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=dl(i,this.array)),i}setY(e,i){return this.normalized&&(i=Qn(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=dl(i,this.array)),i}setZ(e,i){return this.normalized&&(i=Qn(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=dl(i,this.array)),i}setW(e,i){return this.normalized&&(i=Qn(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,s){return e*=this.itemSize,this.normalized&&(i=Qn(i,this.array),s=Qn(s,this.array)),this.array[e+0]=i,this.array[e+1]=s,this}setXYZ(e,i,s,l){return e*=this.itemSize,this.normalized&&(i=Qn(i,this.array),s=Qn(s,this.array),l=Qn(l,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this}setXYZW(e,i,s,l,u){return e*=this.itemSize,this.normalized&&(i=Qn(i,this.array),s=Qn(s,this.array),l=Qn(l,this.array),u=Qn(u,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this.array[e+3]=u,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Gv&&(e.usage=this.usage),e}}class cx extends ea{constructor(e,i,s){super(new Uint16Array(e),i,s)}}class ux extends ea{constructor(e,i,s){super(new Uint32Array(e),i,s)}}class xn extends ea{constructor(e,i,s){super(new Float32Array(e),i,s)}}let CT=0;const Ti=new nn,Fd=new Ln,no=new q,hi=new Dl,_l=new Dl,An=new q;class Fi extends sr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:CT++}),this.uuid=wl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(sx(e)?ux:cx)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,s=0){this.groups.push({start:e,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const u=new me().getNormalMatrix(e);s.applyNormalMatrix(u),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ti.makeRotationFromQuaternion(e),this.applyMatrix4(Ti),this}rotateX(e){return Ti.makeRotationX(e),this.applyMatrix4(Ti),this}rotateY(e){return Ti.makeRotationY(e),this.applyMatrix4(Ti),this}rotateZ(e){return Ti.makeRotationZ(e),this.applyMatrix4(Ti),this}translate(e,i,s){return Ti.makeTranslation(e,i,s),this.applyMatrix4(Ti),this}scale(e,i,s){return Ti.makeScale(e,i,s),this.applyMatrix4(Ti),this}lookAt(e){return Fd.lookAt(e),Fd.updateMatrix(),this.applyMatrix4(Fd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(no).negate(),this.translate(no.x,no.y,no.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,u=e.length;l<u;l++){const h=e[l];s.push(h.x,h.y,h.z||0)}this.setAttribute("position",new xn(s,3))}else{const s=Math.min(e.length,i.count);for(let l=0;l<s;l++){const u=e[l];i.setXYZ(l,u.x,u.y,u.z||0)}e.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dl);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let s=0,l=i.length;s<l;s++){const u=i[s];hi.setFromBufferAttribute(u),this.morphTargetsRelative?(An.addVectors(this.boundingBox.min,hi.min),this.boundingBox.expandByPoint(An),An.addVectors(this.boundingBox.max,hi.max),this.boundingBox.expandByPoint(An)):(this.boundingBox.expandByPoint(hi.min),this.boundingBox.expandByPoint(hi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new om);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(e){const s=this.boundingSphere.center;if(hi.setFromBufferAttribute(e),i)for(let u=0,h=i.length;u<h;u++){const d=i[u];_l.setFromBufferAttribute(d),this.morphTargetsRelative?(An.addVectors(hi.min,_l.min),hi.expandByPoint(An),An.addVectors(hi.max,_l.max),hi.expandByPoint(An)):(hi.expandByPoint(_l.min),hi.expandByPoint(_l.max))}hi.getCenter(s);let l=0;for(let u=0,h=e.count;u<h;u++)An.fromBufferAttribute(e,u),l=Math.max(l,s.distanceToSquared(An));if(i)for(let u=0,h=i.length;u<h;u++){const d=i[u],g=this.morphTargetsRelative;for(let m=0,_=d.count;m<_;m++)An.fromBufferAttribute(d,m),g&&(no.fromBufferAttribute(e,m),An.add(no)),l=Math.max(l,s.distanceToSquared(An))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,u=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ea(new Float32Array(4*s.count),4));const h=this.getAttribute("tangent"),d=[],g=[];for(let X=0;X<s.count;X++)d[X]=new q,g[X]=new q;const m=new q,_=new q,p=new q,y=new Zt,S=new Zt,E=new Zt,A=new q,M=new q;function x(X,w,C){m.fromBufferAttribute(s,X),_.fromBufferAttribute(s,w),p.fromBufferAttribute(s,C),y.fromBufferAttribute(u,X),S.fromBufferAttribute(u,w),E.fromBufferAttribute(u,C),_.sub(m),p.sub(m),S.sub(y),E.sub(y);const N=1/(S.x*E.y-E.x*S.y);isFinite(N)&&(A.copy(_).multiplyScalar(E.y).addScaledVector(p,-S.y).multiplyScalar(N),M.copy(p).multiplyScalar(S.x).addScaledVector(_,-E.x).multiplyScalar(N),d[X].add(A),d[w].add(A),d[C].add(A),g[X].add(M),g[w].add(M),g[C].add(M))}let z=this.groups;z.length===0&&(z=[{start:0,count:e.count}]);for(let X=0,w=z.length;X<w;++X){const C=z[X],N=C.start,Y=C.count;for(let it=N,st=N+Y;it<st;it+=3)x(e.getX(it+0),e.getX(it+1),e.getX(it+2))}const L=new q,D=new q,H=new q,I=new q;function P(X){H.fromBufferAttribute(l,X),I.copy(H);const w=d[X];L.copy(w),L.sub(H.multiplyScalar(H.dot(w))).normalize(),D.crossVectors(I,w);const N=D.dot(g[X])<0?-1:1;h.setXYZW(X,L.x,L.y,L.z,N)}for(let X=0,w=z.length;X<w;++X){const C=z[X],N=C.start,Y=C.count;for(let it=N,st=N+Y;it<st;it+=3)P(e.getX(it+0)),P(e.getX(it+1)),P(e.getX(it+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new ea(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let y=0,S=s.count;y<S;y++)s.setXYZ(y,0,0,0);const l=new q,u=new q,h=new q,d=new q,g=new q,m=new q,_=new q,p=new q;if(e)for(let y=0,S=e.count;y<S;y+=3){const E=e.getX(y+0),A=e.getX(y+1),M=e.getX(y+2);l.fromBufferAttribute(i,E),u.fromBufferAttribute(i,A),h.fromBufferAttribute(i,M),_.subVectors(h,u),p.subVectors(l,u),_.cross(p),d.fromBufferAttribute(s,E),g.fromBufferAttribute(s,A),m.fromBufferAttribute(s,M),d.add(_),g.add(_),m.add(_),s.setXYZ(E,d.x,d.y,d.z),s.setXYZ(A,g.x,g.y,g.z),s.setXYZ(M,m.x,m.y,m.z)}else for(let y=0,S=i.count;y<S;y+=3)l.fromBufferAttribute(i,y+0),u.fromBufferAttribute(i,y+1),h.fromBufferAttribute(i,y+2),_.subVectors(h,u),p.subVectors(l,u),_.cross(p),s.setXYZ(y+0,_.x,_.y,_.z),s.setXYZ(y+1,_.x,_.y,_.z),s.setXYZ(y+2,_.x,_.y,_.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,s=e.count;i<s;i++)An.fromBufferAttribute(e,i),An.normalize(),e.setXYZ(i,An.x,An.y,An.z)}toNonIndexed(){function e(d,g){const m=d.array,_=d.itemSize,p=d.normalized,y=new m.constructor(g.length*_);let S=0,E=0;for(let A=0,M=g.length;A<M;A++){d.isInterleavedBufferAttribute?S=g[A]*d.data.stride+d.offset:S=g[A]*_;for(let x=0;x<_;x++)y[E++]=m[S++]}return new ea(y,_,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new Fi,s=this.index.array,l=this.attributes;for(const d in l){const g=l[d],m=e(g,s);i.setAttribute(d,m)}const u=this.morphAttributes;for(const d in u){const g=[],m=u[d];for(let _=0,p=m.length;_<p;_++){const y=m[_],S=e(y,s);g.push(S)}i.morphAttributes[d]=g}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,g=h.length;d<g;d++){const m=h[d];i.addGroup(m.start,m.count,m.materialIndex)}return i}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const g=this.parameters;for(const m in g)g[m]!==void 0&&(e[m]=g[m]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const g in s){const m=s[g];e.data.attributes[g]=m.toJSON(e.data)}const l={};let u=!1;for(const g in this.morphAttributes){const m=this.morphAttributes[g],_=[];for(let p=0,y=m.length;p<y;p++){const S=m[p];_.push(S.toJSON(e.data))}_.length>0&&(l[g]=_,u=!0)}u&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(e.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere=d.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone());const l=e.attributes;for(const m in l){const _=l[m];this.setAttribute(m,_.clone(i))}const u=e.morphAttributes;for(const m in u){const _=[],p=u[m];for(let y=0,S=p.length;y<S;y++)_.push(p[y].clone(i));this.morphAttributes[m]=_}this.morphTargetsRelative=e.morphTargetsRelative;const h=e.groups;for(let m=0,_=h.length;m<_;m++){const p=h[m];this.addGroup(p.start,p.count,p.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const g=e.boundingSphere;return g!==null&&(this.boundingSphere=g.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ey=new nn,Ys=new lm,fu=new om,ny=new q,hu=new q,du=new q,pu=new q,Hd=new q,mu=new q,iy=new q,gu=new q;class on extends Ln{constructor(e=new Fi,i=new lx){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,h=l.length;u<h;u++){const d=l[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=u}}}}getVertexPosition(e,i){const s=this.geometry,l=s.attributes.position,u=s.morphAttributes.position,h=s.morphTargetsRelative;i.fromBufferAttribute(l,e);const d=this.morphTargetInfluences;if(u&&d){mu.set(0,0,0);for(let g=0,m=u.length;g<m;g++){const _=d[g],p=u[g];_!==0&&(Hd.fromBufferAttribute(p,e),h?mu.addScaledVector(Hd,_):mu.addScaledVector(Hd.sub(i),_))}i.add(mu)}return i}raycast(e,i){const s=this.geometry,l=this.material,u=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),fu.copy(s.boundingSphere),fu.applyMatrix4(u),Ys.copy(e.ray).recast(e.near),!(fu.containsPoint(Ys.origin)===!1&&(Ys.intersectSphere(fu,ny)===null||Ys.origin.distanceToSquared(ny)>(e.far-e.near)**2))&&(ey.copy(u).invert(),Ys.copy(e.ray).applyMatrix4(ey),!(s.boundingBox!==null&&Ys.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,i,Ys)))}_computeIntersections(e,i,s){let l;const u=this.geometry,h=this.material,d=u.index,g=u.attributes.position,m=u.attributes.uv,_=u.attributes.uv1,p=u.attributes.normal,y=u.groups,S=u.drawRange;if(d!==null)if(Array.isArray(h))for(let E=0,A=y.length;E<A;E++){const M=y[E],x=h[M.materialIndex],z=Math.max(M.start,S.start),L=Math.min(d.count,Math.min(M.start+M.count,S.start+S.count));for(let D=z,H=L;D<H;D+=3){const I=d.getX(D),P=d.getX(D+1),X=d.getX(D+2);l=_u(this,x,e,s,m,_,p,I,P,X),l&&(l.faceIndex=Math.floor(D/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const E=Math.max(0,S.start),A=Math.min(d.count,S.start+S.count);for(let M=E,x=A;M<x;M+=3){const z=d.getX(M),L=d.getX(M+1),D=d.getX(M+2);l=_u(this,h,e,s,m,_,p,z,L,D),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}else if(g!==void 0)if(Array.isArray(h))for(let E=0,A=y.length;E<A;E++){const M=y[E],x=h[M.materialIndex],z=Math.max(M.start,S.start),L=Math.min(g.count,Math.min(M.start+M.count,S.start+S.count));for(let D=z,H=L;D<H;D+=3){const I=D,P=D+1,X=D+2;l=_u(this,x,e,s,m,_,p,I,P,X),l&&(l.faceIndex=Math.floor(D/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const E=Math.max(0,S.start),A=Math.min(g.count,S.start+S.count);for(let M=E,x=A;M<x;M+=3){const z=M,L=M+1,D=M+2;l=_u(this,h,e,s,m,_,p,z,L,D),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}}}function wT(o,e,i,s,l,u,h,d){let g;if(e.side===ti?g=s.intersectTriangle(h,u,l,!0,d):g=s.intersectTriangle(l,u,h,e.side===_s,d),g===null)return null;gu.copy(d),gu.applyMatrix4(o.matrixWorld);const m=i.ray.origin.distanceTo(gu);return m<i.near||m>i.far?null:{distance:m,point:gu.clone(),object:o}}function _u(o,e,i,s,l,u,h,d,g,m){o.getVertexPosition(d,hu),o.getVertexPosition(g,du),o.getVertexPosition(m,pu);const _=wT(o,e,i,s,hu,du,pu,iy);if(_){const p=new q;zi.getBarycoord(iy,hu,du,pu,p),l&&(_.uv=zi.getInterpolatedAttribute(l,d,g,m,p,new Zt)),u&&(_.uv1=zi.getInterpolatedAttribute(u,d,g,m,p,new Zt)),h&&(_.normal=zi.getInterpolatedAttribute(h,d,g,m,p,new q),_.normal.dot(s.direction)>0&&_.normal.multiplyScalar(-1));const y={a:d,b:g,c:m,normal:new q,materialIndex:0};zi.getNormal(hu,du,pu,y.normal),_.face=y,_.barycoord=p}return _}class vo extends Fi{constructor(e=1,i=1,s=1,l=1,u=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:s,widthSegments:l,heightSegments:u,depthSegments:h};const d=this;l=Math.floor(l),u=Math.floor(u),h=Math.floor(h);const g=[],m=[],_=[],p=[];let y=0,S=0;E("z","y","x",-1,-1,s,i,e,h,u,0),E("z","y","x",1,-1,s,i,-e,h,u,1),E("x","z","y",1,1,e,s,i,l,h,2),E("x","z","y",1,-1,e,s,-i,l,h,3),E("x","y","z",1,-1,e,i,s,l,u,4),E("x","y","z",-1,-1,e,i,-s,l,u,5),this.setIndex(g),this.setAttribute("position",new xn(m,3)),this.setAttribute("normal",new xn(_,3)),this.setAttribute("uv",new xn(p,2));function E(A,M,x,z,L,D,H,I,P,X,w){const C=D/P,N=H/X,Y=D/2,it=H/2,st=I/2,rt=P+1,G=X+1;let $=0,W=0;const vt=new q;for(let Mt=0;Mt<G;Mt++){const Ht=Mt*N-it;for(let ae=0;ae<rt;ae++){const fe=ae*C-Y;vt[A]=fe*z,vt[M]=Ht*L,vt[x]=st,m.push(vt.x,vt.y,vt.z),vt[A]=0,vt[M]=0,vt[x]=I>0?1:-1,_.push(vt.x,vt.y,vt.z),p.push(ae/P),p.push(1-Mt/X),$+=1}}for(let Mt=0;Mt<X;Mt++)for(let Ht=0;Ht<P;Ht++){const ae=y+Ht+rt*Mt,fe=y+Ht+rt*(Mt+1),F=y+(Ht+1)+rt*(Mt+1),ht=y+(Ht+1)+rt*Mt;g.push(ae,fe,ht),g.push(fe,F,ht),W+=6}d.addGroup(S,W,w),S+=W,y+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vo(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function go(o){const e={};for(const i in o){e[i]={};for(const s in o[i]){const l=o[i][s];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][s]=null):e[i][s]=l.clone():Array.isArray(l)?e[i][s]=l.slice():e[i][s]=l}}return e}function kn(o){const e={};for(let i=0;i<o.length;i++){const s=go(o[i]);for(const l in s)e[l]=s[l]}return e}function DT(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function fx(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ne.workingColorSpace}const NT={clone:go,merge:kn};var UT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,LT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class vs extends Nl{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=UT,this.fragmentShader=LT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=go(e.uniforms),this.uniformsGroups=DT(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const h=this.uniforms[l].value;h&&h.isTexture?i.uniforms[l]={type:"t",value:h.toJSON(e).uuid}:h&&h.isColor?i.uniforms[l]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[l]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[l]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[l]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[l]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[l]={type:"m4",value:h.toArray()}:i.uniforms[l]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}}class hx extends Ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nn,this.projectionMatrix=new nn,this.projectionMatrixInverse=new nn,this.coordinateSystem=ta,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const hs=new q,ay=new Zt,sy=new Zt;class Ai extends hx{constructor(e=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Xp*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Cu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Xp*2*Math.atan(Math.tan(Cu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,s){hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(hs.x,hs.y).multiplyScalar(-e/hs.z),hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(hs.x,hs.y).multiplyScalar(-e/hs.z)}getViewSize(e,i){return this.getViewBounds(e,ay,sy),i.subVectors(sy,ay)}setViewOffset(e,i,s,l,u,h){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=u,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(Cu*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,u=-.5*l;const h=this.view;if(this.view!==null&&this.view.enabled){const g=h.fullWidth,m=h.fullHeight;u+=h.offsetX*l/g,i-=h.offsetY*s/m,l*=h.width/g,s*=h.height/m}const d=this.filmOffset;d!==0&&(u+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(u,u+l,i,i-s,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const io=-90,ao=1;class OT extends Ln{constructor(e,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Ai(io,ao,e,i);l.layers=this.layers,this.add(l);const u=new Ai(io,ao,e,i);u.layers=this.layers,this.add(u);const h=new Ai(io,ao,e,i);h.layers=this.layers,this.add(h);const d=new Ai(io,ao,e,i);d.layers=this.layers,this.add(d);const g=new Ai(io,ao,e,i);g.layers=this.layers,this.add(g);const m=new Ai(io,ao,e,i);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[s,l,u,h,d,g]=i;for(const m of i)this.remove(m);if(e===ta)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),u.up.set(0,0,-1),u.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),g.up.set(0,1,0),g.lookAt(0,0,-1);else if(e===Lu)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),u.up.set(0,0,1),u.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),g.up.set(0,-1,0),g.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const m of i)this.add(m),m.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[u,h,d,g,m,_]=this.children,p=e.getRenderTarget(),y=e.getActiveCubeFace(),S=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const A=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,e.setRenderTarget(s,0,l),e.render(i,u),e.setRenderTarget(s,1,l),e.render(i,h),e.setRenderTarget(s,2,l),e.render(i,d),e.setRenderTarget(s,3,l),e.render(i,g),e.setRenderTarget(s,4,l),e.render(i,m),s.texture.generateMipmaps=A,e.setRenderTarget(s,5,l),e.render(i,_),e.setRenderTarget(p,y,S),e.xr.enabled=E,s.texture.needsPMREMUpdate=!0}}class dx extends Yn{constructor(e=[],i=ho,s,l,u,h,d,g,m,_){super(e,i,s,l,u,h,d,g,m,_),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class PT extends ar{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},l=[s,s,s,s,s,s];this.texture=new dx(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},l=new vo(5,5,5),u=new vs({name:"CubemapFromEquirect",uniforms:go(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:ti,blending:ms});u.uniforms.tEquirect.value=i;const h=new on(l,u),d=i.minFilter;return i.minFilter===tr&&(i.minFilter=$i),new OT(1,10,this).update(e,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(e,i=!0,s=!0,l=!0){const u=e.getRenderTarget();for(let h=0;h<6;h++)e.setRenderTarget(this,h),e.clear(i,s,l);e.setRenderTarget(u)}}class vl extends Ln{constructor(){super(),this.isGroup=!0,this.type="Group"}}const zT={type:"move"};class Gd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vl,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vl,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vl,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const s of e.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,s){let l=null,u=null,h=null;const d=this._targetRay,g=this._grip,m=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(m&&e.hand){h=!0;for(const A of e.hand.values()){const M=i.getJointPose(A,s),x=this._getHandJoint(m,A);M!==null&&(x.matrix.fromArray(M.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=M.radius),x.visible=M!==null}const _=m.joints["index-finger-tip"],p=m.joints["thumb-tip"],y=_.position.distanceTo(p.position),S=.02,E=.005;m.inputState.pinching&&y>S+E?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!m.inputState.pinching&&y<=S-E&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else g!==null&&e.gripSpace&&(u=i.getPose(e.gripSpace,s),u!==null&&(g.matrix.fromArray(u.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,u.linearVelocity?(g.hasLinearVelocity=!0,g.linearVelocity.copy(u.linearVelocity)):g.hasLinearVelocity=!1,u.angularVelocity?(g.hasAngularVelocity=!0,g.angularVelocity.copy(u.angularVelocity)):g.hasAngularVelocity=!1));d!==null&&(l=i.getPose(e.targetRaySpace,s),l===null&&u!==null&&(l=u),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(zT)))}return d!==null&&(d.visible=l!==null),g!==null&&(g.visible=u!==null),m!==null&&(m.visible=h!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const s=new vl;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[i.jointName]=s,e.add(s)}return e.joints[i.jointName]}}class um{constructor(e,i=1,s=1e3){this.isFog=!0,this.name="",this.color=new Re(e),this.near=i,this.far=s}clone(){return new um(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class IT extends Ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ia,this.environmentIntensity=1,this.environmentRotation=new ia,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}const Vd=new q,BT=new q,FT=new me;class ds{constructor(e=new q(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,s,l){return this.normal.set(e,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,s){const l=Vd.subVectors(s,i).cross(BT.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const s=e.delta(Vd),l=this.normal.dot(s);if(l===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const u=-(e.start.dot(this.normal)+this.constant)/l;return u<0||u>1?null:i.copy(e.start).addScaledVector(s,u)}intersectsLine(e){const i=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return i<0&&s>0||s<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const s=i||FT.getNormalMatrix(e),l=this.coplanarPoint(Vd).applyMatrix4(e),u=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(u),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const qs=new om,HT=new Zt(.5,.5),vu=new q;class fm{constructor(e=new ds,i=new ds,s=new ds,l=new ds,u=new ds,h=new ds){this.planes=[e,i,s,l,u,h]}set(e,i,s,l,u,h){const d=this.planes;return d[0].copy(e),d[1].copy(i),d[2].copy(s),d[3].copy(l),d[4].copy(u),d[5].copy(h),this}copy(e){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,i=ta,s=!1){const l=this.planes,u=e.elements,h=u[0],d=u[1],g=u[2],m=u[3],_=u[4],p=u[5],y=u[6],S=u[7],E=u[8],A=u[9],M=u[10],x=u[11],z=u[12],L=u[13],D=u[14],H=u[15];if(l[0].setComponents(m-h,S-_,x-E,H-z).normalize(),l[1].setComponents(m+h,S+_,x+E,H+z).normalize(),l[2].setComponents(m+d,S+p,x+A,H+L).normalize(),l[3].setComponents(m-d,S-p,x-A,H-L).normalize(),s)l[4].setComponents(g,y,M,D).normalize(),l[5].setComponents(m-g,S-y,x-M,H-D).normalize();else if(l[4].setComponents(m-g,S-y,x-M,H-D).normalize(),i===ta)l[5].setComponents(m+g,S+y,x+M,H+D).normalize();else if(i===Lu)l[5].setComponents(g,y,M,D).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),qs.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qs)}intersectsSprite(e){qs.center.set(0,0,0);const i=HT.distanceTo(e.center);return qs.radius=.7071067811865476+i,qs.applyMatrix4(e.matrixWorld),this.intersectsSphere(qs)}intersectsSphere(e){const i=this.planes,s=e.center,l=-e.radius;for(let u=0;u<6;u++)if(i[u].distanceToPoint(s)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(vu.x=l.normal.x>0?e.max.x:e.min.x,vu.y=l.normal.y>0?e.max.y:e.min.y,vu.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(vu)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class GT extends Yn{constructor(e,i,s,l,u,h,d,g,m){super(e,i,s,l,u,h,d,g,m),this.isCanvasTexture=!0,this.needsUpdate=!0}}class px extends Yn{constructor(e,i,s=nr,l,u,h,d=Bi,g=Bi,m,_=bl,p=1){if(_!==bl&&_!==Al)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const y={width:e,height:i,depth:p};super(y,l,u,h,d,g,_,s,m),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new rm(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class mx extends Yn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Bu extends Fi{constructor(e=1,i=1,s=1,l=32,u=1,h=!1,d=0,g=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:i,height:s,radialSegments:l,heightSegments:u,openEnded:h,thetaStart:d,thetaLength:g};const m=this;l=Math.floor(l),u=Math.floor(u);const _=[],p=[],y=[],S=[];let E=0;const A=[],M=s/2;let x=0;z(),h===!1&&(e>0&&L(!0),i>0&&L(!1)),this.setIndex(_),this.setAttribute("position",new xn(p,3)),this.setAttribute("normal",new xn(y,3)),this.setAttribute("uv",new xn(S,2));function z(){const D=new q,H=new q;let I=0;const P=(i-e)/s;for(let X=0;X<=u;X++){const w=[],C=X/u,N=C*(i-e)+e;for(let Y=0;Y<=l;Y++){const it=Y/l,st=it*g+d,rt=Math.sin(st),G=Math.cos(st);H.x=N*rt,H.y=-C*s+M,H.z=N*G,p.push(H.x,H.y,H.z),D.set(rt,P,G).normalize(),y.push(D.x,D.y,D.z),S.push(it,1-C),w.push(E++)}A.push(w)}for(let X=0;X<l;X++)for(let w=0;w<u;w++){const C=A[w][X],N=A[w+1][X],Y=A[w+1][X+1],it=A[w][X+1];(e>0||w!==0)&&(_.push(C,N,it),I+=3),(i>0||w!==u-1)&&(_.push(N,Y,it),I+=3)}m.addGroup(x,I,0),x+=I}function L(D){const H=E,I=new Zt,P=new q;let X=0;const w=D===!0?e:i,C=D===!0?1:-1;for(let Y=1;Y<=l;Y++)p.push(0,M*C,0),y.push(0,C,0),S.push(.5,.5),E++;const N=E;for(let Y=0;Y<=l;Y++){const st=Y/l*g+d,rt=Math.cos(st),G=Math.sin(st);P.x=w*G,P.y=M*C,P.z=w*rt,p.push(P.x,P.y,P.z),y.push(0,C,0),I.x=rt*.5+.5,I.y=G*.5*C+.5,S.push(I.x,I.y),E++}for(let Y=0;Y<l;Y++){const it=H+Y,st=N+Y;D===!0?_.push(st,st+1,it):_.push(st+1,st,it),X+=3}m.addGroup(x,X,D===!0?1:2),x+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bu(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class xl extends Bu{constructor(e=1,i=1,s=32,l=1,u=!1,h=0,d=Math.PI*2){super(0,e,i,s,l,u,h,d),this.type="ConeGeometry",this.parameters={radius:e,height:i,radialSegments:s,heightSegments:l,openEnded:u,thetaStart:h,thetaLength:d}}static fromJSON(e){return new xl(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Na{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,i){const s=this.getUtoTmapping(e);return this.getPoint(s,i)}getPoints(e=5){const i=[];for(let s=0;s<=e;s++)i.push(this.getPoint(s/e));return i}getSpacedPoints(e=5){const i=[];for(let s=0;s<=e;s++)i.push(this.getPointAt(s/e));return i}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const i=[];let s,l=this.getPoint(0),u=0;i.push(0);for(let h=1;h<=e;h++)s=this.getPoint(h/e),u+=s.distanceTo(l),i.push(u),l=s;return this.cacheArcLengths=i,i}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,i=null){const s=this.getLengths();let l=0;const u=s.length;let h;i?h=i:h=e*s[u-1];let d=0,g=u-1,m;for(;d<=g;)if(l=Math.floor(d+(g-d)/2),m=s[l]-h,m<0)d=l+1;else if(m>0)g=l-1;else{g=l;break}if(l=g,s[l]===h)return l/(u-1);const _=s[l],y=s[l+1]-_,S=(h-_)/y;return(l+S)/(u-1)}getTangent(e,i){let l=e-1e-4,u=e+1e-4;l<0&&(l=0),u>1&&(u=1);const h=this.getPoint(l),d=this.getPoint(u),g=i||(h.isVector2?new Zt:new q);return g.copy(d).sub(h).normalize(),g}getTangentAt(e,i){const s=this.getUtoTmapping(e);return this.getTangent(s,i)}computeFrenetFrames(e,i=!1){const s=new q,l=[],u=[],h=[],d=new q,g=new nn;for(let S=0;S<=e;S++){const E=S/e;l[S]=this.getTangentAt(E,new q)}u[0]=new q,h[0]=new q;let m=Number.MAX_VALUE;const _=Math.abs(l[0].x),p=Math.abs(l[0].y),y=Math.abs(l[0].z);_<=m&&(m=_,s.set(1,0,0)),p<=m&&(m=p,s.set(0,1,0)),y<=m&&s.set(0,0,1),d.crossVectors(l[0],s).normalize(),u[0].crossVectors(l[0],d),h[0].crossVectors(l[0],u[0]);for(let S=1;S<=e;S++){if(u[S]=u[S-1].clone(),h[S]=h[S-1].clone(),d.crossVectors(l[S-1],l[S]),d.length()>Number.EPSILON){d.normalize();const E=Math.acos(ye(l[S-1].dot(l[S]),-1,1));u[S].applyMatrix4(g.makeRotationAxis(d,E))}h[S].crossVectors(l[S],u[S])}if(i===!0){let S=Math.acos(ye(u[0].dot(u[e]),-1,1));S/=e,l[0].dot(d.crossVectors(u[0],u[e]))>0&&(S=-S);for(let E=1;E<=e;E++)u[E].applyMatrix4(g.makeRotationAxis(l[E],S*E)),h[E].crossVectors(l[E],u[E])}return{tangents:l,normals:u,binormals:h}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class gx extends Na{constructor(e=0,i=0,s=1,l=1,u=0,h=Math.PI*2,d=!1,g=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=i,this.xRadius=s,this.yRadius=l,this.aStartAngle=u,this.aEndAngle=h,this.aClockwise=d,this.aRotation=g}getPoint(e,i=new Zt){const s=i,l=Math.PI*2;let u=this.aEndAngle-this.aStartAngle;const h=Math.abs(u)<Number.EPSILON;for(;u<0;)u+=l;for(;u>l;)u-=l;u<Number.EPSILON&&(h?u=0:u=l),this.aClockwise===!0&&!h&&(u===l?u=-l:u=u-l);const d=this.aStartAngle+e*u;let g=this.aX+this.xRadius*Math.cos(d),m=this.aY+this.yRadius*Math.sin(d);if(this.aRotation!==0){const _=Math.cos(this.aRotation),p=Math.sin(this.aRotation),y=g-this.aX,S=m-this.aY;g=y*_-S*p+this.aX,m=y*p+S*_+this.aY}return s.set(g,m)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class VT extends gx{constructor(e,i,s,l,u,h){super(e,i,s,s,l,u,h),this.isArcCurve=!0,this.type="ArcCurve"}}function hm(){let o=0,e=0,i=0,s=0;function l(u,h,d,g){o=u,e=d,i=-3*u+3*h-2*d-g,s=2*u-2*h+d+g}return{initCatmullRom:function(u,h,d,g,m){l(h,d,m*(d-u),m*(g-h))},initNonuniformCatmullRom:function(u,h,d,g,m,_,p){let y=(h-u)/m-(d-u)/(m+_)+(d-h)/_,S=(d-h)/_-(g-h)/(_+p)+(g-d)/p;y*=_,S*=_,l(h,d,y,S)},calc:function(u){const h=u*u,d=h*u;return o+e*u+i*h+s*d}}}const yu=new q,Xd=new hm,kd=new hm,Yd=new hm;class _x extends Na{constructor(e=[],i=!1,s="centripetal",l=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=i,this.curveType=s,this.tension=l}getPoint(e,i=new q){const s=i,l=this.points,u=l.length,h=(u-(this.closed?0:1))*e;let d=Math.floor(h),g=h-d;this.closed?d+=d>0?0:(Math.floor(Math.abs(d)/u)+1)*u:g===0&&d===u-1&&(d=u-2,g=1);let m,_;this.closed||d>0?m=l[(d-1)%u]:(yu.subVectors(l[0],l[1]).add(l[0]),m=yu);const p=l[d%u],y=l[(d+1)%u];if(this.closed||d+2<u?_=l[(d+2)%u]:(yu.subVectors(l[u-1],l[u-2]).add(l[u-1]),_=yu),this.curveType==="centripetal"||this.curveType==="chordal"){const S=this.curveType==="chordal"?.5:.25;let E=Math.pow(m.distanceToSquared(p),S),A=Math.pow(p.distanceToSquared(y),S),M=Math.pow(y.distanceToSquared(_),S);A<1e-4&&(A=1),E<1e-4&&(E=A),M<1e-4&&(M=A),Xd.initNonuniformCatmullRom(m.x,p.x,y.x,_.x,E,A,M),kd.initNonuniformCatmullRom(m.y,p.y,y.y,_.y,E,A,M),Yd.initNonuniformCatmullRom(m.z,p.z,y.z,_.z,E,A,M)}else this.curveType==="catmullrom"&&(Xd.initCatmullRom(m.x,p.x,y.x,_.x,this.tension),kd.initCatmullRom(m.y,p.y,y.y,_.y,this.tension),Yd.initCatmullRom(m.z,p.z,y.z,_.z,this.tension));return s.set(Xd.calc(g),kd.calc(g),Yd.calc(g)),s}copy(e){super.copy(e),this.points=[];for(let i=0,s=e.points.length;i<s;i++){const l=e.points[i];this.points.push(l.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let i=0,s=this.points.length;i<s;i++){const l=this.points[i];e.points.push(l.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let i=0,s=e.points.length;i<s;i++){const l=e.points[i];this.points.push(new q().fromArray(l))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function ry(o,e,i,s,l){const u=(s-e)*.5,h=(l-i)*.5,d=o*o,g=o*d;return(2*i-2*s+u+h)*g+(-3*i+3*s-2*u-h)*d+u*o+i}function XT(o,e){const i=1-o;return i*i*e}function kT(o,e){return 2*(1-o)*o*e}function YT(o,e){return o*o*e}function Sl(o,e,i,s){return XT(o,e)+kT(o,i)+YT(o,s)}function qT(o,e){const i=1-o;return i*i*i*e}function WT(o,e){const i=1-o;return 3*i*i*o*e}function jT(o,e){return 3*(1-o)*o*o*e}function ZT(o,e){return o*o*o*e}function Ml(o,e,i,s,l){return qT(o,e)+WT(o,i)+jT(o,s)+ZT(o,l)}class KT extends Na{constructor(e=new Zt,i=new Zt,s=new Zt,l=new Zt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=i,this.v2=s,this.v3=l}getPoint(e,i=new Zt){const s=i,l=this.v0,u=this.v1,h=this.v2,d=this.v3;return s.set(Ml(e,l.x,u.x,h.x,d.x),Ml(e,l.y,u.y,h.y,d.y)),s}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class QT extends Na{constructor(e=new q,i=new q,s=new q,l=new q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=i,this.v2=s,this.v3=l}getPoint(e,i=new q){const s=i,l=this.v0,u=this.v1,h=this.v2,d=this.v3;return s.set(Ml(e,l.x,u.x,h.x,d.x),Ml(e,l.y,u.y,h.y,d.y),Ml(e,l.z,u.z,h.z,d.z)),s}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class JT extends Na{constructor(e=new Zt,i=new Zt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=i}getPoint(e,i=new Zt){const s=i;return e===1?s.copy(this.v2):(s.copy(this.v2).sub(this.v1),s.multiplyScalar(e).add(this.v1)),s}getPointAt(e,i){return this.getPoint(e,i)}getTangent(e,i=new Zt){return i.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,i){return this.getTangent(e,i)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class $T extends Na{constructor(e=new q,i=new q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=i}getPoint(e,i=new q){const s=i;return e===1?s.copy(this.v2):(s.copy(this.v2).sub(this.v1),s.multiplyScalar(e).add(this.v1)),s}getPointAt(e,i){return this.getPoint(e,i)}getTangent(e,i=new q){return i.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,i){return this.getTangent(e,i)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class tb extends Na{constructor(e=new Zt,i=new Zt,s=new Zt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=i,this.v2=s}getPoint(e,i=new Zt){const s=i,l=this.v0,u=this.v1,h=this.v2;return s.set(Sl(e,l.x,u.x,h.x),Sl(e,l.y,u.y,h.y)),s}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class vx extends Na{constructor(e=new q,i=new q,s=new q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=i,this.v2=s}getPoint(e,i=new q){const s=i,l=this.v0,u=this.v1,h=this.v2;return s.set(Sl(e,l.x,u.x,h.x),Sl(e,l.y,u.y,h.y),Sl(e,l.z,u.z,h.z)),s}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class eb extends Na{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,i=new Zt){const s=i,l=this.points,u=(l.length-1)*e,h=Math.floor(u),d=u-h,g=l[h===0?h:h-1],m=l[h],_=l[h>l.length-2?l.length-1:h+1],p=l[h>l.length-3?l.length-1:h+2];return s.set(ry(d,g.x,m.x,_.x,p.x),ry(d,g.y,m.y,_.y,p.y)),s}copy(e){super.copy(e),this.points=[];for(let i=0,s=e.points.length;i<s;i++){const l=e.points[i];this.points.push(l.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let i=0,s=this.points.length;i<s;i++){const l=this.points[i];e.points.push(l.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let i=0,s=e.points.length;i<s;i++){const l=e.points[i];this.points.push(new Zt().fromArray(l))}return this}}var nb=Object.freeze({__proto__:null,ArcCurve:VT,CatmullRomCurve3:_x,CubicBezierCurve:KT,CubicBezierCurve3:QT,EllipseCurve:gx,LineCurve:JT,LineCurve3:$T,QuadraticBezierCurve:tb,QuadraticBezierCurve3:vx,SplineCurve:eb});class _o extends Fi{constructor(e=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:s,heightSegments:l};const u=e/2,h=i/2,d=Math.floor(s),g=Math.floor(l),m=d+1,_=g+1,p=e/d,y=i/g,S=[],E=[],A=[],M=[];for(let x=0;x<_;x++){const z=x*y-h;for(let L=0;L<m;L++){const D=L*p-u;E.push(D,-z,0),A.push(0,0,1),M.push(L/d),M.push(1-x/g)}}for(let x=0;x<g;x++)for(let z=0;z<d;z++){const L=z+m*x,D=z+m*(x+1),H=z+1+m*(x+1),I=z+1+m*x;S.push(L,D,I),S.push(D,H,I)}this.setIndex(S),this.setAttribute("position",new xn(E,3)),this.setAttribute("normal",new xn(A,3)),this.setAttribute("uv",new xn(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _o(e.width,e.height,e.widthSegments,e.heightSegments)}}class Pu extends Fi{constructor(e=1,i=32,s=16,l=0,u=Math.PI*2,h=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:i,heightSegments:s,phiStart:l,phiLength:u,thetaStart:h,thetaLength:d},i=Math.max(3,Math.floor(i)),s=Math.max(2,Math.floor(s));const g=Math.min(h+d,Math.PI);let m=0;const _=[],p=new q,y=new q,S=[],E=[],A=[],M=[];for(let x=0;x<=s;x++){const z=[],L=x/s;let D=0;x===0&&h===0?D=.5/i:x===s&&g===Math.PI&&(D=-.5/i);for(let H=0;H<=i;H++){const I=H/i;p.x=-e*Math.cos(l+I*u)*Math.sin(h+L*d),p.y=e*Math.cos(h+L*d),p.z=e*Math.sin(l+I*u)*Math.sin(h+L*d),E.push(p.x,p.y,p.z),y.copy(p).normalize(),A.push(y.x,y.y,y.z),M.push(I+D,1-L),z.push(m++)}_.push(z)}for(let x=0;x<s;x++)for(let z=0;z<i;z++){const L=_[x][z+1],D=_[x][z],H=_[x+1][z],I=_[x+1][z+1];(x!==0||h>0)&&S.push(L,D,I),(x!==s-1||g<Math.PI)&&S.push(D,H,I)}this.setIndex(S),this.setAttribute("position",new xn(E,3)),this.setAttribute("normal",new xn(A,3)),this.setAttribute("uv",new xn(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pu(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class dm extends Fi{constructor(e=1,i=.4,s=12,l=48,u=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:i,radialSegments:s,tubularSegments:l,arc:u},s=Math.floor(s),l=Math.floor(l);const h=[],d=[],g=[],m=[],_=new q,p=new q,y=new q;for(let S=0;S<=s;S++)for(let E=0;E<=l;E++){const A=E/l*u,M=S/s*Math.PI*2;p.x=(e+i*Math.cos(M))*Math.cos(A),p.y=(e+i*Math.cos(M))*Math.sin(A),p.z=i*Math.sin(M),d.push(p.x,p.y,p.z),_.x=e*Math.cos(A),_.y=e*Math.sin(A),y.subVectors(p,_).normalize(),g.push(y.x,y.y,y.z),m.push(E/l),m.push(S/s)}for(let S=1;S<=s;S++)for(let E=1;E<=l;E++){const A=(l+1)*S+E-1,M=(l+1)*(S-1)+E-1,x=(l+1)*(S-1)+E,z=(l+1)*S+E;h.push(A,M,z),h.push(M,x,z)}this.setIndex(h),this.setAttribute("position",new xn(d,3)),this.setAttribute("normal",new xn(g,3)),this.setAttribute("uv",new xn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new dm(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class pm extends Fi{constructor(e=new vx(new q(-1,-1,0),new q(-1,1,0),new q(1,1,0)),i=64,s=1,l=8,u=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:i,radius:s,radialSegments:l,closed:u};const h=e.computeFrenetFrames(i,u);this.tangents=h.tangents,this.normals=h.normals,this.binormals=h.binormals;const d=new q,g=new q,m=new Zt;let _=new q;const p=[],y=[],S=[],E=[];A(),this.setIndex(E),this.setAttribute("position",new xn(p,3)),this.setAttribute("normal",new xn(y,3)),this.setAttribute("uv",new xn(S,2));function A(){for(let L=0;L<i;L++)M(L);M(u===!1?i:0),z(),x()}function M(L){_=e.getPointAt(L/i,_);const D=h.normals[L],H=h.binormals[L];for(let I=0;I<=l;I++){const P=I/l*Math.PI*2,X=Math.sin(P),w=-Math.cos(P);g.x=w*D.x+X*H.x,g.y=w*D.y+X*H.y,g.z=w*D.z+X*H.z,g.normalize(),y.push(g.x,g.y,g.z),d.x=_.x+s*g.x,d.y=_.y+s*g.y,d.z=_.z+s*g.z,p.push(d.x,d.y,d.z)}}function x(){for(let L=1;L<=i;L++)for(let D=1;D<=l;D++){const H=(l+1)*(L-1)+(D-1),I=(l+1)*L+(D-1),P=(l+1)*L+D,X=(l+1)*(L-1)+D;E.push(H,I,X),E.push(I,P,X)}}function z(){for(let L=0;L<=i;L++)for(let D=0;D<=l;D++)m.x=L/i,m.y=D/l,S.push(m.x,m.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new pm(new nb[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class ba extends Nl{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ix,this.normalScale=new Zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ia,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ib extends Nl{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$E,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class ab extends Nl{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class yx extends Ln{constructor(e,i=1){super(),this.isLight=!0,this.type="Light",this.color=new Re(e),this.intensity=i}dispose(){}copy(e,i){return super.copy(e,i),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const i=super.toJSON(e);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(i.object.target=this.target.uuid),i}}class sb extends yx{constructor(e,i,s){super(e,s),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Re(i)}copy(e,i){return super.copy(e,i),this.groundColor.copy(e.groundColor),this}}const qd=new nn,oy=new q,ly=new q;class rb{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Zt(512,512),this.mapType=na,this.map=null,this.mapPass=null,this.matrix=new nn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fm,this._frameExtents=new Zt(1,1),this._viewportCount=1,this._viewports=[new ln(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const i=this.camera,s=this.matrix;oy.setFromMatrixPosition(e.matrixWorld),i.position.copy(oy),ly.setFromMatrixPosition(e.target.matrixWorld),i.lookAt(ly),i.updateMatrixWorld(),qd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(qd,i.coordinateSystem,i.reversedDepth),i.reversedDepth?s.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply(qd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class xx extends hx{constructor(e=-1,i=1,s=1,l=-1,u=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=s,this.bottom=l,this.near=u,this.far=h,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,s,l,u,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=u,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let u=s-e,h=s+e,d=l+i,g=l-i;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,_=(this.top-this.bottom)/this.view.fullHeight/this.zoom;u+=m*this.view.offsetX,h=u+m*this.view.width,d-=_*this.view.offsetY,g=d-_*this.view.height}this.projectionMatrix.makeOrthographic(u,h,d,g,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class ob extends rb{constructor(){super(new xx(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class lb extends yx{constructor(e,i){super(e,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ln.DEFAULT_UP),this.updateMatrix(),this.target=new Ln,this.shadow=new ob}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class cb extends Ai{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const cy=new nn;class ub{constructor(e,i,s=0,l=1/0){this.ray=new lm(e,i),this.near=s,this.far=l,this.camera=null,this.layers=new cm,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,i){this.ray.set(e,i)}setFromCamera(e,i){i.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(i.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(i).sub(this.ray.origin).normalize(),this.camera=i):i.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(i.near+i.far)/(i.near-i.far)).unproject(i),this.ray.direction.set(0,0,-1).transformDirection(i.matrixWorld),this.camera=i):console.error("THREE.Raycaster: Unsupported camera type: "+i.type)}setFromXRController(e){return cy.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(cy),this}intersectObject(e,i=!0,s=[]){return kp(e,this,s,i),s.sort(uy),s}intersectObjects(e,i=!0,s=[]){for(let l=0,u=e.length;l<u;l++)kp(e[l],this,s,i);return s.sort(uy),s}}function uy(o,e){return o.distance-e.distance}function kp(o,e,i,s){let l=!0;if(o.layers.test(e.layers)&&o.raycast(e,i)===!1&&(l=!1),l===!0&&s===!0){const u=o.children;for(let h=0,d=u.length;h<d;h++)kp(u[h],e,i,!0)}}class fy{constructor(e=1,i=0,s=0){this.radius=e,this.phi=i,this.theta=s}set(e,i,s){return this.radius=e,this.phi=i,this.theta=s,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=ye(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,i,s){return this.radius=Math.sqrt(e*e+i*i+s*s),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,s),this.phi=Math.acos(ye(i/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class fb extends sr{constructor(e,i=null){super(),this.object=e,this.domElement=i,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function hy(o,e,i,s){const l=hb(s);switch(i){case $y:return o*e;case ex:return o*e/l.components*l.byteLength;case im:return o*e/l.components*l.byteLength;case nx:return o*e*2/l.components*l.byteLength;case am:return o*e*2/l.components*l.byteLength;case tx:return o*e*3/l.components*l.byteLength;case Ii:return o*e*4/l.components*l.byteLength;case sm:return o*e*4/l.components*l.byteLength;case Tu:case bu:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Au:case Ru:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case gp:case vp:return Math.max(o,16)*Math.max(e,8)/4;case mp:case _p:return Math.max(o,8)*Math.max(e,8)/2;case yp:case xp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Sp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Mp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Ep:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case Tp:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case bp:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case Ap:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case Rp:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case Cp:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case wp:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case Dp:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case Np:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case Up:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case Lp:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case Op:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case Pp:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case zp:case Ip:case Bp:return Math.ceil(o/4)*Math.ceil(e/4)*16;case Fp:case Hp:return Math.ceil(o/4)*Math.ceil(e/4)*8;case Gp:case Vp:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function hb(o){switch(o){case na:case Zy:return{byteLength:1,components:1};case El:case Ky:case Cl:return{byteLength:2,components:1};case em:case nm:return{byteLength:2,components:4};case nr:case tm:case wa:return{byteLength:4,components:1};case Qy:case Jy:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:$p}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=$p);function Sx(){let o=null,e=!1,i=null,s=null;function l(u,h){i(u,h),s=o.requestAnimationFrame(l)}return{start:function(){e!==!0&&i!==null&&(s=o.requestAnimationFrame(l),e=!0)},stop:function(){o.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(u){i=u},setContext:function(u){o=u}}}function db(o){const e=new WeakMap;function i(d,g){const m=d.array,_=d.usage,p=m.byteLength,y=o.createBuffer();o.bindBuffer(g,y),o.bufferData(g,m,_),d.onUploadCallback();let S;if(m instanceof Float32Array)S=o.FLOAT;else if(typeof Float16Array<"u"&&m instanceof Float16Array)S=o.HALF_FLOAT;else if(m instanceof Uint16Array)d.isFloat16BufferAttribute?S=o.HALF_FLOAT:S=o.UNSIGNED_SHORT;else if(m instanceof Int16Array)S=o.SHORT;else if(m instanceof Uint32Array)S=o.UNSIGNED_INT;else if(m instanceof Int32Array)S=o.INT;else if(m instanceof Int8Array)S=o.BYTE;else if(m instanceof Uint8Array)S=o.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)S=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:y,type:S,bytesPerElement:m.BYTES_PER_ELEMENT,version:d.version,size:p}}function s(d,g,m){const _=g.array,p=g.updateRanges;if(o.bindBuffer(m,d),p.length===0)o.bufferSubData(m,0,_);else{p.sort((S,E)=>S.start-E.start);let y=0;for(let S=1;S<p.length;S++){const E=p[y],A=p[S];A.start<=E.start+E.count+1?E.count=Math.max(E.count,A.start+A.count-E.start):(++y,p[y]=A)}p.length=y+1;for(let S=0,E=p.length;S<E;S++){const A=p[S];o.bufferSubData(m,A.start*_.BYTES_PER_ELEMENT,_,A.start,A.count)}g.clearUpdateRanges()}g.onUploadCallback()}function l(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function u(d){d.isInterleavedBufferAttribute&&(d=d.data);const g=e.get(d);g&&(o.deleteBuffer(g.buffer),e.delete(d))}function h(d,g){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const _=e.get(d);(!_||_.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const m=e.get(d);if(m===void 0)e.set(d,i(d,g));else if(m.version<d.version){if(m.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(m.buffer,d,g),m.version=d.version}}return{get:l,remove:u,update:h}}var pb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mb=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,gb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_b=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,yb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xb=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Sb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mb=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Eb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Tb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ab=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Rb=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Cb=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,wb=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Db=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Nb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ub=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lb=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ob=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Pb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,zb=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Ib=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Bb=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Fb=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Hb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kb="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Wb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,jb=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Zb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Kb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Qb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$b=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,t1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,e1=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,n1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,i1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,a1=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,s1=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,r1=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,o1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,l1=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,c1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,u1=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,f1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,h1=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,d1=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,p1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,m1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,g1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,y1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,x1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,S1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,M1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,E1=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,T1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,b1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,A1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,R1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,C1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,w1=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,D1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,N1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,U1=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,L1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,O1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,P1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,z1=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,I1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,B1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,F1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,H1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,G1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,V1=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,X1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,k1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Y1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,q1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,W1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,j1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Z1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,K1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Q1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,J1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,$1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tA=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,eA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nA=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,iA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,aA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rA=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,oA=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,lA=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,cA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,fA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,hA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const dA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pA=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gA=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_A=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yA=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,xA=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,SA=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,MA=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,EA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,TA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bA=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,AA=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,RA=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,CA=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wA=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,DA=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,NA=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,UA=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,LA=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,OA=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,PA=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,zA=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,IA=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,BA=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,FA=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,HA=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,GA=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,VA=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,XA=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,kA=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,YA=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,qA=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ge={alphahash_fragment:pb,alphahash_pars_fragment:mb,alphamap_fragment:gb,alphamap_pars_fragment:_b,alphatest_fragment:vb,alphatest_pars_fragment:yb,aomap_fragment:xb,aomap_pars_fragment:Sb,batching_pars_vertex:Mb,batching_vertex:Eb,begin_vertex:Tb,beginnormal_vertex:bb,bsdfs:Ab,iridescence_fragment:Rb,bumpmap_pars_fragment:Cb,clipping_planes_fragment:wb,clipping_planes_pars_fragment:Db,clipping_planes_pars_vertex:Nb,clipping_planes_vertex:Ub,color_fragment:Lb,color_pars_fragment:Ob,color_pars_vertex:Pb,color_vertex:zb,common:Ib,cube_uv_reflection_fragment:Bb,defaultnormal_vertex:Fb,displacementmap_pars_vertex:Hb,displacementmap_vertex:Gb,emissivemap_fragment:Vb,emissivemap_pars_fragment:Xb,colorspace_fragment:kb,colorspace_pars_fragment:Yb,envmap_fragment:qb,envmap_common_pars_fragment:Wb,envmap_pars_fragment:jb,envmap_pars_vertex:Zb,envmap_physical_pars_fragment:r1,envmap_vertex:Kb,fog_vertex:Qb,fog_pars_vertex:Jb,fog_fragment:$b,fog_pars_fragment:t1,gradientmap_pars_fragment:e1,lightmap_pars_fragment:n1,lights_lambert_fragment:i1,lights_lambert_pars_fragment:a1,lights_pars_begin:s1,lights_toon_fragment:o1,lights_toon_pars_fragment:l1,lights_phong_fragment:c1,lights_phong_pars_fragment:u1,lights_physical_fragment:f1,lights_physical_pars_fragment:h1,lights_fragment_begin:d1,lights_fragment_maps:p1,lights_fragment_end:m1,logdepthbuf_fragment:g1,logdepthbuf_pars_fragment:_1,logdepthbuf_pars_vertex:v1,logdepthbuf_vertex:y1,map_fragment:x1,map_pars_fragment:S1,map_particle_fragment:M1,map_particle_pars_fragment:E1,metalnessmap_fragment:T1,metalnessmap_pars_fragment:b1,morphinstance_vertex:A1,morphcolor_vertex:R1,morphnormal_vertex:C1,morphtarget_pars_vertex:w1,morphtarget_vertex:D1,normal_fragment_begin:N1,normal_fragment_maps:U1,normal_pars_fragment:L1,normal_pars_vertex:O1,normal_vertex:P1,normalmap_pars_fragment:z1,clearcoat_normal_fragment_begin:I1,clearcoat_normal_fragment_maps:B1,clearcoat_pars_fragment:F1,iridescence_pars_fragment:H1,opaque_fragment:G1,packing:V1,premultiplied_alpha_fragment:X1,project_vertex:k1,dithering_fragment:Y1,dithering_pars_fragment:q1,roughnessmap_fragment:W1,roughnessmap_pars_fragment:j1,shadowmap_pars_fragment:Z1,shadowmap_pars_vertex:K1,shadowmap_vertex:Q1,shadowmask_pars_fragment:J1,skinbase_vertex:$1,skinning_pars_vertex:tA,skinning_vertex:eA,skinnormal_vertex:nA,specularmap_fragment:iA,specularmap_pars_fragment:aA,tonemapping_fragment:sA,tonemapping_pars_fragment:rA,transmission_fragment:oA,transmission_pars_fragment:lA,uv_pars_fragment:cA,uv_pars_vertex:uA,uv_vertex:fA,worldpos_vertex:hA,background_vert:dA,background_frag:pA,backgroundCube_vert:mA,backgroundCube_frag:gA,cube_vert:_A,cube_frag:vA,depth_vert:yA,depth_frag:xA,distanceRGBA_vert:SA,distanceRGBA_frag:MA,equirect_vert:EA,equirect_frag:TA,linedashed_vert:bA,linedashed_frag:AA,meshbasic_vert:RA,meshbasic_frag:CA,meshlambert_vert:wA,meshlambert_frag:DA,meshmatcap_vert:NA,meshmatcap_frag:UA,meshnormal_vert:LA,meshnormal_frag:OA,meshphong_vert:PA,meshphong_frag:zA,meshphysical_vert:IA,meshphysical_frag:BA,meshtoon_vert:FA,meshtoon_frag:HA,points_vert:GA,points_frag:VA,shadow_vert:XA,shadow_frag:kA,sprite_vert:YA,sprite_frag:qA},It={common:{diffuse:{value:new Re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new me}},envmap:{envMap:{value:null},envMapRotation:{value:new me},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new me},normalScale:{value:new Zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0},uvTransform:{value:new me}},sprite:{diffuse:{value:new Re(16777215)},opacity:{value:1},center:{value:new Zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}}},Ji={basic:{uniforms:kn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:ge.meshbasic_vert,fragmentShader:ge.meshbasic_frag},lambert:{uniforms:kn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Re(0)}}]),vertexShader:ge.meshlambert_vert,fragmentShader:ge.meshlambert_frag},phong:{uniforms:kn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Re(0)},specular:{value:new Re(1118481)},shininess:{value:30}}]),vertexShader:ge.meshphong_vert,fragmentShader:ge.meshphong_frag},standard:{uniforms:kn([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new Re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag},toon:{uniforms:kn([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new Re(0)}}]),vertexShader:ge.meshtoon_vert,fragmentShader:ge.meshtoon_frag},matcap:{uniforms:kn([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:ge.meshmatcap_vert,fragmentShader:ge.meshmatcap_frag},points:{uniforms:kn([It.points,It.fog]),vertexShader:ge.points_vert,fragmentShader:ge.points_frag},dashed:{uniforms:kn([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ge.linedashed_vert,fragmentShader:ge.linedashed_frag},depth:{uniforms:kn([It.common,It.displacementmap]),vertexShader:ge.depth_vert,fragmentShader:ge.depth_frag},normal:{uniforms:kn([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:ge.meshnormal_vert,fragmentShader:ge.meshnormal_frag},sprite:{uniforms:kn([It.sprite,It.fog]),vertexShader:ge.sprite_vert,fragmentShader:ge.sprite_frag},background:{uniforms:{uvTransform:{value:new me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ge.background_vert,fragmentShader:ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new me}},vertexShader:ge.backgroundCube_vert,fragmentShader:ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ge.cube_vert,fragmentShader:ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ge.equirect_vert,fragmentShader:ge.equirect_frag},distanceRGBA:{uniforms:kn([It.common,It.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ge.distanceRGBA_vert,fragmentShader:ge.distanceRGBA_frag},shadow:{uniforms:kn([It.lights,It.fog,{color:{value:new Re(0)},opacity:{value:1}}]),vertexShader:ge.shadow_vert,fragmentShader:ge.shadow_frag}};Ji.physical={uniforms:kn([Ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new me},clearcoatNormalScale:{value:new Zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new me},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new me},sheen:{value:0},sheenColor:{value:new Re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new me},transmissionSamplerSize:{value:new Zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new me},attenuationDistance:{value:0},attenuationColor:{value:new Re(0)},specularColor:{value:new Re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new me},anisotropyVector:{value:new Zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new me}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag};const xu={r:0,b:0,g:0},Ws=new ia,WA=new nn;function jA(o,e,i,s,l,u,h){const d=new Re(0);let g=u===!0?0:1,m,_,p=null,y=0,S=null;function E(L){let D=L.isScene===!0?L.background:null;return D&&D.isTexture&&(D=(L.backgroundBlurriness>0?i:e).get(D)),D}function A(L){let D=!1;const H=E(L);H===null?x(d,g):H&&H.isColor&&(x(H,1),D=!0);const I=o.xr.getEnvironmentBlendMode();I==="additive"?s.buffers.color.setClear(0,0,0,1,h):I==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,h),(o.autoClear||D)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function M(L,D){const H=E(D);H&&(H.isCubeTexture||H.mapping===Iu)?(_===void 0&&(_=new on(new vo(1,1,1),new vs({name:"BackgroundCubeMaterial",uniforms:go(Ji.backgroundCube.uniforms),vertexShader:Ji.backgroundCube.vertexShader,fragmentShader:Ji.backgroundCube.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),_.geometry.deleteAttribute("normal"),_.geometry.deleteAttribute("uv"),_.onBeforeRender=function(I,P,X){this.matrixWorld.copyPosition(X.matrixWorld)},Object.defineProperty(_.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(_)),Ws.copy(D.backgroundRotation),Ws.x*=-1,Ws.y*=-1,Ws.z*=-1,H.isCubeTexture&&H.isRenderTargetTexture===!1&&(Ws.y*=-1,Ws.z*=-1),_.material.uniforms.envMap.value=H,_.material.uniforms.flipEnvMap.value=H.isCubeTexture&&H.isRenderTargetTexture===!1?-1:1,_.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,_.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,_.material.uniforms.backgroundRotation.value.setFromMatrix4(WA.makeRotationFromEuler(Ws)),_.material.toneMapped=Ne.getTransfer(H.colorSpace)!==Xe,(p!==H||y!==H.version||S!==o.toneMapping)&&(_.material.needsUpdate=!0,p=H,y=H.version,S=o.toneMapping),_.layers.enableAll(),L.unshift(_,_.geometry,_.material,0,0,null)):H&&H.isTexture&&(m===void 0&&(m=new on(new _o(2,2),new vs({name:"BackgroundMaterial",uniforms:go(Ji.background.uniforms),vertexShader:Ji.background.vertexShader,fragmentShader:Ji.background.fragmentShader,side:_s,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(m)),m.material.uniforms.t2D.value=H,m.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,m.material.toneMapped=Ne.getTransfer(H.colorSpace)!==Xe,H.matrixAutoUpdate===!0&&H.updateMatrix(),m.material.uniforms.uvTransform.value.copy(H.matrix),(p!==H||y!==H.version||S!==o.toneMapping)&&(m.material.needsUpdate=!0,p=H,y=H.version,S=o.toneMapping),m.layers.enableAll(),L.unshift(m,m.geometry,m.material,0,0,null))}function x(L,D){L.getRGB(xu,fx(o)),s.buffers.color.setClear(xu.r,xu.g,xu.b,D,h)}function z(){_!==void 0&&(_.geometry.dispose(),_.material.dispose(),_=void 0),m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0)}return{getClearColor:function(){return d},setClearColor:function(L,D=1){d.set(L),g=D,x(d,g)},getClearAlpha:function(){return g},setClearAlpha:function(L){g=L,x(d,g)},render:A,addToRenderList:M,dispose:z}}function ZA(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},l=y(null);let u=l,h=!1;function d(C,N,Y,it,st){let rt=!1;const G=p(it,Y,N);u!==G&&(u=G,m(u.object)),rt=S(C,it,Y,st),rt&&E(C,it,Y,st),st!==null&&e.update(st,o.ELEMENT_ARRAY_BUFFER),(rt||h)&&(h=!1,D(C,N,Y,it),st!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(st).buffer))}function g(){return o.createVertexArray()}function m(C){return o.bindVertexArray(C)}function _(C){return o.deleteVertexArray(C)}function p(C,N,Y){const it=Y.wireframe===!0;let st=s[C.id];st===void 0&&(st={},s[C.id]=st);let rt=st[N.id];rt===void 0&&(rt={},st[N.id]=rt);let G=rt[it];return G===void 0&&(G=y(g()),rt[it]=G),G}function y(C){const N=[],Y=[],it=[];for(let st=0;st<i;st++)N[st]=0,Y[st]=0,it[st]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:Y,attributeDivisors:it,object:C,attributes:{},index:null}}function S(C,N,Y,it){const st=u.attributes,rt=N.attributes;let G=0;const $=Y.getAttributes();for(const W in $)if($[W].location>=0){const Mt=st[W];let Ht=rt[W];if(Ht===void 0&&(W==="instanceMatrix"&&C.instanceMatrix&&(Ht=C.instanceMatrix),W==="instanceColor"&&C.instanceColor&&(Ht=C.instanceColor)),Mt===void 0||Mt.attribute!==Ht||Ht&&Mt.data!==Ht.data)return!0;G++}return u.attributesNum!==G||u.index!==it}function E(C,N,Y,it){const st={},rt=N.attributes;let G=0;const $=Y.getAttributes();for(const W in $)if($[W].location>=0){let Mt=rt[W];Mt===void 0&&(W==="instanceMatrix"&&C.instanceMatrix&&(Mt=C.instanceMatrix),W==="instanceColor"&&C.instanceColor&&(Mt=C.instanceColor));const Ht={};Ht.attribute=Mt,Mt&&Mt.data&&(Ht.data=Mt.data),st[W]=Ht,G++}u.attributes=st,u.attributesNum=G,u.index=it}function A(){const C=u.newAttributes;for(let N=0,Y=C.length;N<Y;N++)C[N]=0}function M(C){x(C,0)}function x(C,N){const Y=u.newAttributes,it=u.enabledAttributes,st=u.attributeDivisors;Y[C]=1,it[C]===0&&(o.enableVertexAttribArray(C),it[C]=1),st[C]!==N&&(o.vertexAttribDivisor(C,N),st[C]=N)}function z(){const C=u.newAttributes,N=u.enabledAttributes;for(let Y=0,it=N.length;Y<it;Y++)N[Y]!==C[Y]&&(o.disableVertexAttribArray(Y),N[Y]=0)}function L(C,N,Y,it,st,rt,G){G===!0?o.vertexAttribIPointer(C,N,Y,st,rt):o.vertexAttribPointer(C,N,Y,it,st,rt)}function D(C,N,Y,it){A();const st=it.attributes,rt=Y.getAttributes(),G=N.defaultAttributeValues;for(const $ in rt){const W=rt[$];if(W.location>=0){let vt=st[$];if(vt===void 0&&($==="instanceMatrix"&&C.instanceMatrix&&(vt=C.instanceMatrix),$==="instanceColor"&&C.instanceColor&&(vt=C.instanceColor)),vt!==void 0){const Mt=vt.normalized,Ht=vt.itemSize,ae=e.get(vt);if(ae===void 0)continue;const fe=ae.buffer,F=ae.type,ht=ae.bytesPerElement,et=F===o.INT||F===o.UNSIGNED_INT||vt.gpuType===tm;if(vt.isInterleavedBufferAttribute){const lt=vt.data,Z=lt.stride,xt=vt.offset;if(lt.isInstancedInterleavedBuffer){for(let At=0;At<W.locationSize;At++)x(W.location+At,lt.meshPerAttribute);C.isInstancedMesh!==!0&&it._maxInstanceCount===void 0&&(it._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let At=0;At<W.locationSize;At++)M(W.location+At);o.bindBuffer(o.ARRAY_BUFFER,fe);for(let At=0;At<W.locationSize;At++)L(W.location+At,Ht/W.locationSize,F,Mt,Z*ht,(xt+Ht/W.locationSize*At)*ht,et)}else{if(vt.isInstancedBufferAttribute){for(let lt=0;lt<W.locationSize;lt++)x(W.location+lt,vt.meshPerAttribute);C.isInstancedMesh!==!0&&it._maxInstanceCount===void 0&&(it._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let lt=0;lt<W.locationSize;lt++)M(W.location+lt);o.bindBuffer(o.ARRAY_BUFFER,fe);for(let lt=0;lt<W.locationSize;lt++)L(W.location+lt,Ht/W.locationSize,F,Mt,Ht*ht,Ht/W.locationSize*lt*ht,et)}}else if(G!==void 0){const Mt=G[$];if(Mt!==void 0)switch(Mt.length){case 2:o.vertexAttrib2fv(W.location,Mt);break;case 3:o.vertexAttrib3fv(W.location,Mt);break;case 4:o.vertexAttrib4fv(W.location,Mt);break;default:o.vertexAttrib1fv(W.location,Mt)}}}}z()}function H(){X();for(const C in s){const N=s[C];for(const Y in N){const it=N[Y];for(const st in it)_(it[st].object),delete it[st];delete N[Y]}delete s[C]}}function I(C){if(s[C.id]===void 0)return;const N=s[C.id];for(const Y in N){const it=N[Y];for(const st in it)_(it[st].object),delete it[st];delete N[Y]}delete s[C.id]}function P(C){for(const N in s){const Y=s[N];if(Y[C.id]===void 0)continue;const it=Y[C.id];for(const st in it)_(it[st].object),delete it[st];delete Y[C.id]}}function X(){w(),h=!0,u!==l&&(u=l,m(u.object))}function w(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:X,resetDefaultState:w,dispose:H,releaseStatesOfGeometry:I,releaseStatesOfProgram:P,initAttributes:A,enableAttribute:M,disableUnusedAttributes:z}}function KA(o,e,i){let s;function l(m){s=m}function u(m,_){o.drawArrays(s,m,_),i.update(_,s,1)}function h(m,_,p){p!==0&&(o.drawArraysInstanced(s,m,_,p),i.update(_,s,p))}function d(m,_,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,m,0,_,0,p);let S=0;for(let E=0;E<p;E++)S+=_[E];i.update(S,s,1)}function g(m,_,p,y){if(p===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let E=0;E<m.length;E++)h(m[E],_[E],y[E]);else{S.multiDrawArraysInstancedWEBGL(s,m,0,_,0,y,0,p);let E=0;for(let A=0;A<p;A++)E+=_[A]*y[A];i.update(E,s,1)}}this.setMode=l,this.render=u,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=g}function QA(o,e,i,s){let l;function u(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const P=e.get("EXT_texture_filter_anisotropic");l=o.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function h(P){return!(P!==Ii&&s.convert(P)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(P){const X=P===Cl&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==na&&s.convert(P)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==wa&&!X)}function g(P){if(P==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=i.precision!==void 0?i.precision:"highp";const _=g(m);_!==m&&(console.warn("THREE.WebGLRenderer:",m,"not supported, using",_,"instead."),m=_);const p=i.logarithmicDepthBuffer===!0,y=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),S=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),E=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=o.getParameter(o.MAX_TEXTURE_SIZE),M=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),x=o.getParameter(o.MAX_VERTEX_ATTRIBS),z=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),L=o.getParameter(o.MAX_VARYING_VECTORS),D=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),H=E>0,I=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:u,getMaxPrecision:g,textureFormatReadable:h,textureTypeReadable:d,precision:m,logarithmicDepthBuffer:p,reversedDepthBuffer:y,maxTextures:S,maxVertexTextures:E,maxTextureSize:A,maxCubemapSize:M,maxAttributes:x,maxVertexUniforms:z,maxVaryings:L,maxFragmentUniforms:D,vertexTextures:H,maxSamples:I}}function JA(o){const e=this;let i=null,s=0,l=!1,u=!1;const h=new ds,d=new me,g={value:null,needsUpdate:!1};this.uniform=g,this.numPlanes=0,this.numIntersection=0,this.init=function(p,y){const S=p.length!==0||y||s!==0||l;return l=y,s=p.length,S},this.beginShadows=function(){u=!0,_(null)},this.endShadows=function(){u=!1},this.setGlobalState=function(p,y){i=_(p,y,0)},this.setState=function(p,y,S){const E=p.clippingPlanes,A=p.clipIntersection,M=p.clipShadows,x=o.get(p);if(!l||E===null||E.length===0||u&&!M)u?_(null):m();else{const z=u?0:s,L=z*4;let D=x.clippingState||null;g.value=D,D=_(E,y,L,S);for(let H=0;H!==L;++H)D[H]=i[H];x.clippingState=D,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=z}};function m(){g.value!==i&&(g.value=i,g.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function _(p,y,S,E){const A=p!==null?p.length:0;let M=null;if(A!==0){if(M=g.value,E!==!0||M===null){const x=S+A*4,z=y.matrixWorldInverse;d.getNormalMatrix(z),(M===null||M.length<x)&&(M=new Float32Array(x));for(let L=0,D=S;L!==A;++L,D+=4)h.copy(p[L]).applyMatrix4(z,d),h.normal.toArray(M,D),M[D+3]=h.constant}g.value=M,g.needsUpdate=!0}return e.numPlanes=A,e.numIntersection=0,M}}function $A(o){let e=new WeakMap;function i(h,d){return d===fp?h.mapping=ho:d===hp&&(h.mapping=po),h}function s(h){if(h&&h.isTexture){const d=h.mapping;if(d===fp||d===hp)if(e.has(h)){const g=e.get(h).texture;return i(g,h.mapping)}else{const g=h.image;if(g&&g.height>0){const m=new PT(g.height);return m.fromEquirectangularTexture(o,h),e.set(h,m),h.addEventListener("dispose",l),i(m.texture,h.mapping)}else return null}}return h}function l(h){const d=h.target;d.removeEventListener("dispose",l);const g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function u(){e=new WeakMap}return{get:s,dispose:u}}const oo=4,dy=[.125,.215,.35,.446,.526,.582],Js=20,Wd=new xx,py=new Re;let jd=null,Zd=0,Kd=0,Qd=!1;const Ks=(1+Math.sqrt(5))/2,so=1/Ks,my=[new q(-Ks,so,0),new q(Ks,so,0),new q(-so,0,Ks),new q(so,0,Ks),new q(0,Ks,-so),new q(0,Ks,so),new q(-1,1,-1),new q(1,1,-1),new q(-1,1,1),new q(1,1,1)],tR=new q;class gy{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,s=.1,l=100,u={}){const{size:h=256,position:d=tR}=u;jd=this._renderer.getRenderTarget(),Zd=this._renderer.getActiveCubeFace(),Kd=this._renderer.getActiveMipmapLevel(),Qd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(h);const g=this._allocateTargets();return g.depthBuffer=!0,this._sceneToCubeUV(e,s,l,g,d),i>0&&this._blur(g,0,0,i),this._applyPMREM(g),this._cleanup(g),g}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yy(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vy(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(jd,Zd,Kd),this._renderer.xr.enabled=Qd,e.scissorTest=!1,Su(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===ho||e.mapping===po?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),jd=this._renderer.getRenderTarget(),Zd=this._renderer.getActiveCubeFace(),Kd=this._renderer.getActiveMipmapLevel(),Qd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=i||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:$i,minFilter:$i,generateMipmaps:!1,type:Cl,format:Ii,colorSpace:mo,depthBuffer:!1},l=_y(e,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_y(e,i,s);const{_lodMax:u}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=eR(u)),this._blurMaterial=nR(u,e,i)}return l}_compileMaterial(e){const i=new on(this._lodPlanes[0],e);this._renderer.compile(i,Wd)}_sceneToCubeUV(e,i,s,l,u){const g=new Ai(90,1,i,s),m=[1,-1,1,1,1,1],_=[1,1,1,-1,-1,-1],p=this._renderer,y=p.autoClear,S=p.toneMapping;p.getClearColor(py),p.toneMapping=gs,p.autoClear=!1,p.state.buffers.depth.getReversed()&&(p.setRenderTarget(l),p.clearDepth(),p.setRenderTarget(null));const A=new lx({name:"PMREM.Background",side:ti,depthWrite:!1,depthTest:!1}),M=new on(new vo,A);let x=!1;const z=e.background;z?z.isColor&&(A.color.copy(z),e.background=null,x=!0):(A.color.copy(py),x=!0);for(let L=0;L<6;L++){const D=L%3;D===0?(g.up.set(0,m[L],0),g.position.set(u.x,u.y,u.z),g.lookAt(u.x+_[L],u.y,u.z)):D===1?(g.up.set(0,0,m[L]),g.position.set(u.x,u.y,u.z),g.lookAt(u.x,u.y+_[L],u.z)):(g.up.set(0,m[L],0),g.position.set(u.x,u.y,u.z),g.lookAt(u.x,u.y,u.z+_[L]));const H=this._cubeSize;Su(l,D*H,L>2?H:0,H,H),p.setRenderTarget(l),x&&p.render(M,g),p.render(e,g)}M.geometry.dispose(),M.material.dispose(),p.toneMapping=S,p.autoClear=y,e.background=z}_textureToCubeUV(e,i){const s=this._renderer,l=e.mapping===ho||e.mapping===po;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=yy()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vy());const u=l?this._cubemapMaterial:this._equirectMaterial,h=new on(this._lodPlanes[0],u),d=u.uniforms;d.envMap.value=e;const g=this._cubeSize;Su(i,0,0,3*g,2*g),s.setRenderTarget(i),s.render(h,Wd)}_applyPMREM(e){const i=this._renderer,s=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let u=1;u<l;u++){const h=Math.sqrt(this._sigmas[u]*this._sigmas[u]-this._sigmas[u-1]*this._sigmas[u-1]),d=my[(l-u-1)%my.length];this._blur(e,u-1,u,h,d)}i.autoClear=s}_blur(e,i,s,l,u){const h=this._pingPongRenderTarget;this._halfBlur(e,h,i,s,l,"latitudinal",u),this._halfBlur(h,e,s,s,l,"longitudinal",u)}_halfBlur(e,i,s,l,u,h,d){const g=this._renderer,m=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const _=3,p=new on(this._lodPlanes[l],m),y=m.uniforms,S=this._sizeLods[s]-1,E=isFinite(u)?Math.PI/(2*S):2*Math.PI/(2*Js-1),A=u/E,M=isFinite(u)?1+Math.floor(_*A):Js;M>Js&&console.warn(`sigmaRadians, ${u}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${Js}`);const x=[];let z=0;for(let P=0;P<Js;++P){const X=P/A,w=Math.exp(-X*X/2);x.push(w),P===0?z+=w:P<M&&(z+=2*w)}for(let P=0;P<x.length;P++)x[P]=x[P]/z;y.envMap.value=e.texture,y.samples.value=M,y.weights.value=x,y.latitudinal.value=h==="latitudinal",d&&(y.poleAxis.value=d);const{_lodMax:L}=this;y.dTheta.value=E,y.mipInt.value=L-s;const D=this._sizeLods[l],H=3*D*(l>L-oo?l-L+oo:0),I=4*(this._cubeSize-D);Su(i,H,I,3*D,2*D),g.setRenderTarget(i),g.render(p,Wd)}}function eR(o){const e=[],i=[],s=[];let l=o;const u=o-oo+1+dy.length;for(let h=0;h<u;h++){const d=Math.pow(2,l);i.push(d);let g=1/d;h>o-oo?g=dy[h-o+oo-1]:h===0&&(g=0),s.push(g);const m=1/(d-2),_=-m,p=1+m,y=[_,_,p,_,p,p,_,_,p,p,_,p],S=6,E=6,A=3,M=2,x=1,z=new Float32Array(A*E*S),L=new Float32Array(M*E*S),D=new Float32Array(x*E*S);for(let I=0;I<S;I++){const P=I%3*2/3-1,X=I>2?0:-1,w=[P,X,0,P+2/3,X,0,P+2/3,X+1,0,P,X,0,P+2/3,X+1,0,P,X+1,0];z.set(w,A*E*I),L.set(y,M*E*I);const C=[I,I,I,I,I,I];D.set(C,x*E*I)}const H=new Fi;H.setAttribute("position",new ea(z,A)),H.setAttribute("uv",new ea(L,M)),H.setAttribute("faceIndex",new ea(D,x)),e.push(H),l>oo&&l--}return{lodPlanes:e,sizeLods:i,sigmas:s}}function _y(o,e,i){const s=new ar(o,e,i);return s.texture.mapping=Iu,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function Su(o,e,i,s,l){o.viewport.set(e,i,s,l),o.scissor.set(e,i,s,l)}function nR(o,e,i){const s=new Float32Array(Js),l=new q(0,1,0);return new vs({name:"SphericalGaussianBlur",defines:{n:Js,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:mm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ms,depthTest:!1,depthWrite:!1})}function vy(){return new vs({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:mm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ms,depthTest:!1,depthWrite:!1})}function yy(){return new vs({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:mm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ms,depthTest:!1,depthWrite:!1})}function mm(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function iR(o){let e=new WeakMap,i=null;function s(d){if(d&&d.isTexture){const g=d.mapping,m=g===fp||g===hp,_=g===ho||g===po;if(m||_){let p=e.get(d);const y=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==y)return i===null&&(i=new gy(o)),p=m?i.fromEquirectangular(d,p):i.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{const S=d.image;return m&&S&&S.height>0||_&&S&&l(S)?(i===null&&(i=new gy(o)),p=m?i.fromEquirectangular(d):i.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",u),p.texture):null}}}return d}function l(d){let g=0;const m=6;for(let _=0;_<m;_++)d[_]!==void 0&&g++;return g===m}function u(d){const g=d.target;g.removeEventListener("dispose",u);const m=e.get(g);m!==void 0&&(e.delete(g),m.dispose())}function h(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function aR(o){const e={};function i(s){if(e[s]!==void 0)return e[s];let l;switch(s){case"WEBGL_depth_texture":l=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=o.getExtension(s)}return e[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&Rl("THREE.WebGLRenderer: "+s+" extension not supported."),l}}}function sR(o,e,i,s){const l={},u=new WeakMap;function h(p){const y=p.target;y.index!==null&&e.remove(y.index);for(const E in y.attributes)e.remove(y.attributes[E]);y.removeEventListener("dispose",h),delete l[y.id];const S=u.get(y);S&&(e.remove(S),u.delete(y)),s.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,i.memory.geometries--}function d(p,y){return l[y.id]===!0||(y.addEventListener("dispose",h),l[y.id]=!0,i.memory.geometries++),y}function g(p){const y=p.attributes;for(const S in y)e.update(y[S],o.ARRAY_BUFFER)}function m(p){const y=[],S=p.index,E=p.attributes.position;let A=0;if(S!==null){const z=S.array;A=S.version;for(let L=0,D=z.length;L<D;L+=3){const H=z[L+0],I=z[L+1],P=z[L+2];y.push(H,I,I,P,P,H)}}else if(E!==void 0){const z=E.array;A=E.version;for(let L=0,D=z.length/3-1;L<D;L+=3){const H=L+0,I=L+1,P=L+2;y.push(H,I,I,P,P,H)}}else return;const M=new(sx(y)?ux:cx)(y,1);M.version=A;const x=u.get(p);x&&e.remove(x),u.set(p,M)}function _(p){const y=u.get(p);if(y){const S=p.index;S!==null&&y.version<S.version&&m(p)}else m(p);return u.get(p)}return{get:d,update:g,getWireframeAttribute:_}}function rR(o,e,i){let s;function l(y){s=y}let u,h;function d(y){u=y.type,h=y.bytesPerElement}function g(y,S){o.drawElements(s,S,u,y*h),i.update(S,s,1)}function m(y,S,E){E!==0&&(o.drawElementsInstanced(s,S,u,y*h,E),i.update(S,s,E))}function _(y,S,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,S,0,u,y,0,E);let M=0;for(let x=0;x<E;x++)M+=S[x];i.update(M,s,1)}function p(y,S,E,A){if(E===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let x=0;x<y.length;x++)m(y[x]/h,S[x],A[x]);else{M.multiDrawElementsInstancedWEBGL(s,S,0,u,y,0,A,0,E);let x=0;for(let z=0;z<E;z++)x+=S[z]*A[z];i.update(x,s,1)}}this.setMode=l,this.setIndex=d,this.render=g,this.renderInstances=m,this.renderMultiDraw=_,this.renderMultiDrawInstances=p}function oR(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(u,h,d){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=d*(u/3);break;case o.LINES:i.lines+=d*(u/2);break;case o.LINE_STRIP:i.lines+=d*(u-1);break;case o.LINE_LOOP:i.lines+=d*u;break;case o.POINTS:i.points+=d*u;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:s}}function lR(o,e,i){const s=new WeakMap,l=new ln;function u(h,d,g){const m=h.morphTargetInfluences,_=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,p=_!==void 0?_.length:0;let y=s.get(d);if(y===void 0||y.count!==p){let C=function(){X.dispose(),s.delete(d),d.removeEventListener("dispose",C)};var S=C;y!==void 0&&y.texture.dispose();const E=d.morphAttributes.position!==void 0,A=d.morphAttributes.normal!==void 0,M=d.morphAttributes.color!==void 0,x=d.morphAttributes.position||[],z=d.morphAttributes.normal||[],L=d.morphAttributes.color||[];let D=0;E===!0&&(D=1),A===!0&&(D=2),M===!0&&(D=3);let H=d.attributes.position.count*D,I=1;H>e.maxTextureSize&&(I=Math.ceil(H/e.maxTextureSize),H=e.maxTextureSize);const P=new Float32Array(H*I*4*p),X=new rx(P,H,I,p);X.type=wa,X.needsUpdate=!0;const w=D*4;for(let N=0;N<p;N++){const Y=x[N],it=z[N],st=L[N],rt=H*I*4*N;for(let G=0;G<Y.count;G++){const $=G*w;E===!0&&(l.fromBufferAttribute(Y,G),P[rt+$+0]=l.x,P[rt+$+1]=l.y,P[rt+$+2]=l.z,P[rt+$+3]=0),A===!0&&(l.fromBufferAttribute(it,G),P[rt+$+4]=l.x,P[rt+$+5]=l.y,P[rt+$+6]=l.z,P[rt+$+7]=0),M===!0&&(l.fromBufferAttribute(st,G),P[rt+$+8]=l.x,P[rt+$+9]=l.y,P[rt+$+10]=l.z,P[rt+$+11]=st.itemSize===4?l.w:1)}}y={count:p,texture:X,size:new Zt(H,I)},s.set(d,y),d.addEventListener("dispose",C)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)g.getUniforms().setValue(o,"morphTexture",h.morphTexture,i);else{let E=0;for(let M=0;M<m.length;M++)E+=m[M];const A=d.morphTargetsRelative?1:1-E;g.getUniforms().setValue(o,"morphTargetBaseInfluence",A),g.getUniforms().setValue(o,"morphTargetInfluences",m)}g.getUniforms().setValue(o,"morphTargetsTexture",y.texture,i),g.getUniforms().setValue(o,"morphTargetsTextureSize",y.size)}return{update:u}}function cR(o,e,i,s){let l=new WeakMap;function u(g){const m=s.render.frame,_=g.geometry,p=e.get(g,_);if(l.get(p)!==m&&(e.update(p),l.set(p,m)),g.isInstancedMesh&&(g.hasEventListener("dispose",d)===!1&&g.addEventListener("dispose",d),l.get(g)!==m&&(i.update(g.instanceMatrix,o.ARRAY_BUFFER),g.instanceColor!==null&&i.update(g.instanceColor,o.ARRAY_BUFFER),l.set(g,m))),g.isSkinnedMesh){const y=g.skeleton;l.get(y)!==m&&(y.update(),l.set(y,m))}return p}function h(){l=new WeakMap}function d(g){const m=g.target;m.removeEventListener("dispose",d),i.remove(m.instanceMatrix),m.instanceColor!==null&&i.remove(m.instanceColor)}return{update:u,dispose:h}}const Mx=new Yn,xy=new px(1,1),Ex=new rx,Tx=new vT,bx=new dx,Sy=[],My=[],Ey=new Float32Array(16),Ty=new Float32Array(9),by=new Float32Array(4);function yo(o,e,i){const s=o[0];if(s<=0||s>0)return o;const l=e*i;let u=Sy[l];if(u===void 0&&(u=new Float32Array(l),Sy[l]=u),e!==0){s.toArray(u,0);for(let h=1,d=0;h!==e;++h)d+=i,o[h].toArray(u,d)}return u}function Sn(o,e){if(o.length!==e.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==e[i])return!1;return!0}function Mn(o,e){for(let i=0,s=e.length;i<s;i++)o[i]=e[i]}function Fu(o,e){let i=My[e];i===void 0&&(i=new Int32Array(e),My[e]=i);for(let s=0;s!==e;++s)i[s]=o.allocateTextureUnit();return i}function uR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function fR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Sn(i,e))return;o.uniform2fv(this.addr,e),Mn(i,e)}}function hR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(Sn(i,e))return;o.uniform3fv(this.addr,e),Mn(i,e)}}function dR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Sn(i,e))return;o.uniform4fv(this.addr,e),Mn(i,e)}}function pR(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(Sn(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),Mn(i,e)}else{if(Sn(i,s))return;by.set(s),o.uniformMatrix2fv(this.addr,!1,by),Mn(i,s)}}function mR(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(Sn(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),Mn(i,e)}else{if(Sn(i,s))return;Ty.set(s),o.uniformMatrix3fv(this.addr,!1,Ty),Mn(i,s)}}function gR(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(Sn(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),Mn(i,e)}else{if(Sn(i,s))return;Ey.set(s),o.uniformMatrix4fv(this.addr,!1,Ey),Mn(i,s)}}function _R(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function vR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Sn(i,e))return;o.uniform2iv(this.addr,e),Mn(i,e)}}function yR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(Sn(i,e))return;o.uniform3iv(this.addr,e),Mn(i,e)}}function xR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Sn(i,e))return;o.uniform4iv(this.addr,e),Mn(i,e)}}function SR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function MR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Sn(i,e))return;o.uniform2uiv(this.addr,e),Mn(i,e)}}function ER(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(Sn(i,e))return;o.uniform3uiv(this.addr,e),Mn(i,e)}}function TR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Sn(i,e))return;o.uniform4uiv(this.addr,e),Mn(i,e)}}function bR(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let u;this.type===o.SAMPLER_2D_SHADOW?(xy.compareFunction=ax,u=xy):u=Mx,i.setTexture2D(e||u,l)}function AR(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(e||Tx,l)}function RR(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTextureCube(e||bx,l)}function CR(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(e||Ex,l)}function wR(o){switch(o){case 5126:return uR;case 35664:return fR;case 35665:return hR;case 35666:return dR;case 35674:return pR;case 35675:return mR;case 35676:return gR;case 5124:case 35670:return _R;case 35667:case 35671:return vR;case 35668:case 35672:return yR;case 35669:case 35673:return xR;case 5125:return SR;case 36294:return MR;case 36295:return ER;case 36296:return TR;case 35678:case 36198:case 36298:case 36306:case 35682:return bR;case 35679:case 36299:case 36307:return AR;case 35680:case 36300:case 36308:case 36293:return RR;case 36289:case 36303:case 36311:case 36292:return CR}}function DR(o,e){o.uniform1fv(this.addr,e)}function NR(o,e){const i=yo(e,this.size,2);o.uniform2fv(this.addr,i)}function UR(o,e){const i=yo(e,this.size,3);o.uniform3fv(this.addr,i)}function LR(o,e){const i=yo(e,this.size,4);o.uniform4fv(this.addr,i)}function OR(o,e){const i=yo(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function PR(o,e){const i=yo(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function zR(o,e){const i=yo(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function IR(o,e){o.uniform1iv(this.addr,e)}function BR(o,e){o.uniform2iv(this.addr,e)}function FR(o,e){o.uniform3iv(this.addr,e)}function HR(o,e){o.uniform4iv(this.addr,e)}function GR(o,e){o.uniform1uiv(this.addr,e)}function VR(o,e){o.uniform2uiv(this.addr,e)}function XR(o,e){o.uniform3uiv(this.addr,e)}function kR(o,e){o.uniform4uiv(this.addr,e)}function YR(o,e,i){const s=this.cache,l=e.length,u=Fu(i,l);Sn(s,u)||(o.uniform1iv(this.addr,u),Mn(s,u));for(let h=0;h!==l;++h)i.setTexture2D(e[h]||Mx,u[h])}function qR(o,e,i){const s=this.cache,l=e.length,u=Fu(i,l);Sn(s,u)||(o.uniform1iv(this.addr,u),Mn(s,u));for(let h=0;h!==l;++h)i.setTexture3D(e[h]||Tx,u[h])}function WR(o,e,i){const s=this.cache,l=e.length,u=Fu(i,l);Sn(s,u)||(o.uniform1iv(this.addr,u),Mn(s,u));for(let h=0;h!==l;++h)i.setTextureCube(e[h]||bx,u[h])}function jR(o,e,i){const s=this.cache,l=e.length,u=Fu(i,l);Sn(s,u)||(o.uniform1iv(this.addr,u),Mn(s,u));for(let h=0;h!==l;++h)i.setTexture2DArray(e[h]||Ex,u[h])}function ZR(o){switch(o){case 5126:return DR;case 35664:return NR;case 35665:return UR;case 35666:return LR;case 35674:return OR;case 35675:return PR;case 35676:return zR;case 5124:case 35670:return IR;case 35667:case 35671:return BR;case 35668:case 35672:return FR;case 35669:case 35673:return HR;case 5125:return GR;case 36294:return VR;case 36295:return XR;case 36296:return kR;case 35678:case 36198:case 36298:case 36306:case 35682:return YR;case 35679:case 36299:case 36307:return qR;case 35680:case 36300:case 36308:case 36293:return WR;case 36289:case 36303:case 36311:case 36292:return jR}}class KR{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.setValue=wR(i.type)}}class QR{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=ZR(i.type)}}class JR{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,s){const l=this.seq;for(let u=0,h=l.length;u!==h;++u){const d=l[u];d.setValue(e,i[d.id],s)}}}const Jd=/(\w+)(\])?(\[|\.)?/g;function Ay(o,e){o.seq.push(e),o.map[e.id]=e}function $R(o,e,i){const s=o.name,l=s.length;for(Jd.lastIndex=0;;){const u=Jd.exec(s),h=Jd.lastIndex;let d=u[1];const g=u[2]==="]",m=u[3];if(g&&(d=d|0),m===void 0||m==="["&&h+2===l){Ay(i,m===void 0?new KR(d,o,e):new QR(d,o,e));break}else{let p=i.map[d];p===void 0&&(p=new JR(d),Ay(i,p)),i=p}}}class wu{constructor(e,i){this.seq=[],this.map={};const s=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let l=0;l<s;++l){const u=e.getActiveUniform(i,l),h=e.getUniformLocation(i,u.name);$R(u,h,this)}}setValue(e,i,s,l){const u=this.map[i];u!==void 0&&u.setValue(e,s,l)}setOptional(e,i,s){const l=i[s];l!==void 0&&this.setValue(e,s,l)}static upload(e,i,s,l){for(let u=0,h=i.length;u!==h;++u){const d=i[u],g=s[d.id];g.needsUpdate!==!1&&d.setValue(e,g.value,l)}}static seqWithValue(e,i){const s=[];for(let l=0,u=e.length;l!==u;++l){const h=e[l];h.id in i&&s.push(h)}return s}}function Ry(o,e,i){const s=o.createShader(e);return o.shaderSource(s,i),o.compileShader(s),s}const tC=37297;let eC=0;function nC(o,e){const i=o.split(`
`),s=[],l=Math.max(e-6,0),u=Math.min(e+6,i.length);for(let h=l;h<u;h++){const d=h+1;s.push(`${d===e?">":" "} ${d}: ${i[h]}`)}return s.join(`
`)}const Cy=new me;function iC(o){Ne._getMatrix(Cy,Ne.workingColorSpace,o);const e=`mat3( ${Cy.elements.map(i=>i.toFixed(4))} )`;switch(Ne.getTransfer(o)){case Uu:return[e,"LinearTransferOETF"];case Xe:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function wy(o,e,i){const s=o.getShaderParameter(e,o.COMPILE_STATUS),u=(o.getShaderInfoLog(e)||"").trim();if(s&&u==="")return"";const h=/ERROR: 0:(\d+)/.exec(u);if(h){const d=parseInt(h[1]);return i.toUpperCase()+`

`+u+`

`+nC(o.getShaderSource(e),d)}else return u}function aC(o,e){const i=iC(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function sC(o,e){let i;switch(e){case YE:i="Linear";break;case qE:i="Reinhard";break;case WE:i="Cineon";break;case jE:i="ACESFilmic";break;case KE:i="AgX";break;case QE:i="Neutral";break;case ZE:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Mu=new q;function rC(){Ne.getLuminanceCoefficients(Mu);const o=Mu.x.toFixed(4),e=Mu.y.toFixed(4),i=Mu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function oC(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yl).join(`
`)}function lC(o){const e=[];for(const i in o){const s=o[i];s!==!1&&e.push("#define "+i+" "+s)}return e.join(`
`)}function cC(o,e){const i={},s=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const u=o.getActiveAttrib(e,l),h=u.name;let d=1;u.type===o.FLOAT_MAT2&&(d=2),u.type===o.FLOAT_MAT3&&(d=3),u.type===o.FLOAT_MAT4&&(d=4),i[h]={type:u.type,location:o.getAttribLocation(e,h),locationSize:d}}return i}function yl(o){return o!==""}function Dy(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ny(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const uC=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yp(o){return o.replace(uC,hC)}const fC=new Map;function hC(o,e){let i=ge[e];if(i===void 0){const s=fC.get(e);if(s!==void 0)i=ge[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("Can not resolve #include <"+e+">")}return Yp(i)}const dC=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Uy(o){return o.replace(dC,pC)}function pC(o,e,i,s){let l="";for(let u=parseInt(e);u<parseInt(i);u++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+u+" ]").replace(/UNROLLED_LOOP_INDEX/g,u);return l}function Ly(o){let e=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?e+=`
#define HIGH_PRECISION`:o.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function mC(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===Yy?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===qy?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Aa&&(e="SHADOWMAP_TYPE_VSM"),e}function gC(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case ho:case po:e="ENVMAP_TYPE_CUBE";break;case Iu:e="ENVMAP_TYPE_CUBE_UV";break}return e}function _C(o){let e="ENVMAP_MODE_REFLECTION";return o.envMap&&o.envMapMode===po&&(e="ENVMAP_MODE_REFRACTION"),e}function vC(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case Wy:e="ENVMAP_BLENDING_MULTIPLY";break;case XE:e="ENVMAP_BLENDING_MIX";break;case kE:e="ENVMAP_BLENDING_ADD";break}return e}function yC(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:s,maxMip:i}}function xC(o,e,i,s){const l=o.getContext(),u=i.defines;let h=i.vertexShader,d=i.fragmentShader;const g=mC(i),m=gC(i),_=_C(i),p=vC(i),y=yC(i),S=oC(i),E=lC(u),A=l.createProgram();let M,x,z=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(M=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(yl).join(`
`),M.length>0&&(M+=`
`),x=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(yl).join(`
`),x.length>0&&(x+=`
`)):(M=[Ly(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+_:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+g:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yl).join(`
`),x=[Ly(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+m:"",i.envMap?"#define "+_:"",i.envMap?"#define "+p:"",y?"#define CUBEUV_TEXEL_WIDTH "+y.texelWidth:"",y?"#define CUBEUV_TEXEL_HEIGHT "+y.texelHeight:"",y?"#define CUBEUV_MAX_MIP "+y.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+g:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==gs?"#define TONE_MAPPING":"",i.toneMapping!==gs?ge.tonemapping_pars_fragment:"",i.toneMapping!==gs?sC("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",ge.colorspace_pars_fragment,aC("linearToOutputTexel",i.outputColorSpace),rC(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(yl).join(`
`)),h=Yp(h),h=Dy(h,i),h=Ny(h,i),d=Yp(d),d=Dy(d,i),d=Ny(d,i),h=Uy(h),d=Uy(d),i.isRawShaderMaterial!==!0&&(z=`#version 300 es
`,M=[S,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,x=["#define varying in",i.glslVersion===Vv?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Vv?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const L=z+M+h,D=z+x+d,H=Ry(l,l.VERTEX_SHADER,L),I=Ry(l,l.FRAGMENT_SHADER,D);l.attachShader(A,H),l.attachShader(A,I),i.index0AttributeName!==void 0?l.bindAttribLocation(A,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(A,0,"position"),l.linkProgram(A);function P(N){if(o.debug.checkShaderErrors){const Y=l.getProgramInfoLog(A)||"",it=l.getShaderInfoLog(H)||"",st=l.getShaderInfoLog(I)||"",rt=Y.trim(),G=it.trim(),$=st.trim();let W=!0,vt=!0;if(l.getProgramParameter(A,l.LINK_STATUS)===!1)if(W=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,A,H,I);else{const Mt=wy(l,H,"vertex"),Ht=wy(l,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(A,l.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+rt+`
`+Mt+`
`+Ht)}else rt!==""?console.warn("THREE.WebGLProgram: Program Info Log:",rt):(G===""||$==="")&&(vt=!1);vt&&(N.diagnostics={runnable:W,programLog:rt,vertexShader:{log:G,prefix:M},fragmentShader:{log:$,prefix:x}})}l.deleteShader(H),l.deleteShader(I),X=new wu(l,A),w=cC(l,A)}let X;this.getUniforms=function(){return X===void 0&&P(this),X};let w;this.getAttributes=function(){return w===void 0&&P(this),w};let C=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=l.getProgramParameter(A,tC)),C},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(A),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=eC++,this.cacheKey=e,this.usedTimes=1,this.program=A,this.vertexShader=H,this.fragmentShader=I,this}let SC=0;class MC{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,s=e.fragmentShader,l=this._getShaderStage(i),u=this._getShaderStage(s),h=this._getShaderCacheForMaterial(e);return h.has(l)===!1&&(h.add(l),l.usedTimes++),h.has(u)===!1&&(h.add(u),u.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let s=i.get(e);return s===void 0&&(s=new Set,i.set(e,s)),s}_getShaderStage(e){const i=this.shaderCache;let s=i.get(e);return s===void 0&&(s=new EC(e),i.set(e,s)),s}}class EC{constructor(e){this.id=SC++,this.code=e,this.usedTimes=0}}function TC(o,e,i,s,l,u,h){const d=new cm,g=new MC,m=new Set,_=[],p=l.logarithmicDepthBuffer,y=l.vertexTextures;let S=l.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(w){return m.add(w),w===0?"uv":`uv${w}`}function M(w,C,N,Y,it){const st=Y.fog,rt=it.geometry,G=w.isMeshStandardMaterial?Y.environment:null,$=(w.isMeshStandardMaterial?i:e).get(w.envMap||G),W=$&&$.mapping===Iu?$.image.height:null,vt=E[w.type];w.precision!==null&&(S=l.getMaxPrecision(w.precision),S!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",S,"instead."));const Mt=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,Ht=Mt!==void 0?Mt.length:0;let ae=0;rt.morphAttributes.position!==void 0&&(ae=1),rt.morphAttributes.normal!==void 0&&(ae=2),rt.morphAttributes.color!==void 0&&(ae=3);let fe,F,ht,et;if(vt){const Ee=Ji[vt];fe=Ee.vertexShader,F=Ee.fragmentShader}else fe=w.vertexShader,F=w.fragmentShader,g.update(w),ht=g.getVertexShaderID(w),et=g.getFragmentShaderID(w);const lt=o.getRenderTarget(),Z=o.state.buffers.depth.getReversed(),xt=it.isInstancedMesh===!0,At=it.isBatchedMesh===!0,Tt=!!w.map,qt=!!w.matcap,B=!!$,He=!!w.aoMap,oe=!!w.lightMap,Jt=!!w.bumpMap,Lt=!!w.normalMap,se=!!w.displacementMap,Ft=!!w.emissiveMap,le=!!w.metalnessMap,Ye=!!w.roughnessMap,je=w.anisotropy>0,U=w.clearcoat>0,b=w.dispersion>0,ot=w.iridescence>0,mt=w.sheen>0,St=w.transmission>0,dt=je&&!!w.anisotropyMap,Xt=U&&!!w.clearcoatMap,wt=U&&!!w.clearcoatNormalMap,jt=U&&!!w.clearcoatRoughnessMap,Qt=ot&&!!w.iridescenceMap,Rt=ot&&!!w.iridescenceThicknessMap,Ot=mt&&!!w.sheenColorMap,ie=mt&&!!w.sheenRoughnessMap,Kt=!!w.specularMap,Pt=!!w.specularColorMap,he=!!w.specularIntensityMap,k=St&&!!w.transmissionMap,Ct=St&&!!w.thicknessMap,Nt=!!w.gradientMap,Vt=!!w.alphaMap,Et=w.alphaTest>0,yt=!!w.alphaHash,Wt=!!w.extensions;let ue=gs;w.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(ue=o.toneMapping);const Ge={shaderID:vt,shaderType:w.type,shaderName:w.name,vertexShader:fe,fragmentShader:F,defines:w.defines,customVertexShaderID:ht,customFragmentShaderID:et,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:S,batching:At,batchingColor:At&&it._colorsTexture!==null,instancing:xt,instancingColor:xt&&it.instanceColor!==null,instancingMorph:xt&&it.morphTexture!==null,supportsVertexTextures:y,outputColorSpace:lt===null?o.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:mo,alphaToCoverage:!!w.alphaToCoverage,map:Tt,matcap:qt,envMap:B,envMapMode:B&&$.mapping,envMapCubeUVHeight:W,aoMap:He,lightMap:oe,bumpMap:Jt,normalMap:Lt,displacementMap:y&&se,emissiveMap:Ft,normalMapObjectSpace:Lt&&w.normalMapType===eT,normalMapTangentSpace:Lt&&w.normalMapType===ix,metalnessMap:le,roughnessMap:Ye,anisotropy:je,anisotropyMap:dt,clearcoat:U,clearcoatMap:Xt,clearcoatNormalMap:wt,clearcoatRoughnessMap:jt,dispersion:b,iridescence:ot,iridescenceMap:Qt,iridescenceThicknessMap:Rt,sheen:mt,sheenColorMap:Ot,sheenRoughnessMap:ie,specularMap:Kt,specularColorMap:Pt,specularIntensityMap:he,transmission:St,transmissionMap:k,thicknessMap:Ct,gradientMap:Nt,opaque:w.transparent===!1&&w.blending===co&&w.alphaToCoverage===!1,alphaMap:Vt,alphaTest:Et,alphaHash:yt,combine:w.combine,mapUv:Tt&&A(w.map.channel),aoMapUv:He&&A(w.aoMap.channel),lightMapUv:oe&&A(w.lightMap.channel),bumpMapUv:Jt&&A(w.bumpMap.channel),normalMapUv:Lt&&A(w.normalMap.channel),displacementMapUv:se&&A(w.displacementMap.channel),emissiveMapUv:Ft&&A(w.emissiveMap.channel),metalnessMapUv:le&&A(w.metalnessMap.channel),roughnessMapUv:Ye&&A(w.roughnessMap.channel),anisotropyMapUv:dt&&A(w.anisotropyMap.channel),clearcoatMapUv:Xt&&A(w.clearcoatMap.channel),clearcoatNormalMapUv:wt&&A(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:jt&&A(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Qt&&A(w.iridescenceMap.channel),iridescenceThicknessMapUv:Rt&&A(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ot&&A(w.sheenColorMap.channel),sheenRoughnessMapUv:ie&&A(w.sheenRoughnessMap.channel),specularMapUv:Kt&&A(w.specularMap.channel),specularColorMapUv:Pt&&A(w.specularColorMap.channel),specularIntensityMapUv:he&&A(w.specularIntensityMap.channel),transmissionMapUv:k&&A(w.transmissionMap.channel),thicknessMapUv:Ct&&A(w.thicknessMap.channel),alphaMapUv:Vt&&A(w.alphaMap.channel),vertexTangents:!!rt.attributes.tangent&&(Lt||je),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,pointsUvs:it.isPoints===!0&&!!rt.attributes.uv&&(Tt||Vt),fog:!!st,useFog:w.fog===!0,fogExp2:!!st&&st.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:Z,skinning:it.isSkinnedMesh===!0,morphTargets:rt.morphAttributes.position!==void 0,morphNormals:rt.morphAttributes.normal!==void 0,morphColors:rt.morphAttributes.color!==void 0,morphTargetsCount:Ht,morphTextureStride:ae,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:w.dithering,shadowMapEnabled:o.shadowMap.enabled&&N.length>0,shadowMapType:o.shadowMap.type,toneMapping:ue,decodeVideoTexture:Tt&&w.map.isVideoTexture===!0&&Ne.getTransfer(w.map.colorSpace)===Xe,decodeVideoTextureEmissive:Ft&&w.emissiveMap.isVideoTexture===!0&&Ne.getTransfer(w.emissiveMap.colorSpace)===Xe,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Ca,flipSided:w.side===ti,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Wt&&w.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&w.extensions.multiDraw===!0||At)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Ge.vertexUv1s=m.has(1),Ge.vertexUv2s=m.has(2),Ge.vertexUv3s=m.has(3),m.clear(),Ge}function x(w){const C=[];if(w.shaderID?C.push(w.shaderID):(C.push(w.customVertexShaderID),C.push(w.customFragmentShaderID)),w.defines!==void 0)for(const N in w.defines)C.push(N),C.push(w.defines[N]);return w.isRawShaderMaterial===!1&&(z(C,w),L(C,w),C.push(o.outputColorSpace)),C.push(w.customProgramCacheKey),C.join()}function z(w,C){w.push(C.precision),w.push(C.outputColorSpace),w.push(C.envMapMode),w.push(C.envMapCubeUVHeight),w.push(C.mapUv),w.push(C.alphaMapUv),w.push(C.lightMapUv),w.push(C.aoMapUv),w.push(C.bumpMapUv),w.push(C.normalMapUv),w.push(C.displacementMapUv),w.push(C.emissiveMapUv),w.push(C.metalnessMapUv),w.push(C.roughnessMapUv),w.push(C.anisotropyMapUv),w.push(C.clearcoatMapUv),w.push(C.clearcoatNormalMapUv),w.push(C.clearcoatRoughnessMapUv),w.push(C.iridescenceMapUv),w.push(C.iridescenceThicknessMapUv),w.push(C.sheenColorMapUv),w.push(C.sheenRoughnessMapUv),w.push(C.specularMapUv),w.push(C.specularColorMapUv),w.push(C.specularIntensityMapUv),w.push(C.transmissionMapUv),w.push(C.thicknessMapUv),w.push(C.combine),w.push(C.fogExp2),w.push(C.sizeAttenuation),w.push(C.morphTargetsCount),w.push(C.morphAttributeCount),w.push(C.numDirLights),w.push(C.numPointLights),w.push(C.numSpotLights),w.push(C.numSpotLightMaps),w.push(C.numHemiLights),w.push(C.numRectAreaLights),w.push(C.numDirLightShadows),w.push(C.numPointLightShadows),w.push(C.numSpotLightShadows),w.push(C.numSpotLightShadowsWithMaps),w.push(C.numLightProbes),w.push(C.shadowMapType),w.push(C.toneMapping),w.push(C.numClippingPlanes),w.push(C.numClipIntersection),w.push(C.depthPacking)}function L(w,C){d.disableAll(),C.supportsVertexTextures&&d.enable(0),C.instancing&&d.enable(1),C.instancingColor&&d.enable(2),C.instancingMorph&&d.enable(3),C.matcap&&d.enable(4),C.envMap&&d.enable(5),C.normalMapObjectSpace&&d.enable(6),C.normalMapTangentSpace&&d.enable(7),C.clearcoat&&d.enable(8),C.iridescence&&d.enable(9),C.alphaTest&&d.enable(10),C.vertexColors&&d.enable(11),C.vertexAlphas&&d.enable(12),C.vertexUv1s&&d.enable(13),C.vertexUv2s&&d.enable(14),C.vertexUv3s&&d.enable(15),C.vertexTangents&&d.enable(16),C.anisotropy&&d.enable(17),C.alphaHash&&d.enable(18),C.batching&&d.enable(19),C.dispersion&&d.enable(20),C.batchingColor&&d.enable(21),C.gradientMap&&d.enable(22),w.push(d.mask),d.disableAll(),C.fog&&d.enable(0),C.useFog&&d.enable(1),C.flatShading&&d.enable(2),C.logarithmicDepthBuffer&&d.enable(3),C.reversedDepthBuffer&&d.enable(4),C.skinning&&d.enable(5),C.morphTargets&&d.enable(6),C.morphNormals&&d.enable(7),C.morphColors&&d.enable(8),C.premultipliedAlpha&&d.enable(9),C.shadowMapEnabled&&d.enable(10),C.doubleSided&&d.enable(11),C.flipSided&&d.enable(12),C.useDepthPacking&&d.enable(13),C.dithering&&d.enable(14),C.transmission&&d.enable(15),C.sheen&&d.enable(16),C.opaque&&d.enable(17),C.pointsUvs&&d.enable(18),C.decodeVideoTexture&&d.enable(19),C.decodeVideoTextureEmissive&&d.enable(20),C.alphaToCoverage&&d.enable(21),w.push(d.mask)}function D(w){const C=E[w.type];let N;if(C){const Y=Ji[C];N=NT.clone(Y.uniforms)}else N=w.uniforms;return N}function H(w,C){let N;for(let Y=0,it=_.length;Y<it;Y++){const st=_[Y];if(st.cacheKey===C){N=st,++N.usedTimes;break}}return N===void 0&&(N=new xC(o,C,w,u),_.push(N)),N}function I(w){if(--w.usedTimes===0){const C=_.indexOf(w);_[C]=_[_.length-1],_.pop(),w.destroy()}}function P(w){g.remove(w)}function X(){g.dispose()}return{getParameters:M,getProgramCacheKey:x,getUniforms:D,acquireProgram:H,releaseProgram:I,releaseShaderCache:P,programs:_,dispose:X}}function bC(){let o=new WeakMap;function e(h){return o.has(h)}function i(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function s(h){o.delete(h)}function l(h,d,g){o.get(h)[d]=g}function u(){o=new WeakMap}return{has:e,get:i,remove:s,update:l,dispose:u}}function AC(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function Oy(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function Py(){const o=[];let e=0;const i=[],s=[],l=[];function u(){e=0,i.length=0,s.length=0,l.length=0}function h(p,y,S,E,A,M){let x=o[e];return x===void 0?(x={id:p.id,object:p,geometry:y,material:S,groupOrder:E,renderOrder:p.renderOrder,z:A,group:M},o[e]=x):(x.id=p.id,x.object=p,x.geometry=y,x.material=S,x.groupOrder=E,x.renderOrder=p.renderOrder,x.z=A,x.group=M),e++,x}function d(p,y,S,E,A,M){const x=h(p,y,S,E,A,M);S.transmission>0?s.push(x):S.transparent===!0?l.push(x):i.push(x)}function g(p,y,S,E,A,M){const x=h(p,y,S,E,A,M);S.transmission>0?s.unshift(x):S.transparent===!0?l.unshift(x):i.unshift(x)}function m(p,y){i.length>1&&i.sort(p||AC),s.length>1&&s.sort(y||Oy),l.length>1&&l.sort(y||Oy)}function _(){for(let p=e,y=o.length;p<y;p++){const S=o[p];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:i,transmissive:s,transparent:l,init:u,push:d,unshift:g,finish:_,sort:m}}function RC(){let o=new WeakMap;function e(s,l){const u=o.get(s);let h;return u===void 0?(h=new Py,o.set(s,[h])):l>=u.length?(h=new Py,u.push(h)):h=u[l],h}function i(){o=new WeakMap}return{get:e,dispose:i}}function CC(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new q,color:new Re};break;case"SpotLight":i={position:new q,direction:new q,color:new Re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new q,color:new Re,distance:0,decay:0};break;case"HemisphereLight":i={direction:new q,skyColor:new Re,groundColor:new Re};break;case"RectAreaLight":i={color:new Re,position:new q,halfWidth:new q,halfHeight:new q};break}return o[e.id]=i,i}}}function wC(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let DC=0;function NC(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function UC(o){const e=new CC,i=wC(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)s.probe.push(new q);const l=new q,u=new nn,h=new nn;function d(m){let _=0,p=0,y=0;for(let w=0;w<9;w++)s.probe[w].set(0,0,0);let S=0,E=0,A=0,M=0,x=0,z=0,L=0,D=0,H=0,I=0,P=0;m.sort(NC);for(let w=0,C=m.length;w<C;w++){const N=m[w],Y=N.color,it=N.intensity,st=N.distance,rt=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)_+=Y.r*it,p+=Y.g*it,y+=Y.b*it;else if(N.isLightProbe){for(let G=0;G<9;G++)s.probe[G].addScaledVector(N.sh.coefficients[G],it);P++}else if(N.isDirectionalLight){const G=e.get(N);if(G.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const $=N.shadow,W=i.get(N);W.shadowIntensity=$.intensity,W.shadowBias=$.bias,W.shadowNormalBias=$.normalBias,W.shadowRadius=$.radius,W.shadowMapSize=$.mapSize,s.directionalShadow[S]=W,s.directionalShadowMap[S]=rt,s.directionalShadowMatrix[S]=N.shadow.matrix,z++}s.directional[S]=G,S++}else if(N.isSpotLight){const G=e.get(N);G.position.setFromMatrixPosition(N.matrixWorld),G.color.copy(Y).multiplyScalar(it),G.distance=st,G.coneCos=Math.cos(N.angle),G.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),G.decay=N.decay,s.spot[A]=G;const $=N.shadow;if(N.map&&(s.spotLightMap[H]=N.map,H++,$.updateMatrices(N),N.castShadow&&I++),s.spotLightMatrix[A]=$.matrix,N.castShadow){const W=i.get(N);W.shadowIntensity=$.intensity,W.shadowBias=$.bias,W.shadowNormalBias=$.normalBias,W.shadowRadius=$.radius,W.shadowMapSize=$.mapSize,s.spotShadow[A]=W,s.spotShadowMap[A]=rt,D++}A++}else if(N.isRectAreaLight){const G=e.get(N);G.color.copy(Y).multiplyScalar(it),G.halfWidth.set(N.width*.5,0,0),G.halfHeight.set(0,N.height*.5,0),s.rectArea[M]=G,M++}else if(N.isPointLight){const G=e.get(N);if(G.color.copy(N.color).multiplyScalar(N.intensity),G.distance=N.distance,G.decay=N.decay,N.castShadow){const $=N.shadow,W=i.get(N);W.shadowIntensity=$.intensity,W.shadowBias=$.bias,W.shadowNormalBias=$.normalBias,W.shadowRadius=$.radius,W.shadowMapSize=$.mapSize,W.shadowCameraNear=$.camera.near,W.shadowCameraFar=$.camera.far,s.pointShadow[E]=W,s.pointShadowMap[E]=rt,s.pointShadowMatrix[E]=N.shadow.matrix,L++}s.point[E]=G,E++}else if(N.isHemisphereLight){const G=e.get(N);G.skyColor.copy(N.color).multiplyScalar(it),G.groundColor.copy(N.groundColor).multiplyScalar(it),s.hemi[x]=G,x++}}M>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=It.LTC_FLOAT_1,s.rectAreaLTC2=It.LTC_FLOAT_2):(s.rectAreaLTC1=It.LTC_HALF_1,s.rectAreaLTC2=It.LTC_HALF_2)),s.ambient[0]=_,s.ambient[1]=p,s.ambient[2]=y;const X=s.hash;(X.directionalLength!==S||X.pointLength!==E||X.spotLength!==A||X.rectAreaLength!==M||X.hemiLength!==x||X.numDirectionalShadows!==z||X.numPointShadows!==L||X.numSpotShadows!==D||X.numSpotMaps!==H||X.numLightProbes!==P)&&(s.directional.length=S,s.spot.length=A,s.rectArea.length=M,s.point.length=E,s.hemi.length=x,s.directionalShadow.length=z,s.directionalShadowMap.length=z,s.pointShadow.length=L,s.pointShadowMap.length=L,s.spotShadow.length=D,s.spotShadowMap.length=D,s.directionalShadowMatrix.length=z,s.pointShadowMatrix.length=L,s.spotLightMatrix.length=D+H-I,s.spotLightMap.length=H,s.numSpotLightShadowsWithMaps=I,s.numLightProbes=P,X.directionalLength=S,X.pointLength=E,X.spotLength=A,X.rectAreaLength=M,X.hemiLength=x,X.numDirectionalShadows=z,X.numPointShadows=L,X.numSpotShadows=D,X.numSpotMaps=H,X.numLightProbes=P,s.version=DC++)}function g(m,_){let p=0,y=0,S=0,E=0,A=0;const M=_.matrixWorldInverse;for(let x=0,z=m.length;x<z;x++){const L=m[x];if(L.isDirectionalLight){const D=s.directional[p];D.direction.setFromMatrixPosition(L.matrixWorld),l.setFromMatrixPosition(L.target.matrixWorld),D.direction.sub(l),D.direction.transformDirection(M),p++}else if(L.isSpotLight){const D=s.spot[S];D.position.setFromMatrixPosition(L.matrixWorld),D.position.applyMatrix4(M),D.direction.setFromMatrixPosition(L.matrixWorld),l.setFromMatrixPosition(L.target.matrixWorld),D.direction.sub(l),D.direction.transformDirection(M),S++}else if(L.isRectAreaLight){const D=s.rectArea[E];D.position.setFromMatrixPosition(L.matrixWorld),D.position.applyMatrix4(M),h.identity(),u.copy(L.matrixWorld),u.premultiply(M),h.extractRotation(u),D.halfWidth.set(L.width*.5,0,0),D.halfHeight.set(0,L.height*.5,0),D.halfWidth.applyMatrix4(h),D.halfHeight.applyMatrix4(h),E++}else if(L.isPointLight){const D=s.point[y];D.position.setFromMatrixPosition(L.matrixWorld),D.position.applyMatrix4(M),y++}else if(L.isHemisphereLight){const D=s.hemi[A];D.direction.setFromMatrixPosition(L.matrixWorld),D.direction.transformDirection(M),A++}}}return{setup:d,setupView:g,state:s}}function zy(o){const e=new UC(o),i=[],s=[];function l(_){m.camera=_,i.length=0,s.length=0}function u(_){i.push(_)}function h(_){s.push(_)}function d(){e.setup(i)}function g(_){e.setupView(i,_)}const m={lightsArray:i,shadowsArray:s,camera:null,lights:e,transmissionRenderTarget:{}};return{init:l,state:m,setupLights:d,setupLightsView:g,pushLight:u,pushShadow:h}}function LC(o){let e=new WeakMap;function i(l,u=0){const h=e.get(l);let d;return h===void 0?(d=new zy(o),e.set(l,[d])):u>=h.length?(d=new zy(o),h.push(d)):d=h[u],d}function s(){e=new WeakMap}return{get:i,dispose:s}}const OC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,PC=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function zC(o,e,i){let s=new fm;const l=new Zt,u=new Zt,h=new ln,d=new ib({depthPacking:tT}),g=new ab,m={},_=i.maxTextureSize,p={[_s]:ti,[ti]:_s,[Ca]:Ca},y=new vs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Zt},radius:{value:4}},vertexShader:OC,fragmentShader:PC}),S=y.clone();S.defines.HORIZONTAL_PASS=1;const E=new Fi;E.setAttribute("position",new ea(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const A=new on(E,y),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yy;let x=this.type;this.render=function(I,P,X){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||I.length===0)return;const w=o.getRenderTarget(),C=o.getActiveCubeFace(),N=o.getActiveMipmapLevel(),Y=o.state;Y.setBlending(ms),Y.buffers.depth.getReversed()===!0?Y.buffers.color.setClear(0,0,0,0):Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);const it=x!==Aa&&this.type===Aa,st=x===Aa&&this.type!==Aa;for(let rt=0,G=I.length;rt<G;rt++){const $=I[rt],W=$.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;l.copy(W.mapSize);const vt=W.getFrameExtents();if(l.multiply(vt),u.copy(W.mapSize),(l.x>_||l.y>_)&&(l.x>_&&(u.x=Math.floor(_/vt.x),l.x=u.x*vt.x,W.mapSize.x=u.x),l.y>_&&(u.y=Math.floor(_/vt.y),l.y=u.y*vt.y,W.mapSize.y=u.y)),W.map===null||it===!0||st===!0){const Ht=this.type!==Aa?{minFilter:Bi,magFilter:Bi}:{};W.map!==null&&W.map.dispose(),W.map=new ar(l.x,l.y,Ht),W.map.texture.name=$.name+".shadowMap",W.camera.updateProjectionMatrix()}o.setRenderTarget(W.map),o.clear();const Mt=W.getViewportCount();for(let Ht=0;Ht<Mt;Ht++){const ae=W.getViewport(Ht);h.set(u.x*ae.x,u.y*ae.y,u.x*ae.z,u.y*ae.w),Y.viewport(h),W.updateMatrices($,Ht),s=W.getFrustum(),D(P,X,W.camera,$,this.type)}W.isPointLightShadow!==!0&&this.type===Aa&&z(W,X),W.needsUpdate=!1}x=this.type,M.needsUpdate=!1,o.setRenderTarget(w,C,N)};function z(I,P){const X=e.update(A);y.defines.VSM_SAMPLES!==I.blurSamples&&(y.defines.VSM_SAMPLES=I.blurSamples,S.defines.VSM_SAMPLES=I.blurSamples,y.needsUpdate=!0,S.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new ar(l.x,l.y)),y.uniforms.shadow_pass.value=I.map.texture,y.uniforms.resolution.value=I.mapSize,y.uniforms.radius.value=I.radius,o.setRenderTarget(I.mapPass),o.clear(),o.renderBufferDirect(P,null,X,y,A,null),S.uniforms.shadow_pass.value=I.mapPass.texture,S.uniforms.resolution.value=I.mapSize,S.uniforms.radius.value=I.radius,o.setRenderTarget(I.map),o.clear(),o.renderBufferDirect(P,null,X,S,A,null)}function L(I,P,X,w){let C=null;const N=X.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(N!==void 0)C=N;else if(C=X.isPointLight===!0?g:d,o.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){const Y=C.uuid,it=P.uuid;let st=m[Y];st===void 0&&(st={},m[Y]=st);let rt=st[it];rt===void 0&&(rt=C.clone(),st[it]=rt,P.addEventListener("dispose",H)),C=rt}if(C.visible=P.visible,C.wireframe=P.wireframe,w===Aa?C.side=P.shadowSide!==null?P.shadowSide:P.side:C.side=P.shadowSide!==null?P.shadowSide:p[P.side],C.alphaMap=P.alphaMap,C.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,C.map=P.map,C.clipShadows=P.clipShadows,C.clippingPlanes=P.clippingPlanes,C.clipIntersection=P.clipIntersection,C.displacementMap=P.displacementMap,C.displacementScale=P.displacementScale,C.displacementBias=P.displacementBias,C.wireframeLinewidth=P.wireframeLinewidth,C.linewidth=P.linewidth,X.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const Y=o.properties.get(C);Y.light=X}return C}function D(I,P,X,w,C){if(I.visible===!1)return;if(I.layers.test(P.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&C===Aa)&&(!I.frustumCulled||s.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,I.matrixWorld);const it=e.update(I),st=I.material;if(Array.isArray(st)){const rt=it.groups;for(let G=0,$=rt.length;G<$;G++){const W=rt[G],vt=st[W.materialIndex];if(vt&&vt.visible){const Mt=L(I,vt,w,C);I.onBeforeShadow(o,I,P,X,it,Mt,W),o.renderBufferDirect(X,null,it,Mt,I,W),I.onAfterShadow(o,I,P,X,it,Mt,W)}}}else if(st.visible){const rt=L(I,st,w,C);I.onBeforeShadow(o,I,P,X,it,rt,null),o.renderBufferDirect(X,null,it,rt,I,null),I.onAfterShadow(o,I,P,X,it,rt,null)}}const Y=I.children;for(let it=0,st=Y.length;it<st;it++)D(Y[it],P,X,w,C)}function H(I){I.target.removeEventListener("dispose",H);for(const X in m){const w=m[X],C=I.target.uuid;C in w&&(w[C].dispose(),delete w[C])}}}const IC={[ap]:sp,[rp]:cp,[op]:up,[fo]:lp,[sp]:ap,[cp]:rp,[up]:op,[lp]:fo};function BC(o,e){function i(){let k=!1;const Ct=new ln;let Nt=null;const Vt=new ln(0,0,0,0);return{setMask:function(Et){Nt!==Et&&!k&&(o.colorMask(Et,Et,Et,Et),Nt=Et)},setLocked:function(Et){k=Et},setClear:function(Et,yt,Wt,ue,Ge){Ge===!0&&(Et*=ue,yt*=ue,Wt*=ue),Ct.set(Et,yt,Wt,ue),Vt.equals(Ct)===!1&&(o.clearColor(Et,yt,Wt,ue),Vt.copy(Ct))},reset:function(){k=!1,Nt=null,Vt.set(-1,0,0,0)}}}function s(){let k=!1,Ct=!1,Nt=null,Vt=null,Et=null;return{setReversed:function(yt){if(Ct!==yt){const Wt=e.get("EXT_clip_control");yt?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT),Ct=yt;const ue=Et;Et=null,this.setClear(ue)}},getReversed:function(){return Ct},setTest:function(yt){yt?lt(o.DEPTH_TEST):Z(o.DEPTH_TEST)},setMask:function(yt){Nt!==yt&&!k&&(o.depthMask(yt),Nt=yt)},setFunc:function(yt){if(Ct&&(yt=IC[yt]),Vt!==yt){switch(yt){case ap:o.depthFunc(o.NEVER);break;case sp:o.depthFunc(o.ALWAYS);break;case rp:o.depthFunc(o.LESS);break;case fo:o.depthFunc(o.LEQUAL);break;case op:o.depthFunc(o.EQUAL);break;case lp:o.depthFunc(o.GEQUAL);break;case cp:o.depthFunc(o.GREATER);break;case up:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Vt=yt}},setLocked:function(yt){k=yt},setClear:function(yt){Et!==yt&&(Ct&&(yt=1-yt),o.clearDepth(yt),Et=yt)},reset:function(){k=!1,Nt=null,Vt=null,Et=null,Ct=!1}}}function l(){let k=!1,Ct=null,Nt=null,Vt=null,Et=null,yt=null,Wt=null,ue=null,Ge=null;return{setTest:function(Ee){k||(Ee?lt(o.STENCIL_TEST):Z(o.STENCIL_TEST))},setMask:function(Ee){Ct!==Ee&&!k&&(o.stencilMask(Ee),Ct=Ee)},setFunc:function(Ee,tn,gn){(Nt!==Ee||Vt!==tn||Et!==gn)&&(o.stencilFunc(Ee,tn,gn),Nt=Ee,Vt=tn,Et=gn)},setOp:function(Ee,tn,gn){(yt!==Ee||Wt!==tn||ue!==gn)&&(o.stencilOp(Ee,tn,gn),yt=Ee,Wt=tn,ue=gn)},setLocked:function(Ee){k=Ee},setClear:function(Ee){Ge!==Ee&&(o.clearStencil(Ee),Ge=Ee)},reset:function(){k=!1,Ct=null,Nt=null,Vt=null,Et=null,yt=null,Wt=null,ue=null,Ge=null}}}const u=new i,h=new s,d=new l,g=new WeakMap,m=new WeakMap;let _={},p={},y=new WeakMap,S=[],E=null,A=!1,M=null,x=null,z=null,L=null,D=null,H=null,I=null,P=new Re(0,0,0),X=0,w=!1,C=null,N=null,Y=null,it=null,st=null;const rt=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,$=0;const W=o.getParameter(o.VERSION);W.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(W)[1]),G=$>=1):W.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),G=$>=2);let vt=null,Mt={};const Ht=o.getParameter(o.SCISSOR_BOX),ae=o.getParameter(o.VIEWPORT),fe=new ln().fromArray(Ht),F=new ln().fromArray(ae);function ht(k,Ct,Nt,Vt){const Et=new Uint8Array(4),yt=o.createTexture();o.bindTexture(k,yt),o.texParameteri(k,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(k,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Wt=0;Wt<Nt;Wt++)k===o.TEXTURE_3D||k===o.TEXTURE_2D_ARRAY?o.texImage3D(Ct,0,o.RGBA,1,1,Vt,0,o.RGBA,o.UNSIGNED_BYTE,Et):o.texImage2D(Ct+Wt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Et);return yt}const et={};et[o.TEXTURE_2D]=ht(o.TEXTURE_2D,o.TEXTURE_2D,1),et[o.TEXTURE_CUBE_MAP]=ht(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),et[o.TEXTURE_2D_ARRAY]=ht(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),et[o.TEXTURE_3D]=ht(o.TEXTURE_3D,o.TEXTURE_3D,1,1),u.setClear(0,0,0,1),h.setClear(1),d.setClear(0),lt(o.DEPTH_TEST),h.setFunc(fo),Jt(!1),Lt(zv),lt(o.CULL_FACE),He(ms);function lt(k){_[k]!==!0&&(o.enable(k),_[k]=!0)}function Z(k){_[k]!==!1&&(o.disable(k),_[k]=!1)}function xt(k,Ct){return p[k]!==Ct?(o.bindFramebuffer(k,Ct),p[k]=Ct,k===o.DRAW_FRAMEBUFFER&&(p[o.FRAMEBUFFER]=Ct),k===o.FRAMEBUFFER&&(p[o.DRAW_FRAMEBUFFER]=Ct),!0):!1}function At(k,Ct){let Nt=S,Vt=!1;if(k){Nt=y.get(Ct),Nt===void 0&&(Nt=[],y.set(Ct,Nt));const Et=k.textures;if(Nt.length!==Et.length||Nt[0]!==o.COLOR_ATTACHMENT0){for(let yt=0,Wt=Et.length;yt<Wt;yt++)Nt[yt]=o.COLOR_ATTACHMENT0+yt;Nt.length=Et.length,Vt=!0}}else Nt[0]!==o.BACK&&(Nt[0]=o.BACK,Vt=!0);Vt&&o.drawBuffers(Nt)}function Tt(k){return E!==k?(o.useProgram(k),E=k,!0):!1}const qt={[Qs]:o.FUNC_ADD,[AE]:o.FUNC_SUBTRACT,[RE]:o.FUNC_REVERSE_SUBTRACT};qt[CE]=o.MIN,qt[wE]=o.MAX;const B={[DE]:o.ZERO,[NE]:o.ONE,[UE]:o.SRC_COLOR,[np]:o.SRC_ALPHA,[BE]:o.SRC_ALPHA_SATURATE,[zE]:o.DST_COLOR,[OE]:o.DST_ALPHA,[LE]:o.ONE_MINUS_SRC_COLOR,[ip]:o.ONE_MINUS_SRC_ALPHA,[IE]:o.ONE_MINUS_DST_COLOR,[PE]:o.ONE_MINUS_DST_ALPHA,[FE]:o.CONSTANT_COLOR,[HE]:o.ONE_MINUS_CONSTANT_COLOR,[GE]:o.CONSTANT_ALPHA,[VE]:o.ONE_MINUS_CONSTANT_ALPHA};function He(k,Ct,Nt,Vt,Et,yt,Wt,ue,Ge,Ee){if(k===ms){A===!0&&(Z(o.BLEND),A=!1);return}if(A===!1&&(lt(o.BLEND),A=!0),k!==bE){if(k!==M||Ee!==w){if((x!==Qs||D!==Qs)&&(o.blendEquation(o.FUNC_ADD),x=Qs,D=Qs),Ee)switch(k){case co:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Iv:o.blendFunc(o.ONE,o.ONE);break;case Bv:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Fv:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case co:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Iv:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case Bv:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fv:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}z=null,L=null,H=null,I=null,P.set(0,0,0),X=0,M=k,w=Ee}return}Et=Et||Ct,yt=yt||Nt,Wt=Wt||Vt,(Ct!==x||Et!==D)&&(o.blendEquationSeparate(qt[Ct],qt[Et]),x=Ct,D=Et),(Nt!==z||Vt!==L||yt!==H||Wt!==I)&&(o.blendFuncSeparate(B[Nt],B[Vt],B[yt],B[Wt]),z=Nt,L=Vt,H=yt,I=Wt),(ue.equals(P)===!1||Ge!==X)&&(o.blendColor(ue.r,ue.g,ue.b,Ge),P.copy(ue),X=Ge),M=k,w=!1}function oe(k,Ct){k.side===Ca?Z(o.CULL_FACE):lt(o.CULL_FACE);let Nt=k.side===ti;Ct&&(Nt=!Nt),Jt(Nt),k.blending===co&&k.transparent===!1?He(ms):He(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),h.setFunc(k.depthFunc),h.setTest(k.depthTest),h.setMask(k.depthWrite),u.setMask(k.colorWrite);const Vt=k.stencilWrite;d.setTest(Vt),Vt&&(d.setMask(k.stencilWriteMask),d.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),d.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Ft(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?lt(o.SAMPLE_ALPHA_TO_COVERAGE):Z(o.SAMPLE_ALPHA_TO_COVERAGE)}function Jt(k){C!==k&&(k?o.frontFace(o.CW):o.frontFace(o.CCW),C=k)}function Lt(k){k!==EE?(lt(o.CULL_FACE),k!==N&&(k===zv?o.cullFace(o.BACK):k===TE?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Z(o.CULL_FACE),N=k}function se(k){k!==Y&&(G&&o.lineWidth(k),Y=k)}function Ft(k,Ct,Nt){k?(lt(o.POLYGON_OFFSET_FILL),(it!==Ct||st!==Nt)&&(o.polygonOffset(Ct,Nt),it=Ct,st=Nt)):Z(o.POLYGON_OFFSET_FILL)}function le(k){k?lt(o.SCISSOR_TEST):Z(o.SCISSOR_TEST)}function Ye(k){k===void 0&&(k=o.TEXTURE0+rt-1),vt!==k&&(o.activeTexture(k),vt=k)}function je(k,Ct,Nt){Nt===void 0&&(vt===null?Nt=o.TEXTURE0+rt-1:Nt=vt);let Vt=Mt[Nt];Vt===void 0&&(Vt={type:void 0,texture:void 0},Mt[Nt]=Vt),(Vt.type!==k||Vt.texture!==Ct)&&(vt!==Nt&&(o.activeTexture(Nt),vt=Nt),o.bindTexture(k,Ct||et[k]),Vt.type=k,Vt.texture=Ct)}function U(){const k=Mt[vt];k!==void 0&&k.type!==void 0&&(o.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function b(){try{o.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ot(){try{o.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function mt(){try{o.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function St(){try{o.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function dt(){try{o.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Xt(){try{o.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function wt(){try{o.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function jt(){try{o.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Qt(){try{o.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Rt(){try{o.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ot(k){fe.equals(k)===!1&&(o.scissor(k.x,k.y,k.z,k.w),fe.copy(k))}function ie(k){F.equals(k)===!1&&(o.viewport(k.x,k.y,k.z,k.w),F.copy(k))}function Kt(k,Ct){let Nt=m.get(Ct);Nt===void 0&&(Nt=new WeakMap,m.set(Ct,Nt));let Vt=Nt.get(k);Vt===void 0&&(Vt=o.getUniformBlockIndex(Ct,k.name),Nt.set(k,Vt))}function Pt(k,Ct){const Vt=m.get(Ct).get(k);g.get(Ct)!==Vt&&(o.uniformBlockBinding(Ct,Vt,k.__bindingPointIndex),g.set(Ct,Vt))}function he(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),_={},vt=null,Mt={},p={},y=new WeakMap,S=[],E=null,A=!1,M=null,x=null,z=null,L=null,D=null,H=null,I=null,P=new Re(0,0,0),X=0,w=!1,C=null,N=null,Y=null,it=null,st=null,fe.set(0,0,o.canvas.width,o.canvas.height),F.set(0,0,o.canvas.width,o.canvas.height),u.reset(),h.reset(),d.reset()}return{buffers:{color:u,depth:h,stencil:d},enable:lt,disable:Z,bindFramebuffer:xt,drawBuffers:At,useProgram:Tt,setBlending:He,setMaterial:oe,setFlipSided:Jt,setCullFace:Lt,setLineWidth:se,setPolygonOffset:Ft,setScissorTest:le,activeTexture:Ye,bindTexture:je,unbindTexture:U,compressedTexImage2D:b,compressedTexImage3D:ot,texImage2D:Qt,texImage3D:Rt,updateUBOMapping:Kt,uniformBlockBinding:Pt,texStorage2D:wt,texStorage3D:jt,texSubImage2D:mt,texSubImage3D:St,compressedTexSubImage2D:dt,compressedTexSubImage3D:Xt,scissor:Ot,viewport:ie,reset:he}}function FC(o,e,i,s,l,u,h){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,g=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new Zt,_=new WeakMap;let p;const y=new WeakMap;let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(U,b){return S?new OffscreenCanvas(U,b):Ou("canvas")}function A(U,b,ot){let mt=1;const St=je(U);if((St.width>ot||St.height>ot)&&(mt=ot/Math.max(St.width,St.height)),mt<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const dt=Math.floor(mt*St.width),Xt=Math.floor(mt*St.height);p===void 0&&(p=E(dt,Xt));const wt=b?E(dt,Xt):p;return wt.width=dt,wt.height=Xt,wt.getContext("2d").drawImage(U,0,0,dt,Xt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+St.width+"x"+St.height+") to ("+dt+"x"+Xt+")."),wt}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+St.width+"x"+St.height+")."),U;return U}function M(U){return U.generateMipmaps}function x(U){o.generateMipmap(U)}function z(U){return U.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?o.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function L(U,b,ot,mt,St=!1){if(U!==null){if(o[U]!==void 0)return o[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let dt=b;if(b===o.RED&&(ot===o.FLOAT&&(dt=o.R32F),ot===o.HALF_FLOAT&&(dt=o.R16F),ot===o.UNSIGNED_BYTE&&(dt=o.R8)),b===o.RED_INTEGER&&(ot===o.UNSIGNED_BYTE&&(dt=o.R8UI),ot===o.UNSIGNED_SHORT&&(dt=o.R16UI),ot===o.UNSIGNED_INT&&(dt=o.R32UI),ot===o.BYTE&&(dt=o.R8I),ot===o.SHORT&&(dt=o.R16I),ot===o.INT&&(dt=o.R32I)),b===o.RG&&(ot===o.FLOAT&&(dt=o.RG32F),ot===o.HALF_FLOAT&&(dt=o.RG16F),ot===o.UNSIGNED_BYTE&&(dt=o.RG8)),b===o.RG_INTEGER&&(ot===o.UNSIGNED_BYTE&&(dt=o.RG8UI),ot===o.UNSIGNED_SHORT&&(dt=o.RG16UI),ot===o.UNSIGNED_INT&&(dt=o.RG32UI),ot===o.BYTE&&(dt=o.RG8I),ot===o.SHORT&&(dt=o.RG16I),ot===o.INT&&(dt=o.RG32I)),b===o.RGB_INTEGER&&(ot===o.UNSIGNED_BYTE&&(dt=o.RGB8UI),ot===o.UNSIGNED_SHORT&&(dt=o.RGB16UI),ot===o.UNSIGNED_INT&&(dt=o.RGB32UI),ot===o.BYTE&&(dt=o.RGB8I),ot===o.SHORT&&(dt=o.RGB16I),ot===o.INT&&(dt=o.RGB32I)),b===o.RGBA_INTEGER&&(ot===o.UNSIGNED_BYTE&&(dt=o.RGBA8UI),ot===o.UNSIGNED_SHORT&&(dt=o.RGBA16UI),ot===o.UNSIGNED_INT&&(dt=o.RGBA32UI),ot===o.BYTE&&(dt=o.RGBA8I),ot===o.SHORT&&(dt=o.RGBA16I),ot===o.INT&&(dt=o.RGBA32I)),b===o.RGB&&(ot===o.UNSIGNED_INT_5_9_9_9_REV&&(dt=o.RGB9_E5),ot===o.UNSIGNED_INT_10F_11F_11F_REV&&(dt=o.R11F_G11F_B10F)),b===o.RGBA){const Xt=St?Uu:Ne.getTransfer(mt);ot===o.FLOAT&&(dt=o.RGBA32F),ot===o.HALF_FLOAT&&(dt=o.RGBA16F),ot===o.UNSIGNED_BYTE&&(dt=Xt===Xe?o.SRGB8_ALPHA8:o.RGBA8),ot===o.UNSIGNED_SHORT_4_4_4_4&&(dt=o.RGBA4),ot===o.UNSIGNED_SHORT_5_5_5_1&&(dt=o.RGB5_A1)}return(dt===o.R16F||dt===o.R32F||dt===o.RG16F||dt===o.RG32F||dt===o.RGBA16F||dt===o.RGBA32F)&&e.get("EXT_color_buffer_float"),dt}function D(U,b){let ot;return U?b===null||b===nr||b===Tl?ot=o.DEPTH24_STENCIL8:b===wa?ot=o.DEPTH32F_STENCIL8:b===El&&(ot=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===nr||b===Tl?ot=o.DEPTH_COMPONENT24:b===wa?ot=o.DEPTH_COMPONENT32F:b===El&&(ot=o.DEPTH_COMPONENT16),ot}function H(U,b){return M(U)===!0||U.isFramebufferTexture&&U.minFilter!==Bi&&U.minFilter!==$i?Math.log2(Math.max(b.width,b.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?b.mipmaps.length:1}function I(U){const b=U.target;b.removeEventListener("dispose",I),X(b),b.isVideoTexture&&_.delete(b)}function P(U){const b=U.target;b.removeEventListener("dispose",P),C(b)}function X(U){const b=s.get(U);if(b.__webglInit===void 0)return;const ot=U.source,mt=y.get(ot);if(mt){const St=mt[b.__cacheKey];St.usedTimes--,St.usedTimes===0&&w(U),Object.keys(mt).length===0&&y.delete(ot)}s.remove(U)}function w(U){const b=s.get(U);o.deleteTexture(b.__webglTexture);const ot=U.source,mt=y.get(ot);delete mt[b.__cacheKey],h.memory.textures--}function C(U){const b=s.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),s.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let mt=0;mt<6;mt++){if(Array.isArray(b.__webglFramebuffer[mt]))for(let St=0;St<b.__webglFramebuffer[mt].length;St++)o.deleteFramebuffer(b.__webglFramebuffer[mt][St]);else o.deleteFramebuffer(b.__webglFramebuffer[mt]);b.__webglDepthbuffer&&o.deleteRenderbuffer(b.__webglDepthbuffer[mt])}else{if(Array.isArray(b.__webglFramebuffer))for(let mt=0;mt<b.__webglFramebuffer.length;mt++)o.deleteFramebuffer(b.__webglFramebuffer[mt]);else o.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&o.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&o.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let mt=0;mt<b.__webglColorRenderbuffer.length;mt++)b.__webglColorRenderbuffer[mt]&&o.deleteRenderbuffer(b.__webglColorRenderbuffer[mt]);b.__webglDepthRenderbuffer&&o.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const ot=U.textures;for(let mt=0,St=ot.length;mt<St;mt++){const dt=s.get(ot[mt]);dt.__webglTexture&&(o.deleteTexture(dt.__webglTexture),h.memory.textures--),s.remove(ot[mt])}s.remove(U)}let N=0;function Y(){N=0}function it(){const U=N;return U>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+l.maxTextures),N+=1,U}function st(U){const b=[];return b.push(U.wrapS),b.push(U.wrapT),b.push(U.wrapR||0),b.push(U.magFilter),b.push(U.minFilter),b.push(U.anisotropy),b.push(U.internalFormat),b.push(U.format),b.push(U.type),b.push(U.generateMipmaps),b.push(U.premultiplyAlpha),b.push(U.flipY),b.push(U.unpackAlignment),b.push(U.colorSpace),b.join()}function rt(U,b){const ot=s.get(U);if(U.isVideoTexture&&le(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&ot.__version!==U.version){const mt=U.image;if(mt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(mt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{et(ot,U,b);return}}else U.isExternalTexture&&(ot.__webglTexture=U.sourceTexture?U.sourceTexture:null);i.bindTexture(o.TEXTURE_2D,ot.__webglTexture,o.TEXTURE0+b)}function G(U,b){const ot=s.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&ot.__version!==U.version){et(ot,U,b);return}i.bindTexture(o.TEXTURE_2D_ARRAY,ot.__webglTexture,o.TEXTURE0+b)}function $(U,b){const ot=s.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&ot.__version!==U.version){et(ot,U,b);return}i.bindTexture(o.TEXTURE_3D,ot.__webglTexture,o.TEXTURE0+b)}function W(U,b){const ot=s.get(U);if(U.version>0&&ot.__version!==U.version){lt(ot,U,b);return}i.bindTexture(o.TEXTURE_CUBE_MAP,ot.__webglTexture,o.TEXTURE0+b)}const vt={[dp]:o.REPEAT,[$s]:o.CLAMP_TO_EDGE,[pp]:o.MIRRORED_REPEAT},Mt={[Bi]:o.NEAREST,[JE]:o.NEAREST_MIPMAP_NEAREST,[eu]:o.NEAREST_MIPMAP_LINEAR,[$i]:o.LINEAR,[yd]:o.LINEAR_MIPMAP_NEAREST,[tr]:o.LINEAR_MIPMAP_LINEAR},Ht={[nT]:o.NEVER,[lT]:o.ALWAYS,[iT]:o.LESS,[ax]:o.LEQUAL,[aT]:o.EQUAL,[oT]:o.GEQUAL,[sT]:o.GREATER,[rT]:o.NOTEQUAL};function ae(U,b){if(b.type===wa&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===$i||b.magFilter===yd||b.magFilter===eu||b.magFilter===tr||b.minFilter===$i||b.minFilter===yd||b.minFilter===eu||b.minFilter===tr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(U,o.TEXTURE_WRAP_S,vt[b.wrapS]),o.texParameteri(U,o.TEXTURE_WRAP_T,vt[b.wrapT]),(U===o.TEXTURE_3D||U===o.TEXTURE_2D_ARRAY)&&o.texParameteri(U,o.TEXTURE_WRAP_R,vt[b.wrapR]),o.texParameteri(U,o.TEXTURE_MAG_FILTER,Mt[b.magFilter]),o.texParameteri(U,o.TEXTURE_MIN_FILTER,Mt[b.minFilter]),b.compareFunction&&(o.texParameteri(U,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(U,o.TEXTURE_COMPARE_FUNC,Ht[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Bi||b.minFilter!==eu&&b.minFilter!==tr||b.type===wa&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||s.get(b).__currentAnisotropy){const ot=e.get("EXT_texture_filter_anisotropic");o.texParameterf(U,ot.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,l.getMaxAnisotropy())),s.get(b).__currentAnisotropy=b.anisotropy}}}function fe(U,b){let ot=!1;U.__webglInit===void 0&&(U.__webglInit=!0,b.addEventListener("dispose",I));const mt=b.source;let St=y.get(mt);St===void 0&&(St={},y.set(mt,St));const dt=st(b);if(dt!==U.__cacheKey){St[dt]===void 0&&(St[dt]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,ot=!0),St[dt].usedTimes++;const Xt=St[U.__cacheKey];Xt!==void 0&&(St[U.__cacheKey].usedTimes--,Xt.usedTimes===0&&w(b)),U.__cacheKey=dt,U.__webglTexture=St[dt].texture}return ot}function F(U,b,ot){return Math.floor(Math.floor(U/ot)/b)}function ht(U,b,ot,mt){const dt=U.updateRanges;if(dt.length===0)i.texSubImage2D(o.TEXTURE_2D,0,0,0,b.width,b.height,ot,mt,b.data);else{dt.sort((Rt,Ot)=>Rt.start-Ot.start);let Xt=0;for(let Rt=1;Rt<dt.length;Rt++){const Ot=dt[Xt],ie=dt[Rt],Kt=Ot.start+Ot.count,Pt=F(ie.start,b.width,4),he=F(Ot.start,b.width,4);ie.start<=Kt+1&&Pt===he&&F(ie.start+ie.count-1,b.width,4)===Pt?Ot.count=Math.max(Ot.count,ie.start+ie.count-Ot.start):(++Xt,dt[Xt]=ie)}dt.length=Xt+1;const wt=o.getParameter(o.UNPACK_ROW_LENGTH),jt=o.getParameter(o.UNPACK_SKIP_PIXELS),Qt=o.getParameter(o.UNPACK_SKIP_ROWS);o.pixelStorei(o.UNPACK_ROW_LENGTH,b.width);for(let Rt=0,Ot=dt.length;Rt<Ot;Rt++){const ie=dt[Rt],Kt=Math.floor(ie.start/4),Pt=Math.ceil(ie.count/4),he=Kt%b.width,k=Math.floor(Kt/b.width),Ct=Pt,Nt=1;o.pixelStorei(o.UNPACK_SKIP_PIXELS,he),o.pixelStorei(o.UNPACK_SKIP_ROWS,k),i.texSubImage2D(o.TEXTURE_2D,0,he,k,Ct,Nt,ot,mt,b.data)}U.clearUpdateRanges(),o.pixelStorei(o.UNPACK_ROW_LENGTH,wt),o.pixelStorei(o.UNPACK_SKIP_PIXELS,jt),o.pixelStorei(o.UNPACK_SKIP_ROWS,Qt)}}function et(U,b,ot){let mt=o.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(mt=o.TEXTURE_2D_ARRAY),b.isData3DTexture&&(mt=o.TEXTURE_3D);const St=fe(U,b),dt=b.source;i.bindTexture(mt,U.__webglTexture,o.TEXTURE0+ot);const Xt=s.get(dt);if(dt.version!==Xt.__version||St===!0){i.activeTexture(o.TEXTURE0+ot);const wt=Ne.getPrimaries(Ne.workingColorSpace),jt=b.colorSpace===ps?null:Ne.getPrimaries(b.colorSpace),Qt=b.colorSpace===ps||wt===jt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,b.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,b.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt);let Rt=A(b.image,!1,l.maxTextureSize);Rt=Ye(b,Rt);const Ot=u.convert(b.format,b.colorSpace),ie=u.convert(b.type);let Kt=L(b.internalFormat,Ot,ie,b.colorSpace,b.isVideoTexture);ae(mt,b);let Pt;const he=b.mipmaps,k=b.isVideoTexture!==!0,Ct=Xt.__version===void 0||St===!0,Nt=dt.dataReady,Vt=H(b,Rt);if(b.isDepthTexture)Kt=D(b.format===Al,b.type),Ct&&(k?i.texStorage2D(o.TEXTURE_2D,1,Kt,Rt.width,Rt.height):i.texImage2D(o.TEXTURE_2D,0,Kt,Rt.width,Rt.height,0,Ot,ie,null));else if(b.isDataTexture)if(he.length>0){k&&Ct&&i.texStorage2D(o.TEXTURE_2D,Vt,Kt,he[0].width,he[0].height);for(let Et=0,yt=he.length;Et<yt;Et++)Pt=he[Et],k?Nt&&i.texSubImage2D(o.TEXTURE_2D,Et,0,0,Pt.width,Pt.height,Ot,ie,Pt.data):i.texImage2D(o.TEXTURE_2D,Et,Kt,Pt.width,Pt.height,0,Ot,ie,Pt.data);b.generateMipmaps=!1}else k?(Ct&&i.texStorage2D(o.TEXTURE_2D,Vt,Kt,Rt.width,Rt.height),Nt&&ht(b,Rt,Ot,ie)):i.texImage2D(o.TEXTURE_2D,0,Kt,Rt.width,Rt.height,0,Ot,ie,Rt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){k&&Ct&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Vt,Kt,he[0].width,he[0].height,Rt.depth);for(let Et=0,yt=he.length;Et<yt;Et++)if(Pt=he[Et],b.format!==Ii)if(Ot!==null)if(k){if(Nt)if(b.layerUpdates.size>0){const Wt=hy(Pt.width,Pt.height,b.format,b.type);for(const ue of b.layerUpdates){const Ge=Pt.data.subarray(ue*Wt/Pt.data.BYTES_PER_ELEMENT,(ue+1)*Wt/Pt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Et,0,0,ue,Pt.width,Pt.height,1,Ot,Ge)}b.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Et,0,0,0,Pt.width,Pt.height,Rt.depth,Ot,Pt.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,Et,Kt,Pt.width,Pt.height,Rt.depth,0,Pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?Nt&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,Et,0,0,0,Pt.width,Pt.height,Rt.depth,Ot,ie,Pt.data):i.texImage3D(o.TEXTURE_2D_ARRAY,Et,Kt,Pt.width,Pt.height,Rt.depth,0,Ot,ie,Pt.data)}else{k&&Ct&&i.texStorage2D(o.TEXTURE_2D,Vt,Kt,he[0].width,he[0].height);for(let Et=0,yt=he.length;Et<yt;Et++)Pt=he[Et],b.format!==Ii?Ot!==null?k?Nt&&i.compressedTexSubImage2D(o.TEXTURE_2D,Et,0,0,Pt.width,Pt.height,Ot,Pt.data):i.compressedTexImage2D(o.TEXTURE_2D,Et,Kt,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?Nt&&i.texSubImage2D(o.TEXTURE_2D,Et,0,0,Pt.width,Pt.height,Ot,ie,Pt.data):i.texImage2D(o.TEXTURE_2D,Et,Kt,Pt.width,Pt.height,0,Ot,ie,Pt.data)}else if(b.isDataArrayTexture)if(k){if(Ct&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Vt,Kt,Rt.width,Rt.height,Rt.depth),Nt)if(b.layerUpdates.size>0){const Et=hy(Rt.width,Rt.height,b.format,b.type);for(const yt of b.layerUpdates){const Wt=Rt.data.subarray(yt*Et/Rt.data.BYTES_PER_ELEMENT,(yt+1)*Et/Rt.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,yt,Rt.width,Rt.height,1,Ot,ie,Wt)}b.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,Rt.width,Rt.height,Rt.depth,Ot,ie,Rt.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,Kt,Rt.width,Rt.height,Rt.depth,0,Ot,ie,Rt.data);else if(b.isData3DTexture)k?(Ct&&i.texStorage3D(o.TEXTURE_3D,Vt,Kt,Rt.width,Rt.height,Rt.depth),Nt&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,Rt.width,Rt.height,Rt.depth,Ot,ie,Rt.data)):i.texImage3D(o.TEXTURE_3D,0,Kt,Rt.width,Rt.height,Rt.depth,0,Ot,ie,Rt.data);else if(b.isFramebufferTexture){if(Ct)if(k)i.texStorage2D(o.TEXTURE_2D,Vt,Kt,Rt.width,Rt.height);else{let Et=Rt.width,yt=Rt.height;for(let Wt=0;Wt<Vt;Wt++)i.texImage2D(o.TEXTURE_2D,Wt,Kt,Et,yt,0,Ot,ie,null),Et>>=1,yt>>=1}}else if(he.length>0){if(k&&Ct){const Et=je(he[0]);i.texStorage2D(o.TEXTURE_2D,Vt,Kt,Et.width,Et.height)}for(let Et=0,yt=he.length;Et<yt;Et++)Pt=he[Et],k?Nt&&i.texSubImage2D(o.TEXTURE_2D,Et,0,0,Ot,ie,Pt):i.texImage2D(o.TEXTURE_2D,Et,Kt,Ot,ie,Pt);b.generateMipmaps=!1}else if(k){if(Ct){const Et=je(Rt);i.texStorage2D(o.TEXTURE_2D,Vt,Kt,Et.width,Et.height)}Nt&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Ot,ie,Rt)}else i.texImage2D(o.TEXTURE_2D,0,Kt,Ot,ie,Rt);M(b)&&x(mt),Xt.__version=dt.version,b.onUpdate&&b.onUpdate(b)}U.__version=b.version}function lt(U,b,ot){if(b.image.length!==6)return;const mt=fe(U,b),St=b.source;i.bindTexture(o.TEXTURE_CUBE_MAP,U.__webglTexture,o.TEXTURE0+ot);const dt=s.get(St);if(St.version!==dt.__version||mt===!0){i.activeTexture(o.TEXTURE0+ot);const Xt=Ne.getPrimaries(Ne.workingColorSpace),wt=b.colorSpace===ps?null:Ne.getPrimaries(b.colorSpace),jt=b.colorSpace===ps||Xt===wt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,b.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,b.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt);const Qt=b.isCompressedTexture||b.image[0].isCompressedTexture,Rt=b.image[0]&&b.image[0].isDataTexture,Ot=[];for(let yt=0;yt<6;yt++)!Qt&&!Rt?Ot[yt]=A(b.image[yt],!0,l.maxCubemapSize):Ot[yt]=Rt?b.image[yt].image:b.image[yt],Ot[yt]=Ye(b,Ot[yt]);const ie=Ot[0],Kt=u.convert(b.format,b.colorSpace),Pt=u.convert(b.type),he=L(b.internalFormat,Kt,Pt,b.colorSpace),k=b.isVideoTexture!==!0,Ct=dt.__version===void 0||mt===!0,Nt=St.dataReady;let Vt=H(b,ie);ae(o.TEXTURE_CUBE_MAP,b);let Et;if(Qt){k&&Ct&&i.texStorage2D(o.TEXTURE_CUBE_MAP,Vt,he,ie.width,ie.height);for(let yt=0;yt<6;yt++){Et=Ot[yt].mipmaps;for(let Wt=0;Wt<Et.length;Wt++){const ue=Et[Wt];b.format!==Ii?Kt!==null?k?Nt&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Wt,0,0,ue.width,ue.height,Kt,ue.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Wt,he,ue.width,ue.height,0,ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?Nt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Wt,0,0,ue.width,ue.height,Kt,Pt,ue.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Wt,he,ue.width,ue.height,0,Kt,Pt,ue.data)}}}else{if(Et=b.mipmaps,k&&Ct){Et.length>0&&Vt++;const yt=je(Ot[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,Vt,he,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(Rt){k?Nt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,Ot[yt].width,Ot[yt].height,Kt,Pt,Ot[yt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,he,Ot[yt].width,Ot[yt].height,0,Kt,Pt,Ot[yt].data);for(let Wt=0;Wt<Et.length;Wt++){const Ge=Et[Wt].image[yt].image;k?Nt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Wt+1,0,0,Ge.width,Ge.height,Kt,Pt,Ge.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Wt+1,he,Ge.width,Ge.height,0,Kt,Pt,Ge.data)}}else{k?Nt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,Kt,Pt,Ot[yt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,he,Kt,Pt,Ot[yt]);for(let Wt=0;Wt<Et.length;Wt++){const ue=Et[Wt];k?Nt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Wt+1,0,0,Kt,Pt,ue.image[yt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Wt+1,he,Kt,Pt,ue.image[yt])}}}M(b)&&x(o.TEXTURE_CUBE_MAP),dt.__version=St.version,b.onUpdate&&b.onUpdate(b)}U.__version=b.version}function Z(U,b,ot,mt,St,dt){const Xt=u.convert(ot.format,ot.colorSpace),wt=u.convert(ot.type),jt=L(ot.internalFormat,Xt,wt,ot.colorSpace),Qt=s.get(b),Rt=s.get(ot);if(Rt.__renderTarget=b,!Qt.__hasExternalTextures){const Ot=Math.max(1,b.width>>dt),ie=Math.max(1,b.height>>dt);St===o.TEXTURE_3D||St===o.TEXTURE_2D_ARRAY?i.texImage3D(St,dt,jt,Ot,ie,b.depth,0,Xt,wt,null):i.texImage2D(St,dt,jt,Ot,ie,0,Xt,wt,null)}i.bindFramebuffer(o.FRAMEBUFFER,U),Ft(b)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,mt,St,Rt.__webglTexture,0,se(b)):(St===o.TEXTURE_2D||St>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&St<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,mt,St,Rt.__webglTexture,dt),i.bindFramebuffer(o.FRAMEBUFFER,null)}function xt(U,b,ot){if(o.bindRenderbuffer(o.RENDERBUFFER,U),b.depthBuffer){const mt=b.depthTexture,St=mt&&mt.isDepthTexture?mt.type:null,dt=D(b.stencilBuffer,St),Xt=b.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,wt=se(b);Ft(b)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,wt,dt,b.width,b.height):ot?o.renderbufferStorageMultisample(o.RENDERBUFFER,wt,dt,b.width,b.height):o.renderbufferStorage(o.RENDERBUFFER,dt,b.width,b.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Xt,o.RENDERBUFFER,U)}else{const mt=b.textures;for(let St=0;St<mt.length;St++){const dt=mt[St],Xt=u.convert(dt.format,dt.colorSpace),wt=u.convert(dt.type),jt=L(dt.internalFormat,Xt,wt,dt.colorSpace),Qt=se(b);ot&&Ft(b)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,Qt,jt,b.width,b.height):Ft(b)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Qt,jt,b.width,b.height):o.renderbufferStorage(o.RENDERBUFFER,jt,b.width,b.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function At(U,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,U),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const mt=s.get(b.depthTexture);mt.__renderTarget=b,(!mt.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),rt(b.depthTexture,0);const St=mt.__webglTexture,dt=se(b);if(b.depthTexture.format===bl)Ft(b)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,St,0,dt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,St,0);else if(b.depthTexture.format===Al)Ft(b)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,St,0,dt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,St,0);else throw new Error("Unknown depthTexture format")}function Tt(U){const b=s.get(U),ot=U.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==U.depthTexture){const mt=U.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),mt){const St=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,mt.removeEventListener("dispose",St)};mt.addEventListener("dispose",St),b.__depthDisposeCallback=St}b.__boundDepthTexture=mt}if(U.depthTexture&&!b.__autoAllocateDepthBuffer){if(ot)throw new Error("target.depthTexture not supported in Cube render targets");const mt=U.texture.mipmaps;mt&&mt.length>0?At(b.__webglFramebuffer[0],U):At(b.__webglFramebuffer,U)}else if(ot){b.__webglDepthbuffer=[];for(let mt=0;mt<6;mt++)if(i.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer[mt]),b.__webglDepthbuffer[mt]===void 0)b.__webglDepthbuffer[mt]=o.createRenderbuffer(),xt(b.__webglDepthbuffer[mt],U,!1);else{const St=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,dt=b.__webglDepthbuffer[mt];o.bindRenderbuffer(o.RENDERBUFFER,dt),o.framebufferRenderbuffer(o.FRAMEBUFFER,St,o.RENDERBUFFER,dt)}}else{const mt=U.texture.mipmaps;if(mt&&mt.length>0?i.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=o.createRenderbuffer(),xt(b.__webglDepthbuffer,U,!1);else{const St=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,dt=b.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,dt),o.framebufferRenderbuffer(o.FRAMEBUFFER,St,o.RENDERBUFFER,dt)}}i.bindFramebuffer(o.FRAMEBUFFER,null)}function qt(U,b,ot){const mt=s.get(U);b!==void 0&&Z(mt.__webglFramebuffer,U,U.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),ot!==void 0&&Tt(U)}function B(U){const b=U.texture,ot=s.get(U),mt=s.get(b);U.addEventListener("dispose",P);const St=U.textures,dt=U.isWebGLCubeRenderTarget===!0,Xt=St.length>1;if(Xt||(mt.__webglTexture===void 0&&(mt.__webglTexture=o.createTexture()),mt.__version=b.version,h.memory.textures++),dt){ot.__webglFramebuffer=[];for(let wt=0;wt<6;wt++)if(b.mipmaps&&b.mipmaps.length>0){ot.__webglFramebuffer[wt]=[];for(let jt=0;jt<b.mipmaps.length;jt++)ot.__webglFramebuffer[wt][jt]=o.createFramebuffer()}else ot.__webglFramebuffer[wt]=o.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){ot.__webglFramebuffer=[];for(let wt=0;wt<b.mipmaps.length;wt++)ot.__webglFramebuffer[wt]=o.createFramebuffer()}else ot.__webglFramebuffer=o.createFramebuffer();if(Xt)for(let wt=0,jt=St.length;wt<jt;wt++){const Qt=s.get(St[wt]);Qt.__webglTexture===void 0&&(Qt.__webglTexture=o.createTexture(),h.memory.textures++)}if(U.samples>0&&Ft(U)===!1){ot.__webglMultisampledFramebuffer=o.createFramebuffer(),ot.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,ot.__webglMultisampledFramebuffer);for(let wt=0;wt<St.length;wt++){const jt=St[wt];ot.__webglColorRenderbuffer[wt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,ot.__webglColorRenderbuffer[wt]);const Qt=u.convert(jt.format,jt.colorSpace),Rt=u.convert(jt.type),Ot=L(jt.internalFormat,Qt,Rt,jt.colorSpace,U.isXRRenderTarget===!0),ie=se(U);o.renderbufferStorageMultisample(o.RENDERBUFFER,ie,Ot,U.width,U.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+wt,o.RENDERBUFFER,ot.__webglColorRenderbuffer[wt])}o.bindRenderbuffer(o.RENDERBUFFER,null),U.depthBuffer&&(ot.__webglDepthRenderbuffer=o.createRenderbuffer(),xt(ot.__webglDepthRenderbuffer,U,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(dt){i.bindTexture(o.TEXTURE_CUBE_MAP,mt.__webglTexture),ae(o.TEXTURE_CUBE_MAP,b);for(let wt=0;wt<6;wt++)if(b.mipmaps&&b.mipmaps.length>0)for(let jt=0;jt<b.mipmaps.length;jt++)Z(ot.__webglFramebuffer[wt][jt],U,b,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+wt,jt);else Z(ot.__webglFramebuffer[wt],U,b,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0);M(b)&&x(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Xt){for(let wt=0,jt=St.length;wt<jt;wt++){const Qt=St[wt],Rt=s.get(Qt);let Ot=o.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Ot=U.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Ot,Rt.__webglTexture),ae(Ot,Qt),Z(ot.__webglFramebuffer,U,Qt,o.COLOR_ATTACHMENT0+wt,Ot,0),M(Qt)&&x(Ot)}i.unbindTexture()}else{let wt=o.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(wt=U.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(wt,mt.__webglTexture),ae(wt,b),b.mipmaps&&b.mipmaps.length>0)for(let jt=0;jt<b.mipmaps.length;jt++)Z(ot.__webglFramebuffer[jt],U,b,o.COLOR_ATTACHMENT0,wt,jt);else Z(ot.__webglFramebuffer,U,b,o.COLOR_ATTACHMENT0,wt,0);M(b)&&x(wt),i.unbindTexture()}U.depthBuffer&&Tt(U)}function He(U){const b=U.textures;for(let ot=0,mt=b.length;ot<mt;ot++){const St=b[ot];if(M(St)){const dt=z(U),Xt=s.get(St).__webglTexture;i.bindTexture(dt,Xt),x(dt),i.unbindTexture()}}}const oe=[],Jt=[];function Lt(U){if(U.samples>0){if(Ft(U)===!1){const b=U.textures,ot=U.width,mt=U.height;let St=o.COLOR_BUFFER_BIT;const dt=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Xt=s.get(U),wt=b.length>1;if(wt)for(let Qt=0;Qt<b.length;Qt++)i.bindFramebuffer(o.FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Qt,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Xt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Qt,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Xt.__webglMultisampledFramebuffer);const jt=U.texture.mipmaps;jt&&jt.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer);for(let Qt=0;Qt<b.length;Qt++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(St|=o.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(St|=o.STENCIL_BUFFER_BIT)),wt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Xt.__webglColorRenderbuffer[Qt]);const Rt=s.get(b[Qt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,Rt,0)}o.blitFramebuffer(0,0,ot,mt,0,0,ot,mt,St,o.NEAREST),g===!0&&(oe.length=0,Jt.length=0,oe.push(o.COLOR_ATTACHMENT0+Qt),U.depthBuffer&&U.resolveDepthBuffer===!1&&(oe.push(dt),Jt.push(dt),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,Jt)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,oe))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),wt)for(let Qt=0;Qt<b.length;Qt++){i.bindFramebuffer(o.FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Qt,o.RENDERBUFFER,Xt.__webglColorRenderbuffer[Qt]);const Rt=s.get(b[Qt]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Xt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Qt,o.TEXTURE_2D,Rt,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Xt.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&g){const b=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[b])}}}function se(U){return Math.min(l.maxSamples,U.samples)}function Ft(U){const b=s.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function le(U){const b=h.render.frame;_.get(U)!==b&&(_.set(U,b),U.update())}function Ye(U,b){const ot=U.colorSpace,mt=U.format,St=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||ot!==mo&&ot!==ps&&(Ne.getTransfer(ot)===Xe?(mt!==Ii||St!==na)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ot)),b}function je(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(m.width=U.naturalWidth||U.width,m.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(m.width=U.displayWidth,m.height=U.displayHeight):(m.width=U.width,m.height=U.height),m}this.allocateTextureUnit=it,this.resetTextureUnits=Y,this.setTexture2D=rt,this.setTexture2DArray=G,this.setTexture3D=$,this.setTextureCube=W,this.rebindTextures=qt,this.setupRenderTarget=B,this.updateRenderTargetMipmap=He,this.updateMultisampleRenderTarget=Lt,this.setupDepthRenderbuffer=Tt,this.setupFrameBufferTexture=Z,this.useMultisampledRTT=Ft}function HC(o,e){function i(s,l=ps){let u;const h=Ne.getTransfer(l);if(s===na)return o.UNSIGNED_BYTE;if(s===em)return o.UNSIGNED_SHORT_4_4_4_4;if(s===nm)return o.UNSIGNED_SHORT_5_5_5_1;if(s===Qy)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===Jy)return o.UNSIGNED_INT_10F_11F_11F_REV;if(s===Zy)return o.BYTE;if(s===Ky)return o.SHORT;if(s===El)return o.UNSIGNED_SHORT;if(s===tm)return o.INT;if(s===nr)return o.UNSIGNED_INT;if(s===wa)return o.FLOAT;if(s===Cl)return o.HALF_FLOAT;if(s===$y)return o.ALPHA;if(s===tx)return o.RGB;if(s===Ii)return o.RGBA;if(s===bl)return o.DEPTH_COMPONENT;if(s===Al)return o.DEPTH_STENCIL;if(s===ex)return o.RED;if(s===im)return o.RED_INTEGER;if(s===nx)return o.RG;if(s===am)return o.RG_INTEGER;if(s===sm)return o.RGBA_INTEGER;if(s===Tu||s===bu||s===Au||s===Ru)if(h===Xe)if(u=e.get("WEBGL_compressed_texture_s3tc_srgb"),u!==null){if(s===Tu)return u.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===bu)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Au)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Ru)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(u=e.get("WEBGL_compressed_texture_s3tc"),u!==null){if(s===Tu)return u.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===bu)return u.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Au)return u.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Ru)return u.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===mp||s===gp||s===_p||s===vp)if(u=e.get("WEBGL_compressed_texture_pvrtc"),u!==null){if(s===mp)return u.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===gp)return u.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===_p)return u.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===vp)return u.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===yp||s===xp||s===Sp)if(u=e.get("WEBGL_compressed_texture_etc"),u!==null){if(s===yp||s===xp)return h===Xe?u.COMPRESSED_SRGB8_ETC2:u.COMPRESSED_RGB8_ETC2;if(s===Sp)return h===Xe?u.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:u.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===Mp||s===Ep||s===Tp||s===bp||s===Ap||s===Rp||s===Cp||s===wp||s===Dp||s===Np||s===Up||s===Lp||s===Op||s===Pp)if(u=e.get("WEBGL_compressed_texture_astc"),u!==null){if(s===Mp)return h===Xe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:u.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Ep)return h===Xe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:u.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Tp)return h===Xe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:u.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===bp)return h===Xe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:u.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Ap)return h===Xe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:u.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Rp)return h===Xe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:u.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Cp)return h===Xe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:u.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===wp)return h===Xe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:u.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Dp)return h===Xe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:u.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Np)return h===Xe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:u.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Up)return h===Xe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:u.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Lp)return h===Xe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:u.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Op)return h===Xe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:u.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Pp)return h===Xe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:u.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===zp||s===Ip||s===Bp)if(u=e.get("EXT_texture_compression_bptc"),u!==null){if(s===zp)return h===Xe?u.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:u.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Ip)return u.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Bp)return u.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Fp||s===Hp||s===Gp||s===Vp)if(u=e.get("EXT_texture_compression_rgtc"),u!==null){if(s===Fp)return u.COMPRESSED_RED_RGTC1_EXT;if(s===Hp)return u.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Gp)return u.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Vp)return u.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Tl?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}const GC=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,VC=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class XC{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i){if(this.texture===null){const s=new mx(e.texture);(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,s=new vs({vertexShader:GC,fragmentShader:VC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new on(new _o(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class kC extends sr{constructor(e,i){super();const s=this;let l=null,u=1,h=null,d="local-floor",g=1,m=null,_=null,p=null,y=null,S=null,E=null;const A=typeof XRWebGLBinding<"u",M=new XC,x={},z=i.getContextAttributes();let L=null,D=null;const H=[],I=[],P=new Zt;let X=null;const w=new Ai;w.viewport=new ln;const C=new Ai;C.viewport=new ln;const N=[w,C],Y=new cb;let it=null,st=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let lt=H[et];return lt===void 0&&(lt=new Gd,H[et]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(et){let lt=H[et];return lt===void 0&&(lt=new Gd,H[et]=lt),lt.getGripSpace()},this.getHand=function(et){let lt=H[et];return lt===void 0&&(lt=new Gd,H[et]=lt),lt.getHandSpace()};function rt(et){const lt=I.indexOf(et.inputSource);if(lt===-1)return;const Z=H[lt];Z!==void 0&&(Z.update(et.inputSource,et.frame,m||h),Z.dispatchEvent({type:et.type,data:et.inputSource}))}function G(){l.removeEventListener("select",rt),l.removeEventListener("selectstart",rt),l.removeEventListener("selectend",rt),l.removeEventListener("squeeze",rt),l.removeEventListener("squeezestart",rt),l.removeEventListener("squeezeend",rt),l.removeEventListener("end",G),l.removeEventListener("inputsourceschange",$);for(let et=0;et<H.length;et++){const lt=I[et];lt!==null&&(I[et]=null,H[et].disconnect(lt))}it=null,st=null,M.reset();for(const et in x)delete x[et];e.setRenderTarget(L),S=null,y=null,p=null,l=null,D=null,ht.stop(),s.isPresenting=!1,e.setPixelRatio(X),e.setSize(P.width,P.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){u=et,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){d=et,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||h},this.setReferenceSpace=function(et){m=et},this.getBaseLayer=function(){return y!==null?y:S},this.getBinding=function(){return p===null&&A&&(p=new XRWebGLBinding(l,i)),p},this.getFrame=function(){return E},this.getSession=function(){return l},this.setSession=async function(et){if(l=et,l!==null){if(L=e.getRenderTarget(),l.addEventListener("select",rt),l.addEventListener("selectstart",rt),l.addEventListener("selectend",rt),l.addEventListener("squeeze",rt),l.addEventListener("squeezestart",rt),l.addEventListener("squeezeend",rt),l.addEventListener("end",G),l.addEventListener("inputsourceschange",$),z.xrCompatible!==!0&&await i.makeXRCompatible(),X=e.getPixelRatio(),e.getSize(P),A&&"createProjectionLayer"in XRWebGLBinding.prototype){let Z=null,xt=null,At=null;z.depth&&(At=z.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,Z=z.stencil?Al:bl,xt=z.stencil?Tl:nr);const Tt={colorFormat:i.RGBA8,depthFormat:At,scaleFactor:u};p=this.getBinding(),y=p.createProjectionLayer(Tt),l.updateRenderState({layers:[y]}),e.setPixelRatio(1),e.setSize(y.textureWidth,y.textureHeight,!1),D=new ar(y.textureWidth,y.textureHeight,{format:Ii,type:na,depthTexture:new px(y.textureWidth,y.textureHeight,xt,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:z.stencil,colorSpace:e.outputColorSpace,samples:z.antialias?4:0,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1})}else{const Z={antialias:z.antialias,alpha:!0,depth:z.depth,stencil:z.stencil,framebufferScaleFactor:u};S=new XRWebGLLayer(l,i,Z),l.updateRenderState({baseLayer:S}),e.setPixelRatio(1),e.setSize(S.framebufferWidth,S.framebufferHeight,!1),D=new ar(S.framebufferWidth,S.framebufferHeight,{format:Ii,type:na,colorSpace:e.outputColorSpace,stencilBuffer:z.stencil,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1})}D.isXRRenderTarget=!0,this.setFoveation(g),m=null,h=await l.requestReferenceSpace(d),ht.setContext(l),ht.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function $(et){for(let lt=0;lt<et.removed.length;lt++){const Z=et.removed[lt],xt=I.indexOf(Z);xt>=0&&(I[xt]=null,H[xt].disconnect(Z))}for(let lt=0;lt<et.added.length;lt++){const Z=et.added[lt];let xt=I.indexOf(Z);if(xt===-1){for(let Tt=0;Tt<H.length;Tt++)if(Tt>=I.length){I.push(Z),xt=Tt;break}else if(I[Tt]===null){I[Tt]=Z,xt=Tt;break}if(xt===-1)break}const At=H[xt];At&&At.connect(Z)}}const W=new q,vt=new q;function Mt(et,lt,Z){W.setFromMatrixPosition(lt.matrixWorld),vt.setFromMatrixPosition(Z.matrixWorld);const xt=W.distanceTo(vt),At=lt.projectionMatrix.elements,Tt=Z.projectionMatrix.elements,qt=At[14]/(At[10]-1),B=At[14]/(At[10]+1),He=(At[9]+1)/At[5],oe=(At[9]-1)/At[5],Jt=(At[8]-1)/At[0],Lt=(Tt[8]+1)/Tt[0],se=qt*Jt,Ft=qt*Lt,le=xt/(-Jt+Lt),Ye=le*-Jt;if(lt.matrixWorld.decompose(et.position,et.quaternion,et.scale),et.translateX(Ye),et.translateZ(le),et.matrixWorld.compose(et.position,et.quaternion,et.scale),et.matrixWorldInverse.copy(et.matrixWorld).invert(),At[10]===-1)et.projectionMatrix.copy(lt.projectionMatrix),et.projectionMatrixInverse.copy(lt.projectionMatrixInverse);else{const je=qt+le,U=B+le,b=se-Ye,ot=Ft+(xt-Ye),mt=He*B/U*je,St=oe*B/U*je;et.projectionMatrix.makePerspective(b,ot,mt,St,je,U),et.projectionMatrixInverse.copy(et.projectionMatrix).invert()}}function Ht(et,lt){lt===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(lt.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(l===null)return;let lt=et.near,Z=et.far;M.texture!==null&&(M.depthNear>0&&(lt=M.depthNear),M.depthFar>0&&(Z=M.depthFar)),Y.near=C.near=w.near=lt,Y.far=C.far=w.far=Z,(it!==Y.near||st!==Y.far)&&(l.updateRenderState({depthNear:Y.near,depthFar:Y.far}),it=Y.near,st=Y.far),Y.layers.mask=et.layers.mask|6,w.layers.mask=Y.layers.mask&3,C.layers.mask=Y.layers.mask&5;const xt=et.parent,At=Y.cameras;Ht(Y,xt);for(let Tt=0;Tt<At.length;Tt++)Ht(At[Tt],xt);At.length===2?Mt(Y,w,C):Y.projectionMatrix.copy(w.projectionMatrix),ae(et,Y,xt)};function ae(et,lt,Z){Z===null?et.matrix.copy(lt.matrixWorld):(et.matrix.copy(Z.matrixWorld),et.matrix.invert(),et.matrix.multiply(lt.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(lt.projectionMatrix),et.projectionMatrixInverse.copy(lt.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=Xp*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return Y},this.getFoveation=function(){if(!(y===null&&S===null))return g},this.setFoveation=function(et){g=et,y!==null&&(y.fixedFoveation=et),S!==null&&S.fixedFoveation!==void 0&&(S.fixedFoveation=et)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(Y)},this.getCameraTexture=function(et){return x[et]};let fe=null;function F(et,lt){if(_=lt.getViewerPose(m||h),E=lt,_!==null){const Z=_.views;S!==null&&(e.setRenderTargetFramebuffer(D,S.framebuffer),e.setRenderTarget(D));let xt=!1;Z.length!==Y.cameras.length&&(Y.cameras.length=0,xt=!0);for(let B=0;B<Z.length;B++){const He=Z[B];let oe=null;if(S!==null)oe=S.getViewport(He);else{const Lt=p.getViewSubImage(y,He);oe=Lt.viewport,B===0&&(e.setRenderTargetTextures(D,Lt.colorTexture,Lt.depthStencilTexture),e.setRenderTarget(D))}let Jt=N[B];Jt===void 0&&(Jt=new Ai,Jt.layers.enable(B),Jt.viewport=new ln,N[B]=Jt),Jt.matrix.fromArray(He.transform.matrix),Jt.matrix.decompose(Jt.position,Jt.quaternion,Jt.scale),Jt.projectionMatrix.fromArray(He.projectionMatrix),Jt.projectionMatrixInverse.copy(Jt.projectionMatrix).invert(),Jt.viewport.set(oe.x,oe.y,oe.width,oe.height),B===0&&(Y.matrix.copy(Jt.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale)),xt===!0&&Y.cameras.push(Jt)}const At=l.enabledFeatures;if(At&&At.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&A){p=s.getBinding();const B=p.getDepthInformation(Z[0]);B&&B.isValid&&B.texture&&M.init(B,l.renderState)}if(At&&At.includes("camera-access")&&A){e.state.unbindTexture(),p=s.getBinding();for(let B=0;B<Z.length;B++){const He=Z[B].camera;if(He){let oe=x[He];oe||(oe=new mx,x[He]=oe);const Jt=p.getCameraImage(He);oe.sourceTexture=Jt}}}}for(let Z=0;Z<H.length;Z++){const xt=I[Z],At=H[Z];xt!==null&&At!==void 0&&At.update(xt,lt,m||h)}fe&&fe(et,lt),lt.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:lt}),E=null}const ht=new Sx;ht.setAnimationLoop(F),this.setAnimationLoop=function(et){fe=et},this.dispose=function(){}}}const js=new ia,YC=new nn;function qC(o,e){function i(M,x){M.matrixAutoUpdate===!0&&M.updateMatrix(),x.value.copy(M.matrix)}function s(M,x){x.color.getRGB(M.fogColor.value,fx(o)),x.isFog?(M.fogNear.value=x.near,M.fogFar.value=x.far):x.isFogExp2&&(M.fogDensity.value=x.density)}function l(M,x,z,L,D){x.isMeshBasicMaterial||x.isMeshLambertMaterial?u(M,x):x.isMeshToonMaterial?(u(M,x),p(M,x)):x.isMeshPhongMaterial?(u(M,x),_(M,x)):x.isMeshStandardMaterial?(u(M,x),y(M,x),x.isMeshPhysicalMaterial&&S(M,x,D)):x.isMeshMatcapMaterial?(u(M,x),E(M,x)):x.isMeshDepthMaterial?u(M,x):x.isMeshDistanceMaterial?(u(M,x),A(M,x)):x.isMeshNormalMaterial?u(M,x):x.isLineBasicMaterial?(h(M,x),x.isLineDashedMaterial&&d(M,x)):x.isPointsMaterial?g(M,x,z,L):x.isSpriteMaterial?m(M,x):x.isShadowMaterial?(M.color.value.copy(x.color),M.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function u(M,x){M.opacity.value=x.opacity,x.color&&M.diffuse.value.copy(x.color),x.emissive&&M.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(M.map.value=x.map,i(x.map,M.mapTransform)),x.alphaMap&&(M.alphaMap.value=x.alphaMap,i(x.alphaMap,M.alphaMapTransform)),x.bumpMap&&(M.bumpMap.value=x.bumpMap,i(x.bumpMap,M.bumpMapTransform),M.bumpScale.value=x.bumpScale,x.side===ti&&(M.bumpScale.value*=-1)),x.normalMap&&(M.normalMap.value=x.normalMap,i(x.normalMap,M.normalMapTransform),M.normalScale.value.copy(x.normalScale),x.side===ti&&M.normalScale.value.negate()),x.displacementMap&&(M.displacementMap.value=x.displacementMap,i(x.displacementMap,M.displacementMapTransform),M.displacementScale.value=x.displacementScale,M.displacementBias.value=x.displacementBias),x.emissiveMap&&(M.emissiveMap.value=x.emissiveMap,i(x.emissiveMap,M.emissiveMapTransform)),x.specularMap&&(M.specularMap.value=x.specularMap,i(x.specularMap,M.specularMapTransform)),x.alphaTest>0&&(M.alphaTest.value=x.alphaTest);const z=e.get(x),L=z.envMap,D=z.envMapRotation;L&&(M.envMap.value=L,js.copy(D),js.x*=-1,js.y*=-1,js.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(js.y*=-1,js.z*=-1),M.envMapRotation.value.setFromMatrix4(YC.makeRotationFromEuler(js)),M.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,M.reflectivity.value=x.reflectivity,M.ior.value=x.ior,M.refractionRatio.value=x.refractionRatio),x.lightMap&&(M.lightMap.value=x.lightMap,M.lightMapIntensity.value=x.lightMapIntensity,i(x.lightMap,M.lightMapTransform)),x.aoMap&&(M.aoMap.value=x.aoMap,M.aoMapIntensity.value=x.aoMapIntensity,i(x.aoMap,M.aoMapTransform))}function h(M,x){M.diffuse.value.copy(x.color),M.opacity.value=x.opacity,x.map&&(M.map.value=x.map,i(x.map,M.mapTransform))}function d(M,x){M.dashSize.value=x.dashSize,M.totalSize.value=x.dashSize+x.gapSize,M.scale.value=x.scale}function g(M,x,z,L){M.diffuse.value.copy(x.color),M.opacity.value=x.opacity,M.size.value=x.size*z,M.scale.value=L*.5,x.map&&(M.map.value=x.map,i(x.map,M.uvTransform)),x.alphaMap&&(M.alphaMap.value=x.alphaMap,i(x.alphaMap,M.alphaMapTransform)),x.alphaTest>0&&(M.alphaTest.value=x.alphaTest)}function m(M,x){M.diffuse.value.copy(x.color),M.opacity.value=x.opacity,M.rotation.value=x.rotation,x.map&&(M.map.value=x.map,i(x.map,M.mapTransform)),x.alphaMap&&(M.alphaMap.value=x.alphaMap,i(x.alphaMap,M.alphaMapTransform)),x.alphaTest>0&&(M.alphaTest.value=x.alphaTest)}function _(M,x){M.specular.value.copy(x.specular),M.shininess.value=Math.max(x.shininess,1e-4)}function p(M,x){x.gradientMap&&(M.gradientMap.value=x.gradientMap)}function y(M,x){M.metalness.value=x.metalness,x.metalnessMap&&(M.metalnessMap.value=x.metalnessMap,i(x.metalnessMap,M.metalnessMapTransform)),M.roughness.value=x.roughness,x.roughnessMap&&(M.roughnessMap.value=x.roughnessMap,i(x.roughnessMap,M.roughnessMapTransform)),x.envMap&&(M.envMapIntensity.value=x.envMapIntensity)}function S(M,x,z){M.ior.value=x.ior,x.sheen>0&&(M.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),M.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(M.sheenColorMap.value=x.sheenColorMap,i(x.sheenColorMap,M.sheenColorMapTransform)),x.sheenRoughnessMap&&(M.sheenRoughnessMap.value=x.sheenRoughnessMap,i(x.sheenRoughnessMap,M.sheenRoughnessMapTransform))),x.clearcoat>0&&(M.clearcoat.value=x.clearcoat,M.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(M.clearcoatMap.value=x.clearcoatMap,i(x.clearcoatMap,M.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,i(x.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(M.clearcoatNormalMap.value=x.clearcoatNormalMap,i(x.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===ti&&M.clearcoatNormalScale.value.negate())),x.dispersion>0&&(M.dispersion.value=x.dispersion),x.iridescence>0&&(M.iridescence.value=x.iridescence,M.iridescenceIOR.value=x.iridescenceIOR,M.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(M.iridescenceMap.value=x.iridescenceMap,i(x.iridescenceMap,M.iridescenceMapTransform)),x.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=x.iridescenceThicknessMap,i(x.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),x.transmission>0&&(M.transmission.value=x.transmission,M.transmissionSamplerMap.value=z.texture,M.transmissionSamplerSize.value.set(z.width,z.height),x.transmissionMap&&(M.transmissionMap.value=x.transmissionMap,i(x.transmissionMap,M.transmissionMapTransform)),M.thickness.value=x.thickness,x.thicknessMap&&(M.thicknessMap.value=x.thicknessMap,i(x.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=x.attenuationDistance,M.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(M.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(M.anisotropyMap.value=x.anisotropyMap,i(x.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=x.specularIntensity,M.specularColor.value.copy(x.specularColor),x.specularColorMap&&(M.specularColorMap.value=x.specularColorMap,i(x.specularColorMap,M.specularColorMapTransform)),x.specularIntensityMap&&(M.specularIntensityMap.value=x.specularIntensityMap,i(x.specularIntensityMap,M.specularIntensityMapTransform))}function E(M,x){x.matcap&&(M.matcap.value=x.matcap)}function A(M,x){const z=e.get(x).light;M.referencePosition.value.setFromMatrixPosition(z.matrixWorld),M.nearDistance.value=z.shadow.camera.near,M.farDistance.value=z.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function WC(o,e,i,s){let l={},u={},h=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function g(z,L){const D=L.program;s.uniformBlockBinding(z,D)}function m(z,L){let D=l[z.id];D===void 0&&(E(z),D=_(z),l[z.id]=D,z.addEventListener("dispose",M));const H=L.program;s.updateUBOMapping(z,H);const I=e.render.frame;u[z.id]!==I&&(y(z),u[z.id]=I)}function _(z){const L=p();z.__bindingPointIndex=L;const D=o.createBuffer(),H=z.__size,I=z.usage;return o.bindBuffer(o.UNIFORM_BUFFER,D),o.bufferData(o.UNIFORM_BUFFER,H,I),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,L,D),D}function p(){for(let z=0;z<d;z++)if(h.indexOf(z)===-1)return h.push(z),z;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function y(z){const L=l[z.id],D=z.uniforms,H=z.__cache;o.bindBuffer(o.UNIFORM_BUFFER,L);for(let I=0,P=D.length;I<P;I++){const X=Array.isArray(D[I])?D[I]:[D[I]];for(let w=0,C=X.length;w<C;w++){const N=X[w];if(S(N,I,w,H)===!0){const Y=N.__offset,it=Array.isArray(N.value)?N.value:[N.value];let st=0;for(let rt=0;rt<it.length;rt++){const G=it[rt],$=A(G);typeof G=="number"||typeof G=="boolean"?(N.__data[0]=G,o.bufferSubData(o.UNIFORM_BUFFER,Y+st,N.__data)):G.isMatrix3?(N.__data[0]=G.elements[0],N.__data[1]=G.elements[1],N.__data[2]=G.elements[2],N.__data[3]=0,N.__data[4]=G.elements[3],N.__data[5]=G.elements[4],N.__data[6]=G.elements[5],N.__data[7]=0,N.__data[8]=G.elements[6],N.__data[9]=G.elements[7],N.__data[10]=G.elements[8],N.__data[11]=0):(G.toArray(N.__data,st),st+=$.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,Y,N.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function S(z,L,D,H){const I=z.value,P=L+"_"+D;if(H[P]===void 0)return typeof I=="number"||typeof I=="boolean"?H[P]=I:H[P]=I.clone(),!0;{const X=H[P];if(typeof I=="number"||typeof I=="boolean"){if(X!==I)return H[P]=I,!0}else if(X.equals(I)===!1)return X.copy(I),!0}return!1}function E(z){const L=z.uniforms;let D=0;const H=16;for(let P=0,X=L.length;P<X;P++){const w=Array.isArray(L[P])?L[P]:[L[P]];for(let C=0,N=w.length;C<N;C++){const Y=w[C],it=Array.isArray(Y.value)?Y.value:[Y.value];for(let st=0,rt=it.length;st<rt;st++){const G=it[st],$=A(G),W=D%H,vt=W%$.boundary,Mt=W+vt;D+=vt,Mt!==0&&H-Mt<$.storage&&(D+=H-Mt),Y.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=D,D+=$.storage}}}const I=D%H;return I>0&&(D+=H-I),z.__size=D,z.__cache={},this}function A(z){const L={boundary:0,storage:0};return typeof z=="number"||typeof z=="boolean"?(L.boundary=4,L.storage=4):z.isVector2?(L.boundary=8,L.storage=8):z.isVector3||z.isColor?(L.boundary=16,L.storage=12):z.isVector4?(L.boundary=16,L.storage=16):z.isMatrix3?(L.boundary=48,L.storage=48):z.isMatrix4?(L.boundary=64,L.storage=64):z.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",z),L}function M(z){const L=z.target;L.removeEventListener("dispose",M);const D=h.indexOf(L.__bindingPointIndex);h.splice(D,1),o.deleteBuffer(l[L.id]),delete l[L.id],delete u[L.id]}function x(){for(const z in l)o.deleteBuffer(l[z]);h=[],l={},u={}}return{bind:g,update:m,dispose:x}}class jC{constructor(e={}){const{canvas:i=fT(),context:s=null,depth:l=!0,stencil:u=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:g=!0,preserveDrawingBuffer:m=!1,powerPreference:_="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:y=!1}=e;this.isWebGLRenderer=!0;let S;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=s.getContextAttributes().alpha}else S=h;const E=new Uint32Array(4),A=new Int32Array(4);let M=null,x=null;const z=[],L=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const D=this;let H=!1;this._outputColorSpace=$n;let I=0,P=0,X=null,w=-1,C=null;const N=new ln,Y=new ln;let it=null;const st=new Re(0);let rt=0,G=i.width,$=i.height,W=1,vt=null,Mt=null;const Ht=new ln(0,0,G,$),ae=new ln(0,0,G,$);let fe=!1;const F=new fm;let ht=!1,et=!1;const lt=new nn,Z=new q,xt=new ln,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Tt=!1;function qt(){return X===null?W:1}let B=s;function He(R,J){return i.getContext(R,J)}try{const R={alpha:!0,depth:l,stencil:u,antialias:d,premultipliedAlpha:g,preserveDrawingBuffer:m,powerPreference:_,failIfMajorPerformanceCaveat:p};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${$p}`),i.addEventListener("webglcontextlost",Nt,!1),i.addEventListener("webglcontextrestored",Vt,!1),i.addEventListener("webglcontextcreationerror",Et,!1),B===null){const J="webgl2";if(B=He(J,R),B===null)throw He(J)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let oe,Jt,Lt,se,Ft,le,Ye,je,U,b,ot,mt,St,dt,Xt,wt,jt,Qt,Rt,Ot,ie,Kt,Pt,he;function k(){oe=new aR(B),oe.init(),Kt=new HC(B,oe),Jt=new QA(B,oe,e,Kt),Lt=new BC(B,oe),Jt.reversedDepthBuffer&&y&&Lt.buffers.depth.setReversed(!0),se=new oR(B),Ft=new bC,le=new FC(B,oe,Lt,Ft,Jt,Kt,se),Ye=new $A(D),je=new iR(D),U=new db(B),Pt=new ZA(B,U),b=new sR(B,U,se,Pt),ot=new cR(B,b,U,se),Rt=new lR(B,Jt,le),wt=new JA(Ft),mt=new TC(D,Ye,je,oe,Jt,Pt,wt),St=new qC(D,Ft),dt=new RC,Xt=new LC(oe),Qt=new jA(D,Ye,je,Lt,ot,S,g),jt=new zC(D,ot,Jt),he=new WC(B,se,Jt,Lt),Ot=new KA(B,oe,se),ie=new rR(B,oe,se),se.programs=mt.programs,D.capabilities=Jt,D.extensions=oe,D.properties=Ft,D.renderLists=dt,D.shadowMap=jt,D.state=Lt,D.info=se}k();const Ct=new kC(D,B);this.xr=Ct,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const R=oe.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=oe.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(R){R!==void 0&&(W=R,this.setSize(G,$,!1))},this.getSize=function(R){return R.set(G,$)},this.setSize=function(R,J,ut=!0){if(Ct.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=R,$=J,i.width=Math.floor(R*W),i.height=Math.floor(J*W),ut===!0&&(i.style.width=R+"px",i.style.height=J+"px"),this.setViewport(0,0,R,J)},this.getDrawingBufferSize=function(R){return R.set(G*W,$*W).floor()},this.setDrawingBufferSize=function(R,J,ut){G=R,$=J,W=ut,i.width=Math.floor(R*ut),i.height=Math.floor(J*ut),this.setViewport(0,0,R,J)},this.getCurrentViewport=function(R){return R.copy(N)},this.getViewport=function(R){return R.copy(Ht)},this.setViewport=function(R,J,ut,ft){R.isVector4?Ht.set(R.x,R.y,R.z,R.w):Ht.set(R,J,ut,ft),Lt.viewport(N.copy(Ht).multiplyScalar(W).round())},this.getScissor=function(R){return R.copy(ae)},this.setScissor=function(R,J,ut,ft){R.isVector4?ae.set(R.x,R.y,R.z,R.w):ae.set(R,J,ut,ft),Lt.scissor(Y.copy(ae).multiplyScalar(W).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(R){Lt.setScissorTest(fe=R)},this.setOpaqueSort=function(R){vt=R},this.setTransparentSort=function(R){Mt=R},this.getClearColor=function(R){return R.copy(Qt.getClearColor())},this.setClearColor=function(){Qt.setClearColor(...arguments)},this.getClearAlpha=function(){return Qt.getClearAlpha()},this.setClearAlpha=function(){Qt.setClearAlpha(...arguments)},this.clear=function(R=!0,J=!0,ut=!0){let ft=0;if(R){let tt=!1;if(X!==null){const bt=X.texture.format;tt=bt===sm||bt===am||bt===im}if(tt){const bt=X.texture.type,zt=bt===na||bt===nr||bt===El||bt===Tl||bt===em||bt===nm,Bt=Qt.getClearColor(),Dt=Qt.getClearAlpha(),kt=Bt.r,ne=Bt.g,te=Bt.b;zt?(E[0]=kt,E[1]=ne,E[2]=te,E[3]=Dt,B.clearBufferuiv(B.COLOR,0,E)):(A[0]=kt,A[1]=ne,A[2]=te,A[3]=Dt,B.clearBufferiv(B.COLOR,0,A))}else ft|=B.COLOR_BUFFER_BIT}J&&(ft|=B.DEPTH_BUFFER_BIT),ut&&(ft|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(ft)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",Nt,!1),i.removeEventListener("webglcontextrestored",Vt,!1),i.removeEventListener("webglcontextcreationerror",Et,!1),Qt.dispose(),dt.dispose(),Xt.dispose(),Ft.dispose(),Ye.dispose(),je.dispose(),ot.dispose(),Pt.dispose(),he.dispose(),mt.dispose(),Ct.dispose(),Ct.removeEventListener("sessionstart",gn),Ct.removeEventListener("sessionend",On),aa.stop()};function Nt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),H=!0}function Vt(){console.log("THREE.WebGLRenderer: Context Restored."),H=!1;const R=se.autoReset,J=jt.enabled,ut=jt.autoUpdate,ft=jt.needsUpdate,tt=jt.type;k(),se.autoReset=R,jt.enabled=J,jt.autoUpdate=ut,jt.needsUpdate=ft,jt.type=tt}function Et(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function yt(R){const J=R.target;J.removeEventListener("dispose",yt),Wt(J)}function Wt(R){ue(R),Ft.remove(R)}function ue(R){const J=Ft.get(R).programs;J!==void 0&&(J.forEach(function(ut){mt.releaseProgram(ut)}),R.isShaderMaterial&&mt.releaseShaderCache(R))}this.renderBufferDirect=function(R,J,ut,ft,tt,bt){J===null&&(J=At);const zt=tt.isMesh&&tt.matrixWorld.determinant()<0,Bt=Ll(R,J,ut,ft,tt);Lt.setMaterial(ft,zt);let Dt=ut.index,kt=1;if(ft.wireframe===!0){if(Dt=b.getWireframeAttribute(ut),Dt===void 0)return;kt=2}const ne=ut.drawRange,te=ut.attributes.position;let xe=ne.start*kt,Pe=(ne.start+ne.count)*kt;bt!==null&&(xe=Math.max(xe,bt.start*kt),Pe=Math.min(Pe,(bt.start+bt.count)*kt)),Dt!==null?(xe=Math.max(xe,0),Pe=Math.min(Pe,Dt.count)):te!=null&&(xe=Math.max(xe,0),Pe=Math.min(Pe,te.count));const Je=Pe-xe;if(Je<0||Je===1/0)return;Pt.setup(tt,ft,Bt,ut,Dt);let Ue,Ce=Ot;if(Dt!==null&&(Ue=U.get(Dt),Ce=ie,Ce.setIndex(Ue)),tt.isMesh)ft.wireframe===!0?(Lt.setLineWidth(ft.wireframeLinewidth*qt()),Ce.setMode(B.LINES)):Ce.setMode(B.TRIANGLES);else if(tt.isLine){let ee=ft.linewidth;ee===void 0&&(ee=1),Lt.setLineWidth(ee*qt()),tt.isLineSegments?Ce.setMode(B.LINES):tt.isLineLoop?Ce.setMode(B.LINE_LOOP):Ce.setMode(B.LINE_STRIP)}else tt.isPoints?Ce.setMode(B.POINTS):tt.isSprite&&Ce.setMode(B.TRIANGLES);if(tt.isBatchedMesh)if(tt._multiDrawInstances!==null)Rl("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ce.renderMultiDrawInstances(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount,tt._multiDrawInstances);else if(oe.get("WEBGL_multi_draw"))Ce.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{const ee=tt._multiDrawStarts,Le=tt._multiDrawCounts,_e=tt._multiDrawCount,_n=Dt?U.get(Dt).bytesPerElement:1,ei=Ft.get(ft).currentProgram.getUniforms();for(let we=0;we<_e;we++)ei.setValue(B,"_gl_DrawID",we),Ce.render(ee[we]/_n,Le[we])}else if(tt.isInstancedMesh)Ce.renderInstances(xe,Je,tt.count);else if(ut.isInstancedBufferGeometry){const ee=ut._maxInstanceCount!==void 0?ut._maxInstanceCount:1/0,Le=Math.min(ut.instanceCount,ee);Ce.renderInstances(xe,Je,Le)}else Ce.render(xe,Je)};function Ge(R,J,ut){R.transparent===!0&&R.side===Ca&&R.forceSinglePass===!1?(R.side=ti,R.needsUpdate=!0,pi(R,J,ut),R.side=_s,R.needsUpdate=!0,pi(R,J,ut),R.side=Ca):pi(R,J,ut)}this.compile=function(R,J,ut=null){ut===null&&(ut=R),x=Xt.get(ut),x.init(J),L.push(x),ut.traverseVisible(function(tt){tt.isLight&&tt.layers.test(J.layers)&&(x.pushLight(tt),tt.castShadow&&x.pushShadow(tt))}),R!==ut&&R.traverseVisible(function(tt){tt.isLight&&tt.layers.test(J.layers)&&(x.pushLight(tt),tt.castShadow&&x.pushShadow(tt))}),x.setupLights();const ft=new Set;return R.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;const bt=tt.material;if(bt)if(Array.isArray(bt))for(let zt=0;zt<bt.length;zt++){const Bt=bt[zt];Ge(Bt,ut,tt),ft.add(Bt)}else Ge(bt,ut,tt),ft.add(bt)}),x=L.pop(),ft},this.compileAsync=function(R,J,ut=null){const ft=this.compile(R,J,ut);return new Promise(tt=>{function bt(){if(ft.forEach(function(zt){Ft.get(zt).currentProgram.isReady()&&ft.delete(zt)}),ft.size===0){tt(R);return}setTimeout(bt,10)}oe.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let Ee=null;function tn(R){Ee&&Ee(R)}function gn(){aa.stop()}function On(){aa.start()}const aa=new Sx;aa.setAnimationLoop(tn),typeof self<"u"&&aa.setContext(self),this.setAnimationLoop=function(R){Ee=R,Ct.setAnimationLoop(R),R===null?aa.stop():aa.start()},Ct.addEventListener("sessionstart",gn),Ct.addEventListener("sessionend",On),this.render=function(R,J){if(J!==void 0&&J.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),Ct.enabled===!0&&Ct.isPresenting===!0&&(Ct.cameraAutoUpdate===!0&&Ct.updateCamera(J),J=Ct.getCamera()),R.isScene===!0&&R.onBeforeRender(D,R,J,X),x=Xt.get(R,L.length),x.init(J),L.push(x),lt.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),F.setFromProjectionMatrix(lt,ta,J.reversedDepth),et=this.localClippingEnabled,ht=wt.init(this.clippingPlanes,et),M=dt.get(R,z.length),M.init(),z.push(M),Ct.enabled===!0&&Ct.isPresenting===!0){const bt=D.xr.getDepthSensingMesh();bt!==null&&xo(bt,J,-1/0,D.sortObjects)}xo(R,J,0,D.sortObjects),M.finish(),D.sortObjects===!0&&M.sort(vt,Mt),Tt=Ct.enabled===!1||Ct.isPresenting===!1||Ct.hasDepthSensing()===!1,Tt&&Qt.addToRenderList(M,R),this.info.render.frame++,ht===!0&&wt.beginShadows();const ut=x.state.shadowsArray;jt.render(ut,R,J),ht===!0&&wt.endShadows(),this.info.autoReset===!0&&this.info.reset();const ft=M.opaque,tt=M.transmissive;if(x.setupLights(),J.isArrayCamera){const bt=J.cameras;if(tt.length>0)for(let zt=0,Bt=bt.length;zt<Bt;zt++){const Dt=bt[zt];ys(ft,tt,R,Dt)}Tt&&Qt.render(R);for(let zt=0,Bt=bt.length;zt<Bt;zt++){const Dt=bt[zt];Ul(M,R,Dt,Dt.viewport)}}else tt.length>0&&ys(ft,tt,R,J),Tt&&Qt.render(R),Ul(M,R,J);X!==null&&P===0&&(le.updateMultisampleRenderTarget(X),le.updateRenderTargetMipmap(X)),R.isScene===!0&&R.onAfterRender(D,R,J),Pt.resetDefaultState(),w=-1,C=null,L.pop(),L.length>0?(x=L[L.length-1],ht===!0&&wt.setGlobalState(D.clippingPlanes,x.state.camera)):x=null,z.pop(),z.length>0?M=z[z.length-1]:M=null};function xo(R,J,ut,ft){if(R.visible===!1)return;if(R.layers.test(J.layers)){if(R.isGroup)ut=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(J);else if(R.isLight)x.pushLight(R),R.castShadow&&x.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||F.intersectsSprite(R)){ft&&xt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(lt);const zt=ot.update(R),Bt=R.material;Bt.visible&&M.push(R,zt,Bt,ut,xt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||F.intersectsObject(R))){const zt=ot.update(R),Bt=R.material;if(ft&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),xt.copy(R.boundingSphere.center)):(zt.boundingSphere===null&&zt.computeBoundingSphere(),xt.copy(zt.boundingSphere.center)),xt.applyMatrix4(R.matrixWorld).applyMatrix4(lt)),Array.isArray(Bt)){const Dt=zt.groups;for(let kt=0,ne=Dt.length;kt<ne;kt++){const te=Dt[kt],xe=Bt[te.materialIndex];xe&&xe.visible&&M.push(R,zt,xe,ut,xt.z,te)}}else Bt.visible&&M.push(R,zt,Bt,ut,xt.z,null)}}const bt=R.children;for(let zt=0,Bt=bt.length;zt<Bt;zt++)xo(bt[zt],J,ut,ft)}function Ul(R,J,ut,ft){const tt=R.opaque,bt=R.transmissive,zt=R.transparent;x.setupLightsView(ut),ht===!0&&wt.setGlobalState(D.clippingPlanes,ut),ft&&Lt.viewport(N.copy(ft)),tt.length>0&&sa(tt,J,ut),bt.length>0&&sa(bt,J,ut),zt.length>0&&sa(zt,J,ut),Lt.buffers.depth.setTest(!0),Lt.buffers.depth.setMask(!0),Lt.buffers.color.setMask(!0),Lt.setPolygonOffset(!1)}function ys(R,J,ut,ft){if((ut.isScene===!0?ut.overrideMaterial:null)!==null)return;x.state.transmissionRenderTarget[ft.id]===void 0&&(x.state.transmissionRenderTarget[ft.id]=new ar(1,1,{generateMipmaps:!0,type:oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float")?Cl:na,minFilter:tr,samples:4,stencilBuffer:u,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ne.workingColorSpace}));const bt=x.state.transmissionRenderTarget[ft.id],zt=ft.viewport||N;bt.setSize(zt.z*D.transmissionResolutionScale,zt.w*D.transmissionResolutionScale);const Bt=D.getRenderTarget(),Dt=D.getActiveCubeFace(),kt=D.getActiveMipmapLevel();D.setRenderTarget(bt),D.getClearColor(st),rt=D.getClearAlpha(),rt<1&&D.setClearColor(16777215,.5),D.clear(),Tt&&Qt.render(ut);const ne=D.toneMapping;D.toneMapping=gs;const te=ft.viewport;if(ft.viewport!==void 0&&(ft.viewport=void 0),x.setupLightsView(ft),ht===!0&&wt.setGlobalState(D.clippingPlanes,ft),sa(R,ut,ft),le.updateMultisampleRenderTarget(bt),le.updateRenderTargetMipmap(bt),oe.has("WEBGL_multisampled_render_to_texture")===!1){let xe=!1;for(let Pe=0,Je=J.length;Pe<Je;Pe++){const Ue=J[Pe],Ce=Ue.object,ee=Ue.geometry,Le=Ue.material,_e=Ue.group;if(Le.side===Ca&&Ce.layers.test(ft.layers)){const _n=Le.side;Le.side=ti,Le.needsUpdate=!0,xs(Ce,ut,ft,ee,Le,_e),Le.side=_n,Le.needsUpdate=!0,xe=!0}}xe===!0&&(le.updateMultisampleRenderTarget(bt),le.updateRenderTargetMipmap(bt))}D.setRenderTarget(Bt,Dt,kt),D.setClearColor(st,rt),te!==void 0&&(ft.viewport=te),D.toneMapping=ne}function sa(R,J,ut){const ft=J.isScene===!0?J.overrideMaterial:null;for(let tt=0,bt=R.length;tt<bt;tt++){const zt=R[tt],Bt=zt.object,Dt=zt.geometry,kt=zt.group;let ne=zt.material;ne.allowOverride===!0&&ft!==null&&(ne=ft),Bt.layers.test(ut.layers)&&xs(Bt,J,ut,Dt,ne,kt)}}function xs(R,J,ut,ft,tt,bt){R.onBeforeRender(D,J,ut,ft,tt,bt),R.modelViewMatrix.multiplyMatrices(ut.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),tt.onBeforeRender(D,J,ut,ft,R,bt),tt.transparent===!0&&tt.side===Ca&&tt.forceSinglePass===!1?(tt.side=ti,tt.needsUpdate=!0,D.renderBufferDirect(ut,J,ft,tt,R,bt),tt.side=_s,tt.needsUpdate=!0,D.renderBufferDirect(ut,J,ft,tt,R,bt),tt.side=Ca):D.renderBufferDirect(ut,J,ft,tt,R,bt),R.onAfterRender(D,J,ut,ft,tt,bt)}function pi(R,J,ut){J.isScene!==!0&&(J=At);const ft=Ft.get(R),tt=x.state.lights,bt=x.state.shadowsArray,zt=tt.state.version,Bt=mt.getParameters(R,tt.state,bt,J,ut),Dt=mt.getProgramCacheKey(Bt);let kt=ft.programs;ft.environment=R.isMeshStandardMaterial?J.environment:null,ft.fog=J.fog,ft.envMap=(R.isMeshStandardMaterial?je:Ye).get(R.envMap||ft.environment),ft.envMapRotation=ft.environment!==null&&R.envMap===null?J.environmentRotation:R.envMapRotation,kt===void 0&&(R.addEventListener("dispose",yt),kt=new Map,ft.programs=kt);let ne=kt.get(Dt);if(ne!==void 0){if(ft.currentProgram===ne&&ft.lightsStateVersion===zt)return Ua(R,Bt),ne}else Bt.uniforms=mt.getUniforms(R),R.onBeforeCompile(Bt,D),ne=mt.acquireProgram(Bt,Dt),kt.set(Dt,ne),ft.uniforms=Bt.uniforms;const te=ft.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(te.clippingPlanes=wt.uniform),Ua(R,Bt),ft.needsLights=Ol(R),ft.lightsStateVersion=zt,ft.needsLights&&(te.ambientLightColor.value=tt.state.ambient,te.lightProbe.value=tt.state.probe,te.directionalLights.value=tt.state.directional,te.directionalLightShadows.value=tt.state.directionalShadow,te.spotLights.value=tt.state.spot,te.spotLightShadows.value=tt.state.spotShadow,te.rectAreaLights.value=tt.state.rectArea,te.ltc_1.value=tt.state.rectAreaLTC1,te.ltc_2.value=tt.state.rectAreaLTC2,te.pointLights.value=tt.state.point,te.pointLightShadows.value=tt.state.pointShadow,te.hemisphereLights.value=tt.state.hemi,te.directionalShadowMap.value=tt.state.directionalShadowMap,te.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,te.spotShadowMap.value=tt.state.spotShadowMap,te.spotLightMatrix.value=tt.state.spotLightMatrix,te.spotLightMap.value=tt.state.spotLightMap,te.pointShadowMap.value=tt.state.pointShadowMap,te.pointShadowMatrix.value=tt.state.pointShadowMatrix),ft.currentProgram=ne,ft.uniformsList=null,ne}function Ss(R){if(R.uniformsList===null){const J=R.currentProgram.getUniforms();R.uniformsList=wu.seqWithValue(J.seq,R.uniforms)}return R.uniformsList}function Ua(R,J){const ut=Ft.get(R);ut.outputColorSpace=J.outputColorSpace,ut.batching=J.batching,ut.batchingColor=J.batchingColor,ut.instancing=J.instancing,ut.instancingColor=J.instancingColor,ut.instancingMorph=J.instancingMorph,ut.skinning=J.skinning,ut.morphTargets=J.morphTargets,ut.morphNormals=J.morphNormals,ut.morphColors=J.morphColors,ut.morphTargetsCount=J.morphTargetsCount,ut.numClippingPlanes=J.numClippingPlanes,ut.numIntersection=J.numClipIntersection,ut.vertexAlphas=J.vertexAlphas,ut.vertexTangents=J.vertexTangents,ut.toneMapping=J.toneMapping}function Ll(R,J,ut,ft,tt){J.isScene!==!0&&(J=At),le.resetTextureUnits();const bt=J.fog,zt=ft.isMeshStandardMaterial?J.environment:null,Bt=X===null?D.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:mo,Dt=(ft.isMeshStandardMaterial?je:Ye).get(ft.envMap||zt),kt=ft.vertexColors===!0&&!!ut.attributes.color&&ut.attributes.color.itemSize===4,ne=!!ut.attributes.tangent&&(!!ft.normalMap||ft.anisotropy>0),te=!!ut.morphAttributes.position,xe=!!ut.morphAttributes.normal,Pe=!!ut.morphAttributes.color;let Je=gs;ft.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Je=D.toneMapping);const Ue=ut.morphAttributes.position||ut.morphAttributes.normal||ut.morphAttributes.color,Ce=Ue!==void 0?Ue.length:0,ee=Ft.get(ft),Le=x.state.lights;if(ht===!0&&(et===!0||R!==C)){const an=R===C&&ft.id===w;wt.setState(ft,R,an)}let _e=!1;ft.version===ee.__version?(ee.needsLights&&ee.lightsStateVersion!==Le.state.version||ee.outputColorSpace!==Bt||tt.isBatchedMesh&&ee.batching===!1||!tt.isBatchedMesh&&ee.batching===!0||tt.isBatchedMesh&&ee.batchingColor===!0&&tt.colorTexture===null||tt.isBatchedMesh&&ee.batchingColor===!1&&tt.colorTexture!==null||tt.isInstancedMesh&&ee.instancing===!1||!tt.isInstancedMesh&&ee.instancing===!0||tt.isSkinnedMesh&&ee.skinning===!1||!tt.isSkinnedMesh&&ee.skinning===!0||tt.isInstancedMesh&&ee.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&ee.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&ee.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&ee.instancingMorph===!1&&tt.morphTexture!==null||ee.envMap!==Dt||ft.fog===!0&&ee.fog!==bt||ee.numClippingPlanes!==void 0&&(ee.numClippingPlanes!==wt.numPlanes||ee.numIntersection!==wt.numIntersection)||ee.vertexAlphas!==kt||ee.vertexTangents!==ne||ee.morphTargets!==te||ee.morphNormals!==xe||ee.morphColors!==Pe||ee.toneMapping!==Je||ee.morphTargetsCount!==Ce)&&(_e=!0):(_e=!0,ee.__version=ft.version);let _n=ee.currentProgram;_e===!0&&(_n=pi(ft,J,tt));let ei=!1,we=!1,La=!1;const Ze=_n.getUniforms(),Fn=ee.uniforms;if(Lt.useProgram(_n.program)&&(ei=!0,we=!0,La=!0),ft.id!==w&&(w=ft.id,we=!0),ei||C!==R){Lt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Ze.setValue(B,"projectionMatrix",R.projectionMatrix),Ze.setValue(B,"viewMatrix",R.matrixWorldInverse);const Pn=Ze.map.cameraPosition;Pn!==void 0&&Pn.setValue(B,Z.setFromMatrixPosition(R.matrixWorld)),Jt.logarithmicDepthBuffer&&Ze.setValue(B,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ft.isMeshPhongMaterial||ft.isMeshToonMaterial||ft.isMeshLambertMaterial||ft.isMeshBasicMaterial||ft.isMeshStandardMaterial||ft.isShaderMaterial)&&Ze.setValue(B,"isOrthographic",R.isOrthographicCamera===!0),C!==R&&(C=R,we=!0,La=!0)}if(tt.isSkinnedMesh){Ze.setOptional(B,tt,"bindMatrix"),Ze.setOptional(B,tt,"bindMatrixInverse");const an=tt.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),Ze.setValue(B,"boneTexture",an.boneTexture,le))}tt.isBatchedMesh&&(Ze.setOptional(B,tt,"batchingTexture"),Ze.setValue(B,"batchingTexture",tt._matricesTexture,le),Ze.setOptional(B,tt,"batchingIdTexture"),Ze.setValue(B,"batchingIdTexture",tt._indirectTexture,le),Ze.setOptional(B,tt,"batchingColorTexture"),tt._colorsTexture!==null&&Ze.setValue(B,"batchingColorTexture",tt._colorsTexture,le));const un=ut.morphAttributes;if((un.position!==void 0||un.normal!==void 0||un.color!==void 0)&&Rt.update(tt,ut,_n),(we||ee.receiveShadow!==tt.receiveShadow)&&(ee.receiveShadow=tt.receiveShadow,Ze.setValue(B,"receiveShadow",tt.receiveShadow)),ft.isMeshGouraudMaterial&&ft.envMap!==null&&(Fn.envMap.value=Dt,Fn.flipEnvMap.value=Dt.isCubeTexture&&Dt.isRenderTargetTexture===!1?-1:1),ft.isMeshStandardMaterial&&ft.envMap===null&&J.environment!==null&&(Fn.envMapIntensity.value=J.environmentIntensity),we&&(Ze.setValue(B,"toneMappingExposure",D.toneMappingExposure),ee.needsLights&&Hu(Fn,La),bt&&ft.fog===!0&&St.refreshFogUniforms(Fn,bt),St.refreshMaterialUniforms(Fn,ft,W,$,x.state.transmissionRenderTarget[R.id]),wu.upload(B,Ss(ee),Fn,le)),ft.isShaderMaterial&&ft.uniformsNeedUpdate===!0&&(wu.upload(B,Ss(ee),Fn,le),ft.uniformsNeedUpdate=!1),ft.isSpriteMaterial&&Ze.setValue(B,"center",tt.center),Ze.setValue(B,"modelViewMatrix",tt.modelViewMatrix),Ze.setValue(B,"normalMatrix",tt.normalMatrix),Ze.setValue(B,"modelMatrix",tt.matrixWorld),ft.isShaderMaterial||ft.isRawShaderMaterial){const an=ft.uniformsGroups;for(let Pn=0,rr=an.length;Pn<rr;Pn++){const Hi=an[Pn];he.update(Hi,_n),he.bind(Hi,_n)}}return _n}function Hu(R,J){R.ambientLightColor.needsUpdate=J,R.lightProbe.needsUpdate=J,R.directionalLights.needsUpdate=J,R.directionalLightShadows.needsUpdate=J,R.pointLights.needsUpdate=J,R.pointLightShadows.needsUpdate=J,R.spotLights.needsUpdate=J,R.spotLightShadows.needsUpdate=J,R.rectAreaLights.needsUpdate=J,R.hemisphereLights.needsUpdate=J}function Ol(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(R,J,ut){const ft=Ft.get(R);ft.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,ft.__autoAllocateDepthBuffer===!1&&(ft.__useRenderToTexture=!1),Ft.get(R.texture).__webglTexture=J,Ft.get(R.depthTexture).__webglTexture=ft.__autoAllocateDepthBuffer?void 0:ut,ft.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,J){const ut=Ft.get(R);ut.__webglFramebuffer=J,ut.__useDefaultFramebuffer=J===void 0};const So=B.createFramebuffer();this.setRenderTarget=function(R,J=0,ut=0){X=R,I=J,P=ut;let ft=!0,tt=null,bt=!1,zt=!1;if(R){const Dt=Ft.get(R);if(Dt.__useDefaultFramebuffer!==void 0)Lt.bindFramebuffer(B.FRAMEBUFFER,null),ft=!1;else if(Dt.__webglFramebuffer===void 0)le.setupRenderTarget(R);else if(Dt.__hasExternalTextures)le.rebindTextures(R,Ft.get(R.texture).__webglTexture,Ft.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const te=R.depthTexture;if(Dt.__boundDepthTexture!==te){if(te!==null&&Ft.has(te)&&(R.width!==te.image.width||R.height!==te.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");le.setupDepthRenderbuffer(R)}}const kt=R.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(zt=!0);const ne=Ft.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ne[J])?tt=ne[J][ut]:tt=ne[J],bt=!0):R.samples>0&&le.useMultisampledRTT(R)===!1?tt=Ft.get(R).__webglMultisampledFramebuffer:Array.isArray(ne)?tt=ne[ut]:tt=ne,N.copy(R.viewport),Y.copy(R.scissor),it=R.scissorTest}else N.copy(Ht).multiplyScalar(W).floor(),Y.copy(ae).multiplyScalar(W).floor(),it=fe;if(ut!==0&&(tt=So),Lt.bindFramebuffer(B.FRAMEBUFFER,tt)&&ft&&Lt.drawBuffers(R,tt),Lt.viewport(N),Lt.scissor(Y),Lt.setScissorTest(it),bt){const Dt=Ft.get(R.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+J,Dt.__webglTexture,ut)}else if(zt){const Dt=J;for(let kt=0;kt<R.textures.length;kt++){const ne=Ft.get(R.textures[kt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+kt,ne.__webglTexture,ut,Dt)}}else if(R!==null&&ut!==0){const Dt=Ft.get(R.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Dt.__webglTexture,ut)}w=-1},this.readRenderTargetPixels=function(R,J,ut,ft,tt,bt,zt,Bt=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=Ft.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&zt!==void 0&&(Dt=Dt[zt]),Dt){Lt.bindFramebuffer(B.FRAMEBUFFER,Dt);try{const kt=R.textures[Bt],ne=kt.format,te=kt.type;if(!Jt.textureFormatReadable(ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Jt.textureTypeReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=R.width-ft&&ut>=0&&ut<=R.height-tt&&(R.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Bt),B.readPixels(J,ut,ft,tt,Kt.convert(ne),Kt.convert(te),bt))}finally{const kt=X!==null?Ft.get(X).__webglFramebuffer:null;Lt.bindFramebuffer(B.FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(R,J,ut,ft,tt,bt,zt,Bt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=Ft.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&zt!==void 0&&(Dt=Dt[zt]),Dt)if(J>=0&&J<=R.width-ft&&ut>=0&&ut<=R.height-tt){Lt.bindFramebuffer(B.FRAMEBUFFER,Dt);const kt=R.textures[Bt],ne=kt.format,te=kt.type;if(!Jt.textureFormatReadable(ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Jt.textureTypeReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const xe=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,xe),B.bufferData(B.PIXEL_PACK_BUFFER,bt.byteLength,B.STREAM_READ),R.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Bt),B.readPixels(J,ut,ft,tt,Kt.convert(ne),Kt.convert(te),0);const Pe=X!==null?Ft.get(X).__webglFramebuffer:null;Lt.bindFramebuffer(B.FRAMEBUFFER,Pe);const Je=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await hT(B,Je,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,xe),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,bt),B.deleteBuffer(xe),B.deleteSync(Je),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,J=null,ut=0){const ft=Math.pow(2,-ut),tt=Math.floor(R.image.width*ft),bt=Math.floor(R.image.height*ft),zt=J!==null?J.x:0,Bt=J!==null?J.y:0;le.setTexture2D(R,0),B.copyTexSubImage2D(B.TEXTURE_2D,ut,0,0,zt,Bt,tt,bt),Lt.unbindTexture()};const Ms=B.createFramebuffer(),Gu=B.createFramebuffer();this.copyTextureToTexture=function(R,J,ut=null,ft=null,tt=0,bt=null){bt===null&&(tt!==0?(Rl("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),bt=tt,tt=0):bt=0);let zt,Bt,Dt,kt,ne,te,xe,Pe,Je;const Ue=R.isCompressedTexture?R.mipmaps[bt]:R.image;if(ut!==null)zt=ut.max.x-ut.min.x,Bt=ut.max.y-ut.min.y,Dt=ut.isBox3?ut.max.z-ut.min.z:1,kt=ut.min.x,ne=ut.min.y,te=ut.isBox3?ut.min.z:0;else{const un=Math.pow(2,-tt);zt=Math.floor(Ue.width*un),Bt=Math.floor(Ue.height*un),R.isDataArrayTexture?Dt=Ue.depth:R.isData3DTexture?Dt=Math.floor(Ue.depth*un):Dt=1,kt=0,ne=0,te=0}ft!==null?(xe=ft.x,Pe=ft.y,Je=ft.z):(xe=0,Pe=0,Je=0);const Ce=Kt.convert(J.format),ee=Kt.convert(J.type);let Le;J.isData3DTexture?(le.setTexture3D(J,0),Le=B.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(le.setTexture2DArray(J,0),Le=B.TEXTURE_2D_ARRAY):(le.setTexture2D(J,0),Le=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,J.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,J.unpackAlignment);const _e=B.getParameter(B.UNPACK_ROW_LENGTH),_n=B.getParameter(B.UNPACK_IMAGE_HEIGHT),ei=B.getParameter(B.UNPACK_SKIP_PIXELS),we=B.getParameter(B.UNPACK_SKIP_ROWS),La=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,Ue.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ue.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,kt),B.pixelStorei(B.UNPACK_SKIP_ROWS,ne),B.pixelStorei(B.UNPACK_SKIP_IMAGES,te);const Ze=R.isDataArrayTexture||R.isData3DTexture,Fn=J.isDataArrayTexture||J.isData3DTexture;if(R.isDepthTexture){const un=Ft.get(R),an=Ft.get(J),Pn=Ft.get(un.__renderTarget),rr=Ft.get(an.__renderTarget);Lt.bindFramebuffer(B.READ_FRAMEBUFFER,Pn.__webglFramebuffer),Lt.bindFramebuffer(B.DRAW_FRAMEBUFFER,rr.__webglFramebuffer);for(let Hi=0;Hi<Dt;Hi++)Ze&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ft.get(R).__webglTexture,tt,te+Hi),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ft.get(J).__webglTexture,bt,Je+Hi)),B.blitFramebuffer(kt,ne,zt,Bt,xe,Pe,zt,Bt,B.DEPTH_BUFFER_BIT,B.NEAREST);Lt.bindFramebuffer(B.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(tt!==0||R.isRenderTargetTexture||Ft.has(R)){const un=Ft.get(R),an=Ft.get(J);Lt.bindFramebuffer(B.READ_FRAMEBUFFER,Ms),Lt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Gu);for(let Pn=0;Pn<Dt;Pn++)Ze?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,un.__webglTexture,tt,te+Pn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,un.__webglTexture,tt),Fn?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,an.__webglTexture,bt,Je+Pn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,an.__webglTexture,bt),tt!==0?B.blitFramebuffer(kt,ne,zt,Bt,xe,Pe,zt,Bt,B.COLOR_BUFFER_BIT,B.NEAREST):Fn?B.copyTexSubImage3D(Le,bt,xe,Pe,Je+Pn,kt,ne,zt,Bt):B.copyTexSubImage2D(Le,bt,xe,Pe,kt,ne,zt,Bt);Lt.bindFramebuffer(B.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Fn?R.isDataTexture||R.isData3DTexture?B.texSubImage3D(Le,bt,xe,Pe,Je,zt,Bt,Dt,Ce,ee,Ue.data):J.isCompressedArrayTexture?B.compressedTexSubImage3D(Le,bt,xe,Pe,Je,zt,Bt,Dt,Ce,Ue.data):B.texSubImage3D(Le,bt,xe,Pe,Je,zt,Bt,Dt,Ce,ee,Ue):R.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,bt,xe,Pe,zt,Bt,Ce,ee,Ue.data):R.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,bt,xe,Pe,Ue.width,Ue.height,Ce,Ue.data):B.texSubImage2D(B.TEXTURE_2D,bt,xe,Pe,zt,Bt,Ce,ee,Ue);B.pixelStorei(B.UNPACK_ROW_LENGTH,_e),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,_n),B.pixelStorei(B.UNPACK_SKIP_PIXELS,ei),B.pixelStorei(B.UNPACK_SKIP_ROWS,we),B.pixelStorei(B.UNPACK_SKIP_IMAGES,La),bt===0&&J.generateMipmaps&&B.generateMipmap(Le),Lt.unbindTexture()},this.initRenderTarget=function(R){Ft.get(R).__webglFramebuffer===void 0&&le.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?le.setTextureCube(R,0):R.isData3DTexture?le.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?le.setTexture2DArray(R,0):le.setTexture2D(R,0),Lt.unbindTexture()},this.resetState=function(){I=0,P=0,X=null,Lt.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ta}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=Ne._getDrawingBufferColorSpace(e),i.unpackColorSpace=Ne._getUnpackColorSpace()}}const Iy={type:"change"},gm={type:"start"},Ax={type:"end"},Eu=new lm,By=new ds,ZC=Math.cos(70*uT.DEG2RAD),yn=new q,Jn=2*Math.PI,ke={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},$d=1e-6;class KC extends fb{constructor(e,i=null){super(e,i),this.state=ke.NONE,this.target=new q,this.cursor=new q,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:lo.ROTATE,MIDDLE:lo.DOLLY,RIGHT:lo.PAN},this.touches={ONE:ro.ROTATE,TWO:ro.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new q,this._lastQuaternion=new ir,this._lastTargetPosition=new q,this._quat=new ir().setFromUnitVectors(e.up,new q(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new fy,this._sphericalDelta=new fy,this._scale=1,this._panOffset=new q,this._rotateStart=new Zt,this._rotateEnd=new Zt,this._rotateDelta=new Zt,this._panStart=new Zt,this._panEnd=new Zt,this._panDelta=new Zt,this._dollyStart=new Zt,this._dollyEnd=new Zt,this._dollyDelta=new Zt,this._dollyDirection=new q,this._mouse=new Zt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=JC.bind(this),this._onPointerDown=QC.bind(this),this._onPointerUp=$C.bind(this),this._onContextMenu=r2.bind(this),this._onMouseWheel=n2.bind(this),this._onKeyDown=i2.bind(this),this._onTouchStart=a2.bind(this),this._onTouchMove=s2.bind(this),this._onMouseDown=t2.bind(this),this._onMouseMove=e2.bind(this),this._interceptControlDown=o2.bind(this),this._interceptControlUp=l2.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Iy),this.update(),this.state=ke.NONE}update(e=null){const i=this.object.position;yn.copy(i).sub(this.target),yn.applyQuaternion(this._quat),this._spherical.setFromVector3(yn),this.autoRotate&&this.state===ke.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let s=this.minAzimuthAngle,l=this.maxAzimuthAngle;isFinite(s)&&isFinite(l)&&(s<-Math.PI?s+=Jn:s>Math.PI&&(s-=Jn),l<-Math.PI?l+=Jn:l>Math.PI&&(l-=Jn),s<=l?this._spherical.theta=Math.max(s,Math.min(l,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(s+l)/2?Math.max(s,this._spherical.theta):Math.min(l,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let u=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const h=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),u=h!=this._spherical.radius}if(yn.setFromSpherical(this._spherical),yn.applyQuaternion(this._quatInverse),i.copy(this.target).add(yn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let h=null;if(this.object.isPerspectiveCamera){const d=yn.length();h=this._clampDistance(d*this._scale);const g=d-h;this.object.position.addScaledVector(this._dollyDirection,g),this.object.updateMatrixWorld(),u=!!g}else if(this.object.isOrthographicCamera){const d=new q(this._mouse.x,this._mouse.y,0);d.unproject(this.object);const g=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),u=g!==this.object.zoom;const m=new q(this._mouse.x,this._mouse.y,0);m.unproject(this.object),this.object.position.sub(m).add(d),this.object.updateMatrixWorld(),h=yn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;h!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(h).add(this.object.position):(Eu.origin.copy(this.object.position),Eu.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Eu.direction))<ZC?this.object.lookAt(this.target):(By.setFromNormalAndCoplanarPoint(this.object.up,this.target),Eu.intersectPlane(By,this.target))))}else if(this.object.isOrthographicCamera){const h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),h!==this.object.zoom&&(this.object.updateProjectionMatrix(),u=!0)}return this._scale=1,this._performCursorZoom=!1,u||this._lastPosition.distanceToSquared(this.object.position)>$d||8*(1-this._lastQuaternion.dot(this.object.quaternion))>$d||this._lastTargetPosition.distanceToSquared(this.target)>$d?(this.dispatchEvent(Iy),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Jn/60*this.autoRotateSpeed*e:Jn/60/60*this.autoRotateSpeed}_getZoomScale(e){const i=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*i)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,i){yn.setFromMatrixColumn(i,0),yn.multiplyScalar(-e),this._panOffset.add(yn)}_panUp(e,i){this.screenSpacePanning===!0?yn.setFromMatrixColumn(i,1):(yn.setFromMatrixColumn(i,0),yn.crossVectors(this.object.up,yn)),yn.multiplyScalar(e),this._panOffset.add(yn)}_pan(e,i){const s=this.domElement;if(this.object.isPerspectiveCamera){const l=this.object.position;yn.copy(l).sub(this.target);let u=yn.length();u*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*u/s.clientHeight,this.object.matrix),this._panUp(2*i*u/s.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/s.clientWidth,this.object.matrix),this._panUp(i*(this.object.top-this.object.bottom)/this.object.zoom/s.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,i){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const s=this.domElement.getBoundingClientRect(),l=e-s.left,u=i-s.top,h=s.width,d=s.height;this._mouse.x=l/h*2-1,this._mouse.y=-(u/d)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(Jn*this._rotateDelta.x/i.clientHeight),this._rotateUp(Jn*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let i=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Jn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),i=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Jn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),i=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Jn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),i=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Jn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),i=!0;break}i&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),l=.5*(e.pageY+i.y);this._rotateStart.set(s,l)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),l=.5*(e.pageY+i.y);this._panStart.set(s,l)}}_handleTouchStartDolly(e){const i=this._getSecondPointerPosition(e),s=e.pageX-i.x,l=e.pageY-i.y,u=Math.sqrt(s*s+l*l);this._dollyStart.set(0,u)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const s=this._getSecondPointerPosition(e),l=.5*(e.pageX+s.x),u=.5*(e.pageY+s.y);this._rotateEnd.set(l,u)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(Jn*this._rotateDelta.x/i.clientHeight),this._rotateUp(Jn*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),l=.5*(e.pageY+i.y);this._panEnd.set(s,l)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const i=this._getSecondPointerPosition(e),s=e.pageX-i.x,l=e.pageY-i.y,u=Math.sqrt(s*s+l*l);this._dollyEnd.set(0,u),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const h=(e.pageX+i.x)*.5,d=(e.pageY+i.y)*.5;this._updateZoomParameters(h,d)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId){this._pointers.splice(i,1);return}}_isTrackingPointer(e){for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId)return!0;return!1}_trackPointer(e){let i=this._pointerPositions[e.pointerId];i===void 0&&(i=new Zt,this._pointerPositions[e.pointerId]=i),i.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const i=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[i]}_customWheelEvent(e){const i=e.deltaMode,s={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(i){case 1:s.deltaY*=16;break;case 2:s.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(s.deltaY*=10),s}}function QC(o){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(o.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(o)&&(this._addPointer(o),o.pointerType==="touch"?this._onTouchStart(o):this._onMouseDown(o)))}function JC(o){this.enabled!==!1&&(o.pointerType==="touch"?this._onTouchMove(o):this._onMouseMove(o))}function $C(o){switch(this._removePointer(o),this._pointers.length){case 0:this.domElement.releasePointerCapture(o.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Ax),this.state=ke.NONE;break;case 1:const e=this._pointers[0],i=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:i.x,pageY:i.y});break}}function t2(o){let e;switch(o.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case lo.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(o),this.state=ke.DOLLY;break;case lo.ROTATE:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=ke.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=ke.ROTATE}break;case lo.PAN:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=ke.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=ke.PAN}break;default:this.state=ke.NONE}this.state!==ke.NONE&&this.dispatchEvent(gm)}function e2(o){switch(this.state){case ke.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(o);break;case ke.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(o);break;case ke.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(o);break}}function n2(o){this.enabled===!1||this.enableZoom===!1||this.state!==ke.NONE||(o.preventDefault(),this.dispatchEvent(gm),this._handleMouseWheel(this._customWheelEvent(o)),this.dispatchEvent(Ax))}function i2(o){this.enabled!==!1&&this._handleKeyDown(o)}function a2(o){switch(this._trackPointer(o),this._pointers.length){case 1:switch(this.touches.ONE){case ro.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(o),this.state=ke.TOUCH_ROTATE;break;case ro.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(o),this.state=ke.TOUCH_PAN;break;default:this.state=ke.NONE}break;case 2:switch(this.touches.TWO){case ro.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(o),this.state=ke.TOUCH_DOLLY_PAN;break;case ro.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(o),this.state=ke.TOUCH_DOLLY_ROTATE;break;default:this.state=ke.NONE}break;default:this.state=ke.NONE}this.state!==ke.NONE&&this.dispatchEvent(gm)}function s2(o){switch(this._trackPointer(o),this.state){case ke.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(o),this.update();break;case ke.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(o),this.update();break;case ke.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(o),this.update();break;case ke.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(o),this.update();break;default:this.state=ke.NONE}}function r2(o){this.enabled!==!1&&o.preventDefault()}function o2(o){o.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function l2(o){o.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function c2(o,e,i,s){const l=Kp(e.config.game),u=Qp(e.config.theme),h=new IT;h.background=new Re(u.sky),h.fog=new um(u.sky,l*2.2,l*4.6);const d=new Ai(38,1,.1,150);d.position.set(l*.6,l*1.3,l*1.15);const g=new jC({antialias:!0,alpha:!1});g.setPixelRatio(Math.min(window.devicePixelRatio,1.65)),g.shadowMap.enabled=!0,g.shadowMap.type=qy,g.outputColorSpace=$n,o.appendChild(g.domElement);const m=new KC(d,g.domElement);m.target.set(0,0,0),m.enableDamping=!0,m.minDistance=l*.9,m.maxDistance=l*3,m.maxPolarAngle=Math.PI*.47,s.current&&(d.position.fromArray(s.current.position),m.target.fromArray(s.current.target)),m.update(),h.add(new sb("#fff8e6","#45565b",2.6));const _=new lb("#fff0c4",3.1);_.position.set(-l,l*1.8,l*.7),_.castShadow=!0,_.shadow.mapSize.set(1024,1024),_.shadow.camera.left=-l,_.shadow.camera.right=l,_.shadow.camera.top=l,_.shadow.camera.bottom=-l,h.add(_);const p=(N,Y,it,st,rt,G,$)=>{const W=new on(new vo(N,Y,it),new ba({color:st,roughness:.8}));return W.position.set(rt,G,$),W.castShadow=!0,W.receiveShadow=!0,h.add(W),W};p(l+1,.45,l+1,u.dark,0,-.31,0),p(l+1.25,.19,l+1.25,u.accent,0,-.6,0);const y=new on(new _o(l*7,l*7),new ba({color:u.ground,roughness:.95}));y.rotation.x=-Math.PI/2,y.position.y=-.8,y.receiveShadow=!0,h.add(y);const S=document.createElement("canvas");S.width=S.height=1536,ky(S,e,!1,!1);const E=new GT(S);E.colorSpace=$n,E.anisotropy=8;const A=new on(new _o(l,l),new ba({map:E,roughness:.86}));A.rotation.x=-Math.PI/2,A.receiveShadow=!0,h.add(A);const M=(N,Y,it=.1)=>new q(N+.5-l/2,it,Y+.5-l/2);function x(N,Y,it){const st=new on(new pm(new _x(N),Math.max(N.length*2,12),Y,8,!1),new ba({color:it,roughness:.75}));return st.castShadow=!0,h.add(st),st}e.config.game==="snakes"&&(Object.entries(jp).forEach(([N,Y],it)=>{const st=Xy(bi(+N),bi(Y)),rt=["#3b9a62","#c96443","#9971bd","#e2a238"][it%4];x(st.map($=>M($.x,$.y,.18)),.115,rt);const G=new on(new Pu(.17,12,8),new ba({color:rt}));G.position.copy(M(st[0].x,st[0].y,.2)),G.scale.set(1.2,.7,1),h.add(G)}),Object.entries(Wp).forEach(([N,Y])=>{const it=M(bi(+N).x,bi(+N).y,.12),st=M(bi(Y).x,bi(Y).y,.12),rt=new q().subVectors(st,it),G=new q(-rt.z,0,rt.x).normalize().multiplyScalar(.13);for(const $ of[-1,1])x([it.clone().addScaledVector(G,$),st.clone().addScaledVector(G,$)],.045,"#a46d36");for(let $=0;$<=Math.floor(rt.length()*3);$++){const W=it.clone().lerp(st,$/Math.floor(rt.length()*3));x([W.clone().sub(G),W.clone().add(G)],.038,"#d1a468")}})),e.config.game==="ludo"&&e.config.theme!=="classic-ludo"&&[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([Y,it],st)=>{const rt=Y*(l/2-.7),G=it*(l/2-.7);p(.95,.5,.95,"#d2c3a1",rt,.25,G),p(.68,.95,.68,"#d2c3a1",rt,.95,G);const $=new on(new xl(.59,.72,4),new ba({color:Ra[st]}));$.position.set(rt,1.79,G),$.rotation.y=Math.PI/4,$.castShadow=!0,h.add($)}),e.config.game==="property"&&Object.entries(e.owners).forEach(([N,Y])=>{const it=Zp(+N),st=M(it.x,it.y);p(.32,.4,.32,zu(e,Y),st.x-.22,.2,st.z-.22)});for(let N=0;N<24;N++){const Y=N*Math.PI*2/24,it=l*.83+N%3*.45,st=Math.cos(Y)*it,rt=Math.sin(Y)*it;if(u.material==="metal"){p(.25,.35+N%3*.25,.25,u.accent,st,-.5,rt);continue}const G=p(.09,.35,.09,"#795840",st,-.56,rt);G.castShadow=!1;const $=new on(new xl(.23+N%3*.07,.65,6),new ba({color:N%2?"#567e41":"#336e4e"}));$.position.set(st,-.12,rt),h.add($)}const z=[],L=Jp(e);L.forEach(N=>{const Y=L.filter(vt=>vt.x===N.x&&vt.y===N.y),it=(Y.indexOf(N)-(Y.length-1)/2)*.18,st=new vl;st.position.copy(M(N.x+it,N.y,.02));const rt=new ba({color:N.color,roughness:.45,metalness:.05}),G=new on(new Bu(.2,.27,.12,24),rt);G.position.y=.08;const $=new on(new xl(.18,.37,20),rt);$.position.y=.3;const W=new on(new Pu(.14,20,12),rt);if(W.position.y=.55,st.add(G,$,W),st.traverse(vt=>{vt instanceof on&&(vt.castShadow=!0,vt.userData={player:N.player,piece:N.piece},z.push(vt))}),h.add(st),N.player===e.active&&(e.phase!=="select"||er(e).includes(N.piece))){const vt=new on(new dm(.31,.028,6,24),new ba({color:"#ffe4a0",emissive:"#a16d15",emissiveIntensity:.6}));vt.rotation.x=-Math.PI/2,vt.position.copy(st.position),vt.position.y=.04,h.add(vt)}});let D={x:0,y:0};const H=N=>{D={x:N.clientX,y:N.clientY}},I=N=>{if(Math.hypot(N.clientX-D.x,N.clientY-D.y)>8)return;const Y=g.domElement.getBoundingClientRect(),it=new ub;it.setFromCamera(new Zt((N.clientX-Y.left)/Y.width*2-1,-(N.clientY-Y.top)/Y.height*2+1),d);const st=it.intersectObjects(z)[0];st&&i(st.object.userData.player,st.object.userData.piece)};g.domElement.addEventListener("pointerdown",H),g.domElement.addEventListener("pointerup",I);const P=()=>{const N=Math.max(1,o.clientWidth),Y=Math.max(1,o.clientHeight);d.aspect=N/Y,d.zoom=Math.min(1,N/Y*1.15),d.updateProjectionMatrix(),g.setSize(N,Y,!1)},X=new ResizeObserver(P);X.observe(o),P();let w=0;const C=()=>{m.update(),g.render(h,d),w=requestAnimationFrame(C)};return C(),()=>{s.current={position:d.position.toArray(),target:m.target.toArray()},cancelAnimationFrame(w),X.disconnect(),m.dispose(),g.domElement.removeEventListener("pointerdown",H),g.domElement.removeEventListener("pointerup",I),h.traverse(N=>{N instanceof on&&(N.geometry.dispose(),(Array.isArray(N.material)?N.material:[N.material]).forEach(Y=>Y.dispose()))}),E.dispose(),g.dispose(),g.domElement.remove()}}const Rx=()=>new Promise((o,e)=>{const i=indexedDB.open("boardverse",1);i.onupgradeneeded=()=>i.result.createObjectStore("matches"),i.onsuccess=()=>o(i.result),i.onerror=()=>e(i.error)});async function u2(o){const e=await Rx();return new Promise((i,s)=>{const l=e.transaction("matches","readwrite");l.objectStore("matches").put(o,"active"),l.oncomplete=()=>{e.close(),i()},l.onerror=()=>{e.close(),s(l.error)}})}async function f2(){const o=await Rx();return new Promise((e,i)=>{const s=o.transaction("matches").objectStore("matches").get("active");s.onsuccess=()=>{o.close(),e(s.result?.version===1?s.result:void 0)},s.onerror=()=>{o.close(),i(s.error)}})}const h2=["ludo","snakes","property"],d2={ludo:"royal",snakes:"jungle",property:"indonesia"};function p2({n:o}){const e={1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]};return _t.jsx("span",{className:"die","aria-label":"Die "+o,children:Array.from({length:9},(i,s)=>_t.jsx("i",{className:e[o]?.includes(s)?"pip":"empty"},s))})}function m2({state:o,view:e,onMove:i,onFallback:s,reset:l}){const u=We.useRef(null),h=We.useRef(null),d=We.useRef(null),g=We.useRef(l),m=We.useRef(i);return m.current=i,We.useEffect(()=>{if(e==="2D"&&u.current&&ky(u.current,o),e==="3D"&&h.current){g.current!==l&&(d.current=null,g.current=l);try{return c2(h.current,o,(_,p)=>{_===o.active&&m.current(p)},d)}catch(_){console.warn(_),s()}}},[o,e,l]),_t.jsx("div",{className:"board-stage "+(e==="3D"?"three":"flat"),children:e==="3D"?_t.jsx("div",{ref:h,className:"scene"}):_t.jsx("canvas",{ref:u,width:1200,height:1200,"aria-label":"Interactive game board",onClick:_=>{const p=_.currentTarget.getBoundingClientRect(),y=Kp(o.config.game),S=(_.clientX-p.left)/p.width*y-.5,E=(_.clientY-p.top)/p.height*y-.5,A=Jp(o).filter(M=>M.player===o.active).sort((M,x)=>Math.hypot(M.x-S,M.y-E)-Math.hypot(x.x-S,x.y-E))[0];A&&Math.hypot(A.x-S,A.y-E)<.7&&i(A.piece)}})})}function g2(){const[o,e]=We.useState("lobby"),[i,s]=We.useState("ludo"),[l,u]=We.useState("royal"),[h,d]=We.useState(4),[g,m]=We.useState("ai"),[_,p]=We.useState("3D"),[y,S]=We.useState(1),[E,A]=We.useState(null),[M,x]=We.useState(),[z,L]=We.useState(!1),[D,H]=We.useState(!1),[I,P]=We.useState(!1),[X,w]=We.useState(0),[C,N]=We.useState(""),[Y,it]=We.useState(!0),st=We.useRef(null),rt=We.useRef(null);We.useEffect(()=>(f2().then(x).catch(()=>N("Saved games unavailable in this browser.")),()=>{st.current&&clearTimeout(st.current)}),[]),We.useEffect(()=>{E&&(x(E),u2(E).catch(()=>N("Unable to save locally.")))},[E]);const G=()=>{if(Y)try{const Z=rt.current??new AudioContext;rt.current=Z,Z.resume();const xt=Z.createOscillator(),At=Z.createGain();xt.type="triangle",xt.frequency.setValueAtTime(380,Z.currentTime),xt.frequency.exponentialRampToValueAtTime(160,Z.currentTime+.12),At.gain.setValueAtTime(.08,Z.currentTime),At.gain.exponentialRampToValueAtTime(.001,Z.currentTime+.15),xt.connect(At),At.connect(Z.destination),xt.start(),xt.stop(Z.currentTime+.16)}catch{}},$=Z=>{A(xt=>xt&&Ov(xt,Z)),G()},W=()=>{if(!E||E.phase!=="roll"||I)return;const Z=ME(E);P(!0),G(),st.current=setTimeout(()=>{A(xt=>xt&&Ov(xt,{type:"roll",dice:Z})),P(!1)},420)};We.useEffect(()=>{if(!E||o!=="game"||!E.players[E.active].bot||I||z||D)return;const Z=setTimeout(()=>{if(E.phase==="roll")W();else if(E.phase==="select"){const xt=er(E);xt.length&&$({type:"move",piece:xt[0]})}else E.phase==="buy"&&$({type:"buy",accept:E.players[E.active].cash>500})},620);return()=>clearTimeout(Z)},[E,o,I,z,D]);const vt=Z=>{s(Z),u(d2[Z]),d(4),e("setup")},Mt=()=>{st.current&&clearTimeout(st.current),P(!1),H(!1),N(""),A(SE({game:i,theme:l,players:h,mode:g,view:_,purchaseCycles:y})),e("game")},Ht=()=>{M&&(A(M),p(M.config.view),e("game"))};We.useEffect(()=>{o==="game"&&E&&E.config.view!==_&&A(Z=>Z&&{...Z,config:{...Z.config,view:_}})},[o,_,E?.config.view]);const ae=()=>{st.current&&clearTimeout(st.current),P(!1),e("lobby"),H(!1)},fe=Qp(o==="game"&&E?E.config.theme:l),F=E?.players[E.active],ht=!!E&&!F?.bot&&!I,et=Z=>{ht&&E?.phase==="select"&&er(E).includes(Z)&&$({type:"move",piece:Z})};let lt=E&&E.pending!==null?Du(E.config.theme)[E.pending]:null;return _t.jsxs("main",{className:"app "+o+" theme-"+fe.id,style:{"--theme-accent":fe.accent,"--theme-dark":fe.dark,"--theme-ground":fe.ground,"--theme-sky":fe.sky},children:[o==="lobby"&&_t.jsxs(_t.Fragment,{children:[_t.jsxs("header",{className:"lobby-header",children:[_t.jsxs("div",{className:"brand",children:["BOARD",_t.jsx("span",{children:"VERSE"}),_t.jsx("small",{children:"TABLETOP WORLDS"})]}),_t.jsx("button",{className:"icon-carved",onClick:()=>L(!0),"aria-label":"Settings",children:"⚙"})]}),_t.jsxs("section",{className:"world-picker","aria-label":"Select game",children:[_t.jsx("div",{className:"world-art","aria-hidden":"true"}),h2.map((Z,xt)=>_t.jsxs("button",{className:"world-gate gate-"+Z,onClick:()=>vt(Z),children:[_t.jsx("span",{className:"world-name",children:hl[Z].name}),_t.jsx("small",{children:hl[Z].desc}),_t.jsx("span",{className:"world-arrow",children:"▶"})]},Z))]}),_t.jsxs("footer",{className:"lobby-foot",children:[M&&M.phase!=="done"?_t.jsx("button",{className:"carved secondary",onClick:Ht,children:"↻ Continue Match"}):_t.jsx("span",{}),_t.jsx("span",{className:"build-stamp",children:"FOUNDATION BUILD · 0.1.0"})]})]}),o==="setup"&&_t.jsxs(_t.Fragment,{children:[_t.jsxs("header",{className:"page-header",children:[_t.jsx("button",{className:"icon-carved",onClick:ae,"aria-label":"Back",children:"‹"}),_t.jsx("h1",{children:hl[i].name}),_t.jsx("button",{className:"icon-carved",onClick:()=>L(!0),"aria-label":"Settings",children:"⚙"})]}),_t.jsxs("div",{className:"setup-layout",children:[_t.jsxs("section",{className:"theme-preview preview-"+i,children:[_t.jsx("div",{className:"preview-art"}),_t.jsxs("div",{className:"preview-caption",children:[_t.jsx("h2",{children:fe.name}),_t.jsx("p",{children:fe.sub})]})]}),_t.jsxs("section",{className:"setup-scroll parchment",children:[_t.jsx("h2",{children:"Prepare the table"}),_t.jsx("label",{children:"Play mode"}),_t.jsx("div",{className:"choice-row",children:["ai","local"].map(Z=>_t.jsx("button",{className:g===Z?"chosen":"",onClick:()=>m(Z),children:Z==="ai"?"🤖  vs AI":"Local Multiplayer"},Z))}),_t.jsx("label",{children:"Players"}),_t.jsx("div",{className:"choice-row",children:Array.from({length:hl[i].max-1},(Z,xt)=>xt+2).map(Z=>_t.jsx("button",{className:Z===h?"chosen":"",onClick:()=>d(Z),children:Z},Z))}),_t.jsx("label",{children:"World theme"}),_t.jsx("div",{className:"theme-options",children:Vy.filter(Z=>Z.game===i).map(Z=>_t.jsxs("button",{className:l===Z.id?"chosen":"",style:{"--swatch":Z.ground},onClick:()=>u(Z.id),children:[_t.jsx("span",{className:"theme-swatch"}),Z.name]},Z.id))}),_t.jsx("label",{children:"View"}),_t.jsx("div",{className:"choice-row",children:["2D","3D"].map(Z=>_t.jsx("button",{className:_===Z?"chosen":"",onClick:()=>p(Z),children:Z},Z))}),i==="property"&&_t.jsxs(_t.Fragment,{children:[_t.jsx("label",{children:"Purchase after board cycles"}),_t.jsx("div",{className:"choice-row",children:[0,1,2].map(Z=>_t.jsx("button",{className:y===Z?"chosen":"",onClick:()=>S(Z),children:Z===0?"Immediate":Z},Z))}),_t.jsx("p",{className:"hint",children:"Economy prototype: purchase, rent and cycle income. Full card, auction, and development rules follow in JOB 03."})]}),_t.jsx("p",{className:"hint",children:"Foundation ruleset · local play. Online rooms and additional rule modes are not enabled in this build."}),_t.jsx("button",{className:"carved play",onClick:Mt,children:"▶  Start Game"})]})]})]}),o==="game"&&E&&_t.jsxs(_t.Fragment,{children:[_t.jsxs("header",{className:"game-header",children:[_t.jsx("button",{className:"icon-carved",onClick:ae,"aria-label":"Return to lobby",children:"‹"}),_t.jsxs("div",{className:"game-name",children:[_t.jsx("strong",{children:hl[E.config.game].name}),_t.jsx("small",{children:fe.name})]}),_t.jsxs("div",{className:"view-switch",children:[_t.jsx("button",{className:_==="2D"?"chosen":"",onClick:()=>p("2D"),children:"2D"}),_t.jsx("button",{className:_==="3D"?"chosen":"",onClick:()=>p("3D"),children:"3D"})]}),_t.jsx("button",{className:"icon-carved",title:"Reset camera",onClick:()=>w(Z=>Z+1),children:"↻"}),_t.jsx("button",{className:"icon-carved",onClick:()=>L(!0),"aria-label":"Settings",children:"⚙"})]}),_t.jsx("div",{className:"player-rail",children:E.players.map(Z=>_t.jsxs("div",{className:"player-ticket "+(Z.id===E.active?"active":""),style:{"--player-color":zu(E,Z.id)},children:[_t.jsx("span",{className:"token-avatar",children:Z.bot?"♟":Z.name[0]}),_t.jsxs("div",{children:[_t.jsx("strong",{children:Z.name}),_t.jsx("small",{children:E.config.game==="property"?Z.cash+" CR":E.config.game==="snakes"?"Square "+Z.pieces[0]:Z.pieces.filter(xt=>xt===56).length+" / 4 Home"})]}),Z.id===E.active&&_t.jsx("span",{className:"turn-arrow",children:"◀"})]},Z.id))}),_t.jsxs("section",{className:"play-area",children:[_t.jsx(m2,{state:E,view:_,onMove:et,onFallback:()=>{p("2D"),N("3D unavailable. Switched to 2D.")},reset:X},E.config.game+E.config.theme),lt&&E.phase==="buy"&&_t.jsxs("aside",{className:"property-deed parchment",children:[_t.jsx("small",{children:"PROPERTY DEED"}),_t.jsx("h2",{children:lt.name}),_t.jsxs("strong",{children:[lt.price," CR"]}),_t.jsxs("p",{children:[F?.name," may purchase this property."]}),_t.jsxs("div",{className:"choice-row",children:[_t.jsx("button",{disabled:!ht,onClick:()=>$({type:"buy",accept:!1}),children:"Decline"}),_t.jsx("button",{className:"chosen",disabled:!ht,onClick:()=>$({type:"buy",accept:!0}),children:"Purchase"})]})]}),E.phase==="done"&&_t.jsxs("aside",{className:"property-deed parchment",children:[_t.jsx("small",{children:"VICTORY"}),_t.jsxs("h2",{children:[E.players[E.winner].name," wins!"]}),_t.jsx("button",{className:"carved",onClick:ae,children:"Return to lobby"})]})]}),_t.jsxs("footer",{className:"game-toolbar",children:[_t.jsx("button",{className:"icon-carved history-button",onClick:()=>H(!D),title:"Match history",children:"☰"}),_t.jsxs("div",{className:"turn-info",children:[_t.jsx("strong",{children:E.phase==="done"?"Match complete":F?.name+(F?.bot?" is thinking…":"'s turn")}),_t.jsx("small",{children:E.phase==="select"?"Choose a highlighted legal piece":E.phase==="buy"?"Purchase decision":E.log[0]})]}),E.phase==="select"&&ht&&_t.jsx("div",{className:"piece-buttons",children:er(E).map(Z=>_t.jsx("button",{className:"mini-token",onClick:()=>et(Z),"aria-label":"Move piece "+(Z+1),children:Z+1},Z))}),_t.jsxs("button",{className:"roll-control "+(I?"rolling":""),disabled:!ht||E.phase!=="roll",onClick:W,children:[_t.jsx("span",{className:"dice-set",children:Array.from({length:E.config.game==="property"?2:1},(Z,xt)=>_t.jsx(p2,{n:E.dice[xt]??6},xt))}),_t.jsx("strong",{children:"ROLL"})]})]}),D&&_t.jsxs("aside",{className:"history-sheet parchment",children:[_t.jsx("button",{className:"close",onClick:()=>H(!1),children:"×"}),_t.jsx("h2",{children:"Match history"}),E.log.map((Z,xt)=>_t.jsx("p",{children:Z},xt))]})]}),C&&_t.jsxs("div",{className:"notice",children:[C,_t.jsx("button",{onClick:()=>N(""),children:"×"})]}),z&&_t.jsx("div",{className:"modal-shade",children:_t.jsxs("section",{className:"settings parchment",children:[_t.jsx("button",{className:"close",onClick:()=>L(!1),children:"×"}),_t.jsx("h2",{children:"Settings"}),_t.jsx("label",{children:"Board view"}),_t.jsx("div",{className:"choice-row",children:["2D","3D"].map(Z=>_t.jsx("button",{className:Z===_?"chosen":"",onClick:()=>p(Z),children:Z},Z))}),_t.jsxs("label",{className:"sound-line",children:[_t.jsx("span",{children:"Sound effects"}),_t.jsx("input",{type:"checkbox",checked:Y,onChange:Z=>it(Z.target.checked)})]}),_t.jsx("p",{className:"hint",children:"Foundation build · game rules are fixed for the active match."}),_t.jsx("button",{className:"carved",onClick:()=>L(!1),children:"Done"})]})})]})}vE.createRoot(document.getElementById("root")).render(_t.jsx(g2,{}));"serviceWorker"in navigator&&window.addEventListener("load",()=>navigator.serviceWorker.register("/sw.js").catch(console.warn));
