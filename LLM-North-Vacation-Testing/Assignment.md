# Learning Practice: Enhancing Testing with Large Language Models

## Topics and Learning Objectives

This assignment explores how large language models (LLMs) can assist with software testing. It focuses on prompt context, AI-assisted test design, evaluating generated ideas, identifying unsupported assumptions, and applying human judgment.

## Product Requirements: North Vacation Booking

- A reservation must be between 1 and 31 nights.
- A reservation must include between 1 and 12 guests.
- The price is $200 per night.
- Each valid reservation includes a one-time $50 cleaning fee.
- Each guest over five costs an additional $25 per night.
- Check-in must occur before checkout.
- Checkout is not counted as a reserved night.
- All requested nights must be available.
- Invalid booking information produces an error.
- Unavailable dates produce an unavailable error.

---

## Step 1: Create My Own Test Ideas

| Requirement | Input or Action | Expected Result |
|---|---|---|
| Reservation must be 1–31 nights | Check in June 10 and check out June 11 | One-night reservation is accepted if available. |
| Reservation must include 1–12 guests | Enter 12 guests | Booking is accepted if other requirements are satisfied. |
| Price is $200 per night plus cleaning fee | Book 2 nights with 2 guests | Total is $450. |
| Guests over five cost $25 extra per night | Book 2 nights with 6 guests | Total is $500. |
| Check-in must be before checkout | Enter the same date for check-in and checkout | Booking is rejected with an error. |

Pricing examples:
- Two nights: $200 × 2 = $400.
- One-time cleaning fee: $50.
- Two guests have no additional guest charge, so total is $450.
- Six guests means one extra guest: $25 × 2 nights = $50; total is $500.

---

## Step 2: Use a General Prompt

### Prompt

> Create tests for a vacation booking application.

### Complete example response from the general prompt

Here are some test ideas for a vacation booking application:

1. Verify that a user can successfully create a reservation.
2. Verify that the application rejects invalid booking dates.
3. Verify that the application calculates the reservation price correctly.
4. Verify that users cannot book unavailable dates.
5. Verify that the application handles invalid guest information.
6. Verify that the application displays an error message when booking information is invalid.
7. Verify that a user can book a reservation for multiple nights.
8. Verify that the application charges a cleaning fee.
9. Verify that the booking system works correctly with different reservation inputs.
10. Verify that users receive confirmation after completing a booking.

### Evaluation of the General Response

| AI-Generated Idea | Evaluation | Explanation |
|---|---|---|
| Successfully create a reservation | Useful but vague | Needs specific inputs and expected results. |
| Reject invalid booking dates | Useful but vague | Does not identify which dates are invalid. |
| Calculate reservation price | Useful but vague | No calculation or expected total is given. |
| Reject unavailable dates | Useful | Requirement-supported, but exact expected error should be specified. |
| Handle invalid guest information | Useful but vague | Should specify allowed guest range. |
| Display error for invalid booking | Useful | Needs a specific invalid input and expected error. |
| Book multiple nights | Useful but vague | Should test minimum or maximum nights. |
| Charge cleaning fee | Useful | Should specify the $50 one-time fee. |
| Different reservation inputs | Too vague | No specific conditions or expected result. |
| Booking confirmation | Unsupported assumption | Requirements do not state that a confirmation message must appear. |

### Important Requirements Missed

The general prompt did not specifically identify:
- Minimum of 1 night and maximum of 31 nights.
- Minimum of 1 guest and maximum of 12 guests.
- Additional charges for guests over five.
- Checkout date not counted as a reserved night.
- Exact pricing calculations.
- Boundary-value testing.

---

## Step 3: Create a Contextual Prompt

### Contextual Prompt

> Act as a software test engineer with experience in functional testing and test design.
>
> Your task is to create 10 test ideas for the North Vacation Booking application. Help me identify important test scenarios, boundary conditions, invalid inputs, and pricing risks.
>
> The application has the following requirements:
>
> - A reservation must be between 1 and 31 nights.
> - A reservation must include between 1 and 12 guests.
> - The price is $200 per night.
> - Each valid reservation includes a one-time $50 cleaning fee.
> - Each guest over five costs an additional $25 per night.
> - Check-in must occur before checkout.
> - Checkout is not counted as a reserved night.
> - All requested nights must be available.
> - Invalid booking information produces an error.
> - Unavailable dates produce an unavailable error.
>
> Use boundary value analysis, equivalence partitioning, negative testing, and decision based pricing scenarios.
>
> For every test idea, provide:
> 1. Test ID
> 2. Requirement being tested
> 3. Preconditions
> 4. Input or action
> 5. Expected result
>
> Include valid and invalid scenarios, minimum and maximum values, and pricing calculations.
>
> Do not invent requirements such as confirmation emails, payment processing, cancellation policies, or account registration.
>
> If a requirement does not specify exact behavior, identify the ambiguity instead of making assumptions.
>
> I will review and verify your suggestions before using them as final test cases.

### Complete example contextual response

**TC-01: Minimum reservation length**
- Requirement: Reservation must be 1–31 nights.
- Preconditions: Requested night is available.
- Input: Check-in June 10, checkout June 11.
- Expected result: Reservation is accepted for one night.

**TC-02: Maximum reservation length**
- Requirement: Reservation must not exceed 31 nights.
- Preconditions: Requested dates are available.
- Input: Check-in June 1, checkout July 2.
- Expected result: Reservation is accepted for 31 nights.

**TC-03: Reservation exceeds maximum length**
- Requirement: Reservation cannot exceed 31 nights.
- Input: Check-in June 1, checkout July 3.
- Expected result: Booking is rejected with an error.

**TC-04: Maximum number of guests**
- Requirement: Reservation supports 1–12 guests.
- Input: Enter 12 guests.
- Expected result: Booking is accepted if other requirements are satisfied.

**TC-05: Guest count exceeds maximum**
- Requirement: Maximum 12 guests.
- Input: Enter 13 guests.
- Expected result: Booking is rejected with an error.

**TC-06: Base reservation price**
- Requirement: $200 per night plus $50 cleaning fee.
- Input: Two nights, five guests.
- Expected result: Total is $450.

**TC-07: Additional guest pricing**
- Requirement: Guests over five cost $25 per night.
- Input: Two nights, six guests.
- Expected result: Total is $500.

**TC-08: Invalid date order**
- Requirement: Check-in must occur before checkout.
- Input: Check-in June 15, checkout June 14.
- Expected result: Booking is rejected with an error.

**TC-09: Unavailable reservation dates**
- Requirement: All requested nights must be available.
- Preconditions: One requested night is unavailable.
- Input: Request a reservation covering that night.
- Expected result: Booking is rejected with an unavailable error.

**TC-10: Checkout date calculation**
- Requirement: Checkout is not counted as a reserved night.
- Input: June 10 check-in, June 12 checkout.
- Expected result: Two nights are charged, totaling $450 for five guests.

---

## Step 4: Evaluate the Contextual Response

| AI-Generated Idea | Decision | Reason | Required Correction |
|---|---|---|---|
| TC-01 Minimum reservation | Accept | One night is the valid minimum. | None |
| TC-02 Maximum reservation | Accept | 31 nights is the valid maximum. | None |
| TC-03 More than 31 nights | Accept | Correctly tests the upper boundary. | None |
| TC-04 Maximum guests | Accept | 12 guests is allowed. | None |
| TC-05 13 guests | Accept | Correctly tests invalid guest count. | None |
| TC-06 Base price | Accept | $400 + $50 = $450. | None |
| TC-07 Additional guest pricing | Accept | $400 + $50 + $50 = $500. | None |
| TC-08 Invalid date order | Accept | Checkout occurs before check-in. | None |
| TC-09 Unavailable dates | Accept | Correctly tests availability. | Ensure one requested night is unavailable. |
| TC-10 Checkout calculation | Accept | Correctly counts two nights. | None |

### Additional Review

The contextual response is much better, but I would still check that the application provides the correct error messages and does not accept invalid values.

I would also test the minimum guest count of one, because the AI response included the maximum guest count but not the minimum.

---

## Step 5: Compare the Prompts

The contextual prompt produced more useful test ideas than the general prompt.

The general prompt only provided basic testing suggestions without specific inputs or expected results. It also missed important requirements such as the maximum number of nights, guest limits, and additional guest pricing.

Adding the application requirements and testing techniques helped the LLM generate more detailed test cases with clear inputs and expected results. The contextual response was easier to review because it included boundary values and pricing calculations.

One weakness in the general response was that several test ideas were too vague to execute.

One weakness that remained in the contextual response was that it did not test the minimum number of guests and did not include every possible pricing boundary.

One test idea the LLM suggested that I had not considered in my original ideas was testing a reservation that exceeds the maximum number of nights.

One test idea I created that the LLM missed was testing the minimum guest count of one.

Overall, I think providing more context and specific instructions makes AI-generated test ideas more accurate and useful, but the tester still needs to review the results.

---

## Step 6: Create the Final Test Cases

| Test Case ID | Requirement | Preconditions | Inputs or Actions | Expected Result | Source |
|---|---|---|---|---|---|
| TC-01 | Minimum nights | Dates available | Check-in June 10; checkout June 11; 1 guest | Accepted; total $250 | Human-generated |
| TC-02 | Maximum nights | Dates available | June 1–July 2; 5 guests | Accepted for 31 nights; total $6,250 | AI-generated and verified |
| TC-03 | Maximum nights exceeded | None | June 1–July 3 | Rejected with error | AI-generated and verified |
| TC-04 | Guest limit | Dates available | 12 guests; 1 night | Accepted; total $425 | AI-generated and revised |
| TC-05 | Guest count invalid | None | Enter 13 guests | Rejected with error | AI-generated and verified |
| TC-06 | Base pricing | Dates available | 2 nights; 5 guests | Total $450 | Human-generated |
| TC-07 | Additional guest pricing | Dates available | 2 nights; 6 guests | Total $500 | AI-generated and verified |
| TC-08 | Invalid date order | None | Check-in June 15; checkout June 14 | Rejected with error | AI-generated and verified |
| TC-09 | Unavailable night | One requested night unavailable | Request a 2-night stay covering unavailable night | Unavailable error | AI-generated and verified |
| TC-10 | Checkout not counted | Dates available | June 10–June 12; 5 guests | 2 nights charged; total $450 | Human-generated |

### Pricing Verification

**TC-02**
- 31 nights × $200 = $6,200
- Cleaning fee = $50
- Five guests = no additional guest charge
- Total = $6,250

**TC-04**
- 1 night × $200 = $200
- Cleaning fee = $50
- 7 additional guests × $25 = $175
- Total = $425

**TC-07**
- 2 nights × $200 = $400
- Cleaning fee = $50
- One additional guest × $25 × 2 nights = $50
- Total = $500

---

## Step 7: Reflection on Human and AI Responsibilities

### 1. What did the LLM help you complete more quickly?
The LLM helped me generate test ideas faster and identify different scenarios, including boundary values and invalid inputs. It also helped organize the test ideas into a structured format.

### 2. What information did the LLM misunderstand, overlook, or invent?
The general prompt was too vague and did not include important details such as guest limits and pricing rules. It also suggested a booking confirmation, which was not included in the requirements.

### 3. What knowledge did you need to evaluate its response?
I needed to understand the application requirements, boundary-value analysis, and how the pricing calculations work. I also needed to verify that the expected results were correct.

### 4. What could happen if a tester used the response without reviewing it?
The tester could create incorrect test cases, miss important defects, or test features that are not part of the application requirements. This could waste time and lead to incomplete testing.

### 5. Which testing decisions should remain the responsibility of the tester?
The tester should remain responsible for deciding which tests are appropriate, verifying the expected results, identifying missing requirements, and making sure the tests provide useful coverage. AI can help, but it should not replace human judgment.

---
