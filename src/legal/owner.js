// Who customers contract with: the owner's household business (hộ kinh doanh), shown in the footer of every page, the
// legal gallery and the documents (Decree 248/2026 Art. 4; aos docs/specs/261216-household-debut.md). Until every field
// is filled the pages show a marked gap and `vite build` fails (vite.config.js), so unfinished terms cannot be published.
export const OWNER = {
  nameVi: 'Hộ kinh doanh Công nghệ RotexAI',
  nameEn: 'RotexAI Technology Household Business',
  ownerName: 'Lê Quốc Văn', // chủ hộ kinh doanh
  certificateNo: '', // số Giấy chứng nhận đăng ký hộ kinh doanh (after 21 Dec 2026)
  certificateDate: '', // ngày cấp, dd/mm/yyyy
  certificateIssuerVi: '', // nơi cấp, e.g. Phòng Kinh tế xã Tân Hội
  certificateIssuerEn: '',
  taxCode: '',
  addressVi: '164 thôn Tân Trung, xã Tân Hội, tỉnh Lâm Đồng, Việt Nam',
  addressEn: '164 Tan Trung Hamlet, Tan Hoi Commune, Lam Dong Province, Vietnam',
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
