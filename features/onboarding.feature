@onboarding
Feature: Onboarding - Organization and Branches

Background:
Given user is on the RouteIQ login page
When  user login with valid credentials
And user selects a hub
When user clicks on launch operation dashboard button
Then user opens the onboarding page

@smoke @Positive
Scenario: Organization step shows all fields
Then All the organization fields should be displayed
And current step badge should be shown on "organization & Branches"

@Positive
Scenario Outline: Enter valid organization and hub  details
When user enter "<org>" in the "Organization name" field
And user enters "<branch>" in the "Primary branch" field
And user enters "<code>" in the "Hub Code" field
And user enters "<address>" in the "Depot Address" field
And user enters "<city>" in the "City" field
And user enters "<state>" in the "State" field
And user enters "<postal>" in the "Postal Code" field
And user select "<timezone>" in the "Operating Timezone" field
And user enters "<hours>" in the "Operating hours" field
And user clicks the continue button
Then current step badge should be shown on "Fleet & Vehicles"

Examples:
|org                       |branch               |   code   |   address                                             |   city  | state    | postal |  timezone                    | hours       |
|RouteIQ Demo Organization |Bhiwandi central hub |BH-001    |Rajiv Gandhi Salai , Elcot Sez, sholiganallur, Chennai |Chennai  |Tamil Nadu|600119  |Asia/Kolkata (IST, UTC+05:30) |09:00 - 20:00|

@Positive
Scenario:Save and exit from the first step
When user fills valid organization details
And user clicks the save and exit button
Then login page should be displayed

@negative
Scenario Outline: Enter invalid organization and hub  details
When user enter "<org>" in the "Organization name" field
And user enters "<branch>" in the "Primary branch" field
And user enters "<code>" in the "Hub Code" field
And user enters "<address>" in the "Depot Address" field
And user enters "<city>" in the "City" field
And user enters "<state>" in the "State" field
And user enters "<postal>" in the "Postal Code" field
And user select "<timezone>" in the "Operating Timezone" field
And user enters "<hours>" in the "Operating hours" field
And user clicks the continue button
Then user should stay on the organization step
And validation should be shown for "<result1>"

Examples:
|org                       |branch               |   code   |   address                                             |   city  | state    | postal |  timezone                    | hours       | result1                   |
|RouteIQ Demo Organization |Bhiwandi central hub |BH-001    |                                                       |Chennai  |Tamil Nadu|600119  |Asia/Kolkata (IST, UTC+05:30) |09:00 - 20:00|Address line 1 is required |
|RouteIQ Demo Organization |Bhiwandi central hub |BH-001    |Rajiv Gandhi Salai , Elcot Sez, sholiganallur, Chennai |         |Tamil Nadu|600119  |Asia/Kolkata (IST, UTC+05:30) |09:00 - 20:00|City is required           |
|RouteIQ Demo Organization |Bhiwandi central hub |BH-001    |Rajiv Gandhi Salai , Elcot Sez, sholiganallur, Chennai |Chennai  |          |600119  |Asia/Kolkata (IST, UTC+05:30) |09:00 - 20:00|State is required          |
|RouteIQ Demo Organization |Bhiwandi central hub |BH-001    |Rajiv Gandhi Salai , Elcot Sez, sholiganallur, Chennai |Chennai  |Tamil Nadu|        |Asia/Kolkata (IST, UTC+05:30) |09:00 - 20:00|Postal Code is required    |
|RouteIQ Demo Organization |Bhiwandi central hub |BH-001    |Rajiv Gandhi Salai , Elcot Sez, sholiganallur, Chennai |Chennai  |Tamil Nadu|600119  |Asia/Kolkata (IST, UTC+05:30) |             |Operating hours are required|
|RouteIQ Demo Organization |Bhiwandi central hub |BH-001    |12345                                                  |Chennai  |Tamil Nadu|600119  |Asia/Kolkata (IST, UTC+05:30) |09:00 - 20:00|Depot address must contain at least one letter (not numbers only)    |
|RouteIQ Demo Organization |Bhiwandi central hub |BH-001    |Rajiv Gandhi Salai , Elcot Sez, sholiganallur, Chennai |Chennai  |123       |600119  |Asia/Kolkata (IST, UTC+05:30) |09:00 - 20:00|Enter a valid state name (letters only)       |
|RouteIQ Demo Organization |Bhiwandi central hub |BH-001    |Rajiv Gandhi Salai , Elcot Sez, sholiganallur, Chennai |Chennai  |Tamil Nadu|ggvvvv  |Asia/Kolkata (IST, UTC+05:30) |09:00 - 20:00|Enter a valid postal code (e.g. 600069)       |
|RouteIQ Demo Organization |Bhiwandi central hub |BH-001    |Rajiv Gandhi Salai , Elcot Sez, sholiganallur, Chennai |Chennai  |Tamil Nadu|600119  |Asia/Kolkata (IST, UTC+05:30) |ghjvnb       |Enter a valid hours       |