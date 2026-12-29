// rotexai.com/legal/pricing-payment/ in Vietnamese: the version that governs. Same shape and ids as copy.en.js. Decree
// 248/2026 Arts. 8 and 10. Plan names and prices are read from ../../plans.js so they cannot drift from the pricing
// page; renewal, ending and refunds repeat the terms of service (../service/copy.vi.js): change them together.
import { PLANS, vnd } from '../../plans.js'
import { ownerVi } from '../owner.js'

export default {
  lang: 'vi',
  title: 'Giá và thanh toán — RotexAI',
  description: 'Giá từng gói của RotexAI, thuế, cách thanh toán, hóa đơn, gia hạn, hủy gói và hoàn tiền.',
  eyebrow: 'Giá và thanh toán',
  heading: 'Giá và thanh toán',
  lead: 'Giá từng gói của RotexAI, thuế, cách thanh toán, hóa đơn, gia hạn, hủy gói và hoàn tiền.',
  updated: 'Cập nhật lần cuối: ngày 29 tháng 12 năm 2026',
  toc: 'Trên trang này',
  sections: [
    {
      id: 'prices',
      title: 'Giá các gói',
      blocks: [
        { p: `Bên bán là ${ownerVi}. Giá tính bằng đồng Việt Nam, theo tháng.` },
        {
          table: {
            head: ['Gói', 'Giá mỗi tháng'],
            rows: PLANS.map((plan) => [plan.name, plan.price === 0 ? 'Miễn phí' : vnd(plan.price)]),
          },
        },
        { p: 'Mỗi gói gồm những gì, và giới hạn của từng gói, có tại rotexai.com/pricing.' },
      ],
    },
    {
      id: 'tax',
      title: 'Thuế',
      blocks: [
        // OWNER: confirm tax wording with the accountant/lawyer (an HKD under VND 1 billion of revenue a year pays no VAT or PIT)
        { p: 'Giá niêm yết là giá cuối cùng bạn phải trả. Chúng tôi không cộng thêm thuế giá trị gia tăng (VAT).' },
      ],
    },
    {
      id: 'changes',
      title: 'Thay đổi giá',
      blocks: [
        { p: 'Nếu chúng tôi tăng giá, chúng tôi báo cho bạn qua email và trên trang web trước ít nhất 30 ngày. Giá mới áp dụng từ kỳ thanh toán đầu tiên bắt đầu sau thời điểm đó. Kỳ bạn đã trả tiền không bị ảnh hưởng.' },
      ],
    },
    {
      id: 'payment',
      title: 'Cách thanh toán',
      blocks: [
        {
          ul: [
            'Bạn thanh toán bằng chuyển khoản ngân hàng qua mã VietQR. SePay xác nhận khoản chuyển cho chúng tôi.',
            'Tiền vào tài khoản ngân hàng đứng tên hộ kinh doanh: HO KINH DOANH CONG NGHE ROTEXAI LABS.',
            'Thông tin thẻ không đi qua chúng tôi. Chúng tôi không bao giờ tự trừ tiền từ tài khoản của bạn.',
            'Gói của bạn bắt đầu khi khoản thanh toán được xác nhận, thường trong vài phút.',
          ],
        },
        { p: 'Nếu chuyển khoản của bạn chưa được xác nhận, hãy viết thư đến contact@rotexai.com kèm mã tham chiếu của khoản chuyển khoản. Nếu cần, hãy làm theo hướng dẫn gửi khiếu nại tại rotexai.com/legal/complaints.' },
      ],
    },
    {
      id: 'credit',
      title: 'Tín dụng trả trước',
      blocks: [
        {
          ul: [
            'Bạn có thể nạp tín dụng bằng chuyển khoản ngân hàng, từ 50.000 ₫ mỗi lần. 1 tín dụng = 1 ₫. Tín dụng đã nạp không được vượt 20.000.000 ₫.',
            'Tín dụng chỉ dùng để trả tiền gói và mua thêm hạn mức trong RotexAI. Bạn không thể chuyển tín dụng sang tài khoản khác.',
            'Chúng tôi chỉ dùng tín dụng khi bạn bấm trả. Tín dụng tặng được dùng trước.',
            'Mức tặng, nếu có, được hiển thị trước khi bạn trả tiền. Tín dụng tặng không được đổi thành tiền và hết hạn sau 90 ngày, trừ khi chúng tôi báo cho bạn một ngày khác.',
            'Tín dụng đã nạp hết hạn sau 24 tháng. Chúng tôi nhắc bạn trước 30 ngày và trước 7 ngày.',
            'Bạn có thể yêu cầu hoàn lại phần tín dụng đã nạp mà bạn chưa dùng và chưa hết hạn. Chúng tôi trừ phần tín dụng tặng của lần nạp đó mà bạn đã dùng, và hủy phần tặng còn lại.',
            'Hạn mức mua thêm có hiệu lực đến hết tháng tính hạn mức hiện tại. Ngày hết hạn được hiển thị trước khi bạn mua.',
          ],
        },
      ],
    },
    {
      id: 'invoices',
      title: 'Hóa đơn',
      blocks: [
        { p: 'Chúng tôi gửi biên nhận qua email khi bạn yêu cầu, và gửi hóa đơn điện tử khi pháp luật yêu cầu.' },
      ],
    },
    {
      id: 'renewal',
      title: 'Gia hạn, hủy gói và hoàn tiền',
      blocks: [
        { p: 'Phần này nhắc lại điều khoản dịch vụ (rotexai.com/legal/terms). Nếu có chỗ khác nhau, điều khoản dịch vụ được áp dụng.' },
        {
          ul: [
            'Gói trả phí được tính theo tháng. Mỗi kỳ có một hóa đơn, và bạn thanh toán từng hóa đơn bằng chuyển khoản hoặc bằng tín dụng. Gói không tự gia hạn bằng cách trừ tiền của bạn.',
            'Nếu một hóa đơn quá hạn, chúng tôi sẽ nhắc bạn. Nếu sau đó hóa đơn vẫn chưa được thanh toán, chúng tôi có thể chuyển tài khoản của bạn về gói Free.',
            'Bạn có thể hủy gói bất cứ lúc nào ở trang Gói trong portal. Bạn vẫn dùng gói đó đến hết kỳ đã trả tiền, sau đó tài khoản chuyển về gói Free. Các dự án của bạn vẫn còn.',
            'Bạn có thể chuyển xuống gói trả phí thấp hơn bất cứ lúc nào. Bạn vẫn dùng gói hiện tại đến hết kỳ đã trả tiền, sau đó gói thấp hơn được áp dụng.',
            'Chúng tôi không hoàn tiền cho phần còn lại của kỳ đã bắt đầu, vì bạn vẫn được dùng gói đến hết kỳ.',
            'Chúng tôi hoàn lại toàn bộ khoản tiền bạn không phải trả: thanh toán hai lần, trả nhiều hơn hóa đơn, hoặc trả cho hóa đơn đã được thanh toán.',
            'Nếu chúng tôi ngừng dịch vụ, hoặc đóng tài khoản của bạn khi bạn không vi phạm, chúng tôi hoàn lại phần của kỳ mà bạn chưa dùng.',
            'Tiền hoàn được chuyển khoản vào tài khoản ngân hàng đứng tên bạn, do bạn cung cấp trong portal.',
          ],
        },
        { p: 'Các quy định trên không làm mất quyền được hoàn tiền mà pháp luật dành cho bạn.' },
      ],
    },
    {
      id: 'contact',
      title: 'Liên hệ và ngôn ngữ',
      blocks: [
        { p: 'Câu hỏi về giá hoặc thanh toán: contact@rotexai.com. Khiếu nại: rotexai.com/legal/complaints.' },
        { p: 'Trang này có bản tiếng Việt và bản tiếng Anh. Nếu hai bản khác nhau, bản tiếng Việt được áp dụng.' },
      ],
    },
  ],
}
