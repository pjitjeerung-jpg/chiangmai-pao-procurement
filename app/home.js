/* แบบ ก: แอปมือถือ หน้าแรกเป็นฟีดสรุปวันนี้ */
window.VIEWS={home(){
 const U=window.U,D=U.D,S=U.S,{esc,mb,num,thd}=U;
 const open=S.proj.filter(p=>p.open),hiF=D.findings.filter(f=>f.level==='สูง').sort((a,b)=>b.total-a.total);
 const hiP=S.proj.filter(p=>p.level==='สูง'&&!p.open);
 const sel=S.by['คัดเลือก']||[0,0],b69=D.budget.filter(b=>b.fy==='2569'&&b.status!=='ได้ผู้ชนะแล้ว');
 const B70=D.budget.filter(b=>b.fy==='2570'),won=B70.filter(b=>b.status==='ได้ผู้ชนะแล้ว').length;
 const tile=(h,ic,t,s)=>`<a class="tile" href="#${h}"><svg viewBox="0 0 24 24" aria-hidden="true">${ic}</svg><b>${t}</b><span>${s}</span></a>`;
 U.H(`<div class="wrap app-home">
  <div class="hello"><div><p class="meta" style="margin:0">อัปเดตเช้านี้ ${thd(S.upd)}</p><h1>วันนี้เงินภาษี อบจ.เชียงใหม่ เป็นยังไงบ้าง</h1></div></div>
  <img class="banner" src="cover.webp" width="1400" height="467" alt="สจ.ชวนส่อง งานจัดซื้อจัดจ้าง ชวนเอ๊ะ">
  <div class="stats">
   <a href="#awards"><b>${mb(S.total)}</b><span>${num(D.awards.length)} งานที่ได้ผู้ชนะแล้ว ปีนี้</span></a>
   <a href="#awards"><b>${Math.round(100*sel[1]/S.total)}%</b><span>ของเงินใช้วิธีเชิญบางเจ้ามาแข่ง</span></a>
   <a href="#tor-open"><b>${open.length}</b><span>ร่างสเปกที่ยังส่งความเห็นได้</span></a>
   <a href="#budget"><b>${won}/${B70.length}</b><span>งบปีนี้ที่ได้ผู้ชนะแล้ว</span></a>
  </div>
  <p class="hint">คำที่มีเส้นประสีส้มข้างใต้ แตะเพื่อดูความหมาย เช่น <button type="button" class="term" data-g="0">ร่าง TOR</button></p>
  ${open.length?`<h2>ยังติชมได้ อย่าพลาด</h2><div class="grid">${open.map(U.projCard).join('')}</div>`:''}
  <h2>ทางลัด</h2>
  <div class="tiles">
   ${tile('tor','<path d="M6 3h9l4 4v14H6z M14 3v5h5 M9 12h7 M9 16h7"/>','ร่างสเปก',`ตรวจแล้ว ${S.proj.length} โครงการ`)}
   ${tile('awards-find','<path d="M12 3 2 20h20z M12 9v5 M12 17v.5"/>','เรื่องที่ควรถาม',`${D.findings.length} ข้อ`)}
   ${tile('awards-win','<path d="M8 4h8v4a4 4 0 0 1-8 0z M12 12v5 M8 20h8"/>','ใครได้งาน',`${num(S.win.size)} ราย`)}
   ${tile('budget','<path d="M4 20V10 M10 20V4 M16 20v-7 M22 20H2"/>','งบปีนี้',`${B70.length} รายการ`)}
   ${tile('budget-69','<path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z M12 7v5l3 3"/>','งบปีที่แล้วค้าง',`${b69.length} รายการ`)}
   ${tile('area','<path d="M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11z M12 8v4"/>','บ้านฉัน','ค้นตามอำเภอ')}
  </div>
  <h2>ต้องจับตา</h2>
  <div class="grid">${hiF.slice(0,4).map(U.findCard).join('')}${hiP.slice(0,2).map(U.projCard).join('')}</div>
  <a class="go" href="#awards-find" style="margin-top:14px">ดูเรื่องที่ควรถามทั้งหมด</a>
 </div>`);
}};
