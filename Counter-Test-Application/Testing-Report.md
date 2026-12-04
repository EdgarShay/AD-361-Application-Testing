# Counter Application – Test Plan and Test Report
## 1. Test Plan

### 1.1 Test Objectives
The main objective of this assignment was to test the Counter application and verify that its main functions work correctly.

I wanted to make sure that the Increment, Decrement, and Reset buttons update the counter as expected. I also wanted to practice exploratory testing, create test cases, identify defects, and review code coverage using Jest.

### 1.2 Scope of Testing

**In Scope:**
- Increment button functionality.
- Decrement button functionality.
- Reset button functionality.
- React state changes.
- Counter value after multiple actions.
- Statement, branch, function, and line coverage.

**Out of Scope:**
- Application design and styling.
- Performance testing.
- Security testing.
- External services and integrations.

### 1.3 Testing Approach
I used exploratory testing and test case-based testing.
First, I explored the application and tried the different buttons to understand how the counter worked. Then, I reviewed the source code and created four test cases.
I used Jest and React Testing Library to execute the tests and verify the expected results.
When I found a defect, I repeated the failed tests to confirm that the problem was reproducible. After correcting the code, I performed confirmation testing.

### 1.5 Product Risks
One possible risk was that the Decrement button might not decrease the counter correctly. Another risk was that the Reset button might not return the counter to zero.
There was also a risk that some parts of the application would not be covered by the tests.

### 1.6 Entry Criteria
- The Counter application source code was available.
- Required dependencies were installed.
- The application could run in the browser.
- The testing environment was configured.

### 1.7 Exit Criteria
- At least four test cases were created and executed.
- Expected and actual results were compared.
- Failed tests were repeated to check reproducibility.
- Any discovered defects were documented.
- The defect was corrected and confirmation testing was completed.
- Code coverage results were reviewed.

## 2. Test Case Design

### TC-001: Increment Counter

**Starting State:** Counter displays 0.

**Actions:**
1. Open the Counter application.
2. Click the Increment button once.

**Expected Result:** The counter should increase from 0 to 1.

### TC-002: Decrement Counter

**Starting State:** Counter displays 0.

**Actions:**
1. Open the Counter application.
2. Click the Decrement button once.

**Expected Result:** The counter should decrease from 0 to -1.

### TC-003: Reset Counter

**Starting State:** Counter displays 0.

**Actions:**
1. Click the Increment button three times.
2. Verify that the counter displays 3.
3. Click the Reset button.

**Expected Result:** The counter should return to 0.

### TC-004: Multiple Actions in Sequence

**Starting State:** Counter displays 0.

**Actions:**
1. Click Increment twice.
2. Click Decrement once.
3. Click Increment once.

**Expected Result:** The counter should display 2.

## 3. Test Execution
I executed the four test cases using Jest and React Testing Library.

### 3.1 Initial Test Execution
During the initial testing, two tests passed and two tests failed.

| Test Case | Actual Result | Status |
|---|---|---|
| TC-001 | Counter increased from 0 to 1. | Pass |
| TC-002 | Counter increased instead of decreasing. | Fail |
| TC-003 | Counter returned to 0 after reset. | Pass |
| TC-004 | Counter displayed 4 instead of 2. | Fail |

### 3.2 Failed Test Repetition
I repeated TC-002 and TC-004 using the same steps.
The same failures occurred again. This confirmed that the problem was reproducible.

After reviewing the source code, I found that the Decrement button was using `count + 1` instead of `count - 1`.

### 3.3 Confirmation Testing
I corrected the Decrement button and executed all four test cases again.
All four tests passed successfully.

| Test Case | Actual Result After Correction | Status |
|---|---|---|
| TC-001 | Counter increased from 0 to 1. | Pass |
| TC-002 | Counter decreased from 0 to -1. | Pass |
| TC-003 | Counter returned to 0. | Pass |
| TC-004 | Counter displayed 2 after multiple actions. | Pass |

**Final Test Results:**
- Test Suites: 1 passed.
- Tests: 4 passed.
- Tests Failed: 0.

## 4. Defect Report

### DEF-001: Decrement Button Increases Counter Instead of Decreasing It

**Related Test Cases:** TC-002 and TC-004.

**Steps to Reproduce:**
1. Open the Counter application.
2. Click the Decrement button once.
3. Observe the counter value.

**Expected Result:** The counter should decrease by one.

**Actual Result:** The counter increased by one instead of decreasing.

**Severity:** Medium.

**Priority:** High.

**Status:** Fixed.

### Correction
I corrected the Decrement button function in `App.tsx`.
Original code:
`setCount(count + 1)`

Corrected code:

`setCount(count - 1)`

After making this correction, I performed confirmation testing. Both previously failing test cases passed successfully.

## 5. Code Coverage Results
I used Jest to generate a code coverage report after executing the tests.

The final results were:

| Coverage Type | Result |
|---|---:|
| Statements | 100% |
| Branches | 100% |
| Functions | 100% |
| Lines | 100% |

All four coverage measurements reached 100%.

This means the tests executed all the statements, functions, lines, and branches measured in the configured `App.tsx` coverage report.

## 6. Conclusion
In this assignment, I tested a Counter application using Jest and React Testing Library. I created four test cases to check Increment, Decrement, Reset, and multiple actions in sequence.
During the initial testing, I found a defect in the Decrement button because it was increasing the counter instead of decreasing it. I repeated the failed tests and confirmed that the problem was reproducible.
After correcting the code, I performed confirmation testing, and all four test cases passed successfully.

The final code coverage results were 100% for statements, branches, functions, and lines.
Overall, this assignment helped me understand how to create test cases, execute tests, identify and report defects, perform confirmation testing, and review code coverage.