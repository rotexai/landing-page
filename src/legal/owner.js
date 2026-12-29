// Who customers contract with: the owner's household business (hộ kinh doanh), shown in the footer of every page, the
// legal gallery and the documents (Decree 248/2026 Art. 4; aos docs/specs/261216-household-debut.md). Until every field
// is filled the pages show a marked gap and `vite build` fails (vite.config.js), so unfinished terms cannot be published.
export const OWNER = {
  nameVi: 'Hộ kinh doanh Công nghệ RotexAI Labs',
  nameEn: 'RotexAI Labs',
  ownerName: 'Lê Quốc Văn', // chủ hộ kinh doanh
  certificateNo: '068204000508', // mã số hộ kinh doanh on the certificate
  certificateDate: '28/12/2026', // ngày cấp, dd/mm/yyyy
  certificateIssuerVi: 'Phòng Kinh tế, UBND xã Tân Hội', // nơi cấp
  certificateIssuerEn: 'the Economic Division, People’s Committee of Tan Hoi Commune',
  taxCode: '068204000508' /* same number as the household business code; confirm on eTax Mobile */,
  addressVi: '164 Tân Trung, xã Tân Hội, tỉnh Lâm Đồng, Việt Nam',
  addressEn: '164 Tan Trung, Tan Hoi Commune, Lam Dong Province, Vietnam',
  email: 'contact@rotexai.com',
}
export const OWNER_GAPS = Object.keys(OWNER).filter((key) => !OWNER[key])
const show = (key, label) => OWNER[key] || `[${label}]`
export const ownerEn = `${show('nameEn', 'business name')} (owner ${show('ownerName', 'owner')}, household business registration ${show('certificateNo', 'certificate number')}, tax code ${show('taxCode', 'tax code')}, ${show('addressEn', 'address')})`
export const ownerVi = `${show('nameVi', 'tên hộ kinh doanh')} (chủ hộ ${show('ownerName', 'chủ hộ')}, Giấy chứng nhận đăng ký hộ kinh doanh số ${show('certificateNo', 'số giấy chứng nhận')}, mã số thuế ${show('taxCode', 'mã số thuế')}, địa chỉ: ${show('addressVi', 'địa chỉ')})`
/** Lines for the owner block: [label, value] pairs per language. */
export const ownerLines = (lang) => (lang === 'en'
  ? [['Business', show('nameEn', 'business name')], ['Owner', show('ownerName', 'owner')], ['Household business registration', `${show('certificateNo', 'certificate number')}, issued ${show('certificateDate', 'date')} by ${show('certificateIssuerEn', 'issuing office')}`], ['Tax code', show('taxCode', 'tax code')], ['Address', show('addressEn', 'address')], ['Email', OWNER.email]]
  : [['Hộ kinh doanh', show('nameVi', 'tên hộ kinh doanh')], ['Chủ hộ', show('ownerName', 'chủ hộ')], ['Giấy chứng nhận đăng ký hộ kinh doanh', `số ${show('certificateNo', 'số giấy chứng nhận')}, cấp ngày ${show('certificateDate', 'ngày cấp')} tại ${show('certificateIssuerVi', 'nơi cấp')}`], ['Mã số thuế', show('taxCode', 'mã số thuế')], ['Địa chỉ', show('addressVi', 'địa chỉ')], ['Email', OWNER.email]])
