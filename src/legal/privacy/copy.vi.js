// rotexai.com/legal/privacy/ in Vietnamese, translated from copy.en.js (same shape and ids); change both together.
import { ownerVi } from '../owner.js'

export default {
  lang: 'vi',
  title: 'Chính sách quyền riêng tư — RotexAI',
  description: 'Dữ liệu cá nhân nào RotexAI thu thập, vì sao, ai khác cùng xử lý, chúng tôi giữ trong bao lâu và bạn kiểm soát thế nào.',
  eyebrow: 'Quyền riêng tư',
  heading: 'Chính sách quyền riêng tư',
  lead: 'Dữ liệu cá nhân nào RotexAI thu thập, vì sao, ai khác cùng xử lý, chúng tôi giữ trong bao lâu và bạn kiểm soát thế nào.',
  updated: 'Cập nhật lần cuối: ngày 30 tháng 12 năm 2026',
  toc: 'Trên trang này',
  sections: [
    {
      id: 'who',
      title: 'Chúng tôi là ai',
      blocks: [
        { p: 'RotexAI xây dựng phần mềm kinh doanh từ mô tả: bạn mô tả doanh nghiệp cần gì, và trợ lý AI xây dựng phần mềm của chúng tôi sẽ tạo ứng dụng. Chính sách này áp dụng cho rotexai.com, portal (portal.rotexai.com), các trang đăng nhập của chúng tôi (auth.rotexai.com), những ứng dụng bạn xây dựng và xuất bản với RotexAI, và trình kết nối MCP của chúng tôi dành cho trợ lý AI và tác nhân lập trình.' },
        { p: `Trong chính sách này, “RotexAI” và “chúng tôi” nghĩa là ${ownerVi}, hộ kinh doanh vận hành các dịch vụ này. Về mọi vấn đề liên quan đến dữ liệu của bạn, hãy viết thư đến contact@rotexai.com.` },
      ],
    },
    {
      id: 'collect',
      title: 'Chúng tôi thu thập gì và vì sao',
      blocks: [
        {
          table: {
            head: ['Thông tin', 'Khi nào', 'Vì sao'],
            rows: [
              ['Tên, email và tên người dùng của bạn; mật khẩu của bạn, chỉ được lưu dưới dạng mã băm một chiều', 'Khi bạn tạo tài khoản', 'Để vận hành tài khoản và đăng nhập cho bạn'],
              ['Tên, địa chỉ email và mã tài khoản của bạn từ Google hoặc GitHub', 'Khi bạn đăng nhập bằng Google hoặc GitHub', 'Để tạo tài khoản cho bạn, hoặc liên kết với tài khoản bạn đang có (xem mục tiếp theo)'],
              ['Những gì bạn nói với trợ lý AI, các ứng dụng nó xây dựng, dữ liệu bạn và nhóm của bạn nhập vào đó, và những người bạn mời', 'Khi bạn dùng portal, ứng dụng hoặc trình kết nối MCP của chúng tôi', 'Để xây dựng và vận hành ứng dụng của bạn, và chia sẻ chúng với những người bạn chọn'],
              ['Gói dịch vụ, hóa đơn của bạn, và thông tin chuyển khoản ngân hàng mà SePay gửi cho chúng tôi (số tiền, nội dung chuyển khoản, mã tham chiếu ngân hàng)', 'Khi bạn thanh toán cho một gói', 'Để lập hóa đơn cho bạn và xác nhận bạn đã thanh toán'],
              ['Tên, email, nội dung tin nhắn, cùng số điện thoại và công ty nếu bạn cung cấp; địa chỉ IP, trình duyệt, thiết bị, múi giờ và trang trước đó bạn đã truy cập', 'Khi bạn gửi biểu mẫu liên hệ', 'Để trả lời bạn và chặn thư rác'],
              ['Địa chỉ IP, trình duyệt của bạn và các yêu cầu mà trình duyệt đó gửi đi', 'Bất cứ khi nào bạn dùng dịch vụ của chúng tôi', 'Để giữ cho dịch vụ hoạt động ổn định và an toàn'],
              ['Những phút bạn hoạt động trong portal, gắn với tài khoản của bạn: khi trang đang mở trước mặt bạn và bạn nhấp, gõ hoặc cuộn. Không bao giờ ghi lại bạn nhấp hay gõ gì', 'Khi bạn dùng portal', 'Để hiểu sản phẩm được dùng thế nào và cải thiện nó'],
              ['Lượt xem trang, được đếm mà không dùng cookie', 'Khi bạn truy cập rotexai.com', 'Để biết những trang nào hữu ích với mọi người'],
              ['Số lần mỗi ứng dụng đã xuất bản được mở trong ngày. Chúng tôi chỉ lưu con số tổng, không lưu ai đã mở.', 'Khi ai đó mở một ứng dụng bạn đã xuất bản', 'Để bạn biết ứng dụng của mình được dùng thế nào'],
            ],
          },
        },
        { p: 'Chúng tôi không bán dữ liệu của bạn, không dùng nó để quảng cáo, và không cho bên nào khác dùng nó cho mục đích riêng của họ.' },
      ],
    },
    {
      id: 'sign-in',
      title: 'Đăng nhập bằng Google hoặc GitHub',
      blocks: [
        { p: 'Khi bạn chọn “Tiếp tục với Google” hoặc “Tiếp tục với GitHub”, chúng tôi chỉ xin hồ sơ cơ bản của bạn: tên, địa chỉ email và mã tài khoản. Từ GitHub, chúng tôi cũng đọc các địa chỉ email trong tài khoản của bạn để tìm địa chỉ chính đã được xác minh. Chúng tôi không bao giờ thấy mật khẩu Google hay GitHub của bạn. Việc đăng nhập không bao giờ cho phép chúng tôi đăng bài, đọc tệp của bạn hay thực hiện thao tác trong tài khoản Google hoặc GitHub của bạn; chỉ các kết nối ở mục tiếp theo mới làm được việc đó, và chỉ sau khi bạn thiết lập chúng.' },
        { p: 'Chúng tôi chỉ dùng dữ liệu này để tạo tài khoản RotexAI và đăng nhập cho bạn. Nếu email đó đã thuộc về một tài khoản RotexAI, bạn chỉ cần xác nhận một lần, bằng mật khẩu của tài khoản đó hoặc qua liên kết chúng tôi gửi qua email, trước khi hai tài khoản được liên kết.' },
        { p: 'Chúng tôi không giữ mã truy cập mà Google hoặc GitHub cấp cho chúng tôi khi bạn đăng nhập. Bạn có thể thu hồi quyền truy cập của RotexAI bất cứ lúc nào trong tài khoản Google của mình (mục Bảo mật, Ứng dụng và dịch vụ của bên thứ ba) hoặc trên GitHub (mục Settings, Applications); việc này không xóa tài khoản RotexAI của bạn (xem mục Quyền của bạn).' },
        { p: 'Việc chúng tôi sử dụng thông tin nhận được từ Google API tuân theo Google API Services User Data Policy (Chính sách dữ liệu người dùng của các dịch vụ Google API), bao gồm các yêu cầu Limited Use (Sử dụng hạn chế).' },
      ],
    },
    {
      id: 'connectors',
      title: 'Kết nối ứng dụng khác với quy trình của bạn',
      blocks: [
        { p: 'Bạn có thể kết nối tài khoản mà doanh nghiệp dùng ở các ứng dụng khác, như Google Trang tính, Google Drive, Google Lịch, Gmail (chỉ để gửi thư) và MISA, để các quy trình trong dự án của bạn sử dụng. Việc này tách biệt với đăng nhập, và bạn tự chọn từng kết nối. Bạn kết nối bằng tài khoản của chính bạn trong ứng dụng đó.' },
        { p: 'Chúng tôi giữ: khóa hoặc mã truy cập của tài khoản đó, ở dạng mã hóa, để quy trình chạy được khi bạn không có mặt; tên tài khoản; và nhật ký mỗi lần gọi (thời gian, quy trình, địa chỉ được gọi và kết quả), trong 7 ngày với gói Free, 30 ngày với Plus và Gold, hoặc 90 ngày với Diamond.' },
        { p: 'Chúng tôi dùng để làm gì: chỉ để chạy các quy trình bạn cho phép. Quy trình gửi dữ liệu đến ứng dụng và đọc dữ liệu từ ứng dụng đó; ứng dụng nhận những gì quy trình gửi cho nó, theo điều khoản riêng của ứng dụng. Dữ liệu quy trình đọc được xử lý để chạy quy trình đó, và chỉ được lưu ở nơi quy trình ghi vào, như bảng dữ liệu và lịch sử chạy của dự án.' },
        { p: 'Chúng tôi không làm gì: không bán dữ liệu này, không dùng để quảng cáo, và không dùng để huấn luyện mô hình AI. Nhân viên của chúng tôi không đọc dữ liệu này, trừ khi bạn nhờ chúng tôi hỗ trợ, hoặc khi bảo mật hay pháp luật yêu cầu.' },
        { p: 'Dữ liệu Google: với Google Trang tính và Google Drive, chúng tôi chỉ truy cập các tệp do quy trình tạo ra hoặc do bạn chọn, không truy cập gì khác trong tài khoản Google của bạn. Với Google Lịch, chúng tôi đọc, tạo và sửa sự kiện. Với Gmail, chúng tôi chỉ gửi những thư mà quy trình của bạn được thiết lập để gửi; chúng tôi không đọc, liệt kê hay xóa thư của bạn. Việc chúng tôi sử dụng thông tin nhận được từ Google API tuân theo Google API Services User Data Policy, bao gồm các yêu cầu Limited Use.' },
        { p: 'Ngừng kết nối: gỡ kết nối trong dự án, chúng tôi sẽ xóa khóa hoặc mã truy cập. Bạn cũng có thể thu hồi quyền ngay trong ứng dụng đó; với Google, vào mục Bảo mật, Ứng dụng và dịch vụ của bên thứ ba.' },
      ],
    },
    {
      id: 'ai',
      title: 'Mô hình AI',
      blocks: [
        { p: 'Trợ lý AI của chúng tôi dùng mô hình của OpenAI và Anthropic để lên kế hoạch và xây dựng ứng dụng của bạn. Khi bạn làm việc với trợ lý, những gì bạn viết và các phần thuộc dự án của bạn mà trợ lý cần sẽ được gửi đến họ để xử lý. Theo điều khoản kinh doanh của họ, họ không dùng dữ liệu này để huấn luyện mô hình của mình.' },
        { p: 'Nếu bạn kết nối RotexAI với một trợ lý AI mà bạn tự dùng, chẳng hạn Claude, ChatGPT, Claude Code hoặc Codex, trợ lý đó sẽ đọc những gì bạn yêu cầu, dưới tài khoản riêng của bạn tại nhà cung cấp đó.' },
      ],
    },
    {
      id: 'others',
      title: 'Ai khác xử lý dữ liệu của bạn',
      blocks: [
        { p: 'Chúng tôi tự vận hành máy chủ và cơ sở dữ liệu của mình. Các nhà cung cấp sau xử lý một số dữ liệu cho chúng tôi, chỉ vì mục đích được liệt kê:' },
        {
          table: {
            head: ['Nhà cung cấp', 'Họ làm gì cho chúng tôi'],
            rows: [
              ['OpenAI, Anthropic', 'Mô hình AI lên kế hoạch và xây dựng ứng dụng của bạn'],
              ['Cloudflare', 'Lưu các tệp bạn tải lên, chẳng hạn logo và ảnh bìa; vận hành các máy xây dựng ứng dụng của bạn và chạy các bước mã của chúng; lưu lịch sử chạy quy trình cũ hơn 30 ngày; vận hành biểu mẫu liên hệ và kiểm tra thư rác của biểu mẫu (Turnstile); đếm lượt xem trang trên rotexai.com mà không dùng cookie'],
              ['GitHub', 'Lưu trữ trang web rotexai.com; đăng nhập cho bạn nếu bạn chọn GitHub'],
              ['Google', 'Đăng nhập cho bạn nếu bạn chọn Google; cung cấp phông chữ cho rotexai.com'],
              ['Lark', 'Gửi email của chúng tôi, chẳng hạn email xác minh và email đặt lại mật khẩu, và giữ hộp thư contact@rotexai.com'],
              ['SePay', 'Thông báo cho chúng tôi khi khoản chuyển khoản ngân hàng cho gói của bạn đến nơi'],
            ],
          },
        },
        { p: 'Một số trong số họ xử lý dữ liệu ngoài Việt Nam, kể cả tại Hoa Kỳ. Mỗi bên chỉ nhận những gì cần thiết để làm công việc của mình. Mục tiếp theo liệt kê họ.' },
        { p: 'Chúng tôi cũng chia sẻ dữ liệu khi pháp luật yêu cầu, chẳng hạn để đáp ứng yêu cầu hợp pháp từ cơ quan có thẩm quyền của Việt Nam.' },
      ],
    },
    {
      id: 'transfers',
      title: 'Bên nhận dữ liệu ở nước ngoài',
      blocks: [
        { p: 'Việc gửi dữ liệu cá nhân cho các nhà cung cấp dưới đây, có máy chủ hoặc nhân sự ở ngoài Việt Nam, là chuyển dữ liệu cá nhân ra nước ngoài theo Điều 20 Luật Bảo vệ dữ liệu cá nhân số 91/2025. Bảng liệt kê từng bên nhận, quốc gia nơi họ xử lý dữ liệu, mục đích và dữ liệu họ nhận.' },
        {
          table: {
            head: ['Bên nhận', 'Quốc gia', 'Mục đích', 'Dữ liệu'],
            rows: [
              ['OpenAI', 'Hoa Kỳ', 'Mô hình AI lên kế hoạch và xây dựng ứng dụng của bạn', 'Những gì bạn viết cho trợ lý AI và các phần của dự án mà trợ lý cần'],
              ['Anthropic', 'Hoa Kỳ', 'Mô hình AI lên kế hoạch và xây dựng ứng dụng của bạn', 'Những gì bạn viết cho trợ lý AI và các phần của dự án mà trợ lý cần'],
              // OWNER: confirm where Cloudflare stores uploaded files and runs the contact form (the bucket location is not pinned to a region)
              ['Cloudflare', 'Hoa Kỳ, và các quốc gia khác nơi mạng lưới của họ hoạt động', 'Lưu các tệp bạn tải lên; vận hành biểu mẫu liên hệ và kiểm tra thư rác; đếm lượt xem trang mà không dùng cookie; vận hành môi trường xây dựng và chạy ứng dụng của bạn', 'Tệp tải lên; các trường của biểu mẫu liên hệ và địa chỉ IP; địa chỉ IP của lượt xem trang; mã và dữ liệu dự án của bạn khi được xây dựng hoặc chạy'],
              ['GitHub', 'Hoa Kỳ', 'Lưu trữ rotexai.com; đăng nhập cho bạn nếu bạn chọn GitHub', 'Địa chỉ IP và trình duyệt của người truy cập; tên, địa chỉ email và mã tài khoản nếu bạn đăng nhập bằng GitHub'],
              ['Google', 'Hoa Kỳ', 'Đăng nhập cho bạn nếu bạn chọn Google; cung cấp phông chữ cho rotexai.com', 'Tên, địa chỉ email và mã tài khoản nếu bạn đăng nhập bằng Google; địa chỉ IP và trình duyệt của người truy cập'],
              // OWNER: confirm the country where Lark processes our email (Lark Technologies is based in Singapore; its data centres may also be in the United States)
              ['Lark', 'Singapore', 'Gửi email của chúng tôi và giữ hộp thư contact@rotexai.com', 'Địa chỉ email của bạn và nội dung email chúng tôi gửi cho bạn hoặc bạn gửi cho chúng tôi'],
            ],
          },
        },
        { p: 'SePay, bên báo cho chúng tôi khi khoản chuyển khoản của bạn đến nơi, xử lý dữ liệu tại Việt Nam nên không nằm trong bảng này.' },
        { p: 'Chúng tôi bảo vệ dữ liệu như sau:' },
        {
          ul: [
            'chúng tôi chỉ gửi cho mỗi bên nhận những gì họ cần cho mục đích của họ;',
            'chúng tôi dùng điều khoản kinh doanh mà theo đó OpenAI và Anthropic không dùng dữ liệu của bạn để huấn luyện mô hình, và dùng thêm các biện pháp bảo mật của chính các nhà cung cấp bên cạnh HTTPS;',
            // OWNER: confirm the transfer impact assessment dossier is prepared and filed with the competent authority (Law 91/2025 Art. 20)
            'chúng tôi lập hồ sơ đánh giá tác động của việc chuyển dữ liệu và nộp cho cơ quan có thẩm quyền, theo yêu cầu của Điều 20;',
            'bạn có thể yêu cầu chúng tôi ngừng sử dụng dữ liệu hoặc rút lại sự đồng ý, như nêu ở mục “Quyền của bạn”. Chỉ cần viết thư đến contact@rotexai.com.',
          ],
        },
      ],
    },
    {
      id: 'cookies',
      title: 'Cookie',
      blocks: [
        { p: 'Các trang đăng nhập và portal của chúng tôi dùng cookie để giữ bạn đăng nhập và bảo vệ việc đăng nhập khỏi bị giả mạo. Dịch vụ không thể hoạt động nếu thiếu chúng, nên không có công tắc để tắt. Chúng tôi không dùng cookie quảng cáo hay cookie theo dõi, và lượt xem trang trên rotexai.com được đếm mà không dùng cookie.' },
      ],
    },
    {
      id: 'retention',
      title: 'Chúng tôi giữ dữ liệu trong bao lâu',
      blocks: [
        {
          ul: [
            'Tài khoản và các dự án của bạn: trong suốt thời gian bạn giữ tài khoản. Khi bạn yêu cầu xóa tài khoản, chúng tôi sẽ xóa tài khoản và dữ liệu của các dự án của bạn trong vòng 30 ngày.',
            'Hóa đơn và hồ sơ thanh toán: trong thời gian mà luật kế toán và luật thuế Việt Nam yêu cầu.',
            'Những phút bạn hoạt động trong portal: 13 tháng.',
            'Nhật ký máy chủ: 14 ngày.',
            'Kết nối với ứng dụng khác: khóa hoặc mã truy cập được giữ đến khi bạn gỡ kết nối; nhật ký mỗi lần gọi được giữ 7 ngày (gói Free), 30 ngày (Plus và Gold) hoặc 90 ngày (Diamond).',
            'Lịch sử chạy quy trình của bạn (dữ liệu mỗi lần chạy nhận vào, kết quả trả về và từng bước): 7 ngày với gói Free và Lite, 30 ngày với Plus, 90 ngày với Gold và 365 ngày với Diamond. Các lần chạy cũ hơn 30 ngày được lưu trên dịch vụ lưu trữ Cloudflare R2. Khi bạn chuyển sang gói giữ ít ngày hơn, các lần chạy quá số ngày của gói đó sẽ bị xóa sau 30 ngày.',
            'Tin nhắn từ biểu mẫu liên hệ: lưu dưới dạng email trong hộp thư của chúng tôi, trong thời gian chúng tôi cần để hỗ trợ bạn.',
            'Bản sao lưu: dữ liệu đã xóa có thể còn trong các bản sao lưu cơ sở dữ liệu cho đến khi những bản sao lưu đó được thay thế.',
          ],
        },
      ],
    },
    {
      id: 'security',
      title: 'Cách chúng tôi bảo vệ dữ liệu',
      blocks: [
        { p: 'Mọi dữ liệu đều được truyền qua HTTPS. Mật khẩu chỉ được lưu dưới dạng mã băm một chiều, không bao giờ ở dạng đọc được. Bạn có thể bật xác minh hai bước bằng ứng dụng xác thực trong portal, tại mục Cài đặt, Bảo mật và đăng nhập. Chỉ những người vận hành RotexAI mới được truy cập máy chủ và cơ sở dữ liệu của chúng tôi, qua mạng riêng, và họ chỉ xem dữ liệu của bạn để hỗ trợ bạn, để giữ dịch vụ hoạt động, hoặc để hiểu sản phẩm được dùng thế nào.' },
      ],
    },
    {
      id: 'rights',
      title: 'Quyền của bạn',
      blocks: [
        { p: 'Bạn có thể yêu cầu chúng tôi:' },
        {
          ul: [
            'cho bạn biết chúng tôi đang giữ dữ liệu cá nhân nào về bạn, và gửi cho bạn một bản sao;',
            'sửa lại cho đúng;',
            'xóa dữ liệu đó cùng với tài khoản của bạn;',
            'ngừng sử dụng dữ liệu đó cho một mục đích, hoặc rút lại sự đồng ý bạn đã cho.',
          ],
        },
        { p: 'Hãy viết thư đến contact@rotexai.com từ địa chỉ email có trong tài khoản của bạn. Chúng tôi trả lời trong vòng một ngày làm việc và báo cho bạn khi việc đã xong. Một số yêu cầu sẽ giới hạn những gì chúng tôi có thể làm cho bạn: chẳng hạn, nếu thiếu địa chỉ email của bạn, chúng tôi không thể vận hành tài khoản của bạn. Bạn cũng có thể khiếu nại lên cơ quan bảo vệ dữ liệu cá nhân của Việt Nam.' },
      ],
    },
    {
      id: 'children',
      title: 'Trẻ em',
      blocks: [
        { p: 'RotexAI dành cho doanh nghiệp và không dành cho người dưới 16 tuổi. Nếu bạn cho rằng một trẻ em đã cung cấp dữ liệu cá nhân cho chúng tôi, hãy viết thư cho chúng tôi và chúng tôi sẽ xóa dữ liệu đó.' },
      ],
    },
    {
      id: 'changes',
      title: 'Thay đổi chính sách này',
      blocks: [
        { p: 'Khi chúng tôi thay đổi chính sách này, chúng tôi cập nhật ngày ở đầu trang. Nếu thay đổi ảnh hưởng đến cách chúng tôi sử dụng dữ liệu của bạn, chúng tôi cũng sẽ thông báo cho bạn qua email hoặc trong portal.' },
      ],
    },
    {
      id: 'contact',
      title: 'Liên hệ',
      blocks: [
        { p: 'Câu hỏi về chính sách này hoặc về dữ liệu của bạn: contact@rotexai.com. Để khiếu nại, xem rotexai.com/legal/complaints.' },
        { p: 'Chính sách này có bản tiếng Việt và bản tiếng Anh. Nếu hai bản khác nhau, bản tiếng Việt được áp dụng.' },
      ],
    },
  ],
}
