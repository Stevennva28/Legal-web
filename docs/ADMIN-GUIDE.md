# Hướng dẫn quản trị LegalHub

## Mục lục

1. [Truy cập Admin Panel](#1-truy-cập-admin-panel)
2. [Tạo bài viết mới](#2-tạo-bài-viết-mới)
3. [Quản lý bài viết](#3-quản-lý-bài-viết)
4. [Quản lý ảnh](#4-quản-lý-ảnh)
5. [Cấu hình website](#5-cấu-hình-website)
6. [SEO](#6-seo)
7. [Troubleshooting](#7-troubleshooting)

## 1. Truy cập Admin Panel

### Đăng nhập

1. Mở trình duyệt, vào: `https://your-domain.com/admin`
2. Đăng nhập bằng tài khoản đã được cấp quyền
3. Màn hình dashboard sẽ hiện ra

### Giao diện Admin

- **Workflow**: Draft → In Review → Ready → Published
- **Contents**: Quản lý bài viết
- **Media**: Thư viện ảnh
- **Workflow** (sidebar): Xem trạng thái bài viết

## 2. Tạo bài viết mới

### Bước 1: Tạo bài mới

1. Click "Bài viết" trong sidebar
2. Click button "New Bài viết"
3. Màn hình soạn thảo mở ra

### Bước 2: Điền thông tin cơ bản

#### Tiêu đề
- **Yêu cầu**: Bắt buộc
- **Độ dài**: 50-60 ký tự là tốt nhất
- **Tips**: Hấp dẫn, rõ ràng, có từ khóa chính
- **Ví dụ**: "5 kỹ năng cần thiết cho luật sư mới ra trường"

#### Đường dẫn (Slug)
- **Yêu cầu**: Bắt buộc
- **Format**: không dấu, chữ thường, ngăn cách bằng dấu gạch ngang
- **Ví dụ**: "5-ky-nang-can-thiet-cho-luat-su-moi"
- **Note**: Tự động generate từ tiêu đề, có thể chỉnh sửa thủ công

#### Mô tả ngắn (Excerpt)
- **Yêu cầu**: Bắt buộc
- **Độ dài**: 120-160 ký tự
- **Mục đích**: Hiển thị trong preview card và search results
- **Tips**: Tóm tắt nội dung chính, thu hút người đọc

#### Ngày đăng
- **Format**: DD/MM/YYYY
- **Default**: Ngày hiện tại
- **Note**: Có thể đặt lịch đăng bài trong tương lai

### Bước 3: Chọn danh mục & tags

#### Danh mục (Bắt buộc - chọn 1)
- **Nghề nghiệp luật sư** (career): Hướng dẫn sự nghiệp
- **Kỹ năng** (skills): Kỹ năng cần thiết
- **Học luật** (education): Phương pháp học tập
- **Kinh nghiệm thực tiễn** (experience): Chia sẻ từ thực tế
- **Góc nhìn & phân tích** (insights): Phân tích ngành luật

#### Tags (Tùy chọn)
- Nhập mỗi tag rồi Enter
- **Ví dụ**: kỹ năng, luật sư mới, sự nghiệp
- **Tips**: 3-5 tags mỗi bài

### Bước 4: Upload ảnh đại diện

#### Yêu cầu ảnh
- **Kích thước**: 1200 x 630px (khuyến nghị)
- **Dung lượng**: < 500KB
- **Format**: JPG, PNG, WebP
- **Chất lượng**: Rõ nét, liên quan nội dung

#### Cách upload
1. Click vào ô "Ảnh đại diện"
2. Chọn "Upload" hoặc kéo thả file
3. Chọn ảnh từ máy tính
4. Đợi upload hoàn tất

#### Alt text
- **Mục đích**: SEO và accessibility
- **Ví dụ**: "Luật sư trẻ đang làm việc tại văn phòng"

### Bước 5: Viết nội dung

#### Toolbar soạn thảo
- **B**: Bold (đậm)
- **I**: Italic (nghiêng)
- **<>**: Code inline
- **🔗**: Link
- **H2**: Heading 2 (tiêu đề lớn)
- **H3**: Heading 3 (tiêu đề phụ)
- **"**: Quote (trích dẫn)
- **•**: Bulleted list (danh sách)
- **1.**: Numbered list (danh sách số)

#### Tips viết tốt
- Sử dụng H2 cho các phần chính
- Sử dụng H3 cho các phần phụ
- Đoạn văn ngắn (2-4 câu)
- Thêm list để dễ đọc
- Bold từ khóa quan trọng
- Chèn ảnh minh họa (1-2 ảnh/500 từ)

#### Thêm link
```markdown
[Văn bản hiển thị](https://url.com)
```

#### Chèn ảnh
```markdown
![Alt text](/images/uploads/image-name.jpg)
```

### Bước 6: SEO (Tùy chọn)

Mở rộng section "SEO":

- **Meta Title**: Tiêu đề hiển thị Google (max 60 ký tự)
  - Mặc định: Dùng tiêu đề bài viết

- **Meta Description**: Mô tả hiển thị Google (120-160 ký tự)
  - Mặc định: Dùng excerpt

- **Keywords**: Từ khóa SEO (3-5 từ)

- **Canonical URL**: URL chính thức (nếu syndicate)

### Bước 7: Tác giả

Mặc định: Admin. Có thể tùy chỉnh:
- Tên tác giả
- Email
- Avatar
- Bio ngắn

### Bước 8: Cài đặt nâng cao

Mở rộng "Nâng cao":
- **Cho phép comment**: ON/OFF
- **Hiển thị TOC**: ON/OFF (Mục lục tự động)
- **Hiển thị Share buttons**: ON/OFF
- **Hiển thị Related posts**: ON/OFF

### Bước 9: Xuất bản

#### Trạng thái
- **Nháp** (Draft): Chỉ admin thấy
- **Đã xuất bản** (Published): Công khai

#### Workflow
1. **Save Draft**: Lưu nháp để chỉnh sửa sau
2. **Set status to 'In review'**: Gửi duyệt
3. **Set status to 'Ready'**: Sẵn sàng xuất bản
4. **Publish**: Xuất bản lên website

## 3. Quản lý bài viết

### Xem danh sách
- Vào "Bài viết" (Contents)
- Xem theo workflow: Draft, In Review, Ready, Published

### Sửa bài
1. Click vào bài muốn sửa
2. Chỉnh sửa nội dung
3. Click "Save" → "Publish" để cập nhật

### Xóa bài
1. Mở bài muốn xóa
2. Click "Delete entry"
3. Xác nhận
4. **Lưu ý**: Không thể khôi phục!

### Tìm kiếm
- Sử dụng search box ở trên cùng
- Tìm theo tiêu đề, nội dung

## 4. Quản lý ảnh

### Upload ảnh
1. Vào "Media"
2. Click "Upload"
3. Chọn nhiều ảnh cùng lúc (nếu cần)
4. Đợi upload xong

### Tối ưu ảnh trước khi upload

**Công cụ miễn phí**:
- **TinyPNG.com**: Nén ảnh
- **Canva.com**: Resize, design
- **Remove.bg**: Xóa background

**Quy trình**:
1. Chỉnh kích thước (Canva)
2. Nén dung lượng (TinyPNG)
3. Đổi tên file không dấu: `ky-nang-luat-su.jpg`
4. Upload vào CMS

### Sử dụng ảnh
- Click ảnh để copy URL
- Paste vào markdown: `![Alt](/images/uploads/file.jpg)`

## 5. Cấu hình website

Vào "Cấu hình" → "Cấu hình chung":

### Thông tin cơ bản
- Tên website
- Tagline
- Mô tả
- URL
- Email liên hệ
- Phone

### Social Media
- Facebook URL
- LinkedIn URL
- Twitter URL

### Newsletter
- Bật/tắt
- Provider (Mailchimp/SendGrid/Resend)
- API Key

## 6. SEO

### Tự động
- Sitemap.xml (auto-generated)
- Robots.txt (auto-generated)
- Meta tags (auto từ excerpt)
- Open Graph images (auto)

### Best practices
- Tiêu đề có từ khóa chính
- H2/H3 có từ khóa liên quan
- Ảnh có alt text
- URL ngắn gọn, có từ khóa
- Nội dung > 800 từ
- Link internal (liên kết bài khác)

## 7. Troubleshooting

### Bài viết không hiển thị?

**Kiểm tra**:
1. Status = "Published" (không phải "Draft")
2. Đợi 2-3 phút sau khi publish
3. Refresh trang (Ctrl + F5)
4. Clear cache trình duyệt
5. Thử incognito mode

### Ảnh không hiển thị?

**Giải pháp**:
1. File size < 2MB
2. Format: JPG/PNG/WebP
3. Upload lại ảnh
4. Kiểm tra đường dẫn

### Không vào được /admin?

**Giải pháp**:
1. URL đúng: `/admin` (không `/admin.html`)
2. Clear cache
3. Thử trình duyệt khác
4. Kiểm tra đã login chưa

### Lỗi khi publish?

**Giải pháp**:
1. Kiểm tra internet
2. Kiểm tra các field bắt buộc
3. Thử "Save" trước, rồi "Publish"
4. F5 refresh page

## 🆘 Liên hệ hỗ trợ

Khi cần help:
- Email: developer@email.com
- Cung cấp: Screenshot lỗi, browser, bước reproduce

---

## ✅ Checklist trước khi publish

- [ ] Tiêu đề < 60 ký tự
- [ ] Excerpt 120-160 ký tự
- [ ] Featured image (1200x630)
- [ ] Alt text cho ảnh
- [ ] Danh mục đã chọn
- [ ] Tags (ít nhất 2)
- [ ] Nội dung > 500 từ
- [ ] H2/H3 đúng cấu trúc
- [ ] Link kiểm tra
- [ ] Preview kiểm tra
- [ ] Chính tả kiểm tra

Chúc bạn quản trị blog thành công! 🎉
