@hub
Feature: RouteIQ Hub Selection

Background:
Given user is on the RouteIQ login page
When  user login with valid credentials
Then hub selection page should be displayed

@smoke @Positive
Scenario: Hub Page shows all details
Then signout button and heading should be visible
And atleast one hub should be listed
And every hub should show name and hub code
And exactly one hub should be marked as primary
And primary hub should be selected as default
Then launch operations dashboard button should be enabled


@Positive
Scenario: Launch dashboard wuth primary hub
When user clicks on launch operation dashboard button
Then dashboard should show the selected hub

@Positive
Scenario:Launch dashboard with non-primary hub
When user select the non-primary hub
And user clicks on launch operation dashboard button
Then dashboard should show the selected hub

@Positive
Scenario: User can signout from hub page
When user clicks the signout button
Then login page should be displayed

@negative
Scenario: Hub page cannot be opened after signout
When user clicks the signout button
Then login page should be displayed
When user opens the hub selection url directly
Then no hub should be diaplyed
When user clicks the back to login button
Then login page should be displayed

@negative
Scenario: Only one hub can be selected at a time 
Then selecting multiple hub at one login

@negative
Scenario: Back button after signout should not show hub page
When user clicks the signout button
Then login page should be displayed
When user press the browser back button
Then hub page should not be displayed