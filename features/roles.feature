@roles
Feature: Roles & Permissions

Background:
  Given user is on the RouteIQ login page
  When user login with valid credentials
  And user selects a hub
  When user clicks on launch operation dashboard button
  Then user opens the onboarding page
  Given the user reaches the roles step
 Given the Roles and Permission page is open

  @Positive
Scenario: Verify Roles & Permission Page heading
  Then the Roles & Permission page details should be displayed

 @Positive
Scenario: Verify current step and heading
Then "Roles & Permission" should be marked as the current step
And the heading "RBAC Security Specification & Role Matrix" should  displayed

@Positive @download
Scenario: Export the role matrix csv
When the user clicks Export Matrix CSV
Then the role matrix file should be downloaded

@Positive
Scenario: Go back to the user and roles
When the user clicks back to Team Roaster
Then the user and roles page should be displayed

@Positive
Scenario: Confirm roles and finish the setup
When the user confirm roles and finishes setup
Then the org onboarding complete page should be displayed

@Positive
Scenario: Enter the operation dashboard after onboarding
When the user confirms roles and finish the setup
And the user enters the operation dashboard
Then the operation dashboard should be displayed


