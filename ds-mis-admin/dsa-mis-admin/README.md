# DSA-MIS Admin Dashboard (Frontend — LocalStorage Enabled)
**Integrated Directorate of Students Affairs Management Information System — University of the Punjab, Lahore**

This package contains the complete administrative and restricted governance frontend for **DSA-MIS**, built with **React.js (ES6+), React Router v6, Axios, Tailwind CSS, HTML5, and CSS3**. Student and academic-unit interfaces are excluded by design.

All authentication sessions, selected RBAC roles, tokens, audit trails, and module records are configured to persist in browser **`localStorage`**.

---

## Prerequisites
- **Node.js** v18.0.0 or higher (`node -v`)
- **npm** v9.0.0 or higher (`npm -v`)

---

## How to Run Locally

1. **Extract the ZIP archive:**
   ```bash
   unzip dsa-mis-admin-dashboard-v2.zip
   cd dsa-mis-admin
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser. (No `.env` file is required for standalone frontend mode.)

4. **Build for production:**
   ```bash
   npm run build
   ```

---

## LocalStorage Persistence Features
- **Login & 2FA Session (`dsa_mis_admin_user`, `dsa_access_token`):** Signing in via the 2FA login screen or signing out persists across page refreshes (`F5`) and browser restarts.
- **Active Role Context:** Switching roles via the sidebar **Active Admin Role (RBAC Preview)** dropdown saves your active role to `localStorage`.
- **Module State & Audit Logs:** Registered correspondence, workflow approvals, task reassignments, checklist items, cabinet approvals, achievement verifications, UDC dispatches, and audit logs persist in `localStorage`.
- **Reset Demo Data:** Use the **Reset Local Storage Data** button at the bottom of the sidebar to clear `localStorage` and restore default seed records at any time.
