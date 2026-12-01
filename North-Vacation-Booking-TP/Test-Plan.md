# Test Plan – North Vacation Booking Application
Written by: Edgar

## Step 1: Define the Test Context
The purpose of this test plan is to make sure the North Vacation Booking application works correctly before releasing the new version. Testing will focus on the booking process and making sure users can enter information and manage their bookings without problems.

| Section | Description |
|---|---|
| Test objective 1 | Verify that users can select a rental, enter check-in and checkout dates, and choose the number of guests to create a booking. |
| Test objective 2 | Verify that users can view their bookings and that all buttons and controls work correctly. |
| In scope | Rental selection, date selection, guest selection, creating bookings, viewing bookings, and increasing, decreasing, or resetting values. |
| Out of scope | Payment processing, refunds, external hotel services, and third-party integrations. |
| Test basis | Project requirements, user stories, application source code, and the booking application's user interface. |
| Assumption or constraint | Testing will be completed within one week using the available application and a local testing environment. |

## Step 2: Identify Roles and Responsibilities
Three main roles will be involved in the testing process.

| Role | Responsibilities | When Involved | Communication |
|---|---|---|---|
| Tester | Creates test cases, performs testing, checks the booking process, and reports defects. | Before and during testing. | Communicates with developers and the project manager. |
| Developer | Fixes problems found during testing and makes sure the application works correctly. | During development and when defects are reported. | Communicates with the tester to understand and fix problems. |
| Project Manager / Product Owner | Reviews requirements, defines priorities, follows testing progress, and makes release decisions. | Before, during, and after testing. | Communicates with the tester and developer about progress and important issues. |

## Step 3: Define the Test Approach

The application will be tested using different testing levels and techniques. The goal is to find problems in individual features and also make sure the complete booking process works correctly.

| Test Area | Test Level or Type | Technique | Manual or Automated | Deliverable |
|---|---|---|---|---|
| Rental selection | Component testing / Functional testing | Equivalence partitioning | Manual | Test cases and test results |
| Check-in and checkout dates | Component testing / Functional testing | Boundary value analysis | Manual and automated | Test cases and test files |
| Number of guests | Component testing / Functional testing | Boundary value analysis | Manual and automated | Test results |
| Booking creation | Integration testing | Use case testing | Manual | Defect reports |
| Viewing bookings | System testing / Functional testing | Checklist-based testing | Manual | Test results |
| Complete application | Regression testing | Re-testing previous test cases | Manual and automated | Test completion report |

**Testing levels:**

- **Component testing:** It test individual features, such as the date picker and guest counter.
- **Integration testing:** Checks that the booking form connects correctly with the booking list.
- **System testing:** It test the complete application from the user's point of view.
- **Acceptance testing:** Verify that the application meets the user's needs and requirements.

**Test techniques:**

- **Boundary value analysis:** Test values at the minimum and maximum limits, such as the number of guests and valid booking dates.
- **Equivalence partitioning:** Divide test data into valid and invalid groups to reduce the number of tests needed.
- **Exploratory testing:** Try different actions in the application to discover unexpected problems.
- **Checklist-based testing:** Use a checklist to make sure important features are tested.

**Manual and automated testing:**
Manual testing will be used to check the user interface, navigation, and booking process. Automated tests will be used for features such as date validation, guest count, and individual functions when possible.

**Test deliverables:**
- Test cases
- Automated test files
- Test execution results
- Defect reports
- Test coverage reports
- Final test completion report

## Step 4: Identify Test Requirements
The following resources are needed to complete the testing.

| Requirement | Description |
|---|---|
| Test environment | A local development environment where the North Vacation Booking application can run. |
| Browsers | Google Chrome and Microsoft Edge. |
| Devices | Desktop computer and, if available, a mobile device to check responsive design. |
| Testing tools | Visual Studio Code, browser developer tools, Jest, and GitHub. |
| Test data | Different rental options, valid and invalid dates, and different guest numbers. |
| Access and permissions | Access to the source code, application, test files, and GitHub repository. |
| People | A tester, developer, and project manager or product owner. |
| Training | Team members should understand the booking requirements and how to use the testing tools. |

Some examples of test data include:
- Valid check-in and checkout dates.
- Checkout dates before check-in dates.
- A booking with one guest.
- A booking with zero guests or a negative number.
- A booking with a large number of guests.
- A booking with missing information.

This data will help verify that the application accepts correct information and handles incorrect information properly.

## Step 5: Create a Risk Register
The following risks could affect the application or the testing process.

| Risk | Type | Likelihood | Impact | Mitigation |
|---|---|---|---|---|
| Users may be able to create bookings with invalid dates. | Product risk | Medium | High | Test different date combinations and verify date validation. |
| The Confirm Booking button may not save the booking correctly. | Product risk | Medium | High | Test the booking process and verify that new bookings appear in the booking list. |
| The test environment may not work correctly or may become unavailable. | Project risk | Low | High | Set up and verify the environment before testing begins. |
| Testing may take longer than expected because of unexpected defects. | Project risk | Medium | Medium | Prioritize high-risk features and follow the testing schedule. |

## Step 6: Define Entry Criteria
Entry criteria describe what must be ready before testing can begin.

The following conditions must be met:
1. The latest version of the application must be installed and running in the test environment without startup errors.
2. All main features, including rental selection, date selection, guest selection, and booking creation, must be available for testing.
3. At least 10 test cases must be created and reviewed before test execution.
4. Test data must be prepared, including valid and invalid dates and guest numbers.
5. Testing tools, including Jest and browser developer tools, must be installed and ready to use.

If these conditions are not met, testing should not begin until the problems are resolved.

## Step 7: Define Exit Criteria
Exit criteria describe when testing can be considered complete.

The following conditions must be met:
1. At least 95% of the planned test cases must be executed.
2. All high-priority test cases must pass successfully.
3. There must be zero unresolved critical or high-severity defects.
4. All major booking features must work correctly, including creating a booking and viewing it in the booking list.
5. Regression testing must be completed after important defects are fixed.
6. A final test report must be prepared with the results and remaining issues.

If these conditions are not met, the team should review the remaining problems before deciding whether the application is ready for release.

## Step 8: Create a Test Schedule
The testing activities will be organized over five working days.

| Activity | Responsible Role | Time | Dependency |
|---|---|---|---|
| Review requirements and identify test objectives. | Tester and Product Owner | Day 1 | Requirements must be available. |
| Prepare the test environment and test data. | Tester and Developer | Day 1 | Application source code must be available. |
| Create and review test cases. | Tester | Day 2 | Requirements must be reviewed. |
| Perform component and functional testing. | Tester | Day 3 | Test cases and environment must be ready. |
| Perform integration and system testing. | Tester | Day 4 | Component testing must be completed. |
| Report defects and retest fixed features. | Tester and Developer | Day 5 | Defects must be identified and fixes available. |
| Prepare the final test report. | Tester and Project Manager | Day 5 | Test execution must be completed. |

## Step 9: Define the Communication Plan
Communication is important because everyone on the team needs to know the testing progress and any problems found.

| Information | Audience | Method | Frequency |
|---|---|---|---|
| Test progress | Project Manager and Developer | Team meeting or daily update | Daily |
| Defects and errors | Developer | GitHub Issues | Whenever a defect is found |
| Test results | Project Manager and Developer | Test report | After each testing phase |
| Changes and bug fixes | Tester | GitHub or direct communication | When changes are made |
| Final testing results | Entire project team | Final test completion report | At the end of testing |

The tester will communicate important problems as soon as they are found. The developer will receive defect reports so they can investigate and fix the issues. At the end of testing, a final report will summarize the results and explain whether the application is ready for release.

## Conclusion
In conclusion, this test plan will help the team organize testing activities and identify problems before releasing the North Vacation Booking application. By testing the booking process, checking different types of user input, and reporting defects, the team can improve the application's quality and make sure users have a better experience.