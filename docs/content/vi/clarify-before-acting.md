Trước khi làm theo một yêu cầu thiếu thông tin, kiểm tra input bắt buộc nào còn thiếu và hỏi đúng một câu thay vì đoán.

## Dùng khi
- Yêu cầu thường bỏ sót một giá trị làm thay đổi kết quả, ví dụ tài khoản nào, môi trường nào, khoảng ngày nào, gửi cho ai
- Đoán sai tốn kém hơn một lượt hỏi lại người dùng, ví dụ một lần ghi, một lượt chạy dài, hoặc một lần tìm kiếm đắt

## Tránh khi
- Có giá trị mặc định an toàn và làm lại kết quả thì rẻ
- Lượt chạy không có người theo dõi và không ai trả lời; ghi lại giả định rồi làm tiếp, hoặc dừng với kết quả một phần

## Vấn đề và các yếu tố cần cân nhắc
Model hay lấp chỗ trống bằng một phỏng đoán nghe hợp lý rồi làm tiếp. Tài khoản hay ngày bị đoán đó chảy vào các lần gọi tool, và người dùng chỉ phát hiện khi việc đã xong.
- **Hữu ích hay đúng:** Hỏi lại làm người dùng chậm; đoán thì cho ra kết quả tự tin nhưng sai đối tượng.
- **Một câu hay tra hỏi:** Một danh sách câu hỏi trông như điền form; hầu hết yêu cầu chỉ cần nhiều nhất một câu.
- **Model phán đoán hay luật:** Model giỏi nhận ra chỗ mơ hồ trong ngôn ngữ, nhưng việc một trường có bắt buộc hay không thuộc về schema của việc.

## Chia trách nhiệm
- **LLM đề xuất:** Trích các ô thông tin (slot) của việc từ yêu cầu và hội thoại, đánh dấu từng ô là `given`, `inferred` hay `missing`, và soạn một câu hỏi cho chỗ thiếu quan trọng nhất.
- **Code kiểm soát:** Giữ schema của việc với các slot bắt buộc và giá trị mặc định an toàn. Nếu thiếu slot bắt buộc, hoặc một slot tự suy ra lại quyết định hành động không đảo ngược được, thì trả về câu hỏi thay vì gọi tool. Giới hạn số lượt hỏi lại, và khi chạm giới hạn thì chỉ làm tiếp với giá trị mặc định đã khai báo hoặc dừng.

## Nguyên tắc bắt buộc
- Định nghĩa slot bắt buộc cho từng loại việc trong code; model không được đổi slot bắt buộc thành tuỳ chọn.
- Mỗi lần hỏi một câu, đưa lựa chọn cụ thể khi tập lựa chọn nhỏ.
- Không bao giờ hỏi lại giá trị đã có trong hội thoại hoặc tra được bằng một lần lookup mà agent được phép chạy.
- Ghi log trạng thái slot và câu hỏi để sửa các loại yêu cầu hay mơ hồ trong sản phẩm hoặc prompt.

## Lỗi thường gặp và cách xử lý
| Lỗi | Biểu hiện | Cách xử lý |
|---|---|---|
| Đoán âm thầm | Lần gọi tool dùng tài khoản hay ngày tự suy ra mà người dùng chưa từng nói | Với slot dẫn tới lần ghi, coi `inferred` như `missing` |
| Hỏi quá nhiều | Người dùng bị hỏi những giá trị có mặc định hiển nhiên | Khai báo mặc định trong schema và đo tỉ lệ hỏi lại theo loại việc |
| Hỏi mãi không dứt | Agent cứ hỏi tiếp sau các câu trả lời mơ hồ | Giới hạn số lượt hỏi, rồi dùng mặc định đã nêu hoặc chuyển cho người |

## Đánh đổi
- **Độ trễ / chi phí:** Thêm một lượt với yêu cầu mơ hồ; đổi lại bớt công làm lại các lượt chạy sai.
- **Độ phức tạp:** Thấp (một schema slot và một cổng trước khi gọi tool).
- **Độ tin cậy / bảo mật:** Ít hành động nhầm đối tượng hơn; bổ sung chứ không thay thế bước duyệt cho hành động rủi ro.

## Cách kiểm chứng
- Trên một bộ yêu cầu đủ và thiếu thông tin có gán nhãn, đo tỉ lệ hỏi đúng lúc cần, hỏi khi không cần, và hành động dựa trên slot bắt buộc bị đoán.
