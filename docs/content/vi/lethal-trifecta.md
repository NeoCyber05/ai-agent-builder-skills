Gộp quyền truy cập dữ liệu riêng tư, việc tiếp xúc input không tin cậy và đường gửi ra ngoài không có chốt chặn vào cùng một context thực thi của agent.

## Dấu hiệu
- Một agent cùng lúc đọc database hoặc file riêng tư, lấy nội dung bên ngoài không tin cậy, và có tool gửi email, HTTP hoặc webhook ra ngoài
- Payload không tin cậy từ web hoặc email kích hoạt việc lấy bản ghi riêng tư ra ngoài

## Vì sao hỏng
Indirect prompt injection giấu trong trang web, ticket hoặc tài liệu lấy về chiếm quyền suy luận của model và lạm dụng tool gửi ra ngoài (hoặc ảnh markdown làm đèn báo) để rò dữ liệu nhạy cảm. Chỉ dẫn trong prompt mang tính xác suất nên không chặn được việc này một cách chắc chắn.

## Dấu hiệu khi audit
- Registry tool cấp quyền đọc dữ liệu nội bộ, cộng việc đọc web hoặc email không tin cậy, cộng tool gửi hoặc đăng ra ngoài, mà không có tách biệt về cấu trúc hay cổng HITL/CFI.

## Cách sửa
Cắt ít nhất một yếu tố của trifecta bằng code (`break-lethal-trifecta`), cô lập bộ đọc không tin cậy, khoá kế hoạch từ đầu (`plan-then-execute-cfi`), hoặc bắt duyệt trước khi chạy (`approval-interrupt`).
