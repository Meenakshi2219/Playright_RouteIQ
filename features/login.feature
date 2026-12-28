@login 
Feature: RouteIQ Login and Operations Dashboard launch

Background:
Given user is on the RouteIQ login page

@smoke @Positive
Scenario Outline: Valid user launches Operations Dashboard

When login page should be valid
When user enters the organization code "<org code>"
And user enters the email "<email>" 
And user enters the password "<password>"
And user clicks the Sign-in button
Then hub selection page should be displayed
When user selects the valid hub "<hub>"
And user clicks on Launch Operations Dashboard button
Then operations dashboard page should be displayed
And selected hub "<hub>" should be shown on the dashboard

Examples:
|org code  |       email             |  password    | hub     |
|MAH-LOGIX |testingteamkiaq@gmail.com|Testing@123456|Bhiwandi | 


@negative 
Scenario Outline: Login with invalid credentials and organization details
When user enters the organization code "<org code>"
And user enters the email "<email>" 
And user enters the password "<password>"
And user clicks the Sign-in button
Then user should see '<results>'

Examples:
|org code  | email                    | password      | results                             |
|          |testingteamkiaq@gmail.com |Testing@123456 |Organization code is required        |
|MAH-LOGIX |                          |Testing@123456 |"email" is not allowed to be empty   |
|MAH-LOGIX |testingteamkiaq@gmail.com |               |"password" is not allowed to be empty|
|MAH-LOGIX |yuva@gmail.com            |Test           |"password" length must be at least 6 characters long |
|MAH-LOGIX |123@gmail.com             |Testing@123456 |Unable to sign in. Please try again.   |


