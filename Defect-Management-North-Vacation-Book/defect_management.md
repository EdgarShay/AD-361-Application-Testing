# North Vacation Booking – Defect Management Assignment

## Introduction
The purpose of this assignment is to test the North Vacation Booking application, identify problems, classify findings, report defects, and track them through the testing process.

I tested the application using the requirements provided. I focused on creating reservations, entering guest information, checking the booking confirmation process, and reviewing the reservation details.

---

# Step 1: Classify the Findings

| Finding | Classification | Explanation |
|---|---|---|
| 1. The application accepts 13 guests and creates a reservation. | Product defect | The requirements allow between 1 and 12 guests. The application accepts an invalid number and creates the reservation. |
| 2. The reservation does not display a confirmation message after submission. | Requires investigation / possible change request | The booking is created and appears under Bookings, but no confirmation message is displayed. The requirements do not specifically require a confirmation message. |
| 3. The $50 cleaning fee is not displayed on the Bookings page. | Requires investigation | The fee is required by the specifications, but I need to verify whether it is calculated or included elsewhere before confirming the defect. |
| 4. The form only collects one date and does not include checkout date or number of nights. | Product defect candidate | The requirements specify a stay of 1–31 nights and check-in before checkout. The form and booking data type do not include checkout date or duration. I need to verify whether another part of the application handles this. |
| 5. The rental dropdown does not display rental options. | Requires investigation | The form receives rentals through a property. The issue may be caused by missing rental data or incorrect loading. |
| 6. TypeScript displays a warning about the deprecated `baseUrl` setting. | Test/configuration issue | This is a development configuration warning, not a confirmed booking requirement defect. |

## Explanation
I classified the 13-guest problem as a product defect because I reproduced it and confirmed that the application created a reservation that violates the requirement.
Some other findings need additional investigation before I can report them as confirmed defects. I don't want to report a problem without enough evidence.

---

# Step 2: Defect Report
## Defect NVB-001

| Field | Information |
|---|---|
| Defect ID | NVB-001 |
| Title | Application accepts reservations for more than 12 guests |
| Date Reported | December 6, 2026 |
| Reporter | Student Tester |
| Application or Feature | North Vacation Booking – Add Booking |
| Test Environment | Windows computer, Chrome browser |
| Preconditions | The application is running and the Add Booking page is available. |
| Severity | High |
| Priority | High |
| Initial Status | New |
| Related Requirement | A reservation may include 1–12 guests. |
| Related Test Case | TC-001 – Validate maximum number of guests |

### Steps to Reproduce
1. Open the North Vacation Booking application.
2. Navigate to Add Booking.
3. Select a rental if options are available.
4. Enter a valid date.
5. Enter 13 in the Number of Guests field.
6. Click Confirm Booking.
7. Navigate to the Bookings page.
8. Verify that the reservation was created with 13 guests.

### Expected Result
The application should reject the reservation because the maximum allowed number of guests is 12. It should display an appropriate validation error and prevent the invalid booking from being created.

### Actual Result
The application accepts 13 guests and creates the reservation. The booking appears on the Bookings page.

---

# Step 3: Severity and Priority

| Defect | Severity | Priority | Explanation |
|---|---|---|---|
| NVB-001 – Application accepts more than 12 guests | High | High | This defect allows invalid reservations and violates an important business requirement. It should be fixed before the next release. |
| NVB-002 – Cleaning fee missing, if confirmed | Medium | High | If the fee is not included in the reservation, the application does not meet the pricing requirement. It should be corrected before release. |
| NVB-003 – Missing checkout date or stay duration, if confirmed | High | High | Users may not be able to create valid reservations based on the required stay duration. This affects an important booking feature. |

## Severity vs. Priority
Severity describes how much a defect affects the application or its users. Priority describes how soon the defect should be fixed.
For example, the guest limit defect has high severity because it allows invalid reservations. It also has high priority because the application should not create bookings that violate the requirements.

---

# Step 4: Defect Status and Tracking
| Status | Description |
|---|---|
| New | The defect has been reported. |
| Assigned | The defect has been assigned to a developer. |
| In Progress | The developer is working on the correction. |
| Fixed | The developer reports that the defect has been corrected. |
| Retest | The tester verifies the correction. |
| Closed | The tester confirms that the defect is fixed. |
| Reopened | The defect still exists or the correction did not work. |

## Example Tracking Record

| Defect ID | Status | Next Action |
|---|---|---|
| NVB-001 | New | Submit the defect for developer review and correction. |

After the developer fixes the defect, I would retest by entering 13 guests again. If the application rejects the reservation and displays an error, I can close the defect. If it still accepts 13 guests, I would reopen it.

---

# Step 5: Possible Root Cause and Process Improvement
## Possible Root Cause
The guest input in the BookingForm component has a minimum value of 1, but it does not define a maximum value of 12.

The code currently includes:
```tsx
<input
  name="guests"
  type="number"
  min="1"
  onChange={handleChange}
  value={formData.guests}
/>
```

Because the maximum value is not defined and the booking submission logic does not appear to validate the guest limit, the application accepts 13 guests.
The root cause should still be confirmed by reviewing the complete booking logic.

## Process Improvements
To prevent similar defects in the future, the team should:

- Validate the guest limit between 1 and 12.
- Validate reservation dates and stay duration.
- Test both valid and invalid inputs.
- Include negative testing for values outside allowed limits.
- Perform regression testing after corrections.
- Review important booking requirements before release.
- Provide appropriate error messages when invalid information is submitted.

---

# Conclusion
During testing, I identified a confirmed defect where the application accepts reservations for more than 12 guests. This violates the requirements and allows invalid bookings to be created.
I also identified other findings that need further investigation, including the missing cleaning fee display, the lack of checkout date or stay duration in the form, and the rental dropdown not displaying options.

This assignment helped me understand the importance of distinguishing confirmed defects from test issues and requested changes. I also learned how severity, priority, and defect status help teams track problems and decide which issues should be fixed first.
