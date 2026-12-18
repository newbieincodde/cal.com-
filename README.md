# Cal.com Landing Page Clone

Dự án tái hiện giao diện landing page của **Cal.com** theo kiến trúc component hóa, sử dụng **Next.js (App Router)**, **TypeScript**, **SCSS Modules** và quy tắc đặt tên **BEM**, kết hợp hệ thống **Design Tokens** (`styles/_variables.scss`) và **Responsive Mixins** (`styles/_mixins.scss`).

## Thành viên nhóm

| STT | Họ và tên | MSSV |
| --- | --- | --- |
| 1 | Phạm Ngọc Nhân | 125002885 |
| 2 | Nguyễn Chí Đạt | 125000004 |

## Công nghệ & Kiến trúc

- **Framework**: Next.js 16 + React + TypeScript
- **Styling**: SCSS Modules (`*.module.scss`) + quy ước **BEM** (`.block__element--modifier`)
- **Design System**:
  - `styles/_variables.scss`: Tập trung toàn bộ màu sắc, font chữ, spacing, radius, shadow và breakpoints (`768px`, `1024px`, `1280px`).
  - `styles/_mixins.scss`: Các mixin `@include respond-to(...)`, `@include container`, `@include card-surface`, `@include btn-primary`, `@include btn-secondary`.
- **Responsive**: Tương thích trên Điện thoại, Máy tính bảng và Máy tính.

## Cấu trúc khu vực (Components)

- `components/Navbar.tsx` + `Navbar.module.scss`: Thanh điều hướng nổi & menu mobile.
- `components/HeroSection.tsx` + `HeroSection.module.scss`: Hero section, đồng hồ thời gian thực `BKK`, nút OAuth & dải logo đối tác.
- `components/BookingDemoWidget.tsx` + `BookingDemoWidget.module.scss`: Widget đặt lịch tương tác (`cal.com/rick`).
- `components/FeaturesBento.tsx` + `FeaturesBento.module.scss`: Case study chia sẻ lịch & khu vực `Cal.ai` + `Insights`.
- `components/BentoCalendarGrid.tsx` + `BentoCalendarGrid.module.scss`: Lưới Bento 6 tính năng cốt lõi.
- `components/IntegrationsGrid.tsx` + `IntegrationsGrid.module.scss`: Sơ đồ App Store Hub-and-Spoke & 12 ứng dụng tích hợp.
- `components/AgentsSection.tsx` + `AgentsSection.module.scss`: Khu vực `Give your agents a calendar` (`mcp.cal.com`).
- `components/TestimonialsAndCta.tsx` + `TestimonialsAndCta.module.scss`: Accordion case study doanh nghiệp (`Deel`, `Retell AI`, `Storyblok`, `Kiaora`).
- `components/UserReviewsSection.tsx` + `UserReviewsSection.module.scss`: Trích dẫn & lưới đánh giá người dùng.
- `components/EventsAndDiscoverSection.tsx` + `EventsAndDiscoverSection.module.scss`: `Cal.com Events` & `Discover` (`Services near you`).
- `components/EnterpriseAndFaqSection.tsx` + `EnterpriseAndFaqSection.module.scss`: `Enterprise`, `FAQ` & CTA cuối trang.
- `components/CalFooter.tsx`: Footer đầy đủ 7 cột.

## Hướng dẫn chạy dự án

```bash
npm install
npm run dev
```

Mở trình duyệt tại `http://localhost:3000`.
