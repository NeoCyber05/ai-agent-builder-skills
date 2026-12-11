Chia việc ghi dính chặt nhau cho các agent tách biệt, hoặc giao việc bằng brief mơ hồ làm mất context cần thiết.

## Dấu hiệu
- Các subagent chạy song song cùng sửa code hoặc state chung mà không thấy các quyết định thiết kế ngầm của nhau
- Subagent làm trùng việc hoặc lạc mất ý định của agent cha (`MAST FM-2.3`, việc bị trật hướng)

## Vì sao hỏng
Mỗi hành động đều mang theo giả định ngầm. Khi hai agent tách biệt cùng lúc sửa các phần dính nhau mà không có chung context đầy đủ, chúng tạo ra schema hoặc interface không khớp nhau, hoặc tìm kiếm trùng lặp (khoảng 15 lần token mà kết quả còn kém mạch lạc hơn).

## Dấu hiệu khi audit
- Nhiều subagent cùng có quyền ghi vào một thư mục code hoặc cùng các dòng database tại cùng thời điểm.
- Prompt của orchestrator thiếu phạm vi không chồng lấn, hợp đồng output và quy tắc dừng.

## Cách sửa
Với việc ghi dính nhau, mặc định dùng một agent tuần tự kèm `context-compaction`; chỉ dùng `orchestrator-workers` cho việc khám phá song song chủ yếu là đọc, với brief rõ ràng, không chồng lấn.
