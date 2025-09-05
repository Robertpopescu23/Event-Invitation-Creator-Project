# Event Invitation Creator

This project is a dynamic, single-page web application that allows users to create a custom event invitation. Users can input event details into a form, and upon submission, the application generates a beautifully styled digital invitation card with the provided information.

## Features

-   **Dynamic Form:** A clean and user-friendly form to collect event details.
-   **Input Validation:** Checks to ensure all fields are filled before submission.
-   **Custom Alert Modal:** A styled, non-blocking alert message for validation errors.
-   **Dynamic Invitation Generation:** Generates a styled digital invitation card using the data submitted by the user.
-   **Responsive Design:** The layout is centered and designed to work well on various screen sizes.

## Technologies & Concepts Used

This project demonstrates a solid understanding of front-end web development fundamentals, including:

-   **HTML5:** For structuring the content.
-   **CSS3:** For styling the application.
    -   Flexbox for layout
    -   CSS Grid for form alignment
    -   Gradients (`linear-gradient`)
    -   Box Shadow & Rounded Corners (`box-shadow`, `border-radius`)
    -   Transitions for hover effects
    -   Pseudo-classes (`:focus`, `:hover`)
-   **JavaScript (ES6+):** For all client-side logic.
    -   DOM Manipulation
    -   Browser Events (submit, click)
    -   Form Validation
    -   Dynamic Element Creation & Styling

## Development Breakdown

The project was built incrementally by completing the following tasks:

-   **Task 01 & 02:** Set up the basic HTML structure with a heading and a form containing all necessary input fields (`eventName`, `eventDate`, `startTime`, `endTime`, `eventDescription`, `location`) and a submit button.

-   **Task 03:** Styled the main page with a full-screen linear gradient background (`#2c3e50` to `#3498db`).

-   **Task 04:** Created and centered a form container with a white background, rounded corners, and a `box-shadow` effect.

-   **Task 05 & 06:** Styled all form elements, including the main heading, input fields, and the submit button, to match the design specifications. This included custom colors, borders, and hover/focus effects.

-   **Task 07:** Implemented client-side form validation in JavaScript. If any field is empty, a custom-styled modal is dynamically created and displayed to the user, preventing form submission.

-   **Task 08:** Upon successful submission, the form is hidden, and the captured data is used to dynamically populate and display a new "digital invitation" section, styled to look like