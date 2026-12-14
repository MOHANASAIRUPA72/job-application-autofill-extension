# Job Application AutoFill Chrome Extension

A lightweight Chrome Extension (Manifest V3) built with React, TypeScript, and Vite that detects online job application fields and populates personal, academic, and portfolio details with a single click.

## Key Features

• One-Click Form Autofill: Uses chrome.scripting and DOM manipulation to scan active web pages for <input>, <textarea>, and <select> fields and fill them automatically.
• Persistent Profile Storage: Stores user details (Full Name, Email, Phone, LinkedIn, GitHub, Portfolio, and Degree) locally via chrome.storage.local.
• Modern ATS Compatibility: Dispatches native input and change events so React-based job portals register the autofilled data properly.
• Clean Popup Interface: Responsive popup UI built with React and TypeScript for quick profile updates.

## Tech Stack

• Frontend: React, TypeScript, Vite, CSS3
• Browser APIs: Chrome Extensions API (Manifest V3), chrome.storage, chrome.scripting, chrome.tabs

## How to Install & Run Locally

1. Clone or download this repository:bash
git clone https://github.com/MOHANASAIRUPA72/job-application-autofill-extension.git
Use code with caution.
2. Install dependencies and build the extension:bash
npm install
npm run build
Use code with caution.
3. Open Google Chrome and go to chrome://extensions/.
4. Turn on Developer mode (top-right toggle).
5. Click Load unpacked and select the generated dist/ folder.
6. Click the extension icon in your Chrome toolbar, save your details, and click AutoFill on any job form.

## Companion Project

• DevBridge — Browser-Based API & Hardware Serial Studio: My React + TypeScript developer tool for testing REST APIs and monitoring live hardware serial streams.
