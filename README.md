# Creators.app – Full Stack Developer Assignment

A responsive creator booking platform built with **React, Vite, and Tailwind CSS**. Creators.app provides a dashboard where creators can manage bookings, availability, pricing, and simulated video-call notifications.

This project was developed as part of a Full Stack Developer assignment.

---

## 🚀 Getting Started

Follow these steps to run the project locally.

### 1. Requirements

Make sure you have installed:

- [Node.js](https://nodejs.org/) (LTS version recommended)
- npm (comes with Node.js)
- [Visual Studio Code](https://code.visualstudio.com/) (recommended)

### 2. Download the Project

Clone the repository:

```bash
git clone https://github.com/AswiniUppu/creator-app-tejaswiniuppu.git
```

Alternatively, download the repository as a ZIP file and extract it.

### 3. Open the Project

Open the extracted project folder in Visual Studio Code.

Open the terminal:

**Terminal → New Terminal**

### 4. Install Dependencies

Run:

```bash
npm install
```

### 5. Start the Development Server

Run:

```bash
npm run dev
```

Open the local URL displayed in the terminal, usually:

```text
http://localhost:5173
```

---

## 🔐 Demo Login Credentials

Use the following credentials to access the demo dashboard:

| Field | Demo Credential |
|---|---|
| Email | anyaa@example.com |
| Password | Creator@123 |

**Note:** These are demonstration credentials for assignment evaluation. The login is frontend-only and is not connected to a production authentication backend.

---

## ✨ Features Included

### 1. Landing Page
- Responsive landing page design.
- Navigation links for Home, Features, About, and Help.
- Mobile-friendly hamburger navigation.
- Sign In and Become a Creator buttons.
- Get Started and Learn More actions.
- Custom noir-inspired hero illustration.

### 2. Authentication Interface
- Sign-in interface.
- Sign-up interface.
- Demo login functionality.
- Email and password validation.
- Password visibility controls.
- Phone login and mock OTP flow.
- Password reset demonstration.
- Profile setup and customization flow.
- Google and Apple sign-in interface (not connected to real authentication providers).

### 3. Creator Dashboard
- Dashboard layout with sidebar navigation.
- Bookings management.
- Availability management.
- Pricing management.
- Dashboard statistics and activity sections.

### 4. Booking Management
- View booking requests.
- Accept booking requests.
- Decline booking requests.
- View upcoming calls.
- Cancel all upcoming calls.
- Confirmation dialogs for important actions.
- Undo functionality for supported booking actions.
- Toast notifications for actions.
- Demo data persistence using browser localStorage.

### 5. Availability and Pricing
- Manage weekly availability.
- Mark unavailable days.
- Configure booking rules.
- Set creator call pricing.
- Save and discard changes.
- Unsaved changes confirmation.
- Saved settings persist using localStorage.

### 6. Call Notifications (Demo Simulation)

The website includes simulated call reminders to demonstrate the creator notification flow.

When the dashboard loads:

| Time | Demo Behaviour |
|---|---|
| After 5 seconds | Upcoming call notification appears. |
| When Remind Me is clicked | Notification is hidden and returns after 5 seconds (simulated 5-minute reminder). |
| After another 5 seconds in the upcoming state | Notification changes to the live-call notification. |
| When Join Now is clicked | A demo call-starting alert appears. |

The call notification uses the sample booking with **Kabir Singh**.

**Important:** The notification timings are shortened for assignment demonstration purposes. They do not represent actual scheduled calls or a real video-calling service.

### 7. Responsive Design
- Desktop layout.
- Tablet-friendly layout.
- Mobile navigation menu.
- Responsive landing page and dashboard components.

---

## 💾 Data Storage

This project uses browser storage for demonstration purposes:

- **localStorage:** Stores demo booking information, availability, and pricing across page refreshes.
- **sessionStorage:** Stores the demo login session information for the current browser session.

Clearing browser storage or using a different browser may reset the demo data.

---

## 🛠️ Technologies Used

- React
- Vite
- JavaScript
- Tailwind CSS
- React Router DOM
- Lucide React
- React Hook Form
- HTML5
- CSS3
- Browser localStorage and sessionStorage

---

## ⚠️ Demo Limitations

This project is a functional frontend demonstration.

The following features are simulated or not connected to production services:

- Authentication is frontend-only.
- Google and Apple authentication are not connected.
- Phone OTP is simulated.
- Password reset is a demonstration flow.
- Video calls are not connected to a real calling service.
- Call notifications use simulated timers.
- Dashboard statistics and some booking entries use sample data.
- No production payment gateway or backend database is connected.

---

## 🔄 Reset Demo Data

The dashboard includes a **Reset All Data** option to clear saved demo availability, pricing, booking requests, and upcoming calls and restore the default values.

You can also clear the browser's site storage manually if needed.

---

## 👩‍💻 Project Purpose

This project was created to demonstrate frontend development skills, responsive UI design, React component architecture, routing, state management, form validation, browser storage, and interactive dashboard functionality.

Thank you for reviewing Creators.app!

**Created as part of a Full Stack Developer Assignment.**
