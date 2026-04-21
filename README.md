# Accredian Enterprise Landing Page

This is a partial clone of the Accredian Enterprise website built using Next.js 16 (React 19) and Tailwind CSS v4.

## 🚀 Features

- **Responsive Design:** Fully optimized for mobile, tablet, and desktop.
- **Reusable Components:** Cleanly separated components for Navbar, Hero, Stats, Domain Expertise, CAT Framework, Partners, Lead Form, and Footer.
- **CAT Framework Section:** Showcasing Accredian's proprietary Concept-to-Analysis-to-Transfer methodology.
- **Lead Capture Form:** A functional form with a mock API integration.
- **Modern UI:** Built with Tailwind CSS v4 and Lucide React icons.

## 🛠️ Tech Stack

- **Framework:** Next.js (App Router)
- **Library:** React 19
- **Styling:** Tailwind CSS v4
- **Icons:** React Icons (Lu)
- **Language:** TypeScript

## 📦 Setup Instructions

1. **Clone the repository:**
   ```bash
   git clone https://github.com/yourusername/accredian-enterprise-page.git
   cd accredian-enterprise-page
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open in browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🧠 Approach Taken

1. **Research & Analysis:** Analyzed the reference website [enterprise.accredian.com](https://enterprise.accredian.com/) to identify key sections and branding elements.
2. **Component Architecture:** Designed a modular structure where each section is a standalone component for better maintainability and reusability.
3. **Styling Strategy:** Used Tailwind CSS v4 for utility-first styling, ensuring a clean and modern aesthetic that matches Accredian's brand (primarily blue and white).
4. **Functional Integration:** Implemented a Lead Capture form with client-side validation and a mock API route (`/api/lead`) to simulate data submission.
5. **Responsiveness:** Employed mobile-first design principles using Tailwind's responsive modifiers (`sm:`, `md:`, `lg:`).

## 🤖 AI Usage

- **Research:** Used AI to summarize website sections and key messaging when direct access was limited by CSR architecture.
- **Boilerplate:** AI assisted in generating initial component structures and Tailwind layouts.
- **Optimization:** AI helped in refining the CSS transitions and responsive grid layouts.
- **Manual Improvements:**
  - Fine-tuned the blue color palette to match the reference site.
  - Manually structured the `CATFramework` and `DomainExpertise` content for accuracy.
  - Implemented the sticky Navbar logic and mobile menu state.
  - Added custom mock API logic for the form submission.

## ⭐ Improvements with More Time

- **Real API Integration:** Connect the lead capture form to a real CRM or Database (e.g., PostgreSQL/Prisma).
- **Animations:** Add scroll-triggered animations using Framer Motion for a more dynamic feel.
- **Content Management:** Integrate a headless CMS (like Sanity or Contentful) to manage landing page content dynamically.
- **SEO Optimization:** Implement Meta tags, Open Graph images, and structured data for better search visibility.
- **Unit Testing:** Add Jest/Cypress tests for critical components like the Lead Form.
