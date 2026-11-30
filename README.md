# Luise Ogara - Personal Portfolio

A modern, responsive portfolio website showcasing my work, technical skills, and web development services.

The website serves as a professional platform for presenting projects, highlighting capabilities, and connecting with individuals and businesses seeking web development solutions.

## Live Website

[Visit Luise Ogara Portfolio](https://luiseogara.com)

## Features

**Responsive Design:** Optimised for desktops, tablets, and mobile devices.
**Professional Introduction:** Highlights my background, capabilities, and services.
**Skills Showcase:** Presents my technical skills and areas of expertise.
**Services Section:** Outlines the web development services I offer.
**Project Portfolio:** Showcases selected projects with descriptions and live previews.
**Contact Form:** Allows visitors to send enquiries directly.
**Animations:** Smooth transitions and interactive visual elements.
**Legal Information:** Includes relevant website policies and service terms.

## Technologies Used

**Next.js:** React framework for building the website.
**React:** Component-based user interface development.
**Tailwind CSS:** Styling and responsive layouts.
**Framer Motion:** Animations and interactive transitions.
**React Icons:** Interface Icons.
**EmailJS:** Contact form email integration.
**JavaScript:** Website functionality and interactivity.
**Git & Github:** Version control and source code management.
**Vercel:** Website deployment and hosting.

## Project Structure

```text
luiseogara/
├── components/
│   ├── forms/          # Contact form components
│   ├── layout/         # Navbar, footer and page layout
│   ├── projects/       # Project cards, grids and details
│   ├── sections/       # Main website sections
│   └── ui/             # Reusable UI components
│
├── data/               # Project, skills, services and experience data
├── hooks/              # Custom React hooks
├── lib/                # Utility functions and integrations
├── pages/              # Next.js pages and routing
├── public/             # Static assets and SEO files
├── styles/             # Global styles and CSS variables
│
├── .gitignore
├── eslint.config.mjs
├── next.config.js
├── package.json
├── package-lock.json
├── postcss.config.js
├── tailwind.config.js
└── README.md

**Note:** I've intenionally excluded `.env.local`, `.next`, `.git` and `node_modules` because they contain environment configuration, generated build files, Git metadata and installed dependencies respectively.

## Getting Started

Follow these steps to run the project locally.

### Prerequisites

Make sure you have the following installed:

- Node.js
- npm
- Git

### Installation

1. Clone the repository

```bash
git clone
https://github.com/35Luise/luiseogara.git
```

2. Navigate into the project directory:

```bash
cd luiseogara
```

3. Install dependencies

```bash
npm install
```

4. Configure the required environment variables in a `.env.local` file.

5. Start the development server:

```bash
npm run dev
```

6. Open
[http://localhost:3000](http://localhost:3000) in your browser.

## Environment Variables

The contact form uses [EmailJS](https://www.emailjs.com/) to handle email submissions.

Create a `.env.local` file in the project root and configure the following variables:

```env
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_emailjs_public_key
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_emailjs_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_emailjs_template_id
```

Replace the placeholder values with your actual EmailJS credentials.

**Security Note:** Never commit your `.env.local` file or expose private credentials in your repository. The `NEXT-PUBLIC_` prefix makes these particular values accessible to the browser, so only use credentials intended for public client-side use.

## Author

**Luise Ogara**
Full Stack Web Developer

-Website:
[luiseogara.com](https://luiseogara.com)

- Github:
[@35Luise](https://github.com/35Luise)

Building modern, responsive and user-focused web experiences with precision and passion.

MIT License

Copyright (c) 2026 Luise Ogara

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyrightnotice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.

## License

This project is licensed under the [MIT License](LICENSE).