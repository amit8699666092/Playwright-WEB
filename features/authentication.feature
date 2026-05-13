Feature: Authentication Module
    Scenario: User signup successfully
        When I click on Signup Login
        And I enter signup details
        And I register a new user
        Then I should see account created successfully
        