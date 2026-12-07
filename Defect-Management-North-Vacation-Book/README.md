# North Vacation Booking – Defect Management
Written by: Edgar
## Project Overview
This project is part of a software testing assignment. The purpose is to test the North Vacation Booking application, identify defects, document unexpected results, and practice defect management.

The application allows users to create and view vacation reservations.

## Testing Objectives
The main objectives of this assignment are:

- Identify defects by comparing actual and expected results.
- Distinguish product defects from test issues and requested changes.
- Write clear and reproducible defect reports.
- Assign severity and priority to defects.
- Track defects through testing and confirmation.
- Identify possible root causes and process improvements.

## Application Requirements
According to the provided requirements:

- A reservation may include 1–12 guests.
- A reservation may last 1–31 nights.
- Check-in must occur before checkout.
- All requested nights must be available.
- A valid reservation includes a one-time $50 cleaning fee.
- Invalid information must produce an error.

## Testing Findings
During testing, I identified the following findings:

| Finding | Result | Classification |
|---|---|---|
| Application accepts 13 guests | Reservation was created | Product defect |
| No confirmation message | Reservation was created, but no message appeared | Requires investigation |
| Cleaning fee not displayed | Fee was not visible on the Bookings page | Requires investigation |
| Checkout date and nights | Not included in the BookingForm data | Potential product defect |
| Rental dropdown | No rental options were displayed | Requires investigation |

The main confirmed defect is that the application accepts more than 12 guests, even though the requirement allows a maximum of 12.

## Main Defect Report
**Defect ID:** NVB-001

**Title:** Application accepts reservations for more than 12 guests.

**Severity:** High

**Priority:** High

**Initial Status:** New

**Expected Result:** The application should reject reservations with more than 12 guests and display an appropriate validation error.

**Actual Result:** The application accepts 13 guests and creates the reservation.

For more details, see [defect-management.md](./defect-management.md).

## Technologies and Tools

- React
- TypeScript
- Vite
- HTML and CSS
- Git and GitHub

## How to Run the Application

### Prerequisites
Make sure Node.js and npm are installed on your computer.

### Installation

1. Clone or download this repository.
2. Open the project folder in Visual Studio Code.
3. Open the terminal.
4. Install the project dependencies:

```bash
npm install
```
### Start the Application

Run:
```bash
npm run dev
```
Open the local URL displayed in the terminal, usually:

```text
http://localhost:5173/
```
## Testing Process
The application was tested manually using the provided requirements.

Testing included:

- Opening the Home page.
- Opening the Add Booking page.
- Checking the rental dropdown.
- Entering reservation dates.
- Testing the number of guests.
- Clicking Confirm Booking.
- Checking the Bookings page.
- Reviewing reservation information.

## Conclusion
This assignment helped me practice identifying and documenting software defects. I learned that it is important to compare actual results with requirements, reproduce problems, and assign the correct severity and priority.

I also learned that not every unexpected result is automatically a product defect. Some findings require more investigation before they can be reported as confirmed defects.
