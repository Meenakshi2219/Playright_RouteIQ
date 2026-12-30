@users
Feature: Users and roles

Background:
  Given user is on the RouteIQ login page
  When user login with valid credentials
  And user selects a hub
  When user clicks on launch operation dashboard button
  Then user opens the onboarding page
Given the user reaches the users step
  Given the user & Roles page is open

@Positive
Scenario: Verify user & role page
  Then the user & Roles page details should be displayed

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


Scenario Outline: Invalid member details
  When the user opens the member form
  And the user enters the full name "<name>"
  And the user enters the email "<email>"
  And the user enters the mobile number "<mobile>"
  And the user selects the role "<role>"
  And the user saves the member
  Then the validation message should be received "<result>"

  Examples:
    | name | email  | mobile | role   | result               |
    |      | UNIQUE | UNIQUE | Driver |Full name is required.|
    | Ravi | abc    | UNIQUE | Driver |Enter a valid email address.|
    | Ravi | UNIQUE | 123    | Driver |Enter a valid 10-digit Indian mobile number.|
   # | Ravi | UNIQUE | UNIQUE |        |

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
  When the user imports the users file "user_b.csv"
  Then the imported members should be listed

@negative
Scenario: Import invalid users
  When the user imports the users file "user_in.csv"
  Then the import message "failed" should be shown

@Positive
Scenario Outline: Continue to next step
  When the user opens the member form
  And the user enters the full name
  And the user enters the email
  And the user enters the mobile number
  And the user selects the role "<role>"
  And the user saves the member
  When the user continues from the team page
  Then the team page should be closed
   Examples:
    | role          |
    | Driver        |

@Positive @Downloadtempl
Scenario: Download the users template
Given the user reaches the users step
When the user download the user template button
Then the user template file should be downloaded
