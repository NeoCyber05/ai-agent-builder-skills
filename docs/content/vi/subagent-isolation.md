Chuyển việc tìm kiếm nặng hoặc đọc tài liệu sang các context window con tách biệt, chỉ trả về bản tóm tắt gọn có trích dẫn.

## Dùng khi
- Lục lọi nhiều file, log hoặc nguồn web sẽ làm context suy luận chính ngập trong dữ liệu thô
- Việc con chủ yếu là đọc và phân tích, agent cha không cần thấy các bước tìm kiếm trung gian

## Tránh khi
- Việc con cần toàn bộ sắc thái của lịch sử hội thoại ở agent cha, hoặc sửa một trạng thái chung dính chặt
- Việc đủ nhỏ để 2 hay 3 lần gọi tool ngay trong cửa sổ chính là xong

## Vấn đề và các yếu tố cần cân nhắc
Đọc khám phá nhiều làm context window đầy ngõ cụt và đoạn trích thô, không còn chỗ cho lượt tổng hợp cuối.
- **Agent cha tập trung hay context bị phân mảnh:** Agent cha nhận kết luận đã chắt lọc, nhưng mất các manh mối trung gian nếu bản tóm tắt yếu.
- **Cô lập việc đọc hay tổng token:** Mỗi subagent dựng prefix riêng và tốn thêm token.
- **Cách ly input không tin cậy:** Subagent khám phá có thể bị giới hạn chỉ dùng tool đọc khi đụng tới văn bản không tin cậy.

## Chia trách nhiệm
- **LLM đề xuất:** Agent cha đưa ra một yêu cầu khám phá có giới hạn kèm schema output rõ ràng (`{findings, citations, gaps}`); subagent tìm kiếm trong một cửa sổ sạch và trả về kết quả đã cô đọng.
- **Code kiểm soát:** Tạo một danh sách message riêng (không mang theo rác của agent cha), gỡ tool ghi và tool gửi ra ngoài khỏi subagent chỉ đọc, áp `max_subagent_turns`, và gắn `subagentRunId` vào trace và sự kiện UI.

## Nguyên tắc bắt buộc
- Không chuyển nguyên lịch sử thô của agent cha trừ khi thật cần; chỉ chuyển brief và các ràng buộc liên quan.
- Bắt buộc kết quả trả về có cấu trúc và chứa tham chiếu kiểm chứng được (URL, `file:line`, trích nguyên văn) để agent cha không bịa bằng chứng còn thiếu.
- Gỡ khả năng ghi và gửi dữ liệu ra ngoài khỏi subagent đọc nội dung không tin cậy từ bên ngoài (`break-lethal-trifecta`).

## Lỗi thường gặp và cách xử lý
| Lỗi | Biểu hiện | Cách xử lý |
|---|---|---|
| Báo cáo của subagent bị nén quá mức | Agent cha thiếu một lưu ý quan trọng hoặc đường dẫn file chính xác | Bắt buộc có trường trích dẫn và bằng chứng trong schema output của subagent |
| Tạo subagent cho việc tra cứu vặt | Độ trễ gấp đôi và cache nguội chỉ để chạy một lệnh grep | Giữ các lần đọc 1 đến 2 bước đơn giản trong context chính |

## Đánh đổi
- **Độ trễ / chi phí:** Thêm chi phí prompt khởi động cho mỗi subagent; tiết kiệm token ở cửa sổ cha khi phải đọc rất nhiều.
- **Độ phức tạp:** Trung bình (nối trace của con, ép schema output).
- **Độ tin cậy / bảo mật:** Ranh giới cách ly rất tốt cho các thao tác đọc không tin cậy.

## Cách kiểm chứng
- Số token trong context của agent cha luôn có giới hạn (dưới 50% cửa sổ) mà vẫn giữ đủ 100% nguồn gốc của các trích dẫn đã kiểm chứng.
