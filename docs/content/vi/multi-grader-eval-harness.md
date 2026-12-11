Kết hợp bộ chấm bằng code, LLM judge khác họ đã hiệu chỉnh, và người chấm, chấm cả kết quả lẫn đường đi, theo dõi pass@k và pass^k.

## Dùng khi
- Kiểm tra agent có đáp ứng yêu cầu nghiệp vụ không, so các thay đổi về prompt hoặc model, hoặc làm cổng release lên production
- Đo độ ổn định khi một lần chạy qua che mất việc chạy nhiều lần thì hỏng thường xuyên

## Tránh khi
- Test hàm code thuần tất định, nơi unit test thông thường là đủ và không tốn chi phí LLM
- Chấm thứ tự gọi tool chính xác trong khi nhiều đường đi hợp lệ của agent đều cho ra đúng trạng thái cuối

## Vấn đề và các yếu tố cần cân nhắc
Agent nhiều lượt có tính ngẫu nhiên làm unit test truyền thống mất tác dụng: một lần chạy qua che mất mức dao động lỗi cao, còn assertion cứng nhắc về đường đi lại phạt các cách giải hợp lệ khác.
- **Chấm kết quả hay chấm đường đi:** Chấm **trạng thái cuối của thế giới** (dòng trong database, diff file, bộ test chạy qua) để biết đúng sai; chỉ chấm **transcript** cho chi phí, bất biến an toàn và việc tuân thủ chính sách.
- **Bộ đo năng lực hay bộ regression:** Tách *Capability Evals* (việc khó để leo dần) khỏi *Regression Evals* (cổng CI gần 100%, lấy từ lỗi thật).
- **Thiên kiến của judge hay hiệu chỉnh:** LLM judge chưa hiệu chỉnh bị thiên kiến theo vị trí, độ dài và tự ưu ái (`Zheng et al., 2023`).

## Chia trách nhiệm
- **LLM đề xuất (bộ chấm tuỳ chọn):** Dùng model judge đã hiệu chỉnh cho các tiêu chí ngữ nghĩa như độ trung thành và độ bao phủ của báo cáo, khi kiểm tra tất định không chấm được.
- **Code kiểm soát:** Chạy bộ chấm bằng code trước, reset môi trường cho mỗi lần thử, và tính **`pass@k`** (ít nhất 1 lần thành công trong $k$ lần) và **`pass^k`** (cả $k$ lần đều thành công). Khi chấm so sánh, dùng harness eval để kiểm soát thứ tự ứng viên và ghi mức đồng thuận của judge.

## Nguyên tắc bắt buộc
- Đưa vào bộ dữ liệu các lỗi tiêu biểu và nhóm đối chứng âm. Mở rộng độ phủ khi việc đa dạng hơn hoặc rủi ro triển khai cao hơn.
- Với một việc có `c` lần thành công trong `n` lần thử độc lập, ước tính **`pass^k`** bằng `C(c,k) / C(n,k)` và **`pass@k`** bằng `1 - C(n-c,k) / C(n,k)`. Việc có `n < k` không được tính cho cả hai. Báo số việc đóng góp vào mỗi trung bình macro và so cùng một nhóm việc giữa các biến thể.
- Giữ thay đổi của bộ chấm và rubric phân biệt được với thay đổi của agent. Làm theo [semantic judge calibration](judge-calibration.md) nếu điểm của model ảnh hưởng tới quyết định.

## Lỗi thường gặp và cách xử lý
| Lỗi | Biểu hiện | Cách xử lý |
|---|---|---|
| Bám cứng vào đường đi | Eval đánh trượt một agent hợp lệ vì nó gọi `grep` trước `read` | Chấm kết quả ở trạng thái cuối và các bất biến chính sách, không chấm thứ tự gọi chính xác |
| Judge thiên vị câu dài hoặc tự ưu ái | Câu trả lời dài mà sai thắng câu ngắn mà đúng | Rubric nhị phân cho từng tiêu chí, đổi vị trí, và dùng judge khác họ model |

## Đánh đổi
- **Độ trễ / chi phí:** Eval nhiều lần thử ($k=3..5$) tốn gấp $k$ lần token; bù lại bằng cách chạy bộ regression tất định rẻ trên mỗi PR và bộ đầy đủ mỗi đêm.
- **Độ phức tạp:** Trung bình (môi trường cô lập reset được, thống kê nhiều lần thử, rubric đã hiệu chỉnh).
- **Độ tin cậy / bảo mật:** Cách chặt chẽ duy nhất để chứng minh thay đổi thật sự làm agent tốt hơn.

## Cách kiểm chứng
- Harness eval phân biệt được một agent tốt đã biết với một biến thể hỏng tinh vi (ví dụ thiếu cổng an toàn), với output JSON `pass@k` và `pass^k` tái hiện được.
- Ví dụ: 3 lần thành công trong 4 lần thử cho `pass^3 = 1/4` và `pass@3 = 1`.
