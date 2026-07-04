# Raj Darbar Restaurant Website

## Project Overview
This is a complete responsive business website for a restaurant named Raj Darbar. The goal of the project is to demonstrate website planning, semantic HTML structure, responsive CSS design, JavaScript interactivity, contact form validation, accessibility basics, performance optimization and deployment readiness.

## Pages Included
- `index.html` — Home page with hero section, features and call-to-action buttons.
- `about.html` — Business story, values and restaurant highlights.
- `services.html` — Menu items and restaurant services.
- `contact.html` — Contact information and booking form with validation.

## Folder Structure
```text
restaurant-business-website/
├── index.html
├── about.html
├── services.html
├── contact.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── hero.svg
    ├── fresh-food.svg
    ├── chef.svg
    └── delivery.svg
```

## Design Decisions
- Mobile-first responsive layout with CSS media queries.
- Warm restaurant colour palette using red, gold, cream and dark brown.
- Semantic HTML tags such as `header`, `nav`, `main`, `section`, `article` and `footer`.
- Reusable card-based layout for services, menu and highlights.
- SVG images are used because they are lightweight and optimized for fast loading.

## Features Implemented
- Fully responsive design for mobile, tablet and desktop screens.
- Navigation between all pages.
- Mobile hamburger menu with `aria-expanded` accessibility attribute.
- Contact form validation using JavaScript.
- Email format validation, phone number validation and message length validation.
- Lazy loading for images.
- SEO-friendly meta descriptions and page titles.
- Focus styles for better keyboard accessibility.

## Technical Details
### Architecture
The project follows a simple static website architecture:
- HTML handles content structure.
- CSS handles visual design and responsive layout.
- JavaScript handles navigation toggle and contact form validation.

### Algorithm Used in Form Validation
1. Stop default form submission using `event.preventDefault()`.
2. Read input values from name, email, phone and message fields.
3. Validate each field using conditions and regular expressions.
4. Show error messages for invalid fields.
5. Show success message and reset form when all fields are valid.

## Setup Instructions
1. Download or clone the project folder.
2. Open the folder in VS Code or any code editor.
3. Open `index.html` in a browser.
4. Use the navigation menu to test all pages.
5. Edit text, colours or menu items as required.

## Testing Evidence
Tested items:
- Home, About, Menu and Contact pages open correctly.
- Navigation links work on desktop and mobile.
- Contact form shows errors for empty or invalid fields.
- Form accepts valid name, email, 10-digit phone and message.
- Layout adjusts correctly on mobile screens below 768px.
- Images load correctly and use optimized SVG format.

## Deployment Process
### GitHub Pages
1. Create a new GitHub repository.
2. Upload all project files to the repository.
3. Go to repository Settings.
4. Open Pages section.
5. Select branch `main` and root folder.
6. Save and open the generated GitHub Pages URL.

### Netlify
1. Create a free Netlify account.
2. Click Add New Site.
3. Drag and drop the project folder or connect GitHub repository.
4. Netlify will deploy the static website automatically.
5. Copy the live deployment URL for submission.

## Quality Standards Checklist
- [x] Project overview included
- [x] Setup instructions included
- [x] Organized file structure included
- [x] Multiple HTML pages included
- [x] Responsive CSS included
- [x] Contact form validation included
- [x] Image optimization included
- [x] Accessibility features included
- [x] Testing evidence included
- [x] Deployment process included
