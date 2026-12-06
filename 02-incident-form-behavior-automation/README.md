# Incident Form Behavior Automation

A collection of ServiceNow Client Script examples designed to
automate Incident form behavior, enforce field validations,
and improve the user experience.

## Overview

This project demonstrates practical ServiceNow client-side
scripting through real-world Incident Management scenarios,
including dynamic field behavior and form submission validation.

## Client Script Scenarios

| No. | Scenario | Script Type |
|:---:|---|---|
| 01 | Clear Assigned To when Assignment Group is removed | onChange |
| 02 | Make Subcategory mandatory for Hardware incidents | onChange |
| 03 | Set High Impact and Urgency for Network incidents | onChange |
| 04 | Block Critical incidents without Assignment Group | onSubmit |
| 05 | Make Assignment Group mandatory for Critical incidents | onChange |
| 06 | Set Critical Priority for urgent incidents | onChange |

## Concepts Covered

- onChange Client Scripts
- onSubmit Client Scripts
- GlideForm API
- Dynamic Field Behavior
- Conditional Field Validation
- Automatic Field Population
- Form Submission Control
- String Manipulation

## Methods Practiced

| Method | Purpose |
|---|---|
| `g_form.getValue()` | Retrieve a field value |
| `g_form.setValue()` | Assign a value to a field |
| `g_form.clearValue()` | Clear a field value |
| `g_form.setMandatory()` | Control field mandatory status |
| `g_form.addInfoMessage()` | Display information messages |
| `g_form.addErrorMessage()` | Display error messages |
| `toLowerCase()` | Convert text to lowercase |
| `indexOf()` | Search for text within a string |
| `return false` | Prevent form submission |

## Technical Details

| Component | Details |
|---|---|
| Platform | ServiceNow |
| Module | ITSM |
| Table | Incident (incident) |
| Language | JavaScript |
| Script Type | Client Script |
| Execution | Client-side |

## Learning Objectives

- Implement real-world form automation requirements.
- Understand dynamic field behavior.
- Automate repetitive manual field operations.
- Validate user inputs before form submission.
- Improve form usability and data consistency.
- Strengthen ServiceNow client-side scripting skills.

## Important Note

Client Scripts control browser-side form behavior.
Server-side validation is required to enforce data integrity
across integrations and other non-form operations.

---

Part of my hands-on ServiceNow Developer learning journey.
