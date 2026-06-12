# PPP ADMIN PANEL - PHASE 3 (FINAL PHASE)

## ROLE

You are a Senior MERN Stack Engineer, SaaS Architect, and Security-Focused Full Stack Developer.

Project: PPP (Placement Preparation Platform)

Stack:

* React + Vite
* Tailwind CSS
* Node.js
* Express.js
* MongoDB
* JWT Authentication
* Axios
* Nodemailer

---

# CURRENT PROJECT STATUS

## COMPLETED MODULES

### Authentication

* Admin Login
* Admin JWT
* Admin Route Protection
* Admin Middleware
* Role Validation

### Dashboard

* User Statistics
* Activity Feed
* Platform Overview

### Users

* User Listing
* User Details
* Suspend User
* Reactivate User
* Admin Notes

### Support & Feedback

* Ticket Management
* Reply System
* Email Responses

### Learning Content

* Placeholder Page

### Analytics

* User Metrics
* Feature Usage
* Growth Charts

---

# IMPORTANT RULES

DO NOT MODIFY:

* Authentication System
* Dashboard
* Users Module
* Support & Feedback
* Learning Content Placeholder
* Analytics
* Existing Layout
* Existing Routing
* Existing UI Theme

Only implement:

1. Notifications
2. Settings
3. Admin History

---

# MENU 6: NOTIFICATIONS

## PURPOSE

Allow administrators to communicate with platform users through professional email notifications.

---

## CREATE NOTIFICATION PAGE

### Page Layout

Top Section:

Notification Statistics

Cards:

* Total Notifications Sent
* Draft Notifications
* Notifications Sent Today
* Delivery Success Rate

---

## NOTIFICATION COMPOSER

Create professional notification form.

Fields:

### Notification Title

Examples:

* New Feature Released
* Platform Update
* Maintenance Notice
* Interview Challenge

Required.

Maximum Length:
100 Characters

---

### Email Subject

Required.

Maximum Length:
150 Characters

---

### Message

Rich Text Area

Support:

* Paragraphs
* Lists
* Basic Formatting

Required.

---

### Recipient Type

Dropdown

Options:

* All Users
* Active Users
* Specific User

Required.

---

### Specific User Selection

Only visible when:

Specific User selected.

Features:

* Search User
* Select User

---

## ACTION BUTTONS

### Preview

Opens Email Preview Modal.

Shows exactly how users will receive email.

---

### Save Draft

Stores notification as draft.

Status:

Draft

---

### Send Notification

Validation Required.

Confirmation Modal:

"Are you sure you want to send this notification?"

Buttons:

* Cancel
* Send

---

# EMAIL DELIVERY SYSTEM

Use existing Nodemailer configuration.

DO NOT create new email service.

Reuse existing setup.

---

## PROFESSIONAL EMAIL TEMPLATE

Header:

PPP Platform Notification

Body:

Hello,

{NotificationMessage}

Thank you for being a part of PPP.

Regards,
PPP Team

Footer:

Generated Automatically By PPP

---

## DELIVERY LOGGING

Store:

* Notification Title
* Recipient Group
* Sent By
* Total Recipients
* Sent Date
* Delivery Status

---

# NOTIFICATION HISTORY

Create dedicated table.

Columns:

* Title
* Recipient Group
* Sent By
* Recipient Count
* Status
* Sent Date

Features:

* Search
* Filter
* Pagination

Filters:

* Draft
* Sent
* Failed

---

# DATABASE DESIGN

Notification Collection

Fields:

* title
* subject
* message
* recipientType
* recipientCount
* status
* sentBy
* createdAt
* updatedAt

---

# MENU 7: SETTINGS

Create Settings Module.

Structure:

Settings
│
├── General
├── Notification Settings
├── Maintenance
└── Admin History

Use tabs or left sub-navigation.

---

# GENERAL SETTINGS

Purpose:

Manage platform information.

Fields:

* Platform Name
* Support Email
* Contact Email
* Footer Text

Actions:

* Save Changes
* Reset

Validation:

* Email Validation
* Required Fields

Store in MongoDB.

---

# NOTIFICATION SETTINGS

Purpose:

Control outgoing emails.

Fields:

* Sender Name
* Sender Email
* Reply-To Email
* Email Footer

Actions:

* Save
* Preview Email

Validation:

* Proper Email Format
* Required Fields

Store in MongoDB.

---

# MAINTENANCE SETTINGS

Purpose:

Temporarily disable user access.

Admin access must remain active.

---

## Fields

Maintenance Mode

Toggle:

ON / OFF

---

Maintenance Message

Textarea

Example:

"PPP is currently under maintenance. Please check back later."

---

## Save Action

Store in database.

---

## Middleware Requirement

When Maintenance Mode is ON:

Allow:

* Admin Routes
* Admin Login

Block:

* User Platform Access

Return:

HTTP 503

Message:

Platform Under Maintenance

---

# ADMIN HISTORY

IMPORTANT:

DO NOT CREATE SEPARATE SIDEBAR MENU.

Location:

Settings → Admin History

---

# PURPOSE

Track all administrator activities automatically.

---

# DATABASE MODEL

AdminHistory

Fields:

* adminId
* adminEmail
* action
* module
* metadata
* createdAt

Indexes:

* createdAt
* adminId

---

# ACTIONS TO TRACK

Authentication

* Admin Login
* Admin Logout

User Management

* User Suspended
* User Reactivated

Support

* Ticket Replied
* Ticket Status Changed

Notifications

* Notification Sent
* Draft Saved

Settings

* General Settings Updated
* Notification Settings Updated
* Maintenance Mode Changed

---

# AUTOMATIC AUDIT LOGGING

Every tracked action must automatically create a history record.

Examples:

Suspend User
→ Audit Entry Created

Notification Sent
→ Audit Entry Created

Settings Updated
→ Audit Entry Created

Do NOT rely on manual insertion.

Create reusable Audit Service.

---

# ADMIN HISTORY PAGE

Table Columns:

* Admin Email
* Action
* Module
* Timestamp

Features:

* Search
* Filter
* Pagination

Filters:

* Authentication
* Users
* Support
* Notifications
* Settings

---

# SECURITY REQUIREMENTS

Mandatory.

Implement:

* Admin JWT Validation
* Role Verification
* Input Validation
* Sanitization
* Rate Limiting
* Secure Error Handling
* Protected APIs
* Protected Frontend Routes

Never expose:

* Internal Errors
* Database Errors
* Stack Traces

---

# UI REQUIREMENTS

Maintain current PPP Admin Design.

Keep:

* Sidebar Style
* Navbar Style
* Dashboard Theme

Use:

* Solid Tables
* Solid Forms
* Professional SaaS Layout

Reference:

* Vercel
* GitHub
* Linear

Do not introduce new design language.

---

# PERFORMANCE REQUIREMENTS

Implement:

* Server-side Pagination
* Efficient Mongo Queries
* Indexed Collections
* Lazy Loading Where Needed

Avoid:

* Loading Entire Datasets
* Unoptimized Aggregations

---

# TESTING REQUIREMENTS

Ensure:

* Notifications Send Successfully
* Drafts Save Correctly
* Settings Persist After Refresh
* Maintenance Mode Works
* Audit Logs Generate Automatically
* Pagination Works
* Search Works
* Filters Work

---

# FINAL DELIVERABLE

Generate complete production-ready implementation including:

Frontend:

* Pages
* Components
* Services
* Hooks
* State Management
* API Integration

Backend:

* Models
* Controllers
* Services
* Routes
* Middleware
* Validation
* Database Integration

The implementation must integrate seamlessly into the existing PPP Admin Panel without modifying already completed modules.
