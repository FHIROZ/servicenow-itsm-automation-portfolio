# Incident Data Quality Automation

A collection of ServiceNow Business Rule scripts focused on
Incident data validation, automatic field population, and
audit tracking.

## Overview

This project demonstrates practical ServiceNow server-side
scripting through real-world Incident Management scenarios.

## Business Rule Scenarios

| No. | Scenario | Purpose |
|:---:|---|---|
| 01 | Require Caller | Block incident creation without a caller. |
| 02 | Copy Caller Email | Automatically populate caller email. |
| 03 | Copy Caller Department | Automatically populate caller department. |
| 04 | Block Inactive Caller | Prevent incidents with inactive callers. |
| 05 | Require Assignment Group | Enforce assignment group for critical incidents. |
| 06 | Audit Assignment Group | Track assignment group changes in Work Notes. |
| 07 | Refresh Caller Details | Refresh email and department on caller change. |
| 08 | Audit Critical Priority | Add Work Notes when priority changes to Critical. |

## Concepts Covered

- Business Rules
- Before Insert and Before Update
- GlideRecord API
- GlideSystem API
- Reference Fields
- Dot Walking
- Current and Previous Objects
- Data Validation
- Work Notes Automation

## Methods Practiced

| Method | Purpose |
|---|---|
| `get()` | Retrieve a record |
| `getValue()` | Retrieve a field value |
| `getDisplayValue()` | Retrieve a readable field value |
| `setValue()` | Set a field value |
| `nil()` | Check for empty values |
| `changes()` | Detect field changes |
| `changesTo()` | Detect changes to a specific value |
| `gs.addErrorMessage()` | Display error messages |
| `current.setAbortAction(true)` | Prevent database operations |

## Technical Details

| Component | Details |
|---|---|
| Platform | ServiceNow |
| Module | ITSM |
| Table | Incident (incident) |
| Language | JavaScript |
| Script Type | Business Rule |
| Execution | Server-side |

## Learning Objectives

- Implement real-world business requirements.
- Improve Incident data quality and consistency.
- Automate repetitive manual operations.
- Prevent invalid records from being saved.
- Maintain audit visibility through Work Notes.
- Strengthen ServiceNow server-side scripting skills.

---

Part of my hands-on ServiceNow Developer learning journey.
