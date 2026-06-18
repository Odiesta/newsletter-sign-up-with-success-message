# Frontend Mentor - Newsletter sign-up form with success message solution

This is a solution to the [Newsletter sign-up form with success message challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/newsletter-signup-form-with-success-message-3FC1AZbNrv). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Frontend Mentor - Newsletter sign-up form with success message solution](#frontend-mentor---newsletter-sign-up-form-with-success-message-solution)
  - [Table of contents](#table-of-contents)
  - [Overview](#overview)
    - [The challenge](#the-challenge)
    - [Screenshot](#screenshot)
    - [Links](#links)
  - [My process](#my-process)
    - [Built with](#built-with)
    - [What I learned](#what-i-learned)
      - [Web Components](#web-components)
      - [Modal component with methods](#modal-component-with-methods)
      - [Passing data to components](#passing-data-to-components)
      - [SASS organization with variables](#sass-organization-with-variables)
      - [CSS Grid for form layout](#css-grid-for-form-layout)
      - [Responsive layout with mobile-first](#responsive-layout-with-mobile-first)
      - [Form validation with native HTML](#form-validation-with-native-html)
    - [Continued development](#continued-development)
    - [Useful resources](#useful-resources)
    - [AI Collaboration](#ai-collaboration)
  - [Author](#author)

**Note: Delete this note and update the table of contents based on what sections you keep.**

## Overview

### The challenge

Users should be able to:

- Add their email and submit the form
- See a success message with their email after successfully submitting the form
- See form validation messages if:
  - The field is left empty
  - The email address is not formatted correctly
- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page

### Screenshot

![](./screenshot.png)

### Links

- Solution URL: [Frontendmentor](https://www.frontendmentor.io/solutions/newsletter-sign-up-form-using-web-component-sass-wYW9ehPUvN)
- Live Site URL: [Netlify](https://grand-tarsier-361e3c.netlify.app/)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- CSS Grid
- Mobile-first workflow
- **Web Components** (Custom HTML Elements) — Modal and Button components
- **SASS/SCSS** — with partials (`_variables.scss`, `_base.scss`, `_modal.scss`, etc.)
- Vanilla JavaScript

### What I learned

#### Web Components

This was my first time building with **Web Components** (custom HTML elements). I learned how to create reusable components by extending `HTMLElement` and registering them with `customElements.define()`.

I started by prototyping the modal in `sandbox.html` first — testing the HTML structure, styling, and behavior. Once it worked as expected, I moved it into the `components/` folder. This sandbox-first approach made it easier to catch issues early before integrating into the main project.

#### Modal component with methods

Inside the modal component, I created methods like `show()` and `hide()` to control visibility. I also used `observedAttributes` and `attributeChangedCallback()` to react when the email attribute was set. This kept all modal logic self-contained instead of cluttering `script.js`.

```js
class Modal extends HTMLElement {
  show() {
    // display the modal and overlay
  }
  hide() {
    // hide the modal and overlay
  }

  static get observedAttributes() {
    return ["email"];
  }

  attributeChangedCallback() {
    this.render();
  }
}
customElements.define("custom-modal", Modal);
```

#### Passing data to components

I learned to pass values into a custom element using `getAttribute()`. In the button component, the text label comes from an attribute:

```js
const text = this.getAttribute("text") || "Subscribe";
```

And for the modal, I pass the submitted email using `setAttribute()` from `script.js`:

```js
modal.setAttribute("email", userEmail.value);
```

#### SASS organization with variables

I practiced using predefined SASS variables (`$spacing-*`, `$blue-800`, `$red`, etc.) for consistent spacing and colors across all partials. This made the styles much easier to maintain and kept the design system consistent.

#### CSS Grid for form layout

I used CSS Grid inside the input container to position the label, error message, and input field onto a two-column grid — the error message sits in the second column on the same row as the label, while the input spans both columns below.

```css
.input__container {
  display: grid;
  grid-template-columns: 1fr auto;
}

.input__email-label {
  grid-column: 1;
  grid-row: 1;
}

.input__error-message {
  grid-column: 2;
  grid-row: 1;
  margin-left: auto;
}

.input__email {
  grid-column: 1 / -1;
  grid-row: 2;
}
```

#### Responsive layout with mobile-first

I used a mobile-first approach with `flex-direction: column` by default and switched to `flex-direction: row-reverse` on desktop to flip the image to the right side. This was a good exercise in thinking about layout at different breakpoints.

#### Form validation with native HTML

I used the browser's built-in `checkValidity()` method and the `type="email"` input to handle validation. The error message shows using a CSS sibling selector (`:invalid ~ .input__error-message`).

Managing form need more css than usual. i learn to use pseudo element such as active, focus, invalid, combining pseudo selector.

### Continued development

I want to keep practicing vanilla JavaScript to solidify my foundation before moving on to frameworks like React or Vue. Specifically:

- **More Web Components** — deeper understanding of lifecycle callbacks, slots, and template elements
- **Form validation** — building custom validation logic beyond native browser APIs
- **SASS** — exploring mixins, functions, and more advanced patterns to keep styles scalable
- **Accessibility** — improving keyboard navigation and screen reader support in custom components

### Useful resources

- [MDN Web Components Guide](https://developer.mozilla.org/en-US/docs/Web/API/Web_Components) — The official docs that helped me understand custom elements, lifecycle callbacks, and `observedAttributes`.
- [CSS-Tricks: A Complete Guide to Grid](https://css-tricks.com/snippets/css/complete-guide-grid/) — Helped me figure out the two-column grid layout for the label + error message positioning.
- [SASS Documentation](https://sass-lang.com/documentation/) — Reference for variables, `@use`, `@mixin`, and partials.
- [CSS-Tricks: A Complete Guide to Flexbox](https://css-tricks.com/snippets/css/a-guide-to-flexbox/) — Great visual guide for the responsive layout with `flex-direction: row-reverse`.

### AI Collaboration

- I use Github Copilot with Deepseek API for asking question. The price for asking question is very low.
- I use it to ask question and plan the javascript part before implement the javascript code, i avoid agent mode since it will give solution right away
- I use AI to help me write readme file

## Author

- Frontend Mentor - [@Odiesta](https://www.frontendmentor.io/profile/Odiesta)
- X - [@OdiestaS](https://www.x.com/OdiestaS)
