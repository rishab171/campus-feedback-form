# Campus Feedback - Assignment 2 Task 1

A static HTML/CSS/JavaScript website prepared for AWS Amplify Hosting.

## Required security features included
- Required-field validation
- Email-format validation
- Feedback length validation (10-300 characters)
- Safe output rendering using `textContent`
- Success and validation messages
- XSS test string is displayed as text rather than executed

## Test cases
1. Leave all fields empty and click Submit Feedback.
2. Enter an invalid email such as `student@`.
3. Submit valid name, email and feedback.
4. Enter `<script>alert("test")</script>` in Feedback and submit.
   It should appear literally in Submitted Feedback and no alert should execute.

## AWS Amplify
Upload these files to a GitHub repository and connect the repository to AWS Amplify Hosting.
