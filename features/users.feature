@users
Feature: Users and roles

Background:
  Given user is on the RouteIQ login page
  When user login with valid credentials
  And user selects a hub
  When user clicks on launch operation dashboard button
  Then user opens the onboarding page
  Given the user has completed the organization step
  When the user clicks "Continue to Users & Roles" button
  Given the team page is open

@Positive
Scenario: Verify user & role page
  Then the team page details should be displayed

@Positive
Scenario Outline: Add a member manually
  When the user opens the member form
  And the user enters the full name
  And the user enters the email
  And the user enters the mobile number
  And the user selects the role "<role>"
  And the user saves the member
  Then the new member should be listed

  Examples:
    | role          |
    | Driver        |
    | Dispatcher    |
    | Fleet manager |

@negative
Scenario Outline: Invalid member details
  When the user opens the member form
  And the user enters the full name "<name>"
  And the user enters the email "<email>"
  And the user enters the mobile number "<mobile>"
  And the user selects the role "<role>"
  And the user saves the member
  Then the member should not be added

  Examples:
    | name | email  | mobile | role   |
    |      | UNIQUE | UNIQUE | Driver |
    | Ravi | abc    | UNIQUE | Driver |
    | Ravi | UNIQUE | 123    | Driver |
    | Ravi | UNIQUE | UNIQUE |        |

@negative
Scenario: Cancel clears the form
  When the user opens the member form
  And the user enters the full name 
  And the user enters the email 
  And the user enters the mobile number 
  And the user selects the role 
  And the user cancels the member form
  And the user opens the member form
  Then the member form should be empty

@Positive
Scenario: Import valid users
  When the user imports the users file "users_valid.csv"
  Then the imported members should be listed

@negative
Scenario: Import invalid users
  When the user imports the users file "users_invalid.csv"
  Then the message "row(s) failed" should be shown

@Positive
Scenario: Continue to next step
  When the user continues from the team page
  Then the team page should be closed

