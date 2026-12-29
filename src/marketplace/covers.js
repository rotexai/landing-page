// Marketplace covers: each template's own screens (sample data), drawn on one of the brand colours in five compositions.
// SVG text built from the constants below only, never from what a visitor types.
import { TEMPLATES } from '../erp.jsx'

const C = { ink: '#0e1a24', blue: '#2445e8', orange: '#f26a1b', cyan: '#daf3fc', peach: '#fde6d8', sand: '#f1ece4', grey: '#f5f7f8', white: '#fff' }
const K = C.ink, M = '#55626e', L = '#dfe3e8'

// template: [word on the cover, main screen, its data, phone {t: title, n: big line, r: rows, b: button}]
const APPS={
'tap-hoa':['TẠP HOÁ','tiles',[['Mì gói','4.500'],['Nước mắm','42.000'],['Dầu ăn','48.000'],['Gạo 5 kg','125.000'],['Sữa hộp','8.000'],['Trứng gà','32.000']],{t:'Khách còn nợ',n:'1.515.000đ',r:[['Chú Tư','620.000'],['Chị Lan','485.000'],['Anh Phúc','410.000']],b:'Ghi nợ'}],
'thoi-trang':['THỜI TRANG','tiles',[['Áo thun M','159.000'],['Quần jean 29','349.000'],['Váy hoa S','289.000'],['Sơ mi L','259.000'],['Áo khoác M','429.000'],['Chân váy S','219.000']],{t:'Đơn hôm nay',n:'17 đơn',r:[['Tại quầy','9'],['Trên mạng','8'],['Chờ gói','5']],b:'Tạo đơn'}],
'cham-soc':['KHÁCH QUEN','table',[['Chị Vy','6 lần mua','Cần gọi',1],['Anh Khoa','2 lần mua','Đã gọi'],['Cô Hà','11 lần mua','Cần gọi',1],['Anh Tín','4 lần mua','Đã gọi']],{t:'Cần gọi lại',n:'8 khách',r:[['Chị Vy','32 ngày'],['Cô Hà','28 ngày'],['Anh Bảo','25 ngày']],b:'Gọi chị Vy'}],
'moi-gioi':['NHÀ ĐẤT','cal',[[0,0,1,'Anh Khoa'],[1,1,2,'Chị Vy'],[3,0,1,'Cô Hà'],[2,3,1,'Anh Tín'],[4,1,2,'Chị My']],{t:'Lịch xem hôm nay',n:'3 căn',r:[['09:00','Căn 12A'],['10:30','Căn 8C'],['15:00','Nhà phố']],b:'Thêm lịch'}],
'cho-thue':['PHÒNG TRỌ','floor',['P.101','P.102','P.103','P.104','P.201','P.202','P.203','P.204'],{t:'Phòng 203, tháng 12',n:'3.450.000đ',r:[['Phòng','3.000.000'],['Điện','320.000'],['Nước','130.000']],b:'Gửi hoá đơn'}],
'ca-phe':['CÀ PHÊ','tiles',[['Cà phê sữa','29.000'],['Bạc xỉu','32.000'],['Trà đào','39.000'],['Matcha','45.000'],['Cacao','38.000'],['Bánh flan','32.000']],{t:'Bàn 4',n:'109.000đ',r:[['Bạc xỉu ×2','64.000'],['Matcha ×1','45.000'],['Ít đá','']],b:'Gửi quầy'}],
'nha-hang':['NHÀ HÀNG','floor',['Bàn 1','Bàn 2','Bàn 3','Bàn 4','Bàn 5','Bàn 6','Bàn 7','Bàn 8'],{t:'Bếp, bàn 6',n:'3 món',r:[['Gỏi cuốn','Xong'],['Cá kho tộ','Đang nấu'],['Canh chua','Chờ']],b:'Báo xong món'}],
'phong-kham':['LỊCH HẸN','cal',[[0,0,1,'Cô Hà'],[1,1,2,'Anh Tín'],[2,0,1,'Chị My'],[3,2,2,'Anh Khoa'],[4,1,1,'Chị Vy']],{t:'Lịch hẹn hôm nay',n:'12 lượt',r:[['08:30','Cô Hà'],['09:15','Anh Tín'],['10:00','Còn trống']],b:'Thêm lịch hẹn'}],
'spa':['SPA','cal',[[0,1,2,'Chị My'],[1,0,1,'Anh Bảo'],[2,2,2,'Cô Hà'],[3,0,2,'Chị Vy'],[4,2,1,'Anh Tín']],{t:'Chọn giờ, thứ Bảy',n:'Thợ Hà',r:[['09:00','Hết chỗ'],['09:45','Còn chỗ'],['10:30','Còn chỗ']],b:'Đặt 09:45'}],
'giao-hang':['GIAO HÀNG','board',[['Chờ lấy',['Đơn 124','Đơn 125']],['Đang giao',['Đơn 121','Đơn 122','Đơn 123']],['Đã giao',['Đơn 118','Đơn 119']]],{t:'Tiền thu hộ',n:'2.150.000đ',r:[['Đơn 118','850.000'],['Đơn 119','700.000'],['Đơn 121','600.000']],b:'Nộp tiền'}],
'trung-tam':['LỚP HỌC','cal',[[0,0,2,'Lớp vẽ'],[1,2,2,'Tiếng Anh'],[2,0,2,'Lớp vẽ'],[3,2,2,'Tiếng Anh'],[4,1,1,'Đàn']],{t:'Lớp vẽ tối thứ Ba',n:'12 / 14 có mặt',r:[['Khoa','Có mặt'],['Vy','Có mặt'],['Bảo','Vắng']],b:'Lưu điểm danh'}],
'kho':['KHO HÀNG','table',[['Kệ A1','420 thùng','Đủ'],['Kệ B2','38 thùng','Sắp hết',1],['Kệ B3','164 thùng','Đủ'],['Kệ C1','216 thùng','Đủ']],{t:'Phiếu xuất 052',n:'40 thùng',r:[['Kệ B2','38'],['Kệ C1','2'],['Còn thiếu','0']],b:'Xuất kho'}],
'xuong-may':['XƯỞNG MAY','chart',['Đã may hôm nay','412 áo',[160,148,104],['Chuyền 1','Chuyền 2','Chuyền 3']],{t:'Chuyền 3',n:'104 / 160',r:[['Cắt','Xong'],['May','Đang chậm'],['Ủi','Chờ']],b:'Chia bớt việc'}],
'xuong-moc':['XƯỞNG MỘC','board',[['Báo giá',['Tủ bếp','Kệ sách']],['Đang làm',['Bàn ăn','Giường']],['Chờ giao',['Tủ áo']]],{t:'Báo giá tủ bếp',n:'8.600.000đ',r:[['Gỗ','5.200.000'],['Công','2.900.000'],['Phụ kiện','500.000']],b:'Gửi khách'}],
'mua-hang':['MUA HÀNG','table',[['Nhà cung cấp A','12.400.000','Rẻ nhất'],['Nhà cung cấp B','12.900.000','Giao nhanh'],['Nhà cung cấp C','13.250.000','Cao',1]],{t:'Chờ bạn duyệt',n:'12.400.000đ',r:[['Người đề nghị','Hà'],['Mặt hàng','Giấy in'],['Báo giá','3 nơi']],b:'Duyệt mua'}],
'thu-chi':['THU CHI','chart',['Còn lại tháng này','18.200.000đ',[90,120,80,150,130,170],['T7','T8','T9','T10','T11','T12']],{t:'Phiếu chi 031',n:'2.400.000đ',r:[['Lý do','Tiền điện'],['Người chi','Lan'],['Trạng thái','Chờ duyệt']],b:'Duyệt chi'}],
'hoa-don':['HOÁ ĐƠN','table',[['HĐ 0142','6.500.000','Đã trả'],['HĐ 0143','2.800.000','Quá hạn',1],['HĐ 0144','4.150.000','Đã trả'],['HĐ 0145','1.900.000','Còn 5 ngày']],{t:'Khách chưa trả',n:'4.700.000đ',r:[['HĐ 0143','2.800.000'],['HĐ 0145','1.900.000'],['Quá hạn','1']],b:'Gửi lời nhắc'}],
'cham-cong':['CHẤM CÔNG','cal',[[0,0,2,'Hà'],[1,0,2,'Hà'],[2,2,2,'Tín'],[3,0,2,'Lan'],[4,2,2,'Tín'],[1,2,1,'Lan']],{t:'Lương tháng 12, Hà',n:'7.850.000đ',r:[['26 ca','7.150.000'],['Phụ cấp','500.000'],['Tăng ca','200.000']],b:'Chốt lương'}],
'tuyen-dung':['TUYỂN DỤNG','board',[['Hồ sơ',['Ngọc','Huy','Trâm']],['Phỏng vấn',['Khôi','Mai']],['Nhận việc',['Duy']]],{t:'Phỏng vấn, 14:00',n:'Khôi',r:[['Vị trí','Bán hàng'],['Người gặp','Lan'],['Phòng','2']],b:'Ghi kết quả'}]}
const T=(x,y,s,t,o='')=>`<text x="${x}" y="${y}" font-size="${s}" ${o}>${t}</text>`,R=(x,y,w,h,r,f,o='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${o}/>`
const pill=(x,y,t,hot)=>{const w=t.length*5.6+14;return R(x-w,y-11,w,16,8,hot?C.orange:C.cyan)+T(x-w/2,y+.5,9.5,t,'text-anchor="middle" font-weight="600"')}
// Screen bodies, drawn in a 300 x 168 area.
const BODY={
 tiles:(d,a)=>d.map(([n,p],i)=>{const x=12+i%3*94,y=8+(i>2?78:0);return R(x,y,88,70,8,[C.cyan,C.peach,C.sand][(i+(i>2))%3])+`<circle cx="${x+70}" cy="${y+18}" r="9" fill="${i===1?a:'#fff'}"/>`+T(x+9,y+44,11,n,'font-weight="600"')+T(x+9,y+59,11,p)}).join(''),
 table:d=>d.map(([l,m,s,h],i)=>{const y=30+i*38;return T(14,y,12.5,l,'font-weight="600"')+T(128,y,12,m,`fill="${M}"`)+pill(288,y-1,s,h)+`<path d="M14 ${y+15}h274" stroke="${L}"/>`}).join(''),
 cal:(d,a)=>['T2','T3','T4','T5','T6'].map((t,i)=>T(34+i*57,15,10.5,t,`text-anchor="middle" fill="${M}"`)+`<path d="M${62.5+i*57} 22v140" stroke="${L}"/>`).join('')+[0,1,2,3].map(i=>`<path d="M6 ${23+i*35}h288" stroke="${L}"/>`).join('')+d.map(([c,r,n,t],i)=>{const f=[a,C.cyan,C.peach][i%3];return R(8+c*57,26+r*35,52,n*35-6,6,f)+T(13+c*57,42+r*35,9.5,t,`font-weight="600" fill="${f===C.blue||f===K?'#fff':K}"`)}).join(''),
 board:(d,a)=>d.map(([h,cs],i)=>{const x=10+i*96;return R(x,6,90,156,8,C.grey)+T(x+9,24,11,h,'font-weight="700"')+cs.map((c,j)=>R(x+7,34+j*40,76,34,6,'#fff',`stroke="${L}"`)+R(x+7,34+j*40,5,34,2,[a,C.orange,C.blue][(i+j)%3])+T(x+19,55+j*40,11,c,'font-weight="500"')).join('')}).join(''),
 chart:([l,n,v,ls],a)=>{const m=Math.max(...v),w=276/v.length;return T(14,20,11,l,`fill="${M}"`)+T(14,46,23,n,'font-weight="700" letter-spacing="-.6"')+v.map((q,i)=>{const h=q/m*80;return R(14+i*w,146-h,w-10,h,5,i===v.length-1?C.orange:a===C.orange?C.blue:a)+T(14+i*w+(w-10)/2,160,10,ls[i],'text-anchor="middle"')}).join('')},
 floor:(d,a)=>d.map((n,i)=>{const x=12+i%4*70,y=10+(i>3?76:0),on=[1,3,6].includes(i),f=on?a:C.grey;return R(x,y,64,68,10,f,on?'':`stroke="${L}"`)+T(x+32,y+32,12,n,`text-anchor="middle" font-weight="700" fill="${on&&(a===C.blue||a===K)?'#fff':K}"`)+T(x+32,y+48,9.5,on?(n[0]==='P'?'Đang thuê':'Có khách'):'Trống',`text-anchor="middle" fill="${on?(a===C.blue||a===K?'#fff':K):M}"`)}).join('')}
const desk=(t,parts,type,d,a)=>`<g>${R(0,0,300,212,12,'#fff',`stroke="${K}" stroke-width="2.5"`)}${T(14,25,13,t,'font-weight="700"')}${T(286,25,9.5,parts.slice(0,t.length>14?2:3).join('   '),`text-anchor="end" fill="${M}" xml:space="preserve"`)}<path d="M0 38h300" stroke="${K}" stroke-width="1.5"/><g transform="translate(0 40)">${BODY[type](d,a)}</g></g>`
const phone=(p,a)=>`<g>${R(0,0,126,226,20,K)}${R(5,5,116,216,16,'#fff')}${R(46,10,34,6,3,K)}${T(15,38,10,p.t,`fill="${M}"`)}${T(15,60,p.n.length>12?12.5:p.n.length>9?15:18,p.n,'font-weight="700" letter-spacing="-.5"')}${p.r.map(([l,r],i)=>{const z=(l+r).length>14?9:10.5;return `<path d="M15 ${74+i*30}h96" stroke="${L}"/>`+T(15,93+i*30,z,l)+T(111,93+i*30,z,r,'text-anchor="end" font-weight="700"')}).join('')}${R(15,178,96,30,9,a)}${T(63,197,10.5,p.b,`text-anchor="middle" font-weight="700" fill="${a===C.blue||a===K?'#fff':K}"`)}</g>`
const LOOK=[[C.orange,K,C.blue],[C.cyan,C.blue,C.orange],[K,'#fff',C.orange],[C.blue,'#fff',C.orange],[C.sand,K,C.blue],[C.peach,C.orange,C.blue]]
function cover(t,i){const [w,type,d,p]=APPS[t.id],[bg,fg,a]=LOOK[(i+Math.floor(i/6)*2)%6],id='cv-'+t.id,k=i%5
 const D=desk(t.name,t.parts,type,d,a),P=phone(p,a),at=(g,x,y,r=0,s=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${g}</g>`
 // textLength keeps every word exactly as wide as its slot; a short word stops at `max` and takes less width
 const W=(y,wd=376,x=12,max=118)=>{const z=Math.min(max,wd/w.length*1.62);return `<text x="${x}" y="${y}" font-size="${z}" font-weight="800" fill="${fg}" textLength="${Math.min(wd,z*w.length/1.62)}" lengthAdjust="spacingAndGlyphs">${w}</text>`}
 const art=[()=>at(D,26,52,-5,.98)+at(P,262,54,5),()=>W(96)+at(P,134,122,-6,1.12),()=>at(D,20,70,0,1.32)+W(56,190,20,48),()=>W(278)+at(P,44,14,-5,.74)+at(D,152,8,4,.76),()=>at(D,60,-14,8,1.36)][k]()
 return `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true" font-family="'Plus Jakarta Sans',sans-serif"><defs><clipPath id="${id}"><rect width="400" height="300"/></clipPath></defs><g clip-path="url(#${id})" fill="${K}">${R(0,0,400,300,0,bg)}${art}</g></svg>`}

// One cover per template, fixed to its place in the full list, so filtering never changes a template's look.
export const COVERS = Object.fromEntries(TEMPLATES.map((t, i) => [t.id, cover(t, i)]))
