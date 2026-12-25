// The plans on rotexai.com/pricing/ (aos docs/specs/261213-plan-limits.md, "The plans", R-26).
// Prices: aos codebase/data-plane/killbill/catalogs/vnd.xml (VND per month). Limits: killbill/limits/limits.yaml
// (null = unlimited). Keys below are the yaml keys. projects is per account; team_members is seats per project with the
// owner's included; build_hours_first_30_days is the allowance in a user's first 30 days.
// custom_domain (aos spec 261225-custom-domains): paid months of Plus, Gold and Diamond, not a trial. Not a limit, so
// it stands beside `limits` and check:plans does not compare it.
// The compute speed is shown as saved records a second: one saved record costs about one unit (aos spec 261224 D-6).
// This is a copy: a price or limit change there must change here too. `npm run check:plans` compares every price and
// every limit on this page with those two files and fails on any difference (CI should run it).

export const PLANS = [
  {
    id: 'free', name: 'Free', price: 0, line: 'Thử với tối đa 3 dự án.',
    limits: { workflow_triggers_per_month: 300, build_hours_per_month: 2, build_hours_first_30_days: 3, compute_units_per_second: 5, steps_per_workflow: 15, run_minutes_max: 5, team_members: 5, projects: 3, storage_gb: 2, ai_requests_per_month: 100, history_retention_days: 7, public_project: false, workflows_per_project: 30, tables_per_project: 15 },
  },
  {
    id: 'lite', name: 'Lite', price: 25000, line: 'Dự án công khai đầu tiên, tối đa 10 dự án.',
    limits: { workflow_triggers_per_month: 800, build_hours_per_month: 3, build_hours_first_30_days: 3, compute_units_per_second: 5, steps_per_workflow: 20, run_minutes_max: 5, team_members: 15, projects: 10, storage_gb: 5, ai_requests_per_month: 200, history_retention_days: 7, public_project: true, workflows_per_project: null, tables_per_project: null },
  },
  {
    id: 'plus', name: 'Plus', price: 299000, custom_domain: true, popular: true, line: 'Tối đa 20 dự án, lịch sử 30 ngày.',
    limits: { workflow_triggers_per_month: 5000, build_hours_per_month: 10, build_hours_first_30_days: 10, compute_units_per_second: 8, steps_per_workflow: 20, run_minutes_max: 15, team_members: 20, projects: 20, storage_gb: 10, ai_requests_per_month: 300, history_retention_days: 30, public_project: true, workflows_per_project: null, tables_per_project: null },
  },
  {
    id: 'gold', name: 'Gold', price: 599000, custom_domain: true, line: 'Không giới hạn dự án.',
    limits: { workflow_triggers_per_month: 12000, build_hours_per_month: 30, build_hours_first_30_days: 30, compute_units_per_second: 10, steps_per_workflow: 40, run_minutes_max: 30, team_members: 50, projects: null, storage_gb: 30, ai_requests_per_month: 1000, history_retention_days: 90, public_project: true, workflows_per_project: null, tables_per_project: null },
  },
  {
    id: 'diamond', name: 'Diamond', price: 1499000, custom_domain: true, line: 'Lưu lịch sử một năm.',
    limits: { workflow_triggers_per_month: 30000, build_hours_per_month: 40, build_hours_first_30_days: 40, compute_units_per_second: 15, steps_per_workflow: 50, run_minutes_max: 60, team_members: null, projects: null, storage_gb: 80, ai_requests_per_month: 4000, history_retention_days: 365, public_project: true, workflows_per_project: null, tables_per_project: null },
  },
]

// One line under the plan cards: what a workflow trigger is (spec D-19, R-26).
export const TRIGGER_NOTE = 'Lưu, nhập dữ liệu và tự động hóa được tính. Xem hằng ngày thì miễn phí.'

const num = new Intl.NumberFormat('vi-VN')
export const vnd = (n) => `${num.format(n)} ₫`
const count = (n) => (n === null ? 'Không giới hạn' : num.format(n))
const hours = (n) => `${num.format(n)} giờ`

// Labels follow the portal's Plans page (portal src/i18n/locales/vi/plans.json, limits.*). Customers see a workflow
// trigger as "lượt chạy quy trình".
export const LIMIT_ROWS = [
  { key: 'workflow_triggers_per_month', label: 'Lượt chạy quy trình / tháng', show: (l) => count(l.workflow_triggers_per_month) },
  { key: 'build_hours_per_month', label: 'Giờ xây dựng / tháng', show: (l) => hours(l.build_hours_per_month) },
  { key: 'build_hours_first_30_days', label: 'Giờ xây dựng trong 30 ngày đầu', show: (l) => hours(l.build_hours_first_30_days) },
  { key: 'steps_per_workflow', label: 'Số bước mỗi quy trình', show: (l) => count(l.steps_per_workflow) },
  { key: 'compute_units_per_second', label: 'Tốc độ lưu dữ liệu', show: (l) => `khoảng ${num.format(l.compute_units_per_second)} bản ghi / giây` },
  { key: 'run_minutes_max', label: 'Một lần chạy dài nhất', show: (l) => `${num.format(l.run_minutes_max)} phút` },
  { key: 'team_members', label: 'Thành viên / dự án', show: (l) => count(l.team_members) },
  { key: 'projects', label: 'Dự án', show: (l) => count(l.projects) },
  { key: 'storage_gb', label: 'Dung lượng', show: (l) => `${num.format(l.storage_gb)} GB` },
  { key: 'ai_requests_per_month', label: 'Yêu cầu AI / tháng', show: (l) => count(l.ai_requests_per_month) },
  { key: 'history_retention_days', label: 'Lưu giữ lịch sử', show: (l) => `${num.format(l.history_retention_days)} ngày` },
  { key: 'public_project', label: 'Dự án công khai', show: (l) => (l.public_project ? 'Có' : 'Không') },
  { key: 'workflows_per_project', label: 'Quy trình trong mỗi dự án', show: (l) => count(l.workflows_per_project) },
  { key: 'tables_per_project', label: 'Bảng dữ liệu trong mỗi dự án', show: (l) => count(l.tables_per_project) },
]

// The five limits each plan card lists (the rest are in the comparison table).
export const HEADLINE = [
  { key: 'workflow_triggers_per_month', show: (l) => [num.format(l.workflow_triggers_per_month), 'lượt chạy quy trình / tháng'] },
  { key: 'build_hours_per_month', show: (l) => [hours(l.build_hours_per_month), 'xây dựng / tháng'] },
  { key: 'projects', show: (l) => (l.projects === null ? ['Không giới hạn', 'dự án'] : [num.format(l.projects), 'dự án']) },
  { key: 'team_members', show: (l) => (l.team_members === null ? ['Không giới hạn', 'thành viên / dự án'] : [num.format(l.team_members), 'thành viên / dự án']) },
  { key: 'storage_gb', show: (l) => [`${num.format(l.storage_gb)} GB`, 'dung lượng'] },
]
