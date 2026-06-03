# MOC Scan Frontend - Screen-by-Screen Tester Guide

MOC Scan Frontend is a React + Vite dashboard for managing admins, operators, tasks, scanned booklets, reports, and role-based access.

This guide is written for QA testers. Follow the screens in order and verify the expected result for each role: SuperAdmin, Admin, and Operator.

## Architecture Flow Diagrams

Use these diagrams to understand how the frontend is structured before starting screen-by-screen testing.

### Application Entry and Routing Flow

```mermaid
flowchart TD
  A[index.html] --> B[src/main.jsx]
  B --> C[BrowserRouter]
  C --> D[App.jsx]
  D --> E[routes/index.jsx]

  E --> F[Public Route: /]
  F --> G[LoginPage]
  G --> H[LoginForm]

  E --> I[Protected Routes]
  I --> J[ProtectedRoute]
  J --> K{Valid token?}
  K -->|No| G
  K -->|Yes| L{Role allowed?}
  L -->|No| M[Redirect to /dashboard]
  L -->|Yes| N[MainLayout]

  N --> O[Navbar]
  N --> P[Sidebar]
  N --> Q[Page Content]
  N --> R[LogoutModal]

  Q --> S[Dashboard]
  Q --> T[Admins]
  Q --> U[Operators]
  Q --> V[Tasks]
  Q --> W[Scanned Booklets]
  Q --> X[Reports]
```

### Authentication and Permission Flow

```mermaid
flowchart TD
  A[User opens app] --> B[Login Screen]
  B --> C[Enter email and password]
  C --> D[authService.loginUser]
  D --> E[POST /admin/login]
  E --> F{Login success?}

  F -->|No| G[Show error toast]
  G --> B

  F -->|Yes| H[Save token, name, email in localStorage]
  H --> I[Redirect to /dashboard]
  I --> J[useAuth reads JWT token]
  J --> K[Decode role and permissions]
  K --> L[Sidebar filters menu items]
  K --> M[Pages show/hide create/edit/delete actions]

  L --> N{Role / permission allowed?}
  M --> N
  N -->|Yes| O[Render screen/action]
  N -->|No| P[Hide menu/action or redirect]
```

### Role-Based Screen Access Flow

```mermaid
flowchart LR
  A[Logged-in User] --> B{Role}

  B --> C[SuperAdmin]
  C --> C1[Dashboard]
  C --> C2[Admins]
  C --> C3[Operators]
  C --> C4[Tasks]
  C --> C5[Scanned Booklets]
  C --> C6[Reports]

  B --> D[Admin]
  D --> D1[Dashboard]
  D --> D2[Operators]
  D --> D3[Tasks]
  D --> D4[Scanned Booklets]
  D --> D5[Reports]
  D -. blocked .-> D6[Admins]

  B --> E[Operator]
  E --> E1[Permission-based screens only]
  E -. blocked .-> E2[Admins]
```

### Frontend to Backend API Flow

```mermaid
flowchart TD
  A[Screen Component] --> B[Feature Component / Modal / Table]
  B --> C[services/authService.js]
  C --> D[services/api.js Axios instance]
  D --> E[Request interceptor adds Bearer token]
  E --> F[Backend API]
  F --> G{Response}
  G -->|Success| H[Update component state]
  H --> I[Render table/cards/modal data]
  G -->|Token expired| J[Clear localStorage]
  J --> K[Redirect to Login]
  G -->|Error| L[Show toast or empty/error state]
```

### Main Screen and API Mapping

| Screen | Route | Main Components | Main API Dependency |
| --- | --- | --- | --- |
| Login | `/` | `LoginPage`, `LoginForm` | `POST /admin/login` |
| Dashboard | `/dashboard` | `Dashboard`, `StatsCards` | `GET /dashboard/totalDetails` |
| Admin Management | `/admins` | `Admins`, `AdminTable`, admin modals | `GET /admin/getall`, `POST /admin/registerAdmin`, `DELETE /admin/delete/:id` |
| Operator Management | `/operators` | `Operators`, `UserTable`, operator modals | `GET /operator/getAllOperator`, `POST /operator/createoperator`, `DELETE /operator/delete/:id` |
| Task Management | `/tasks` | `Tasks`, `TaskTable`, task modals | `GET /tasks/getAllTasks`, `POST /tasks/create/:operatorId`, `PUT /tasks/edit/:id`, `DELETE /tasks/delete/:id` |
| Scanned Booklets | `/scanned-booklets` | `ScannedBooklets`, `BookletTable`, `ViewBookletModal` | `GET /booklet/getBookletData` |
| Reports | `/reports` | `Reports`, `ProductivityTable`, `StatsCards` | `GET /reports/reportAndAnalysis` |

## 1. Setup Before Testing

### 1.1 Required Software

- Node.js
- npm
- Chrome, Edge, or Firefox
- Backend server running

### 1.2 Install and Run

```bash
cd MOC_Scan_Frontend
npm install
npm run dev
```

Open the Vite URL shown in the terminal, usually:

```text
http://localhost:5173
```

### 1.3 Environment File

The root folder must contain `.env`:

```env
VITE_SERVER_URL=http://your-backend-url
```

If the backend URL is wrong or the backend is not running, login and dashboard APIs will fail.

### 1.4 Build Check

Run this once after functional testing:

```bash
npm run build
```

Expected result: build completes successfully without compilation errors.

## 2. Test Accounts and Test Data

Tester should have these accounts:

| Account | Purpose |
| --- | --- |
| SuperAdmin | Full system testing, including Admin Management |
| Admin | Non-SuperAdmin management flow |
| Operator | Limited permission and restricted access testing |

Recommended data before testing:

- At least 1 existing admin
- At least 1 existing operator
- At least 1 existing task
- At least 1 completed scanned booklet
- At least 1 pending or in-progress task

## 3. Screen 1: Login Screen

Route: `/`

### 3.1 Visual Check

1. Open the application URL.
2. Verify that the login screen loads.
3. Verify that email/password fields are visible.
4. Verify that the login button is visible.
5. Refresh the page.

Expected result:

- Login screen should load without UI break.
- Fields and login button should remain visible after refresh.

### 3.2 Invalid Login

1. Enter an invalid email/password.
2. Click login.

Expected result:

- Login should fail.
- Error toast/message should appear.
- User should remain on the login screen.
- No protected page should open.

### 3.3 SuperAdmin Login

1. Enter SuperAdmin credentials.
2. Click login.

Expected result:

- Login should succeed.
- Token should be saved in localStorage.
- User should be redirected to `/dashboard`.
- Sidebar should show the SuperAdmin role tag.
- SuperAdmin should see the `Admins` menu item.

### 3.4 Admin Login

1. Logout from the current account.
2. Enter Admin credentials.
3. Click login.

Expected result:

- Login should succeed.
- User should be redirected to `/dashboard`.
- Sidebar should show the Admin role tag.
- `Admins` menu item should not be visible.

### 3.5 Operator Login

1. Logout from the current account.
2. Enter Operator credentials.
3. Click login.

Expected result:

- Login should succeed if credentials are valid.
- User should be redirected to `/dashboard` or the allowed landing page.
- Sidebar should show the Operator/role tag.
- Only permission-based menus should be visible.
- `Admins` menu item should not be visible.

## 4. Screen 2: Main Layout and Sidebar

Available after login on protected screens.

### 4.1 Layout Check

1. Login with any valid account.
2. Verify the left sidebar.
3. Verify the top navbar.
4. Verify the main content area.
5. If testing on mobile width, click the hamburger menu.

Expected result:

- Sidebar should show allowed menu items only.
- Navbar should be visible.
- Main content should render correctly.
- Mobile sidebar should open and close correctly.
- Mobile overlay should appear when sidebar is open.

### 4.2 Sidebar Menu by Role

| Menu | SuperAdmin | Admin | Operator |
| --- | --- | --- | --- |
| Dashboard | Visible | Visible | Depends on permission/access |
| Admins | Visible | Hidden | Hidden |
| Operators | Visible | Visible if allowed | Visible if allowed |
| Tasks | Visible | Visible if allowed | Visible if allowed |
| Scanned Booklets | Visible | Visible if allowed | Visible if allowed |
| Reports | Visible | Visible if allowed | Visible if allowed |

Expected result:

- SuperAdmin should see `Admins`.
- Admin and Operator should not see `Admins`.
- Permission-based menus should follow the token permissions.

### 4.3 Sidebar Collapse

1. Click the collapse button in the sidebar.
2. Click it again to expand.

Expected result:

- Sidebar should collapse to icon-only mode.
- Sidebar should expand again.
- Navigation should still work.

### 4.4 Logout Modal

1. Click `Log Out`.
2. Verify the confirmation modal.
3. Click Cancel.
4. Click `Log Out` again.
5. Confirm logout.

Expected result:

- Cancel should keep the user logged in.
- Confirm should clear the session.
- User should be redirected to `/`.
- Protected routes should not be accessible after logout.

## 5. Screen 3: Dashboard Screen

Route: `/dashboard`

### 5.1 Open Dashboard

1. Login.
2. Open `/dashboard`.

Expected result:

- Dashboard should load after the loader.
- If API returns no data, a clean empty state or zero values should appear.
- UI should not crash on API failure.

### 5.2 Dashboard Cards

Verify these cards:

- Total Admins
- Total Operators
- Total Tasks
- Pending Tasks

Expected result by role:

| Role | Expected Result |
| --- | --- |
| SuperAdmin | Should see Total Admins, Total Operators, Total Tasks, Pending Tasks |
| Admin | Should normally not see Total Admins; should see operator/task stats |
| Operator | Should see only allowed/available dashboard data |

### 5.3 Task Overview

Verify task overview values:

- Completed
- In Progress
- Pending

Expected result:

- Counts should match backend data.
- The overview should not break when values are zero.

### 5.4 Latest Tasks

1. Check the Latest Tasks section.
2. Verify task names/statuses/dates if available.

Expected result:

- Latest tasks should display correctly.
- Empty list should not break the page.

## 6. Screen 4: Admin Management Screen

Route: `/admins`

Access: SuperAdmin only

### 6.1 Access Check

Test direct route access:

| Role | Steps | Expected Result |
| --- | --- | --- |
| SuperAdmin | Open `/admins` | Page should open |
| Admin | Open `/admins` directly | User should be redirected/blocked |
| Operator | Open `/admins` directly | User should be redirected/blocked |

### 6.2 Admin List

1. Login as SuperAdmin.
2. Open `Admins` from the sidebar.
3. Verify the table.

Expected columns:

- S.No
- Admin
- Email
- Role
- Actions

Expected result:

- Admin list should load.
- If no admins exist, empty state should be shown.
- Table should not crash on API error.

### 6.3 Create Admin Modal

1. Click `Create Admin`.
2. Verify that the modal opens.
3. Check required fields:
   - Full Name
   - Email Address
   - Password
   - Confirm Password
   - Permissions
4. Fill valid data.
5. Select at least one permission.
6. Click `Create Admin`.

Expected result:

- Success toast should appear.
- Modal should close.
- New admin should appear in the table after refresh.

### 6.4 Create Admin Validation

Test these validation cases:

| Case | Steps | Expected Result |
| --- | --- | --- |
| Empty form | Submit without filling fields | Required fields error |
| Short password | Enter password below 6 characters | Password validation error |
| No letter in password | Enter numeric-only password | Password validation error |
| Password mismatch | Password and Confirm Password differ | Password mismatch error |
| No permission | Submit without permission | Permission required error |

### 6.5 Edit Admin

1. Click the Actions menu on an admin row.
2. Click `Edit`.
3. Update admin details.
4. Save changes.

Expected result:

- Update should succeed.
- Modal should close or updated state should appear.
- Table should show updated admin details.

### 6.6 Delete Admin

1. Click the Actions menu on an admin row.
2. Click `Delete`.
3. Verify confirmation modal.
4. Click Cancel.
5. Reopen delete modal.
6. Confirm delete.

Expected result:

- Cancel should not delete the admin.
- Confirm should delete the admin.
- Success toast should appear.
- Deleted admin should be removed from the table.

## 7. Screen 5: Operator Management Screen

Route: `/operators`

### 7.1 Access Check

| Role | Expected Result |
| --- | --- |
| SuperAdmin | Should access if operator menu/permission exists |
| Admin | Should access if operator menu/permission exists |
| Operator | Should access only if token allows operator view |

### 7.2 Operator List

1. Open `Operators` from the sidebar.
2. Verify the table.

Expected columns:

- S.No
- Operator
- Assigned Admin
- Created At
- Updated At
- Status
- Created By
- Actions

Expected result:

- Operator list should load.
- Operator name and email should display.
- Assigned Admin should display.
- Status should display.
- Empty state should be clean if no operators exist.

### 7.3 Create Operator Button

Check button visibility:

| Permission/Role | Expected Result |
| --- | --- |
| Has `POST` permission | `Create Operator` button visible |
| Does not have `POST` permission | `Create Operator` button hidden |

### 7.4 Create Operator Modal

1. Click `Create Operator`.
2. Verify modal fields:
   - Full Name
   - Assigned Admin
   - Email Address
   - Password
   - Confirm Password
3. Fill valid data.
4. Click `Create & Send Onboarding`.

Expected result:

- Success toast should appear.
- Modal should close.
- New operator should appear in the table.

### 7.5 Create Operator Validation

| Case | Steps | Expected Result |
| --- | --- | --- |
| Empty form | Submit without filling fields | Required field error |
| Missing assigned admin | Leave Assigned Admin empty | Required field error |
| Short password | Enter password below 6 characters | Password validation error |
| Password mismatch | Password and Confirm Password differ | Password mismatch error |

### 7.6 Operator Actions

Open the Actions menu on an operator row.

Expected result by permission:

| Permission | Expected Action |
| --- | --- |
| `PUT` | Edit visible |
| `DELETE` | Delete visible |
| No `PUT` | Edit hidden |
| No `DELETE` | Delete hidden |

### 7.7 Edit Operator

1. Click `Edit`.
2. Update operator details.
3. Save changes.

Expected result:

- Updated details should appear in the table.
- UI should refresh correctly.

### 7.8 Delete Operator

1. Click `Delete`.
2. Verify confirmation modal.
3. Click Cancel and verify no deletion.
4. Confirm delete.

Expected result:

- Operator should be removed from the table.
- Success toast should appear.

## 8. Screen 6: Task Management Screen

Route: `/tasks`

### 8.1 Access Check

| Role | Expected Result |
| --- | --- |
| SuperAdmin | Should access if task menu/permission exists |
| Admin | Should access if task menu/permission exists |
| Operator | Should access only if token allows task view |

### 8.2 Task List

1. Open `Tasks` from the sidebar.
2. Verify the search bar.
3. Verify the task table.

Expected columns:

- S.No
- Task
- Doc Type
- Progress
- Status
- Deadline
- Booklet Code
- Assignees
- Actions

Expected result:

- Task list should load.
- Progress bar should display correctly.
- Status badge should display correctly.
- Empty state should show `No tasks found.`

### 8.3 Search Tasks

1. Search by task name.
2. Search by task id if available.
3. Enter unmatched text.

Expected result:

- Matching tasks should be filtered.
- Unmatched search should show `No tasks found.`
- Clearing search should restore the list.

### 8.4 Create Task Button

Check button visibility:

| Permission/Role | Expected Result |
| --- | --- |
| Has `POST` permission | `Create Task` button visible |
| Does not have `POST` permission | `Create Task` button hidden |

### 8.5 Create Task Modal

1. Click `Create Task`.
2. Verify modal fields:
   - Task Name
   - Description
   - Document Type
   - Pages
   - Save
   - Booklet Code
   - Format
   - Bit size / bit depth
   - Color mode
   - Deskew
   - Crop
   - DPI
   - Resolution
   - Deadline
   - Assign Operators
3. Fill required fields:
   - Task Name
   - Description
   - Document Type: Double Page or Single Page
   - Pages
   - Save: Local or Cloud
   - Booklet Code
   - Format: png, jpg, pdf, tiff, multi-TIFF, or bmp
   - Deadline
   - Assign Operators
4. Click `Publish Task`.

Expected result:

- Task should be created.
- Modal should close.
- Task table should refresh.
- New task should appear in the list.

### 8.6 Create Task Validation

| Case | Steps | Expected Result |
| --- | --- | --- |
| Empty form | Submit without filling fields | Required field errors |
| Pages zero | Enter `0` in Pages | Pages validation error |
| Pages negative | Enter negative value in Pages | Pages validation error |
| Missing operator | Do not select operator | Operator required error |
| Past deadline | Try selecting past date | Past date should not be selectable |

### 8.7 Task Actions

Open the Actions menu on a task row.

Expected result by permission:

| Permission | Expected Action |
| --- | --- |
| `PUT` | Edit visible |
| `DELETE` | Delete visible |
| No `PUT` | Edit hidden |
| No `DELETE` | Delete hidden |

### 8.8 Edit Task

1. Click `Edit`.
2. Verify task details load in the edit modal.
3. Update fields.
4. Save changes.

Expected result:

- Updated data should appear in the task table.
- Progress/status display should remain correct.
- Table should refresh after update.

### 8.9 Delete Task

1. Click `Delete`.
2. Verify confirmation modal.
3. Click Cancel and verify no deletion.
4. Confirm delete.

Expected result:

- Task should be removed.
- Table should refresh.
- UI should not crash if delete API fails.

## 9. Screen 7: Scanned Booklets Screen

Route: `/scanned-booklets`

### 9.1 Access Check

| Role | Expected Result |
| --- | --- |
| SuperAdmin | Should access if booklet menu/permission exists |
| Admin | Should access if booklet menu/permission exists |
| Operator | Should access only if token allows booklet view |

### 9.2 Booklet List

1. Open `Scanned Booklets` from the sidebar.
2. Verify search input.
3. Verify status dropdown.
4. Verify table.

Expected columns:

- S.No
- Booklet
- Task
- Admin
- Operator
- Pages
- Format
- Status
- Deadline
- Actions

Expected result:

- Booklet list should load.
- Booklet code should display.
- Task, admin, operator, pages, format, status, and deadline should display.
- Empty state should show `No booklets found.`

### 9.3 Search Booklets

Search using:

- Booklet code
- Task name
- Operator name
- Admin name
- Unmatched text

Expected result:

- Matching records should appear.
- Unmatched search should show `No booklets found.`
- Clearing search should restore the list.

### 9.4 Status Filter

Select each status:

- All Statuses
- Approved
- Completed
- Review Needed
- Rejected
- Pending

Expected result:

- Only records matching the selected status should appear.
- `All Statuses` should show all records.
- Empty filtered result should show a clean empty state.

### 9.5 View Booklet Modal

1. Find a booklet with `completed` status.
2. Click the eye/view action.
3. Verify the modal details.
4. Find a non-completed booklet.
5. Try clicking the view action.

Expected result:

- Completed booklet should open the details modal.
- Modal should show correct booklet details.
- Non-completed booklet view action should be disabled.

## 10. Screen 8: Reports Screen

Route: `/reports`

### 10.1 Access Check

| Role | Expected Result |
| --- | --- |
| SuperAdmin | Should access if report menu/permission exists |
| Admin | Should access if report menu/permission exists |
| Operator | Should access only if token allows report view |

### 10.2 Report Summary Cards

1. Open `Reports` from the sidebar.
2. Verify stat cards.

Expected cards:

- Total Admins
- Total Tasks
- Pending Tasks
- Total Operators

Expected result by role:

| Role | Expected Result |
| --- | --- |
| SuperAdmin | Total Admins card should be visible |
| Admin | Total Admins card should normally be hidden |
| Operator | Should see only allowed report data |

### 10.3 Productivity Table

1. Verify the productivity/performance table.
2. Check operator names and metrics.

Expected result:

- Per-operator productivity metrics should display.
- Empty data should show a clean empty state.
- API error should not crash the screen.

## 11. Screen 9: Direct Route and Access Testing

Run these checks after testing the main screens.

### 11.1 Protected Routes Without Login

1. Logout.
2. Directly open:
   - `/dashboard`
   - `/admins`
   - `/operators`
   - `/tasks`
   - `/scanned-booklets`
   - `/reports`

Expected result:

- User should be redirected to `/`.
- Protected screen content should not be visible.

### 11.2 Admin Restricted Route

1. Login as Admin.
2. Directly open `/admins`.

Expected result:

- Admin should not access Admin Management.
- User should be redirected or blocked.

### 11.3 Operator Restricted Route

1. Login as Operator.
2. Directly open `/admins`.
3. Directly open any route not visible in the sidebar.

Expected result:

- Operator should not access restricted screens.
- UI should not expose hidden actions.

## 12. Permission Checklist

The application uses these visible permission checks:

| Permission Type | UI Behavior |
| --- | --- |
| `view_operators` | Operators menu visible |
| `view_tasks` | Tasks menu visible |
| `view_booklets` | Scanned Booklets menu visible |
| `view_reports` | Reports menu visible |
| `POST` | Create buttons visible in Operators/Tasks |
| `PUT` | Edit actions visible |
| `DELETE` | Delete actions visible |
| SuperAdmin role | Admins menu and `/admins` route access |

During testing, verify the UI according to the permissions available in the token.

## 13. Recommended Full Test Order

Follow this order for complete QA coverage:

1. Setup project and run app.
2. Test Login screen with invalid credentials.
3. Login as SuperAdmin.
4. Test Main Layout and Sidebar.
5. Test Dashboard screen.
6. Test Admin Management screen.
7. Test Operator Management screen.
8. Test Task Management screen.
9. Test Scanned Booklets screen.
10. Test Reports screen.
11. Logout.
12. Login as Admin.
13. Verify Admin cannot access `/admins`.
14. Test Dashboard, Operators, Tasks, Scanned Booklets, and Reports as Admin.
15. Logout.
16. Login as Operator.
17. Verify permission-based sidebar and actions.
18. Test all visible Operator screens.
19. Test direct restricted routes.
20. Run `npm run build`.

## 14. Expected API Dependency

The frontend depends on these major APIs:

| Feature | API |
| --- | --- |
| Login | `POST /admin/login` |
| Dashboard | `GET /dashboard/totalDetails` |
| Admin list | `GET /admin/getall` |
| Create admin | `POST /admin/registerAdmin` |
| Delete admin | `DELETE /admin/delete/:id` |
| Operator list | `GET /operator/getAllOperator` |
| Create operator | `POST /operator/createoperator` |
| Delete operator | `DELETE /operator/delete/:id` |
| Task list | `GET /tasks/getAllTasks` |
| Task by id | `GET /tasks/get/:id` |
| Create task | `POST /tasks/create/:operatorId` |
| Edit task | `PUT /tasks/edit/:id` |
| Delete task | `DELETE /tasks/delete/:id` |
| Booklets | `GET /booklet/getBookletData` |
| Reports | `GET /reports/reportAndAnalysis` |

## 15. Bug Reporting Format

Add these details in every bug report:

```text
Title:
Screen:
Role used:
URL / Page:
Steps to reproduce:
Expected result:
Actual result:
Screenshot / screen recording:
Browser:
Console error:
Network API error:
```

## 16. Final Sign-off Criteria

The project can be marked as passed when:

1. Login works correctly for SuperAdmin, Admin, and Operator.
2. Sidebar menu visibility is correct for every role.
3. Dashboard loads correctly for allowed users.
4. Admin Management is accessible only to SuperAdmin.
5. Operators screen works with correct create/edit/delete permissions.
6. Tasks screen works with correct create/edit/delete permissions.
7. Scanned Booklets search, filter, and view flows work correctly.
8. Reports screen loads correctly for allowed users.
9. Direct restricted route access is blocked.
10. Logout and protected route redirects work correctly.
11. Empty/error API states do not crash the app.
12. `npm run build` completes successfully.
