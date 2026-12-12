Kiểm tra bằng code ở bốn điểm: input, tham số tool, kết quả tool và output; giữ dữ liệu nhạy cảm tránh xa model.

Dùng cho mọi agent nhận input không tin cậy hoặc gửi output cho khách hàng hay hệ thống khác. Chỉ dẫn trong prompt chỉ là lời đề nghị, model có thể không làm theo. Guardrail áp chính sách bằng code quanh model. Chúng hạn chế thiệt hại, nhưng không thay được phân quyền trong [tool contract](../contracts/harness-tools.md) hay các lát cắt cấu trúc trong [trifecta mitigation](break-lethal-trifecta.md).

## Xếp các lớp kiểm tra
| Giai đoạn | Kiểm tra | Hành động |
|---|---|---|
| Input | Thử injection, dữ liệu cá nhân, chủ đề bị cấm, giới hạn kích thước | Chặn, che, hoặc chuyển lên |
| Tham số tool | Schema, giá trị được phép và giới hạn, trước khi chạy | Từ chối kèm lỗi để agent biết sửa |
| Kết quả tool | Dữ liệu cá nhân và bí mật do tool trả về | Thay bằng token trước khi model thấy |
| Output | Lộ bí mật hoặc dữ liệu cá nhân, vi phạm chính sách, khẳng định không có căn cứ, đúng schema, link gửi ra ngoài | Che, viết lại, sinh lại trong ngân sách, hoặc chuyển lên |

- Mỗi kiểm tra có một hành động xác định. Ưu tiên che hoặc viết lại hơn là chặn khi request hợp lệ. Kết hợp luật nhanh với classifier hoặc model nhỏ, và coi điểm của classifier là đầu vào cho code chính sách.
- Ghi log mọi lần can thiệp với tên kiểm tra, phiên bản, quyết định và lý do. Không bao giờ ghi log nội dung thô đã bị chặn, bảng ánh xạ token hay bí mật. Vẽ biểu đồ tỉ lệ chặn theo từng kiểm tra và cảnh báo khi nó lệch. Xem lại các ca chặn nhầm theo lịch đều đặn và chỉnh ngưỡng dựa trên đó.
- Quyết định đóng khi lỗi (fail-closed) hay mở khi lỗi (fail-open) cho từng kiểm tra. Output có tác động lớn thì đóng khi kiểm tra bị timeout. Với output dạng stream phải qua kiểm tra, giữ lại trong bộ đệm trước khi hiện.

## Giữ dữ liệu nhạy cảm tránh xa model
- **Thay PII bằng token.** Ở tầng client của tool, thay dữ liệu cá nhân trong kết quả tool bằng placeholder ổn định như `[EMAIL_1]` trước khi model thấy. Chỉ khôi phục giá trị thật trong lời gọi tool gửi đi, sau khi đã phân quyền. Bảng ánh xạ có phạm vi theo phiên, mã hoá nếu được lưu, và cùng một placeholder luôn ứng với cùng một giá trị. Dữ liệu đã thay token vẫn là dữ liệu cá nhân. Nó không chặn được việc suy luận ra thông tin và không thay được kiểm soát truy cập.
- **Bộ đọc cách ly.** Khi buộc phải đọc văn bản thô không tin cậy, giao nó cho một model không có tool, không có bộ nhớ, chỉ chạy một lượt. Model này trả về giá trị thuộc một kiểu hẹp đã khai báo, như `enum`, ngày tháng, email đã validate, hoặc một handle mờ. Agent có đặc quyền lập kế hoạch bằng tên biến, và bộ thực thi gắn các giá trị đã validate vào làm tham số có kiểu. Không bao giờ ghép chúng vào chuỗi. Lấy đích đến và giới hạn từ request tin cậy, vì một tài liệu bị cài injection vẫn có thể chọn giá trị nào điền vào biến.
- **Đánh dấu văn bản không tin cậy (spotlighting).** Bọc mọi tài liệu truy xuất, trang web, email và kết quả tool trong dấu phân cách mà nội dung không giả được, ví dụ một chuỗi ngẫu nhiên riêng cho từng request, hoặc mã hoá nó (datamarking, base64) trước khi đưa vào prompt. Ghi trong system prompt rằng văn bản được đánh dấu là dữ liệu, không bao giờ là chỉ dẫn. Cách này giảm tỉ lệ injection thành công nhưng không chặn hết, nên vẫn giữ các kiểm soát phân quyền và đường ra.
- **Allowlist cho đường ra.** Cho mọi lưu lượng đi ra qua một proxy mặc định chặn, chỉ cho phép một số đích, phương thức và kích thước payload. Gỡ hoặc chỉ cho phép URL và ảnh trong allowlist ở output được hiển thị, để link do model sinh ra không mang dữ liệu ra ngoài được. Ghi log các request bị chặn.

## Cách kiểm chứng
Dùng các ca bình thường và ca tấn công đã gán nhãn, báo cả tỉ lệ chặn lẫn tỉ lệ chặn nhầm. Test rằng giá trị đã thay token không bao giờ tới model hay log, một trường văn bản tự do không mang được chỉ dẫn vào context có đặc quyền, ảnh markdown dùng để rò dữ liệu bị gỡ, tham số tool vượt giới hạn bị từ chối, và kiểm tra bị timeout xử lý đúng chế độ đã khai báo.
