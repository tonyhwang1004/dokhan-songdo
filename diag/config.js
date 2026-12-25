// 진단평가 서버 주소 (구글 스크립트 웹앱). 내 컴퓨터에서 시험할 때는 /api 를 쓴다.
var DIAG_API = /^(127\.0\.0\.1|localhost)$/.test(location.hostname)
  ? '/api'
  : 'https://script.google.com/macros/s/AKfycbyWW0M5H7P_BFJ0sJvXOE2fm4nVrrD4iQ09dlPxLo4-KyzhXEvTcCOkQRl0t47xojwE/exec';
function diagPost(d){ return fetch(DIAG_API,{method:'POST',body:JSON.stringify(d)}).then(function(r){ return r.json(); }); }
function esc(s){ return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];}); }
function norm(v){ return String(v==null?'':v).normalize('NFKC').replace(/\s/g,''); }
