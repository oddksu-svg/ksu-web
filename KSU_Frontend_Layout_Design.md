# Frontend Layout Design Specification: Kalasin University (KSU) Homepage

## 1. Executive Summary
This document outlines the frontend layout architecture, user interface (UI), and user experience (UX) design specifications for the modernized Kalasin University (มหาวิทยาลัยกาฬสินธุ์) homepage. The design prioritizes intuitive navigation, institutional identity, and a responsive structure suitable for prospective students, current students, and faculty.

---

## 2. Global Design System

### 2.1 Color Palette
The color scheme is strictly aligned with Kalasin University's brand identity, promoting a professional and trustworthy academic environment.
* **Primary Brand Color:** Light Blue (`#4AA8D8`) and Deep Navy Blue (`#003366`) representing the institution.
* **Background Colors:** Crisp White (`#FFFFFF`) for main content areas and Soft Light Blue/Grey (`#F4F7F9`) for section separations.
* **Accent Color:** Vibrant Green (`#2E8B57`) specifically utilized in the "Admissions" section to draw the user's eye and encourage conversion.

### 2.2 Typography
To ensure readability across both Thai and English languages:
* **Primary Font (Thai & English Headings):** `Prompt` or `Kanit` (Google Fonts) for a modern, geometric, and highly legible appearance.
* **Secondary Font (Body Text):** `Sarabun` (the official Thai national font) or `Inter` for clean, professional paragraph readability.

### 2.3 Grid & Layout Container
* **Max Width:** `1280px` centered on the screen for desktop views.
* **Grid System:** Standard 12-column CSS Grid / Flexbox layout for flexible component sizing.

---

## 3. Structural Layout & Component Breakdown

The homepage is divided into four distinct vertical sections:

### 3.1 Header (Global Navigation)
Located at the absolute top, remaining sticky on scroll.
* **Left Alignment (Branding):** * The official Kalasin University Logo (Blue Sema-shape).
    * Institution Name: "Kalasin University" (มหาวิทยาลัยกาฬสินธุ์) in bold typography next to the logo.
* **Right Alignment (Navigation & Utilities):**
    * **Main Menu:** หน้าแรก (Home), เกี่ยวกับมหาวิทยาลัย (About), คณะ/หน่วยงาน (Faculties), การรับเข้าศึกษา (Admissions), งานวิจัย (Research), ติดต่อเรา (Contact).
    * **Utilities:** Search icon (magnifying glass) and a Language Toggle (TH/EN flag icons).

### 3.2 Hero Section (First Impression)
Spans the full width of the viewport immediately below the header.
* **Background:** High-quality, overlaid image of the Kalasin University campus (Namon or City campus) featuring students in proper university uniforms (white shirts, dark blue skirts/trousers). A dark semi-transparent gradient overlay ensures text readability.
* **Foreground Content (Centered or Left-Aligned):**
    * **Headline:** The university's philosophy: `"ความรู้สร้างคุณค่า ภูมิปัญญาสร้างสังคม"` (Knowledge creates value, wisdom builds society).
    * **Call-to-Action (CTA) Buttons:** 1.  **Primary Button:** `สมัครเรียน TCAS` (Apply for TCAS) - Prominent style (e.g., solid brand color).
        2.  **Secondary Button:** `หลักสูตร` (Academic Programs) - Outline style.

### 3.3 Main Content Area (3-Column Grid)
Directly beneath the hero section, the layout shifts into a highly organized 3-column grid to surface the most requested information immediately.

#### Column 1: ข่าวสาร (Latest News & Events)
* **Width:** ~33% (4/12 grid columns).
* **Layout:** Vertical stack of News Cards.
* **Card Anatomy:** Image thumbnail on top (or left side), publication date, bold headline, and a brief excerpt. Includes a "Read More" subtle link.

#### Column 2: การรับเข้าศึกษา (Admissions)
* **Width:** ~33% (4/12 grid columns).
* **Visual Theme:** distinct Green and White theme to stand out as the primary conversion area.
* **Layout:** Segmented boxes for different education levels:
    * ระดับต่ำกว่าปริญญา (Below Bachelor's)
    * ระดับปริญญาตรี (Undergraduate)
    * ระดับบัณฑิตศึกษา (Postgraduate)
* Includes direct links to the application portal and important deadline dates.

#### Column 3: คณะที่เปิดสอน (Academic Programs)
* **Width:** ~33% (4/12 grid columns).
* **Layout:** A vertical list or 2x3 mini-grid of highly clickable buttons/cards.
* **Content (The 6 core faculties):**
    1.  คณะเทคโนโลยีการเกษตร (Faculty of Agricultural Technology)
    2.  คณะบริหารศาสตร์ (Faculty of Management Sciences)
    3.  คณะวิศวกรรมศาสตร์และเทคโนโลยีอุตสาหกรรม (Faculty of Engineering and Industrial Technology)
    4.  คณะวิทยาศาสตร์และเทคโนโลยีสุขภาพ (Faculty of Science and Health Technology)
    5.  คณะศิลปศาสตร์ (Faculty of Liberal Arts)
    6.  คณะศึกษาศาสตร์และนวัตกรรมการศึกษา (Faculty of Education and Educational Innovation)

### 3.4 Footer
A wide, dark-themed block (`#002244`) at the bottom of the page.
* **Brand Column:** Repeated white/monochrome KSU logo and a brief institutional summary.
* **Contact Information:**
    * **พื้นที่นามน (Namon Campus):** Address details.
    * **พื้นที่ในเมือง (City Campus):** Address details.
    * Phone numbers, official email, and website (`https://th.ksu.ac.th/`).
* **Social Media:** Icons linking to official Facebook pages, YouTube, and Line Official.
* **Copyright Bar:** "© 2026 Kalasin University. All Rights Reserved."

---

## 4. Responsive Behavior (Mobile & Tablet)

To ensure usability across all devices, the layout will adapt dynamically:
* **Tablet (`768px - 1024px`):** The 3-column main area collapses into a 2-column layout. The "News" and "Admissions" sit side-by-side, while "Academic Programs" drops below them at full width.
* **Mobile (`< 768px`):** * The top header navigation collapses into a "Hamburger" menu icon.
    * The Hero section text scales down, and CTA buttons stack vertically.
    * The 3-column layout completely stacks vertically (1-column layout): News → Admissions → Faculties.
