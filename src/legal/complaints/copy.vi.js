// rotexai.com/legal/complaints/ in Vietnamese: the version that governs. Same shape and ids as copy.en.js. Decree
// 248/2026 Art. 7 (receiving and settling complaints); change both files together.
import { ownerVi } from '../owner.js'

export default {
  lang: 'vi',
  title: 'Tiếp nhận và giải quyết khiếu nại — RotexAI',
  description: 'Cách gửi phản ánh, yêu cầu, khiếu nại tới RotexAI và thời gian chúng tôi trả lời.',
  eyebrow: 'Khiếu nại',
  heading: 'Tiếp nhận và giải quyết khiếu nại',
  lead: 'Cách gửi phản ánh, yêu cầu, khiếu nại tới RotexAI và thời gian chúng tôi trả lời.',
  updated: 'Cập nhật lần cuối: ngày 16 tháng 12 năm 2026',
  toc: 'Trên trang này',
  sections: [
    {
      id: 'who',
      title: 'Ai có thể khiếu nại',
      blocks: [
        { p: `Trang này áp dụng cho khiếu nại gửi đến ${ownerVi} (“chúng tôi”), đơn vị vận hành RotexAI. Bạn có thể khiếu nại nếu bạn là:` },
        {
          ul: [
            'khách hàng của RotexAI, kể cả khi bạn dùng gói Free;',
            'khách truy cập một ứng dụng công khai được xây dựng bằng RotexAI;',
            'bất kỳ ai mà chúng tôi đang giữ dữ liệu cá nhân.',
          ],
        },
        { p: 'Khiếu nại về nội dung hay dữ liệu mà chủ một ứng dụng công khai thu thập từ bạn nên gửi trước cho chủ ứng dụng đó, vì họ là bên kiểm soát dữ liệu. Nếu họ không trả lời, hãy gửi cho chúng tôi.' },
      ],
    },
    {
      id: 'channels',
      title: 'Gửi khiếu nại ở đâu',
      blocks: [
        {
          ul: [
            'Email: contact@rotexai.com.',
            'Biểu mẫu liên hệ: rotexai.com/contact.',
          ],
        },
        { p: 'Hãy gửi từ địa chỉ email của tài khoản nếu bạn có tài khoản, và mô tả vấn đề: chuyện gì đã xảy ra, khi nào, và bạn muốn chúng tôi làm gì. Nếu liên quan đến thanh toán, hãy ghi kèm mã tham chiếu của khoản chuyển khoản.' },
      ],
    },
    {
      id: 'steps',
      title: 'Chúng tôi xử lý thế nào',
      blocks: [
        {
          ul: [
            'Trong vòng 1 ngày làm việc kể từ khi nhận được, chúng tôi xác nhận đã nhận khiếu nại.',
            'Chúng tôi giải quyết trong vòng 15 ngày kể từ khi nhận được.',
            'Nếu cần thêm thời gian, chúng tôi báo cho bạn trước mốc 15 ngày, nêu lý do và ngày chúng tôi sẽ xong. Tổng thời gian không quá 30 ngày kể từ khi nhận được.',
            'Chúng tôi trả lời bạn bằng văn bản, qua email.',
          ],
        },
        { p: 'Yêu cầu về dữ liệu cá nhân (xem, sửa, xóa, rút lại sự đồng ý) còn tuân theo chính sách quyền riêng tư: rotexai.com/legal/privacy.' },
      ],
    },
    {
      id: 'escalation',
      title: 'Nếu bạn chưa hài lòng',
      blocks: [
        { p: 'Nếu bạn không hài lòng với câu trả lời, bạn có thể:' },
        {
          ul: [
            'thương lượng với chúng tôi trước, bằng cách trả lời email của chúng tôi;',
            'gửi khiếu nại đến Sở Công Thương tỉnh Lâm Đồng hoặc cơ quan quốc gia về bảo vệ quyền lợi người tiêu dùng;',
            'sau đó nhờ hòa giải, đưa ra trọng tài, hoặc kiện ra tòa án có thẩm quyền tại Việt Nam.',
          ],
        },
        { p: 'Các cách này không làm mất quyền mà pháp luật dành cho bạn. Luật áp dụng và cách giải quyết tranh chấp nằm trong điều khoản dịch vụ: rotexai.com/legal/terms.' },
      ],
    },
    {
      id: 'language',
      title: 'Ngôn ngữ',
      blocks: [{ p: 'Trang này có bản tiếng Việt và bản tiếng Anh. Nếu hai bản khác nhau, bản tiếng Việt được áp dụng.' }],
    },
  ],
}
