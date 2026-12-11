Chạy song song các việc con độc lập (sectioning), hoặc lấy nhiều đánh giá song song (voting), rồi gộp kết quả theo luật tất định.

## Dùng khi
- Các việc con không ghi đè lên nhau và chạy cùng lúc được để giảm thời gian chờ (sectioning)
- Phân loại quan trọng hoặc kiểm tra an toàn cần đồng thuận từ nhiều prompt hoặc model khác nhau (voting)

## Tránh khi
- Các nhánh cùng lúc sửa trạng thái bên ngoài mà không có phân vùng hay khoá rõ ràng
- Ngân sách token eo hẹp hơn ngân sách thời gian (voting nhân chi phí token lên N lần)

## Vấn đề và các yếu tố cần cân nhắc
Chạy tuần tự biến $N$ lần tra cứu hay kiểm tra độc lập thành $N \times T$ thời gian chờ, còn chạy song song không phối hợp thì dễ dính rate limit dồn dập và lỗi lưng chừng.
- **Tốc độ hay chi phí token, rate limit:** Chạy song song giảm thời gian chờ nhưng chạm giới hạn RPM/TPM của provider cùng một lúc.
- **Độ bao phủ hay tính tất định:** Voting bắt được sai lệch của một lần chạy, nhưng hoà phiếu và timeout giữa chừng cần luật gộp rõ ràng.
- **Cô lập hay trạng thái chung:** Nhánh chỉ đọc chạy song song thì sạch; nhánh ghi chạy song song gây race condition.

## Chia trách nhiệm
- **LLM đề xuất:** Mỗi nhánh phân tích phần được giao (sectioning) hoặc đưa ra một đánh giá, một ứng viên độc lập (voting).
- **Code kiểm soát:** Phát việc qua semaphore giới hạn số nhánh chạy cùng lúc, đặt timeout cho từng nhánh, huỷ các nhánh còn lại khi một điều kiện dừng khẩn kích hoạt, và chạy hàm gộp tất định (đa số, quorum, hoặc ghép theo cấu trúc).

## Nguyên tắc bắt buộc
- Giới hạn số nhánh chạy cùng lúc (`max_in_flight`) và gắn timeout riêng cho từng nhánh.
- Quy định trước cách xử lý khi một phần thất bại (`fail_fast` hay `degraded_quorum`, có ghi rõ nhánh nào lỗi).
- Truyền tín hiệu huỷ tới mọi nhánh đang chờ ngay khi có điều kiện dừng hoặc tiến trình cha huỷ.

## Lỗi thường gặp và cách xử lý
| Lỗi | Biểu hiện | Cách xử lý |
|---|---|---|
| Một nhánh chậm chặn cả lượt chạy | Độ trễ P99 vọt lên bằng timeout của nhánh tệ nhất | Hạn chót cho từng nhánh và gộp phần đã xong |
| Dồn dập lỗi 429 từ provider | Phát song song gây chạm rate limit | Semaphore có giới hạn và backoff lũy thừa có jitter |

## Đánh đổi
- **Độ trễ / chi phí:** Thời gian chờ giảm gần bằng `max(branch_latency)`; sectioning giữ khối lượng việc khoảng 1x, voting tốn `N * tokens`.
- **Độ phức tạp:** Trung bình (semaphore, gộp khi lỗi một phần, nối trace).
- **Độ tin cậy / bảo mật:** Tách việc rõ ràng (ví dụ chạy guardrail phân loại song song với việc viết nháp).

## Cách kiểm chứng
- Integration test chứng minh khi một nhánh timeout hoặc lỗi, kết quả vẫn suy giảm có kiểm soát, không mất các nhánh đã xong và không treo các nhánh khác.
