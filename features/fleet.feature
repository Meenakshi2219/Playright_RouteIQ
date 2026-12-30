@fleet
Feature: Onboarding - Fleet & Vehicles

Background:
Given user is on the RouteIQ login page
When  user login with valid credentials
And user selects a hub
When user clicks on launch operation dashboard button
Then user opens the onboarding page

@Positive
Scenario:Fleet step opens after valid organization details
Given the user has completed the organization step
Then the "Fleet & Vehicles" page should be displayed

Scenario: Verify current step and heading
Given the user has completed the organization step
Then "Fleet & Vehicles" should be marked as the current step
And the heading "Configure your fleet & vehicles" should be displayed

@Positive
Scenario Outline:Verify the tier selection
Given the user has completed the organization step
When the user clicks the "<tier>" tier
Then the "<tier>" should be selected
Then the Other tier should not be selected


Examples:
|tier          |
|36-50 Vehicles|
|20-35 Vehicles|
|Custom Fleet  |

@Positive 
Scenario: Verify the Add vehicle button functionality
Given the user has completed the organization step
When the user clicks "Add vehicle"
Then the "Add Starter Vehicle" popup should be displayed
And the following fields should be displayed
|Registration Plate|
|PowerTrain/Fuel type|
|Model    |
|Payload Capacity (Ton)|
|Body Type |
|Telematics Feed|

@Positive @addvehicle
Scenario Outline: Add a vehicle with valid details
Given the user has completed the organization step
When the user clicks "Add vehicle"
And the user enters registration plate "<plate>"
And the user selects fuel type "<fuel>"
And the user enters model "<model>"
And the user enters payload capacity "<payload>"
And the user selects body type "<body>"
And the user selects telematic feed "<telematics>"
And the user clicks "Save Vehicle"
Then popup should be closed
And the vehicle list should show "<plate>" with all the details

Examples:
|plate        |  fuel     |  model      | payload    | body     | telematics   |
|UNIQUE       |Diesel     |Tata Ace     |15          |Dry Van   |ACTIVE GPS    |

@Positive
Scenario: Cancel after filling the vehicle details
Given the user has completed the organization step
When the user clicks "Add vehicle"
Then the user fill all the vehicle details
And the user clicks "cancel"
Then the vehicle should not be added
When the user clicks "Add vehicle"
Then all the text should be empty

@negative @addvehicle
Scenario Outline: Add a vehicle with invalid details
Given the user has completed the organization step
When the user clicks "Add vehicle"
And the user enters registration plate "<plate>"
And the user selects fuel type "<fuel>"
And the user enters model "<model>"
And the user enters payload capacity "<payload>"
And the user selects body type "<body>"
And the user selects telematic feed "<telematics>"
And the user clicks "Save Vehicle"
Then the validation message should be displayed "<message>"
And the vehicle should not be added

Examples:
|plate        |  fuel     |  model      | payload    | body     | telematics   | message                  |
|             |Diesel     |Tata Ace     |15          |Dry Van   |ACTIVE GPS    |Please fill out this field|
| ghjnmbnm    |Diesel     |Tata Ace     |15          |Dry Van   |ACTIVE GPS    |Enter the valid details   |
| UNIQUE      |Diesel     |             |15          |Dry Van   |ACTIVE GPS    |Please fill out this field|
| UNIQUE      |Diesel     | Tata Ace    |            |Dry Van   |ACTIVE GPS    |Please fill out this field|
| UNIQUE      |Diesel     | $$$$        |15          |Dry Van   |ACTIVE GPS    |Enter the valid model    |

@Positive
Scenario: Verify the footer of the Fleet step
Given the user has completed the organization step
Then the back button should be displayed
And the text "step 2 of 4" should be displayed
And the "Continue to Users & Roles" button should be displayed

@Positive
Scenario: Navigate from the fleet step
Given the user has completed the organization step
When the user clicks "Continue to Users & Roles" button
Then the Users and roles page should be displayed

@Positive @bulkimport
Scenario: Import a valid file
Given the user has completed the organization step
When the user imports the file "fleet_import.csv"
Then the message "imported successfully" should be shown

@negative @bulkimport
Scenario: Import an invalid file
Given the user has completed the organization step
When the user imports the file "fleet_invalid.csv"
Then the message "duplicate registrationPlate in file" should be shown

@Positive @Downloadtemp
Scenario: Download the fleet template
Given the user has completed the organization step
When the user download the fleet template button
Then the template file should be downloaded