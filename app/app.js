/* เส้นทางเงินภาษี: plain-language view of the full procurement dashboard.
   Data files are the same JSON files as the full dashboard: projects, issues, leads, awards, findings, budget. */
{
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const num=n=>Math.round(n||0).toLocaleString('th-TH');
const baht=n=>num(n)+' บาท';
const mb=n=>((n||0)/1e6).toLocaleString('th-TH',{maximumFractionDigits:1})+' ล้านบาท';
const thd=s=>{if(!s)return'';const[y,m,d]=String(s).slice(0,10).split('-').map(Number);if(!d)return s;return new Date(y,m-1,d).toLocaleDateString('th-TH',{day:'numeric',month:'short',year:'numeric'})};
const now=new Date(),TODAY=`${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`;
const dayDiff=s=>{const[y,m,d]=s.split('-').map(Number);const[a,b,c]=TODAY.split('-').map(Number);return Math.round((new Date(y,m-1,d)-new Date(a,b-1,c))/864e5)};
const url=u=>/^https:\/\//.test(u||'')?esc(u):'';
const link=(u,t)=>url(u)?`<a href="${url(u)}">${esc(t)}</a>`:'';

/* ---------- plain words ---------- */
const METHOD={'คัดเลือก':'เชิญบางเจ้ามาแข่ง','เฉพาะเจาะจง':'เลือกเจ้าเดียว','อื่นๆ':'วิธีอื่น'};
const LEVEL={'สูง':'ควรรีบดู','กลาง':'น่าถาม','เฝ้าดู':'เฝ้าดูไว้'};
const STATUS={'ยืนยันแล้ว':'ตรวจกับเอกสารแล้ว','ต้องถามต่อ':'ต้องขอคำตอบเพิ่ม'};
const BST={'ได้ผู้ชนะแล้ว':'ได้ผู้ชนะแล้ว','กำลังจัดซื้อ':'กำลังจัดซื้อ','ไม่พบประกาศ':'ยังไม่เห็นประกาศ'};
const FKIND={'ซื้อ/จ้างซ้ำวงเงินใกล้เพดาน':['ซื้อซ้ำๆ ครั้งละเกือบ 5 แสน','ของชนิดเดียวกัน ซื้อถี่ๆ แบบเลือกเจ้าเดียว แต่ละครั้งต่ำกว่าเพดาน 500,000 บาทเล็กน้อย ถ้ารวมกันเป็นก้อนใหญ่ ปกติควรเปิดประมูล จึงควรถามว่าเป็นการซอยงาน (แบ่งซื้อแบ่งจ้าง) หรือไม่ บางกรณีอาจมีเหตุผล เช่น ต้องซื้อตามใช้จริง'],
 'วิธีคัดเลือก วงเงินสูง ผู้ชนะซ้ำ':['เชิญบางเจ้ามาแข่ง แล้วได้งานซ้ำ','งานที่หน่วยงานเลือกเชิญผู้รับเหมาเอง (วิธีคัดเลือก) และบริษัทเดิมได้งานหลายครั้ง วิธีนี้ใช้ได้เฉพาะเหตุตามกฎหมาย จึงควรถามว่าแต่ละงานใช้เหตุอะไร เชิญใครบ้าง'],
 'เฉพาะเจาะจงเกิน 5 แสน':['เลือกเจ้าเดียว เกิน 5 แสน','ปกติเลือกเจ้าเดียวได้เมื่อครั้งหนึ่งไม่เกิน 500,000 บาท ถ้าเกินต้องเข้าเหตุพิเศษ เช่น มีผู้ทำได้รายเดียว หรือเร่งด่วน แต่ประกาศไม่ได้บอกเหตุผล']};
const LK={'สิ่งที่ต้องรู้':'สิ่งที่ต้องรู้','ร่างความเห็น':'ตัวอย่างความเห็นที่ส่งได้','ข้อที่ปกติ':'ข้อที่ตรวจแล้วไม่มีปัญหา','ระเบียบ':'กฎที่เกี่ยวข้อง','เอกสารต้นทาง':'เอกสารที่ใช้ตรวจ','เอกสารที่ควรขอ':'เอกสารที่ควรขอจาก อบจ.','โครงการเปรียบเทียบ':'ที่อื่นซื้อของแบบเดียวกัน','ข้อมูลตลาด':'ราคาในตลาด','คำถาม':'คำถามที่ยังค้าง','ข้อที่เกี่ยวข้อง':'เรื่องที่เกี่ยวกัน'};
const AMP=['เมืองเชียงใหม่','จอมทอง','แม่แจ่ม','เชียงดาว','ดอยสะเก็ด','แม่แตง','แม่ริม','สะเมิง','ฝาง','แม่อาย','พร้าว','สันป่าตอง','สันกำแพง','สันทราย','หางดง','ฮอด','ดอยเต่า','อมก๋อย','สารภี','เวียงแหง','ไชยปราการ','แม่วาง','แม่ออน','ดอยหล่อ','กัลยาณิวัฒนา'];

/* ---------- glossary: dotted words open a plain explanation ---------- */
const G=[
 ['ร่าง TOR|TOR','TOR','ย่อมาจาก Terms of Reference คือ "ใบสั่งของ" ที่บอกว่าจะซื้ออะไร สเปกแบบไหน ใครมีสิทธิ์เสนอราคา ส่วน "ร่าง TOR" คือฉบับร่างที่เปิดให้ประชาชนติชมก่อนประกาศจริง อย่างน้อย 3 วันทำการ งานเกิน 5 ล้านบาทต้องเปิดเสมอ'],
 ['ราคากลาง','ราคากลาง','ราคาที่หน่วยงานคำนวณไว้ว่างานนี้ "ควร" ราคาเท่าไร ใช้เป็นเพดานเทียบกับราคาที่ผู้รับเหมาเสนอ'],
 ['วงเงินงบประมาณ|วงเงิน','วงเงิน','จำนวนเงินที่ได้รับอนุมัติให้ใช้กับงานนั้น'],
 ['e-bidding|ประกวดราคาอิเล็กทรอนิกส์|ประกวดราคา','e-bidding','"เปิดประมูลให้ทุกคนแข่ง" ประกาศบนระบบออนไลน์ ใครคุณสมบัติครบก็ยื่นราคาได้ ใครเสนอถูกสุดและผ่านเกณฑ์ได้งาน เป็นวิธีปกติสำหรับงานใหญ่'],
 ['วิธีคัดเลือก|คัดเลือก','วิธีคัดเลือก','"เชิญบางเจ้ามาแข่ง" หน่วยงานเลือกเชิญผู้รับเหมาเองอย่างน้อย 3 ราย คนนอกเข้าแข่งไม่ได้ ใช้ได้เฉพาะเหตุที่กฎหมายเขียนไว้ (พ.ร.บ.จัดซื้อจัดจ้าง ม.56(1)) เช่น เปิดประมูลแล้วไม่มีใครมา หรือเร่งด่วน'],
 ['วิธีเฉพาะเจาะจง|เฉพาะเจาะจง','วิธีเฉพาะเจาะจง','"เลือกเจ้าเดียว" ตกลงราคากับผู้ขายรายเดียว ไม่มีการแข่ง ปกติใช้ได้เมื่อซื้อครั้งหนึ่งไม่เกิน 500,000 บาท (ม.56(2)(ข)) ถ้าเกินต้องเข้าเหตุพิเศษ'],
 ['ข้อบัญญัติงบประมาณ|ข้อบัญญัติ','ข้อบัญญัติงบประมาณ','"กฎหมายงบประมาณ" ของ อบจ. ที่สภา อบจ. อนุมัติทุกปี บอกว่าเงินแต่ละก้อนใช้ทำอะไร ถ้าจะเปลี่ยนไปใช้อย่างอื่นหรือเปลี่ยนสเปกต้องขอสภา'],
 ['กันเงิน','กันเงิน','เมื่อสิ้นปีงบแล้วยังไม่ได้ทำสัญญา ขอสภาเก็บเงินไว้ใช้ปีถัดไปได้ไม่เกิน 1 ปี ขยายได้อีกไม่เกิน 1 ปี ถ้าไม่ขอ เงินจะตกไป'],
 ['ก่อหนี้','ก่อหนี้','ทำสัญญาหรือสั่งซื้อแล้ว คือผูกพันว่าต้องจ่ายเงิน'],
 ['e-GP','e-GP','เว็บไซต์กลางของกรมบัญชีกลาง ที่หน่วยงานรัฐต้องลงประกาศจัดซื้อจัดจ้างทุกขั้น ใครก็เข้าไปดูได้'],
 ['W2','W2','แบบประกาศผลผู้ชนะในระบบ e-GP บอกชื่อผู้ชนะ ราคา และวิธีที่ใช้'],
 ['ACT Ai','ACT Ai','ฐานข้อมูลจัดซื้อจัดจ้างทั่วประเทศ ที่องค์กรต่อต้านคอร์รัปชัน (ประเทศไทย) รวบรวมไว้ ใช้เทียบราคากับหน่วยงานอื่นและดูข้อมูลบริษัท'],
 ['ม\\.56|มาตรา 56','มาตรา 56','มาตรา 56 ของ พ.ร.บ.จัดซื้อจัดจ้าง 2560 บอกว่าเมื่อไรใช้วิธีคัดเลือกได้ (56(1)) และเมื่อไรใช้วิธีเฉพาะเจาะจงได้ (56(2)) เช่น 56(2)(ข) คือครั้งหนึ่งไม่เกิน 500,000 บาท'],
 ['พ\\.ร\\.บ\\.จัดซื้อจัดจ้าง(?:ฯ)?|พ\\.ร\\.บ\\.การจัดซื้อจัดจ้าง','พ.ร.บ.จัดซื้อจัดจ้าง','พ.ร.บ.การจัดซื้อจัดจ้างและการบริหารพัสดุภาครัฐ พ.ศ. 2560 กฎหมายหลักว่าหน่วยงานรัฐซื้อของต้องทำอย่างไร'],
 ['ระเบียบ กค\\.|ระเบียบกระทรวงการคลัง','ระเบียบกระทรวงการคลัง','ระเบียบกระทรวงการคลังว่าด้วยการจัดซื้อจัดจ้างฯ พ.ศ. 2560 รายละเอียดขั้นตอนตาม พ.ร.บ. เช่น ต้องประกาศกี่วัน ต้องทำเอกสารอะไร'],
 ['รายงานขอซื้อขอจ้าง|รายงานขอจ้าง|รายงานขอซื้อ','รายงานขอซื้อขอจ้าง','เอกสารที่เจ้าหน้าที่ต้องทำก่อนซื้อทุกครั้ง บอกเหตุผล วงเงิน และวิธีที่ใช้ (ระเบียบกระทรวงการคลัง ข้อ 22) ไม่ได้เผยแพร่ ต้องขอดูจากหน่วยงาน'],
 ['คณะกรรมการตรวจรับ|กรรมการตรวจรับ','คณะกรรมการตรวจรับ','กลุ่มเจ้าหน้าที่ที่ตรวจว่างานหรือของที่ส่งมาตรงตามสัญญาก่อนจ่ายเงิน'],
 ['สตง\\.','สตง.','สำนักงานการตรวจเงินแผ่นดิน หน่วยงานอิสระที่ตรวจการใช้เงินของรัฐ'],
 ['แบ่งซื้อแบ่งจ้าง|แบ่งซื้อ','แบ่งซื้อแบ่งจ้าง','การซอยงานก้อนใหญ่เป็นก้อนเล็กเพื่อใช้วิธีที่ง่ายกว่า เช่น เลือกเจ้าเดียว ระเบียบห้ามไว้ถ้าทำเพื่อเลี่ยงการแข่งขัน'],
 ['บก\\.01','บก.01','แบบฟอร์มสรุปการคำนวณราคากลางงานก่อสร้าง บอกปริมาณงานและวงเงินที่ได้รับ'],
 ['ครุภัณฑ์','ครุภัณฑ์','ของที่ใช้ได้นาน เช่น รถ เครื่องมือ คอมพิวเตอร์ จอ'],
 ['ประกาศเชิญชวน','ประกาศเชิญชวน','ประกาศจริงที่เปิดรับผู้เสนอราคา ออกหลังร่าง TOR'],
 ['เงินสะสม','เงินสะสม','เงินเก็บของ อบจ. ที่สะสมจากปีก่อนๆ จะนำมาใช้ต้องได้รับอนุมัติจากสภา'],
 ['เงินอุดหนุน','เงินอุดหนุน','เงินที่รัฐบาลส่วนกลางโอนมาให้ อบจ. ใช้ตามวัตถุประสงค์ที่กำหนด'],
 ['ประกาศผู้ชนะ','ประกาศผู้ชนะ','ประกาศที่บอกว่าใครได้งาน ด้วยราคาเท่าไร ใช้วิธีไหน เป็นเอกสารสาธารณะ'],
];
/* law citations (same sources and PDF pages as the full dashboard) */
const LAW={
 ppa:{u:"https://www.gprocurement.go.th/wps/wcm/connect/f764eeef-c414-45cc-8e84-5cbf8eb398ca/%E0%B8%9E%E0%B8%A3%E0%B8%9A+%E0%B8%88%E0%B8%B1%E0%B8%94%E0%B8%8B%E0%B8%B7%E0%B9%89%E0%B8%AD%E0%B8%88%E0%B8%B1%E0%B8%94%E0%B8%88%E0%B9%89%E0%B8%B2%E0%B8%87+%E0%B8%9B%E0%B8%A3%E0%B8%B0%E0%B8%81%E0%B8%B2%E0%B8%A8%E0%B8%A3%E0%B8%B2%E0%B8%8A%E0%B8%81%E0%B8%B4%E0%B8%88%E0%B8%88%E0%B8%B2+24+%E0%B8%81%E0%B8%9E+2560.pdf?MOD=AJPERES",p:[1, 1, 1, 1, 3, 4, 4, 5, 6, 6, 6, 6, 6, 7, 7, 7, 7, 7, 8, 8, 9, 9, 9, 9, 10, 11, 11, 11, 11, 12, 12, 12, 13, 13, 13, 13, 14, 14, 14, 15, 15, 15, 15, 16, 16, 16, 16, 17, 17, 17, 18, 18, 18, 19, 19, 19, 20, 21, 21, 21, 21, 21, 22, 22, 22, 23, 23, 24, 24, 24, 25, 25, 25, 26, 26, 26, 27, 27, 27, 27, 27, 28, 28, 28, 28, 28, 28, 28, 29, 29, 29, 29, 29, 30, 30, 30, 31, 31, 31, 31, 32, 32, 32, 33, 33, 33, 34, 34, 34, 35, 35, 35, 35, 35, 35, 36, 36, 36, 36, 37, 37, 37, 38, 38, 38, 39, 39, 40, 40, 41, 41, 41],n:'พ.ร.บ.การจัดซื้อจัดจ้างและการบริหารพัสดุภาครัฐ พ.ศ. 2560 (ราชกิจจานุเบกษา เล่ม 134 ตอนที่ 24 ก) จากเว็บไซต์กรมบัญชีกลาง'},
 mof:{u:"https://www.gprocurement.go.th/wps/wcm/connect/04245445-9e18-49c6-bb05-dca65ecbaffe/%E0%B8%A3%E0%B8%B0%E0%B9%80%E0%B8%9A%E0%B8%B5%E0%B8%A2%E0%B8%9A%E0%B8%81%E0%B8%A3%E0%B8%B0%E0%B8%97%E0%B8%A3%E0%B8%A7%E0%B8%87%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%84%E0%B8%A5%E0%B8%B1%E0%B8%87+%E0%B8%9E%E0%B8%A82560.pdf?MOD=AJPERES",p:[1, 1, 1, 1, 4, 4, 4, 5, 5, 5, 5, 6, 6, 6, 6, 7, 8, 8, 8, 8, 8, 9, 10, 10, 10, 10, 11, 11, 11, 11, 12, 12, 12, 12, 13, 13, 13, 13, 14, 14, 14, 14, 15, 15, 16, 16, 16, 17, 17, 17, 17, 18, 18, 18, 18, 20, 20, 21, 21, 21, 22, 22, 22, 22, 22, 22, 23, 23, 23, 23, 23, 24, 24, 24, 24, 25, 25, 25, 26, 26, 26, 26, 27, 27, 27, 28, 28, 28, 28, 28, 29, 29, 29, 29, 30, 30, 30, 31, 31, 31, 31, 32, 32, 32, 33, 33, 33, 33, 34, 34, 34, 34, 34, 35, 35, 36, 36, 37, 37, 37, 38, 38, 39, 39, 39, 39, 40, 40, 40, 40, 41, 41, 41, 41, 41, 42, 42, 42, 42, 42, 43, 43, 43, 43, 44, 44, 45, 45, 45, 46, 47, 47, 47, 47, 47, 49, 49, 49, 49, 49, 50, 50, 51, 51, 51, 51, 52, 53, 53, 53, 54, 54, 55, 55, 55, 56, 57, 57, 58, 59, 59, 59, 60, 60, 60, 60, 60, 61, 61, 61, 62, 62, 63, 63, 63, 63, 64, 64, 65, 65, 65, 65, 66, 66, 66, 66, 66, 66, 67, 67, 67, 67, 67, 68, 68, 69, 69, 70, 70, 70, 70, 71, 71],n:'ระเบียบกระทรวงการคลังว่าด้วยการจัดซื้อจัดจ้างและการบริหารพัสดุภาครัฐ พ.ศ. 2560 (ราชกิจจานุเบกษา เล่ม 134 ตอนพิเศษ 210 ง) จากเว็บไซต์กรมบัญชีกลาง · ฉบับต้นปี 2560 ควรตรวจฉบับแก้ไขเพิ่มเติมด้วย'},
 mr:{u:'https://www.gprocurement.go.th/wps/portal/egp/Ministerial_Regulation/04_Not_settled_into_a_Written_Agreement',n:'กฎกระทรวงกำหนดวงเงินการจัดซื้อจัดจ้างพัสดุโดยวิธีเฉพาะเจาะจงฯ พ.ศ. 2560 (ข้อ 1: ไม่เกิน 500,000 บาท) จากเว็บไซต์กรมบัญชีกลาง'},
 bud:{u:'https://saithong-sakaeo.go.th/fileupload/7172614051.PDF',pg:{29:6,30:6},n:'ระเบียบกระทรวงมหาดไทยว่าด้วยวิธีการงบประมาณขององค์กรปกครองส่วนท้องถิ่น พ.ศ. 2563 (สำเนาราชกิจจานุเบกษา เล่ม 137 ตอนพิเศษ 276 ง) จากเว็บไซต์ อบต.ไทรทอง'},
 rcv:{u:'https://donsakcity.go.th/storage/uploads/176888971662.pdf',n:'ระเบียบกระทรวงมหาดไทยว่าด้วยการรับเงิน การเบิกจ่ายเงิน การฝากเงิน การเก็บรักษาเงิน และการตรวจเงินของ อปท. พ.ศ. 2566 (ราชกิจจานุเบกษา เล่ม 140 ตอนพิเศษ 271 ง) ฉบับเรียบเรียงโดยเทศบาลเมืองดอนสัก ข้อ 61, 63 อยู่หน้า 20'},
 oia:{u:'https://infocenter.oic.go.th/FILEWEB/CABINFOCENTER18/DRAWER074/GENERAL/DATA0000/00000009.PDF',n:'พ.ร.บ.ข้อมูลข่าวสารของราชการ พ.ศ. 2540 ฉบับเต็ม จากเว็บไซต์สำนักงานคณะกรรมการข้อมูลข่าวสารของราชการ'}
};
const LAWRE=/(พ\.ร\.บ\.\s?(?:การ)?จัดซื้อจัดจ้างฯ?(?:\s*(?:พ\.ศ\.\s*)?2560)?(?:\s*(?:มาตรา|ม\.)\s?\d+)?|พ\.ร\.บ\.\s?ม\.\s?\d+|(?:มาตรา|ม\.)\s?\d+(?![\d+\-.])|ระเบียบ\s?กค\.\s?2560(?:\s*ข้อ\s*\d+(?:\s*[–-]\s*\d+)?)?|ระเบียบข้อ\s?\d+|ระเบียบงบประมาณ(?:ฯ|\s?อปท\.\s?2563)(?:\s*ข้อ\s*\d+(?:\s*[–-]\s*\d+)?)?|ระเบียบ(?:\s?มท\.\s?ว่าด้วยการ)?รับเงินฯ?(?:\s?อปท\.\s?2566)?(?:\s*ข้อ\s*\d+(?:\s*[–-]\s*\d+)?)?|กฎกระทรวง(?:กำหนด)?วงเงินฯ?(?:\s*(?:พ\.ศ\.\s*)?2560)?|พ\.ร\.บ\.ข้อมูลข่าวสารฯ?(?:\s*2540)?)/g;
const lawUrl=function(s){
  const num=(re)=>{const m=s.match(re);return m?+m[1]:null;};
  const L=LAW;let k,n=null,url,pg=null;
  if(/ข้อมูลข่าวสาร/.test(s)){k='oia';}
  else if(/กฎกระทรวง/.test(s)){k='mr';}
  else if(/รับเงิน/.test(s)){k='rcv';}
  else if(/งบประมาณ/.test(s)){k='bud';n=num(/ข้อ\s*(\d+)/);if(n&&L.bud.pg[n])pg=L.bud.pg[n];}
  else if(/ระเบียบ/.test(s)){k='mof';n=num(/ข้อ\s*(\d+)/);if(n&&L.mof.p[n-1])pg=L.mof.p[n-1];}
  else {k='ppa';n=num(/(?:มาตรา|ม\.)\s?(\d+)/);if(n&&L.ppa.p[n-1])pg=L.ppa.p[n-1];}
  url=L[k].u+(pg?'#page='+pg:'');return {url,title:L[k].n+(n?' · ข้อ/มาตรา '+n+(pg?' (หน้า PDF '+pg+')':''):'')};
};

/* plain meaning of articles that the findings cite most */
const ART=[[/^(?:พ\.ร\.บ\..*)?(?:มาตรา|ม\.)\s?56/,'มาตรานี้บอกว่าเมื่อไรใช้ "เชิญบางเจ้ามาแข่ง" (วิธีคัดเลือก) ได้ และเมื่อไรใช้ "เลือกเจ้าเดียว" (วิธีเฉพาะเจาะจง) ได้ เช่น ซื้อครั้งหนึ่งไม่เกิน 500,000 บาท'],
 [/^(?:พ\.ร\.บ\..*)?(?:มาตรา|ม\.)\s?9(?!\d)/,'มาตรานี้บอกว่าการเขียนสเปก ห้ามเขียนให้ใกล้เคียงยี่ห้อใดยี่ห้อหนึ่ง เว้นแต่มียี่ห้อเดียวจริงๆ'],
 [/^(?:พ\.ร\.บ\..*)?(?:มาตรา|ม\.)\s?66/,'มาตรานี้บอกว่าต้องประกาศผลว่าใครได้งานให้ประชาชนรู้'],
 [/ระเบียบ.*ข้อ\s*22/,'ข้อนี้บอกว่าก่อนซื้อทุกครั้งต้องทำรายงานขอซื้อขอจ้าง บอกเหตุผล วงเงิน และวิธีที่ใช้'],
 [/ระเบียบ.*ข้อ\s*4[56]/,'ข้อนี้ว่าด้วยการเปิดร่าง TOR ให้ประชาชนติชม งานเกิน 5 ล้านต้องเปิด และต้องเปิดอย่างน้อย 3 วันทำการ'],
 [/ระเบียบ.*ข้อ\s*162/,'ข้อนี้กำหนดค่าปรับเมื่อผู้รับจ้างส่งงานช้า'],
 [/ระเบียบ.*ข้อ\s*164/,'ข้อนี้บอกว่าสัญญาตั้งแต่ 1 ล้านบาทต้องส่งสำเนาให้ สตง. และสรรพากรภายใน 30 วัน'],
 [/รับเงิน/,'ระเบียบเรื่องการเงินของท้องถิ่น ข้อ 61 และ 63 ว่าด้วยการกันเงินข้ามปี ต้องได้รับอนุมัติจากสภา เก็บได้ไม่เกิน 1 ปี ขยายได้อีกไม่เกิน 1 ปี'],
 [/งบประมาณ/,'ระเบียบงบประมาณของท้องถิ่น ข้อ 27 ถึง 30 ว่าด้วยการเปลี่ยนแปลงรายการหรือสเปกจากที่สภาอนุมัติ ซึ่งต้องขออนุมัติจากสภา'],
 [/กฎกระทรวง/,'กฎกระทรวงที่กำหนดว่า "เลือกเจ้าเดียว" ได้เมื่อซื้อครั้งหนึ่งไม่เกิน 500,000 บาท'],
 [/ข้อมูลข่าวสาร/,'กฎหมายที่ให้ประชาชนขอดูเอกสารราชการได้']];
const GRE=new RegExp('(?:'+LAWRE.source+')|'+G.map(g=>'('+g[0]+')').join('|'),'g');
const gloss=(s)=>{const used=new Set();let t=esc(s).replace(GRE,(m,law,...a)=>{if(law)return `<button type="button" class="term law" data-law="${m}">${m}</button>`;const i=a.slice(0,G.length).findIndex(x=>x!==undefined);if(i<0||used.has(i))return m;used.add(i);return `<button type="button" class="term" data-g="${i}">${m}</button>`});
 return t.replace(/✅/g,'<span class="ok-i">ยืนยันแล้ว</span>').replace(/❓/g,'<span class="q-i">ยังไม่ยืนยัน</span>')};
document.addEventListener('click',e=>{const b=e.target.closest('.term');if(b){e.preventDefault();const d=$('tipd');d.replaceChildren();
  if(b.dataset.law){const tx=b.dataset.law.replace(/&amp;/g,'&'),r=lawUrl(tx),a=ART.find(x=>x[0].test(tx));$('tipt').textContent=tx;
   if(a){const p=document.createElement('p');p.style.margin='4px 0';p.textContent=a[1];d.append(p)}
   const sm=document.createElement('p');sm.style.cssText='margin:4px 0;font-size:14px;color:#c9d2e6';sm.textContent=r.title;d.append(sm);
   const l=document.createElement('a');l.href=r.url;l.textContent='อ่านตัวกฎหมายฉบับเต็ม ↗';l.style.color='#ffb877';d.append(l);}
  else{const g=G[+b.dataset.g];$('tipt').textContent=g[1];d.textContent=g[2];}
  $('tip').hidden=false;$('tipx').focus();return}
 if(e.target.id==='tipx'||(!e.target.closest('#tip')&&!$('tip').hidden))$('tip').hidden=true});
document.addEventListener('click',e=>{const b=e.target.closest('[data-goto]');if(!b)return;const el=$(b.dataset.goto);if(el){el.open=true;el.scrollIntoView()}});
document.addEventListener('keydown',e=>{if(e.key==='Escape')$('tip').hidden=true});

/* ---------- data ---------- */
let D={};
const FILES=['projects','issues','leads','awards','findings','budget'];
Promise.all(FILES.map(f=>fetch(f+'.json').then(r=>{if(!r.ok)throw f;return r.json()}))).then(a=>{
 FILES.forEach((f,i)=>D[f]=a[i]);prep();route();addEventListener('hashchange',route);
}).catch(()=>{$('app').innerHTML='<div class="wrap" id="load">โหลดข้อมูลไม่สำเร็จ ลองเปิดหน้านี้ใหม่อีกครั้ง</div>'});

const S={};
function prep(){
 const A=D.awards;S.total=A.reduce((s,x)=>s+(x.price||0),0);S.thru=A.reduce((m,x)=>x.posted>m?x.posted:m,'');
 S.upd=[...D.projects.map(p=>p.date),...D.findings.map(f=>f.date||'')].reduce((m,x)=>x>m?x:m,'');
 S.by={};A.forEach(x=>{const k=x.method;(S.by[k]=S.by[k]||[0,0])[0]++;S.by[k][1]+=x.price||0});
 S.near=A.filter(x=>x.method==='เฉพาะเจาะจง'&&x.price>=450000&&x.price<=500000).length;
 /* latest row per project */
 const m=new Map();D.projects.forEach(p=>{const o=m.get(p.pid);if(!o||p.date>o.date)m.set(p.pid,p)});
 const rank={'สูง':0,'กลาง':1,'เฝ้าดู':2};
 S.proj=[...m.values()].map(p=>({...p,open:!!(p.deadline_date&&p.deadline_date>=TODAY)}))
  .sort((a,b)=>(b.open-a.open)||(a.open&&b.open?a.deadline_date.localeCompare(b.deadline_date):0)||(rank[a.level]-rank[b.level])||b.date.localeCompare(a.date));
 S.win=new Map();A.forEach(x=>{const w=x.winner||'ไม่ระบุ';const o=S.win.get(w)||{w,n:0,t:0,m:{}};o.n++;o.t+=x.price||0;o.m[x.method]=(o.m[x.method]||0)+1;S.win.set(w,o)});
 S.types=[...new Set(A.map(x=>x.wtype))].map(t=>({t,n:A.filter(x=>x.wtype===t).length})).sort((a,b)=>b.n-a.n);
}

/* ---------- shared bits ---------- */
const deadline=p=>{if(!p.deadline_date)return p.deadline?`<span class="meta">ปิดรับความเห็น: ${gloss(p.deadline)}</span>`:'';
 const d=dayDiff(p.deadline_date);return d<0?'<span class="pill grey">ปิดรับความเห็นแล้ว</span>':`<span class="pill open">${d===0?'วันนี้วันสุดท้าย':'ส่งความเห็นได้อีก '+d+' วัน'}</span>`};
const projCard=p=>`<a class="card" href="#p-${esc(p.pid)}"><span class="pill l-${esc(p.level)}">${esc(LEVEL[p.level]||p.level)}</span>${deadline(p)}
 <div class="ttl">${esc(p.name)}</div><div class="meta">${p.budget?'วงเงิน '+baht(p.budget)+' · ':''}${esc(p.change||'')} · ตรวจเมื่อ ${thd(p.date)}</div><p style="margin:8px 0 0">${gloss(p.summary)}</p></a>`;
const findCard=f=>`<a class="card" href="#f-${esc(f.fid)}"><span class="pill l-${esc(f.level)}">${esc(LEVEL[f.level]||f.level)}</span><span class="pill navy">${esc((FKIND[f.kind]||[f.kind])[0])}</span>
 <div class="ttl">${esc(f.title)}</div><span class="big">${mb(f.total)}</span><div class="meta">${num(f.n)} ครั้ง · ${thd(f.first)} ถึง ${thd(f.last)}${f.winner?' · '+esc(f.winner):''}</div></a>`;
const awRow=x=>`<div class="card"><div class="ttl" style="font-size:17px">${gloss(x.title)}</div>
 <div class="meta"><span class="pill ${x.method==='คัดเลือก'?'':'navy'}">${esc(METHOD[x.method]||x.method)}</span>ได้งาน: <b>${esc(x.winner)}</b> · ${baht(x.price)} · ประกาศ ${thd(x.posted)}${x.link?' · '+link(x.link,'ดูประกาศจริง'):''}</div></div>`;
const STEPS=[['plan_d','อยู่ในแผน'],['tor_d','ร่างสเปก'],['inv_d','เปิดรับราคา'],['win_d','ได้ผู้ชนะ']];
const budRow=b=>`<div class="card"><span class="pill ${b.status==='ได้ผู้ชนะแล้ว'?'ok':b.status==='กำลังจัดซื้อ'?'':'grey'}">${esc(BST[b.status]||b.status)}</span><span class="pill navy">งบปี ${esc(b.fy)}</span>
 <div class="ttl">${esc(b.title.replace(/^\d+\.\s*/,''))}</div><div class="meta">${gloss(b.sub||b.cat)} · ตั้งไว้ <b>${baht(b.amount)}</b> · ${link(b.src,'ดูในข้อบัญญัติ')}</div>
 <div class="track">${STEPS.map(([k,t])=>`<span class="${b[k]?'on':''}">${t}${b[k]?'<br>'+thd(b[k]):''}</span>`).join('')}${b.cancel_d?`<span class="x">ยกเลิก<br>${thd(b.cancel_d)}</span>`:''}</div>
 ${b.match?`<p class="meta" style="margin-top:8px">ประกาศที่น่าจะตรงกัน: ${gloss(b.match)} ${link(b.link,'ดูประกาศ')}</p>`:''}
 ${b.act_id?`<p class="meta">ข้อมูล ${link('https://procurement.actai.co/project/'+b.act_id,'ACT Ai')}: ${esc(b.act_status||'')}${b.act_contract?' · สัญญา '+baht(b.act_contract):''}</p>`:''}
 ${b.flag?`<div class="flag">${gloss(b.flag)}</div>`:''}</div>`;
const seg=(parts,tot)=>`<div class="seg">${parts.map(([v,c])=>`<i style="width:${tot?(100*v/tot).toFixed(2):0}%;background:${c}"></i>`).join('')}</div>`;
function pager(id,rows,render,n=30){let shown=n;const draw=()=>{$(id).innerHTML=rows.slice(0,shown).map(render).join('')+(rows.length>shown?`<button type="button" class="more" id="${id}-m">ดูเพิ่มอีก ${Math.min(n,rows.length-shown)} รายการ (จาก ${num(rows.length)})</button>`:'');
 const m=$(id+'-m');if(m)m.onclick=()=>{shown+=n;draw()}};draw()}
const chips=(id,opts,cur,cb)=>{const el=$(id);el.innerHTML=opts.map(([v,t])=>`<button type="button" data-v="${esc(v)}" aria-pressed="${v===cur}">${esc(t)}</button>`).join('');
 el.onclick=e=>{const b=e.target.closest('button');if(!b)return;el.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));cb(b.dataset.v)}};
const H=(t)=>{$('app').innerHTML=t;};

/* ---------- views ---------- */
function vHome(){
 const B70=D.budget.filter(b=>b.fy==='2570'),bt=B70.reduce((s,b)=>s+b.amount,0),bs=k=>B70.filter(b=>b.status===k);
 const b69=D.budget.filter(b=>b.fy==='2569'&&b.status!=='ได้ผู้ชนะแล้ว');
 const open=S.proj.filter(p=>p.open),hi=D.findings.filter(f=>f.level==='สูง').sort((a,b)=>b.total-a.total);
 const sel=S.by['คัดเลือก']||[0,0],spec=S.by['เฉพาะเจาะจง']||[0,0];
 const topw=[...S.win.values()].sort((a,b)=>b.t-a.t).slice(0,3);
 H(`<div class="cover"><img src="cover.webp" width="1400" height="467" alt="ปุ้น จิตจีรัง ปิ่นทรายมูล สมาชิกสภา อบจ.เชียงใหม่: สจ.ชวนส่อง งานจัดซื้อจัดจ้าง ชวนเอ๊ะ รู้ทันวิธีการ ดูให้ออกสัญญาณ ร่วมตรวจสอบไปด้วยกัน"></div>
 <section class="intro"><div class="wrap"><div><h1>ตามเงินภาษี จากสภาจนถึงถนนหน้าบ้าน</h1>
  <p>เงินของ อบจ.เชียงใหม่ ต้องผ่าน 5 ด่านก่อนกลายเป็นถนน รถ หรือบริการ แต่ละด่านมีกติกาไว้กันโกง เว็บนี้ตามดูข้อมูลจริงปีงบประมาณ 2570 ทุกเช้า แล้วชี้จุดที่ควรถาม อัปเดตล่าสุด ${thd(S.upd)}</p></div>
  <div class="coin">${mb(S.total)}<small>มูลค่างานที่ประกาศผู้ชนะแล้ว ${num(D.awards.length)} งาน ตั้งแต่ 1 ต.ค. 2569 ถึง ${thd(S.thru)}</small></div></div></section>
 <div class="wrap sec">
  <p class="hint">คำที่มีเส้นประสีส้มข้างใต้ เช่น <button type="button" class="term" data-g="0">ร่าง TOR</button> แตะเพื่อดูความหมายแบบภาษาง่าย</p>
  <section class="step"><div class="dot">1</div><div><h3>ด่าน 1 สภาอนุมัติงบ</h3>
   <p class="lead">ทุกปีสภา อบจ. ออก${gloss('ข้อบัญญัติงบประมาณ')} บอกว่าเงินแต่ละก้อนใช้ทำอะไร ปี 2570 มีงบก่อสร้างและ${gloss('ครุภัณฑ์')} ${num(B70.length)} รายการ รวม ${mb(bt)}</p>
   <div class="grid"><div class="card"><div class="ttl">งบปี 2570 ไปถึงไหนแล้ว</div>${seg([[bs('ได้ผู้ชนะแล้ว').reduce((s,b)=>s+b.amount,0),'var(--navy)'],[bs('กำลังจัดซื้อ').reduce((s,b)=>s+b.amount,0),'var(--or)']],bt)}
     <div class="legend"><span style="--c:var(--navy)">ได้ผู้ชนะ ${bs('ได้ผู้ชนะแล้ว').length}</span><span style="--c:var(--or)">กำลังซื้อ ${bs('กำลังจัดซื้อ').length}</span><span style="--c:var(--line)">ยังไม่เห็น ${bs('ไม่พบประกาศ').length}</span></div><p class="meta" style="margin-top:6px">ปีเพิ่งเริ่ม 1 ต.ค. ยังไม่ผิดปกติ แต่ต้องตามต่อ</p></div>
    <div class="card"><span class="pill">ควรถาม</span><span class="big">${num(b69.length)} รายการ</span><p>งบปี 2569 ที่ยังไม่พบผู้ชนะ รวม ${mb(b69.reduce((s,b)=>s+b.amount,0))} ต้องถามว่าทำสัญญาแล้ว ${gloss('กันเงิน')}ไว้ หรือปล่อยให้ตกไป</p></div></div>
   <p class="lbl" style="margin-top:16px">รายการใหญ่ของปี 2569 ที่ยังซื้อไม่เสร็จ</p><div class="list">${D.budget.filter(b=>b.fy==='2569'&&b.status==='กำลังจัดซื้อ').sort((a,b)=>b.amount-a.amount).slice(0,3).map(budRow).join('')}</div>
   <a class="go" href="#budget">ดูงบทุกรายการ</a></div></section>
  <section class="step"><div class="dot">2</div><div><h3>ด่าน 2 เขียนสเปก</h3>
   <p class="lead">ก่อนซื้อ หน่วยงานเขียน${gloss('ร่าง TOR')}แล้วเปิดให้ประชาชนติชม เราอ่านทุกฉบับ ดูว่าสเปกล็อกยี่ห้อ แพงเกิน หรือผิดจากที่สภาอนุมัติหรือไม่ ตรวจแล้ว ${num(S.proj.length)} โครงการ ${open.length?'ตอนนี้ยังส่งความเห็นได้ '+open.length+' โครงการ':''}</p>
   <div class="grid">${(open.length?open:S.proj).slice(0,3).map(projCard).join('')}</div><a class="go" href="#tor">ดูร่างสเปกทุกโครงการ</a></div></section>
  <section class="step"><div class="dot">3</div><div><h3>ด่าน 3 เลือกวิธีซื้อ</h3>
   <p class="lead">ปกติต้องเปิดประมูลให้ทุกคนแข่ง (${gloss('e-bidding')}) แต่ ${Math.round(100*sel[1]/S.total)}% ของเงินที่มีผู้ชนะแล้วใช้${gloss('วิธีคัดเลือก')} และอีก ${Math.round(100*spec[1]/S.total)}% ใช้${gloss('วิธีเฉพาะเจาะจง')} ในจำนวนนี้ ${num(S.near)} ครั้งราคาอยู่ระหว่าง 450,000 ถึง 500,000 บาท พอดีใต้เพดาน</p>
   ${seg([[sel[1],'var(--or)'],[spec[1],'var(--navy)']],S.total)}<div class="legend"><span style="--c:var(--or)">เชิญบางเจ้า ${mb(sel[1])}</span><span style="--c:var(--navy)">เลือกเจ้าเดียว ${mb(spec[1])}</span><span style="--c:var(--line)">อื่นๆ</span></div>
   <p class="meta" style="margin-top:6px">งานเปิดประมูลใช้เวลาหลายสัปดาห์ ผลมักออกทีหลัง สัดส่วนนี้อาจเปลี่ยนเมื่อมีผลเพิ่ม</p>
   <div class="grid" style="margin-top:12px">${hi.slice(0,3).map(findCard).join('')}</div><a class="go" href="#awards">ดูรูปแบบที่ควรถามทั้ง ${D.findings.length} ข้อ</a></div></section>
  <section class="step"><div class="dot">4</div><div><h3>ด่าน 4 ได้ผู้ชนะ</h3>
   <p class="lead">ใครได้งานบ่อย ได้ไปเท่าไร งานประเภทเดียวกันได้รายเดิมซ้ำไหม</p>
   <div class="grid">${topw.map((w,i)=>`<div class="card"><span class="pill navy">อันดับ ${i+1} ตามมูลค่า</span><div class="ttl">${esc(w.w)}</div><span class="big">${mb(w.t)}</span><div class="meta">${num(w.n)} งาน</div></div>`).join('')}</div>
   <a class="go" href="#awards-win">ดูผู้ได้งานทั้งหมด</a></div></section>
  <section class="step"><div class="dot">5</div><div><h3>ด่าน 5 ส่งงาน ตรวจรับ</h3>
   <p class="lead">ด่านที่คนในพื้นที่เห็นชัดที่สุด ถนนเสร็จจริงไหม ขนาดตรงไหม ค้นงานในหมู่บ้านของคุณ ไปดูของจริง ถ่ายรูปพร้อมวันที่ แล้วคอมเมนต์ที่โพสต์ที่แชร์หน้านี้</p>
   <a class="go" href="#area">ค้นงานในพื้นที่ของฉัน</a> <a class="go sec2" href="https://www.chiangmaipao.go.th/all_egp.php">ดูประกาศบนเว็บ อบจ.</a></div></section>
 </div>`);
}

function vBudget(fy0,st0){
 H(`<div class="wrap sec"><h2>ด่าน 1 งบที่สภาอนุมัติ ไปถึงไหนแล้ว</h2>
  <p class="lead">รายการก่อสร้างและ${gloss('ครุภัณฑ์')}ตั้งแต่ 500,000 บาท จาก${gloss('ข้อบัญญัติงบประมาณ')} ปี 2569 และ 2570 แต่ละรายการบอกว่าไปถึงขั้นไหน และจุดที่ควรถาม</p>
  <details class="box"><summary><span class="ttl">ข้อมูลมาจากไหน และข้อจำกัด</span></summary><div class="in"><p>ยอดงบลงทุนที่แยกได้ตรงกับข้อบัญญัติ (310,802,900 และ 362,936,700 บาท) จับคู่กับประกาศบนเว็บ อบจ. ซึ่งเก็บย้อนหลังได้ถึงราว มี.ค. 2569 และฐานข้อมูล ${gloss('ACT Ai')} การจับคู่ใช้ชื่อหมู่บ้าน หมู่ที่ และประเภทงาน ควรดูชื่อประกาศที่จับคู่ประกอบ "ยังไม่เห็นประกาศ" ไม่ได้แปลว่าไม่ได้ซื้อ อาจซื้อก่อน มี.ค. 2569 หรือชื่อประกาศต่างจากในข้อบัญญัติ</p></div></details>
  <div class="chips" id="fy"></div><div class="kpis" id="bk"></div><div id="bseg"></div>
  <div class="chips" id="bst"></div><div class="chips" id="bcat"></div>
  <label for="bq" class="meta">ค้นหาชื่อรายการ หมู่บ้าน หรือตำบล</label><br><input type="search" id="bq" autocomplete="off" placeholder="เช่น ห้วยบอน, รถ, อาคาร">
  <p id="bsum" class="meta" style="margin-top:10px" aria-live="polite"></p><div class="list" id="blist"></div></div>`);
 let fy=fy0||'2570',st=st0||'',cat='',q='';
 const draw=()=>{const F=D.budget.filter(b=>b.fy===fy),tot=F.reduce((s,b)=>s+b.amount,0);
  const g=k=>F.filter(b=>b.status===k),sm=L=>L.reduce((s,b)=>s+b.amount,0);
  $('bk').innerHTML=`<div><span class="meta">ทั้งหมด</span><b>${num(F.length)}</b>${mb(tot)}</div>`+['ได้ผู้ชนะแล้ว','กำลังจัดซื้อ','ไม่พบประกาศ'].map(k=>`<div><span class="meta">${BST[k]}</span><b>${num(g(k).length)}</b>${mb(sm(g(k)))}</div>`).join('');
  $('bseg').innerHTML=seg([[sm(g('ได้ผู้ชนะแล้ว')),'var(--navy)'],[sm(g('กำลังจัดซื้อ')),'var(--or)']],tot);
  const L=F.filter(b=>(!st||(st==='flag'?!!b.flag:b.status===st))&&(!cat||b.cat===cat)&&(!q||b.title.includes(q)||(b.match||'').includes(q))).sort((a,b)=>!!b.flag-!!a.flag||b.amount-a.amount);
  $('bsum').textContent=`แสดง ${num(L.length)} รายการ รวม ${mb(sm(L))} (เรียงจากรายการที่มีจุดควรถาม แล้วตามมูลค่า)`;pager('blist',L,budRow)};
 chips('fy',[['2570','งบปี 2570 (ปีนี้)'],['2569','งบปี 2569 (ปีที่แล้ว)']],fy,v=>{fy=v;draw()});
 chips('bst',[['','ทุกสถานะ'],['flag','มีจุดที่ควรถาม'],['ได้ผู้ชนะแล้ว','ได้ผู้ชนะแล้ว'],['กำลังจัดซื้อ','กำลังจัดซื้อ'],['ไม่พบประกาศ','ยังไม่เห็นประกาศ']],st,v=>{st=v;draw()});
 chips('bcat',[['','ทุกประเภท'],['ที่ดินและสิ่งก่อสร้าง','ก่อสร้าง ถนน อาคาร'],['ครุภัณฑ์','ครุภัณฑ์ (รถ เครื่องมือ)']],cat,v=>{cat=v;draw()});
 $('bq').oninput=e=>{q=e.target.value.trim();draw()};draw();
}

function vTor(lv0){
 const open=S.proj.filter(p=>p.open);
 H(`<div class="wrap sec"><h2>ด่าน 2 ร่างสเปก (ร่าง TOR)</h2>
  <p class="lead">${gloss('ร่าง TOR')} คือร่างใบสั่งของ ที่เปิดให้ทุกคนติชมก่อนประกาศจริง เราอ่านทุกฉบับแล้วเทียบกับกฎหมาย ราคาตลาด และงบที่สภาอนุมัติ ถ้าเห็นอะไรผิดปกติ ประชาชนส่งความเห็นได้ภายในวันที่กำหนด</p>
  <div class="kpis"><div><span class="meta">ตรวจแล้ว</span><b>${num(S.proj.length)}</b>โครงการ</div><div><span class="meta">ยังส่งความเห็นได้</span><b>${num(open.length)}</b>โครงการ</div><div><span class="meta">ควรรีบดู</span><b>${num(S.proj.filter(p=>p.level==='สูง').length)}</b>โครงการ</div><div><span class="meta">ข้อสังเกตทั้งหมด</span><b>${num(D.issues.length)}</b>ข้อ</div></div>
  <div class="chips" id="tl"></div>
  <details class="box"><summary><span class="ttl">ดูย้อนหลังตามวันที่ตรวจ</span><div class="meta">ระบบตรวจทุกเช้า เลือกวันเพื่อดูว่าวันนั้นพบโครงการอะไร</div></summary><div class="in"><div class="chips" id="td"></div></div></details>
  <p id="tsum" class="meta" aria-live="polite"></p><div class="grid" id="tlist"></div>
  <details class="box" style="margin-top:20px"><summary><span class="ttl">โครงการย้อนหลัง ต.ค. ถึง ธ.ค. 2569 มาจากไหน</span></summary><div class="in"><p>โครงการที่ขึ้นต้นด้วย BF- เป็นข้อมูลย้อนหลังตั้งแต่ต้นปีงบ 1 ต.ค. 2569 สรุปจากประกาศเชิญชวน ราคากลาง ประกาศผู้ชนะ และข้อบัญญัติ ยังไม่ได้อ่าน TOR ฉบับเต็มของกลุ่มนี้</p></div></details></div>`);
 let lv=lv0||'',dt='';const dates=[...new Set(D.projects.map(p=>p.date))].sort().reverse();
 const draw=()=>{const base=dt?D.projects.filter(p=>p.date===dt).map(p=>({...p,open:!!(p.deadline_date&&p.deadline_date>=TODAY)})):S.proj;
  const L=base.filter(p=>!lv||(lv==='open'?p.open:p.level===lv));
  $('tsum').textContent=(dt?'ผลตรวจวันที่ '+thd(dt)+': ':'ทุกโครงการ (ข้อมูลล่าสุดของแต่ละโครงการ): ')+L.length+' โครงการ';
  $('tlist').innerHTML=L.map(p=>projCard(p).replace('href="#p-'+esc(p.pid)+'"','href="#p-'+esc(p.pid)+'--'+p.date+'"')).join('')||'<p>ไม่มีโครงการในกลุ่มนี้</p>'};
 chips('tl',[['','ทั้งหมด'],['open','ยังส่งความเห็นได้'],['สูง','ควรรีบดู'],['กลาง','น่าถาม'],['เฝ้าดู','เฝ้าดูไว้']],lv,v=>{lv=v;draw()});
 chips('td',[['','ล่าสุดทุกโครงการ'],...dates.map(d=>[d,thd(d)+' ('+D.projects.filter(p=>p.date===d).length+')'])],dt,v=>{dt=v;draw()});draw();
}

function leadBlock(L,kinds){const out=[];kinds.forEach(k=>{const r=L.filter(l=>l.kind===k);if(!r.length)return;
 out.push(`<div class="lbl">${esc(LK[k]||k)}</div><div class="leads">${r.map(l=>`<div><b>${gloss(l.title)}</b>${l.detail?gloss(l.detail):''}${l.url?' '+link(l.url,'เปิดดู'):''}${l.goto?` <button type="button" class="copy" data-goto="i-${esc(l.goto.replace(/[^A-Za-z0-9-]/g,'-'))}">ไปที่ข้อ ${esc(l.goto.split('#')[1]||l.goto)}</button>`:''}</div>`).join('')}</div>`)});return out.join('')}
const uniq=L=>{const s=new Set();return L.filter(l=>{const k=l.kind+l.title+l.detail;if(s.has(k))return false;s.add(k);return true})};

function vProject(pid,date){
 const rows=D.projects.filter(p=>p.pid===pid).sort((a,b)=>b.date.localeCompare(a.date));if(!rows.length){vTor();return}
 const p=rows.find(r=>r.date===date)||rows[0],open=!!(p.deadline_date&&p.deadline_date>=TODAY);
 const I=D.issues.filter(i=>i.pid===pid&&i.date===p.date),PL=uniq(D.leads.filter(l=>l.iid===pid));
 const drafts=PL.filter(l=>l.kind==='ร่างความเห็น');
 H(`<div class="wrap sec"><a class="back" href="#tor">‹ กลับไปรายการร่างสเปก</a>
  <div style="margin-top:16px"><span class="pill l-${esc(p.level)}">${esc(LEVEL[p.level]||p.level)}</span>${deadline({...p,open})}<span class="pill navy">${esc(p.change||'')}</span></div>
  <h2>${esc(p.name)}</h2>
  <div class="kpis"><div><span class="meta">วงเงิน</span><b>${p.budget?num(p.budget):'ไม่ระบุ'}</b>บาท</div><div><span class="meta">เงินงบปี</span><b>${esc(p.fund_year||'-')}</b>${p.fund_year&&+p.fund_year<2570?'ใช้เงินข้ามปี':''}</div><div><span class="meta">ประกาศ</span><b style="font-size:24px">${thd(p.posted)||'-'}</b></div><div><span class="meta">ปิดรับความเห็น</span><b style="font-size:24px">${esc(p.deadline||'-')}</b></div></div>
  <p class="lead" style="color:var(--ink)">${gloss(p.summary)}</p>
  <p><b>ข้อแนะนำ:</b> ${esc(p.action||'')} ${link(p.link,'เปิดเอกสารต้นฉบับ')}</p>
  ${rows.length>1?`<p class="meta">ตรวจโครงการนี้ ${rows.length} ครั้ง</p><div class="chips">${rows.map(r=>`<a class="back" ${r.date===p.date?'aria-current="page" style="background:var(--navy);color:#fff"':''} href="#p-${esc(pid)}--${r.date}">${thd(r.date)}</a>`).join('')}</div>`:''}
  ${PL.some(l=>l.kind==='สิ่งที่ต้องรู้')?`<div class="card" style="margin-top:16px">${leadBlock(PL,['สิ่งที่ต้องรู้'])}</div>`:''}
  <h3 style="margin-top:28px">เรื่องที่น่าสงสัย ${I.length} ข้อ</h3>
  <p class="meta"><span class="pill ok">ตรวจกับเอกสารแล้ว</span> เจอในเอกสารจริง · <span class="pill grey">ต้องขอคำตอบเพิ่ม</span> ยังต้องให้หน่วยงานชี้แจง · แตะแต่ละข้อเพื่อดูหลักฐาน</p>
  ${I.map((i,n)=>{const L=uniq(D.leads.filter(l=>l.iid===i.iid));return `<details class="box" id="i-${esc(i.iid.replace(/[^A-Za-z0-9-]/g,'-'))}" ${n===0?'open':''}><summary><span class="pill ${i.status==='ยืนยันแล้ว'?'ok':'grey'}">${esc(STATUS[i.status]||i.status)}</span><span class="meta">ข้อ ${esc(i.num)}</span><div class="ttl">${gloss(i.title)}</div></summary><div class="in">
   <div class="lbl">เจอที่ไหน</div><p>${gloss(i.evidence)}</p><div class="lbl">ทำไมน่าถาม</div><p>${gloss(i.why)}</p>${i.question?`<div class="lbl">คำถามที่ควรถาม</div><p><b>${gloss(i.question)}</b></p>`:''}
   ${leadBlock(L,['ระเบียบ','โครงการเปรียบเทียบ','ข้อมูลตลาด','เอกสารต้นทาง','เอกสารที่ควรขอ','คำถาม','ข้อที่เกี่ยวข้อง'])}</div></details>`}).join('')||'<p>ยังไม่มีข้อสังเกตละเอียดของโครงการนี้</p>'}
  ${drafts.length?`<h3 style="margin-top:28px">ตัวอย่างความเห็นที่ส่งได้</h3><div class="card">${drafts.map(l=>`<p><b>${esc(l.title)}</b> ${esc(l.detail)}</p>`).join('')}<button type="button" class="copy" id="cp">คัดลอกความเห็นทั้งหมด</button> <span id="cpm" class="meta" aria-live="polite"></span></div>`:''}
  ${PL.some(l=>!['สิ่งที่ต้องรู้','ร่างความเห็น'].includes(l.kind))?`<h3 style="margin-top:28px">ข้อมูลประกอบ</h3><div class="card">${leadBlock(PL,['ข้อที่ปกติ','ระเบียบ','เอกสารต้นทาง','เอกสารที่ควรขอ','โครงการเปรียบเทียบ','ข้อมูลตลาด','คำถาม','ข้อที่เกี่ยวข้อง'])}</div>`:''}
 </div>`);
 const cp=$('cp');if(cp)cp.onclick=()=>{const t=`ความเห็นต่อร่าง TOR: ${p.name}\n`+drafts.map(l=>`${l.title} ${l.detail}`).join('\n');
  navigator.clipboard.writeText(t).then(()=>$('cpm').textContent='คัดลอกแล้ว',()=>$('cpm').textContent='คัดลอกไม่ได้ ลองเลือกข้อความเอง')};
}

function vAwards(focus){
 const A=D.awards,sel=S.by['คัดเลือก']||[0,0],spec=S.by['เฉพาะเจาะจง']||[0,0],oth=S.by['อื่นๆ']||[0,0];
 const kinds=Object.keys(FKIND).filter(k=>D.findings.some(f=>f.kind===k));
 const rank={'สูง':0,'กลาง':1,'เฝ้าดู':2};
 H(`<div class="wrap sec"><h2>ด่าน 3–4 วิธีซื้อ และใครได้งาน</h2>
  <p class="lead">จาก${gloss('ประกาศผู้ชนะ')}ทุกฉบับของ อบจ.เชียงใหม่ ตั้งแต่ 1 ต.ค. 2569 (อ่านชื่อผู้ชนะและราคาจากแบบ ${gloss('W2')} ในระบบ ${gloss('e-GP')}) ประกาศเหล่านี้ไม่มี${gloss('ราคากลาง')} จึงยังไม่ได้เทียบราคาชนะกับราคากลาง</p>
  <div class="kpis"><div><span class="meta">ประกาศผู้ชนะ</span><b>${num(A.length)}</b>งาน</div><div><span class="meta">มูลค่ารวม</span><b>${((S.total)/1e6).toLocaleString('th-TH',{maximumFractionDigits:1})}</b>ล้านบาท</div><div><span class="meta">เลือกเจ้าเดียว ราคา 4.5–5 แสน</span><b>${num(S.near)}</b>ครั้ง</div><div><span class="meta">เชิญบางเจ้ามาแข่ง</span><b>${(sel[1]/1e6).toLocaleString('th-TH',{maximumFractionDigits:1})}</b>ล้านบาท</div></div>
  ${seg([[sel[1],'var(--or)'],[spec[1],'var(--navy)'],[oth[1],'#8a93a8']],S.total)}
  <div class="legend"><span style="--c:var(--or)">เชิญบางเจ้ามาแข่ง ${num(sel[0])} งาน ${mb(sel[1])}</span><span style="--c:var(--navy)">เลือกเจ้าเดียว ${num(spec[0])} งาน ${mb(spec[1])}</span><span style="--c:#8a93a8">วิธีอื่น ${num(oth[0])} งาน ${mb(oth[1])}</span></div>
  <h3 style="margin-top:32px" id="awards-find">รูปแบบที่ควรถาม ${D.findings.length} ข้อ</h3><p class="meta">ทุกข้อเป็นคำถาม ไม่ใช่ข้อสรุป แตะแต่ละข้อเพื่อดูเหตุผลและประกาศทุกฉบับ</p>
  ${kinds.map(k=>`<div class="card" style="margin-top:14px;background:transparent;box-shadow:none"><h3>${esc(FKIND[k][0])}</h3><p class="meta">${gloss(FKIND[k][1])}</p>
   ${D.findings.filter(f=>f.kind===k).sort((a,b)=>rank[a.level]-rank[b.level]||b.total-a.total).map(f=>{const L=A.filter(x=>(x.fid||'').split(' ').includes(f.fid)).sort((a,b)=>a.posted.localeCompare(b.posted));
   return `<details class="box" id="f-${esc(f.fid)}"><summary><span class="pill l-${esc(f.level)}">${esc(LEVEL[f.level]||f.level)}</span><div class="ttl">${esc(f.title)}</div><div class="meta"><b style="color:var(--ol);font-size:20px">${mb(f.total)}</b> · ${num(f.n)} ครั้ง · ${thd(f.first)} ถึง ${thd(f.last)}${f.winner?' · '+esc(f.winner):''}</div></summary><div class="in">
    <div class="lbl">เกิดอะไรขึ้น</div><p>${gloss(f.fact)}</p><div class="lbl">ทำไมน่าถาม</div><p>${gloss(f.why)}</p>${f.note?`<div class="lbl">ข้อมูลเพิ่ม</div><p>${gloss(f.note)}</p>`:''}<div class="lbl">คำถามที่ควรถาม</div><p><b>${gloss(f.question)}</b></p>
    ${L.length?`<div class="lbl">ประกาศที่เกี่ยวข้อง ${L.length} ฉบับ</div><div class="scroll"><table><thead><tr><th>วันที่</th><th>งาน</th><th>ผู้ได้งาน</th><th class="n">บาท</th></tr></thead><tbody>${L.map(x=>`<tr><td>${thd(x.posted)}</td><td>${url(x.link)?`<a href="${url(x.link)}">${esc(x.title)}</a>`:esc(x.title)}</td><td>${esc(x.winner)}</td><td class="n">${num(x.price)}</td></tr>`).join('')}</tbody></table></div>`:''}</div></details>`}).join('')}</div>`).join('')}
  <h3 style="margin-top:32px" id="awards-win">ใครได้งานซ้ำ ในงานประเภทเดียวกัน</h3><p class="meta">เลือกประเภทงาน แท่งยาวตามจำนวนครั้งที่ได้งาน แตะแท่งเพื่อดูประกาศ (ประเภทงานจัดจากคำในชื่อประกาศ อาจคลาดเคลื่อนบ้าง)</p>
  <div class="chips" id="wt"></div><div class="bars" id="wbars"></div><div class="list" id="wlist"></div>
  <h3 style="margin-top:32px">ผู้ได้งาน 15 อันดับแรก ตามมูลค่า</h3>
  <div class="scroll"><table><thead><tr><th>#</th><th>ผู้ได้งาน</th><th class="n">จำนวนงาน</th><th class="n">มูลค่ารวม (บาท)</th><th>วิธีที่ได้งาน</th></tr></thead><tbody>
  ${[...S.win.values()].sort((a,b)=>b.t-a.t).slice(0,15).map((w,i)=>`<tr><td>${i+1}</td><td>${esc(w.w)}</td><td class="n">${num(w.n)}</td><td class="n">${num(w.t)}</td><td>${Object.entries(w.m).map(([k,v])=>esc(METHOD[k]||k)+' '+v).join(', ')}</td></tr>`).join('')}</tbody></table></div>
  <h3 style="margin-top:32px">ประกาศผู้ชนะทุกฉบับ</h3>
  <div class="chips" id="am"></div><label for="aq" class="meta">ค้นหาชื่องาน หมู่บ้าน หรือบริษัท</label><br><input type="search" id="aq" autocomplete="off" placeholder="เช่น น้ำมัน, ถนน, ชื่อบริษัท">
  <p id="asum" class="meta" style="margin-top:10px" aria-live="polite"></p><div class="list" id="alist"></div></div>`);
 /* repeat winners by work type */
 let wt=S.types[0]?.t||'',ww='';
 const drawW=()=>{const L=A.filter(x=>x.wtype===wt),m=new Map();L.forEach(x=>{const o=m.get(x.winner)||{w:x.winner,n:0,t:0};o.n++;o.t+=x.price||0;m.set(x.winner,o)});
  const W=[...m.values()].sort((a,b)=>b.n-a.n||b.t-a.t).slice(0,10),mx=W[0]?.n||1;
  $('wbars').innerHTML=W.map(w=>`<button type="button" data-w="${esc(w.w)}" aria-pressed="${w.w===ww}"><div class="lab"><span>${esc(w.w)}</span><span>${num(w.n)} ครั้ง · ${mb(w.t)}</span></div><div class="tr"><i style="width:${(100*w.n/mx).toFixed(1)}%"></i></div></button>`).join('');
  $('wlist').innerHTML=ww?L.filter(x=>x.winner===ww).map(awRow).join(''):''};
 chips('wt',S.types.map(t=>[t.t,`${t.t} (${t.n})`]),wt,v=>{wt=v;ww='';drawW()});
 $('wbars').onclick=e=>{const b=e.target.closest('button');if(!b)return;ww=ww===b.dataset.w?'':b.dataset.w;drawW()};drawW();
 /* all announcements */
 let am='',aq='';const drawA=()=>{const L=A.filter(x=>(!am||x.method===am)&&(!aq||x.title.includes(aq)||(x.winner||'').includes(aq))).sort((a,b)=>b.posted.localeCompare(a.posted));
  $('asum').textContent=`พบ ${num(L.length)} ฉบับ รวม ${mb(L.reduce((s,x)=>s+(x.price||0),0))}`;pager('alist',L,awRow,20)};
 chips('am',[['','ทุกวิธี'],['คัดเลือก','เชิญบางเจ้ามาแข่ง'],['เฉพาะเจาะจง','เลือกเจ้าเดียว'],['อื่นๆ','วิธีอื่น']],am,v=>{am=v;drawA()});
 $('aq').oninput=e=>{aq=e.target.value.trim();drawA()};drawA();
 if(focus){const el=$(focus);if(el){if(el.tagName==='DETAILS')el.open=true;el.scrollIntoView()}}
}

function vArea(){
 H(`<div class="wrap sec"><h2>ด่าน 5 งานในพื้นที่ของฉัน</h2>
  <p class="lead">เลือกอำเภอ หรือพิมพ์ชื่อหมู่บ้าน ตำบล หรือบริษัท ดูว่าในพื้นที่มีร่างสเปกที่เรากำลังตรวจ งานที่ได้ผู้ชนะแล้ว และงบที่สภาตั้งไว้อะไรบ้าง แล้วลองไปดูของจริง</p>
  <label for="q" class="meta">ค้นหา</label><br><input type="search" id="q" autocomplete="off" placeholder="เช่น ห้วยบอน, บ่อสลี, แม่แจ่ม">
  <div class="chips" id="amps"></div><p id="sum" style="font-weight:700;font-size:19px" aria-live="polite">เลือกอำเภอหรือพิมพ์คำค้นด้านบน</p>
  <div id="r1"></div><div id="r2"></div><div id="r3"></div></div>`);
 let amp='';const has=t=>{const q=$('q').value.trim();if(amp){const n=amp==='เมืองเชียงใหม่'?'เมือง(เชียงใหม่)?':amp;if(!new RegExp('(อำเภอ|อ\\.)\\s*'+n).test(t))return false}return !q||t.includes(q)};
 const draw=()=>{const q=$('q').value.trim();if(!amp&&!q){$('sum').textContent='เลือกอำเภอหรือพิมพ์คำค้นด้านบน';['r1','r2','r3'].forEach(i=>$(i).innerHTML='');return}
  const P=S.proj.filter(p=>has(p.name+' '+p.summary)),A=D.awards.filter(x=>has(x.title)||(q&&!amp&&(x.winner||'').includes(q))),B=D.budget.filter(b=>has(b.title+' '+(b.match||'')));
  $('sum').textContent=`ร่างสเปก ${P.length} · งานที่ได้ผู้ชนะ ${A.length} (${mb(A.reduce((s,x)=>s+(x.price||0),0))}) · งบที่ตั้งไว้ ${B.length} รายการ`;
  $('r1').innerHTML=P.length?`<h3 style="margin-top:20px">ร่างสเปกที่ตรวจ</h3><div class="grid">${P.map(projCard).join('')}</div>`:'';
  $('r2').innerHTML=A.length?`<h3 style="margin-top:20px">งานที่ได้ผู้ชนะแล้ว</h3><div class="list" id="r2l"></div>`:'';if(A.length)pager('r2l',A.sort((a,b)=>b.posted.localeCompare(a.posted)),awRow,20);
  $('r3').innerHTML=B.length?`<h3 style="margin-top:20px">งบที่สภาตั้งไว้</h3><div class="list" id="r3l"></div>`:'';if(B.length)pager('r3l',B,budRow,20)};
 chips('amps',AMP.map(a=>[a,a]),'',v=>{amp=amp===v?'':v;if(!amp)$('amps').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed','false'));draw()});
 $('q').oninput=draw;
}

function vWords(){
 H(`<div class="wrap sec"><h2>คำศัพท์ แปลเป็นภาษาบ้านๆ</h2><p class="lead">คำเหล่านี้มีเส้นประใต้ทั่วทั้งเว็บ แตะที่คำเพื่อดูความหมายได้ทุกที่</p>
  <div class="gl">${G.map(g=>`<div><b>${esc(g[1])}</b><p style="margin:4px 0 0">${esc(g[2])}</p></div>`).join('')}</div></div>`);
}

const V=window.VIEWS||{};
window.U={get D(){return D},S,esc,num,baht,mb,thd,TODAY,dayDiff,gloss,link,projCard,findCard,budRow,awRow,seg,pager,chips,H,LEVEL,METHOD,BST,FKIND,$};
function route(){
 const h=decodeURIComponent(location.hash.slice(1))||'home';
 document.querySelectorAll('#nav a').forEach(a=>{const t=a.getAttribute('href').slice(1);const on=t===h||(t==='tor'&&(h.startsWith('p-')||h==='tor-open'))||(t==='budget'&&h==='budget-69')||(t==='awards'&&(h.startsWith('f-')||h.startsWith('awards')));on?(a.setAttribute('aria-current','page'),a.scrollIntoView({inline:'nearest',block:'nearest'})):a.removeAttribute('aria-current')});
 $('tip').hidden=true;
 if(h.startsWith('p-')){const [pid,date]=h.slice(2).split('--');vProject(pid,date)}
 else if(h.startsWith('f-'))vAwards(h);
 else if(h.startsWith('awards'))vAwards(h==='awards'?'':h);
 else if(h==='budget-69')vBudget('2569','flag');
 else if(h==='tor-open')vTor('open');
 else (V[h]||({budget:vBudget,tor:vTor,area:vArea,words:vWords})[h]||V.home||vHome)();
 if(!h.startsWith('f-')&&!h.startsWith('awards-'))scrollTo(0,0);
}
}
