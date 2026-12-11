Áp bằng code: token OAuth 2.1 có phạm vi, giới hạn chính sách phía server, chặn SSRF, ghim manifest MCP và sandbox cô lập.

## Dùng khi
- Tool chạy code hoặc lệnh shell, fetch URL tuỳ ý, truy vấn database nhiều tenant, hoặc kết nối MCP server bên ngoài
- Cần chống `OWASP ASI02` (lạm dụng tool), `ASI03` (lạm dụng đặc quyền), `ASI04` (chuỗi cung ứng) và `ASI05` (RCE)

## Tránh khi
- Tiện ích tính toán hoặc định dạng chạy trong bộ nhớ, chỉ đọc, không đụng filesystem, database hay mạng

## Vấn đề và các yếu tố cần cân nhắc
Chỉ dẫn trong prompt như *"không bao giờ truy cập IP nội bộ"* hay *"hoàn tiền phải dưới $50"* chỉ là lời khuyên, không phải ranh giới bảo mật.
- **Áp bằng code hay luật trong prompt:** Phân quyền, giới hạn tiền, giới hạn đường dẫn và luật mạng đi ra BẮT BUỘC phải nằm trong code tất định ở server hoặc harness.
- **Giữ sạch credential hay xác thực cho tiện:** Chuyển thẳng token của người dùng (`token passthrough`) phá ranh giới audience của OAuth và mở đường cho tấn công confused-deputy.
- **Tiện ích chạy code động hay an toàn cho máy chủ:** Tool chạy code hoặc shell cần sandbox MicroVM hoặc container để máy chủ không bị chiếm (`ASI05`).

## Chia trách nhiệm
- **LLM đề xuất:** Gửi tham số tool có kiểu theo schema, không đụng tới credential hay engine chính sách.
- **Code kiểm soát:** Kiểm tra RBAC/ABAC và các ngưỡng số (`amount <= 50_00`), chặn dải IP nội bộ và IP metadata (chống SSRF), validate token OAuth 2.1 theo audience, chạy shell/code trong sandbox dùng một lần bị giới hạn mạng, và ghim các phiên bản MCP đã duyệt.

## Nguyên tắc bắt buộc
- **Không bao giờ chỉ dựa vào luật trong system prompt** cho trần tiền, giới hạn đường dẫn, phạm vi SQL hay kiểm tra quyền.
- **Cấm token passthrough:** Validate và đổi token theo audience của từng dịch vụ (`OAuth 2.1`); không bao giờ chuyển nguyên bearer token của client cho MCP server phía sau không liên quan.
- **Sandbox mọi việc chạy code hoặc shell:** Bỏ bớt capability, giới hạn mount filesystem, mặc định tắt mạng đi ra tuỳ ý, và áp ulimit cho CPU, bộ nhớ, thời gian.
- **Chặn SSRF ở tool fetch:** Phân giải DNS rồi từ chối loopback, mạng riêng RFC1918 và địa chỉ metadata của cloud (`169.254.169.254`) trước khi kết nối.

## Lỗi thường gặp và cách xử lý
| Lỗi | Biểu hiện | Cách xử lý |
|---|---|---|
| Giới hạn chi tiêu đặt trong prompt bị vượt | Prompt bị jailbreak truyền `refund(amount=5000)` | Server kiểm tra tất định, từ chối `amount > auto_cap` hoặc chuyển sang interrupt chờ người duyệt |
| `shell=True` hoặc truy cập filesystem thô (`ASI05`) | Agent đọc `.env` hoặc chạy lệnh phá huỷ trên máy chủ | API có tham số hoá, sandbox container/MicroVM, bí mật để ngoài sandbox |

## Đánh đổi
- **Độ trễ / chi phí:** Không đáng kể với kiểm tra phân quyền và SSRF; vừa phải khi phải dựng sandbox container hoặc MicroVM.
- **Độ phức tạp:** Trung bình; là vệ sinh kỹ thuật bắt buộc cho hệ thống Tier 1/2.
- **Độ tin cậy / bảo mật:** Vô hiệu hoá OWASP `ASI02`–`ASI05` ngay ở tầng hạ tầng.

## Cách kiểm chứng
- Unit test bảo mật xác nhận IP SSRF, path traversal (`../`), lần ghi vượt giới hạn và token sai tenant đều thất bại với phản hồi `403/denied` tất định.
