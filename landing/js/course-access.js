/* Existing platform session / explicitly selected static demo.
 * This is a navigation gate, NOT security for publicly hosted JSON files.
 * Private course delivery requires server-side authorization and private assets.
 */
(function () {
  'use strict';
  function isStaticPreview() {
    try {
      if (window.EuaPlatform?.allowDemo && window.EuaPlatform.allowDemo()) return true;
      return /\.github\.io$/i.test(location.hostname);
    } catch (_) { return false; }
  }
  function markDemo() {
    try { sessionStorage.setItem('eua-demo', '1'); } catch (_) {}
  }
  async function checkAccess({fetchSession, isDemo, staticDemoHost, slug='ai-explorers'}) {
    if (isDemo()) return {allowed:true, demo:true};
    // Public GitHub Pages build has no platform API; it is the labelled static demo.
    if (typeof staticDemoHost === 'function' ? staticDemoHost() : isStaticPreview()) {
      markDemo();
      return {allowed:true, demo:true};
    }
    try {
      const session = await fetchSession('/api/auth/me');
      if (!session.user) return {allowed:false, reason:'login'};
      if (session.user.role === 'admin') return {allowed:true, demo:false};
      const profile = await fetchSession('/api/profile');
      if (profile.courses?.some(c=>c.slug===slug&&c.enrollment_status==='active')) return {allowed:true, demo:false};
      return {allowed:false, reason:'enroll'};
    } catch (error) {
      // No platform server at all (static hosting): open as the labelled demo.
      if (error && error.noServer) { markDemo(); return {allowed:true, demo:true}; }
      return {allowed:false, reason:'login'};
    }
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = {checkAccess};
  if (typeof document === 'undefined') return;
  window.EuaCourseAccess = checkAccess({
    slug:window.EuaCourse?.slug||'ai-explorers',
    isDemo:()=>{try{return sessionStorage.getItem('eua-demo')==='1';}catch(_){return false;}},
    staticDemoHost:isStaticPreview,
    fetchSession:async path=>{
      const response=await fetch(path,{credentials:'same-origin',headers:{Accept:'application/json'}});
      if(!response.ok || !response.headers.get('content-type')?.includes('application/json')){const error=new Error('Session unavailable');error.noServer=Boolean(window.EuaPlatform?.noServer?.(response));throw error;}
      return response.json();
    }
  }).then(result=>{
    if(!result.allowed){
      const page=(location.pathname.split('/').pop()||'course.html');
      const own=window.EuaCourse?.page;
      const next=(page==='handbook.html'?'handbook.html':own&&page===own?own:'course.html')+location.search;
      location.replace(result.reason==='enroll'?'dashboard.html':'login.html?return='+encodeURIComponent(next));
    }
    return result;
  });
}());
