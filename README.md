# Tanna Krishna — Developer Portfolio

Personal developer portfolio built with React, Vite, TypeScript, Tailwind CSS, Framer Motion, Lucide React, Simple Icons, and EmailJS.

## Setup Instructions

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Supply your Resume PDF (Required for Resume Download button)**
   Place your resume PDF at:
   ```
   public/resume.pdf
   ```
   The top-right **Resume PDF** button verifies that `public/resume.pdf` exists before triggering the download (`Tanna_Krishna_Resume.pdf`).

3. **Configure EmailJS for Real Contact Form Delivery**
   Copy `.env.example` to `.env` and fill in your public EmailJS identifiers:
   ```env
   VITE_EMAILJS_SERVICE_ID=your_service_id
   VITE_EMAILJS_TEMPLATE_ID=your_template_id
   VITE_EMAILJS_PUBLIC_KEY=your_public_key
   ```
   EmailJS template variables:
   - `{{name}}`
   - `{{email}}`
   - `{{title}}`
   - `{{message}}`
   - `{{time}}`

4. **Run locally**
   ```bash
   npm run dev
   ```

5. **Production build**
   ```bash
   npm run build
   ```
