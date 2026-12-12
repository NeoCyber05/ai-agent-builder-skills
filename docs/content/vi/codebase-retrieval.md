Truy xuất code theo cấu trúc, symbol, định nghĩa và chỗ tham chiếu, và để agent tự tìm và mở file, thay vì embedding các đoạn văn bản cắt đều.

## Dùng khi
- Kho dữ liệu là một repository code và câu hỏi nhắc tên hàm, kiểu, file hoặc thông báo lỗi
- Agent sửa code và phải tìm mọi chỗ gọi hay định nghĩa mà thay đổi chạm tới

## Tránh khi
- Repository đủ nhỏ để vừa context mà vẫn còn dư chỗ
- Câu hỏi chỉ về tài liệu văn xuôi; truy xuất tài liệu thông thường hợp hơn

## Vấn đề và các yếu tố cần cân nhắc
Code không phải văn xuôi. Một đoạn cắt theo kích thước cố định tách hàm khỏi chữ ký của nó, và độ tương đồng embedding bỏ lỡ đúng cái tên định danh người dùng gõ. Thứ trả lời câu hỏi về code thường là một chuỗi: một symbol, định nghĩa của nó và những chỗ gọi nó.
- **Tên chính xác hay ý nghĩa:** Tên định danh cần khớp chính xác hoặc khớp từ khoá; ý định ("chỗ nào retry thanh toán") cần tìm theo nghĩa.
- **Tổng quan hay chi tiết:** Model cần bản đồ repository để lên kế hoạch, và chỉ cần thân hàm đầy đủ của vài hàm nó sẽ sửa.
- **Độ mới hay chi phí index:** Code đổi ở mỗi commit; index cũ trỏ tới những dòng không còn tồn tại.

## Chia trách nhiệm
- **LLM đề xuất:** Chọn cách tìm: tra symbol, tìm chuỗi, truy vấn theo nghĩa, hoặc mở một đoạn file. Đọc bản đồ repository để quyết định xem tiếp ở đâu.
- **Code kiểm soát:** Phân tích file bằng parser cú pháp (ví dụ tree-sitter) thành symbol, định nghĩa và tham chiếu; dựng một bản đồ repository thu gọn, xếp hạng theo số lần symbol được tham chiếu; chia đoạn theo ranh giới hàm và class; cung cấp tìm chính xác, tra symbol và tìm vector dưới dạng tool; và index lại các file đổi ở mỗi commit.

## Nguyên tắc bắt buộc
- Chia đoạn theo ranh giới cú pháp (hàm, class, method) và giữ đường dẫn file, tên symbol và chữ ký với mọi đoạn.
- Cung cấp tìm chuỗi chính xác (kiểu ripgrep) và tra symbol dưới dạng tool; không chỉ dựa vào vector cho tên định danh.
- Cho bản đồ repository vừa một ngân sách token và xếp hạng các mục, ví dụ theo số lần được tham chiếu hoặc điểm trung tâm trên đồ thị.
- Gắn index với một commit id và index lại file đổi; trả về số dòng khớp với cây làm việc mà agent sửa.
- Tôn trọng quyền truy cập repository và bỏ qua bí mật, thư mục build và code vendor.

## Lỗi thường gặp và cách xử lý
| Lỗi | Biểu hiện | Cách xử lý |
|---|---|---|
| Đoạn hàm bị tách | Đoạn lấy về có thân hàm nhưng thiếu chữ ký hoặc class | Chia đoạn theo cú pháp kèm context của symbol cha |
| Bỏ sót chỗ gọi | Thay đổi làm hỏng một chỗ gọi agent chưa từng thấy | Tra tham chiếu trên đồ thị symbol trước khi sửa |
| Số dòng cũ | Agent sửa nhầm dòng sau một commit gần đây | Index theo commit; index lại khi đổi; đọc lại file trước khi sửa |

## Đánh đổi
- **Độ trễ / chi phí:** Tốn công parse và dựng đồ thị lúc index; tra cứu lúc truy vấn thì rẻ.
- **Độ phức tạp:** Vừa (parser cho từng ngôn ngữ, đồ thị symbol, index lại từng phần).
- **Độ tin cậy / bảo mật:** Recall tốt hơn nhiều với câu hỏi về tên định danh; giữ file bí mật ngoài index.

## Cách kiểm chứng
- Trên một bộ câu hỏi về code và việc sửa code thật, đo xem định nghĩa cần thiết và mọi chỗ gọi bị ảnh hưởng có nằm trong tập lấy về không, và so với embedding đoạn thông thường.
