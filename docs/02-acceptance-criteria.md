# Set B – Acceptance Criteria (Given–When–Then)

- **Given:** the initial situation or condition.
- **When:** the action performed.
- **Then:** the expected result.

## US-1 – Student registration
- **Given** the student is on the registration page.
- **When** the student enters valid name, email and password and submits the form.
- **Then** the system creates a student account and displays confirmation.

## US-2 – Student login
- **Given** the student has already registered.
- **When** the student enters the correct login credentials.
- **Then** the system authenticates the student and opens the dashboard.

## US-3 – View upcoming events
- **Given** the student is logged in.
- **When** the student opens the Events page.
- **Then** upcoming events with names, dates and venues are displayed.

## US-4 – Register for an event
- **Given** the student is logged in and event registration is open.
- **When** the student selects the event and clicks Register.
- **Then** participation is recorded and a confirmation message is displayed.

## US-5 – Add new events
- **Given** the administrator is logged in.
- **When** the administrator enters valid event details and submits the form.
- **Then** the system saves the event and displays it in the event list.

## US-6 – Approve student registration
- **Given** a student has submitted a registration for an event.
- **When** the administrator approves the registration.
- **Then** the system changes the registration status to Approved.

## US-7 – View participation reports
- **Given** the faculty coordinator is logged in and has report permission.
- **When** the coordinator opens Participation Reports.
- **Then** the system displays participation details grouped by event.

## US-8 – Update event details
- **Given** the event coordinator is logged in and has selected an event.
- **When** the coordinator changes the event date, time or venue and saves.
- **Then** the system stores and displays the updated event information.

**Result:** Acceptance criteria are provided for all eight user stories.
