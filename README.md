
# Frontend Mentor - Body Mass Index Calculator solution

This is a solution to the Body Mass Index Calculator challenge on [Frontend Mentor](https://www.frontendmentor.io/). Frontend Mentor challenges help developers improve their coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshots](#screenshots)
  - [Links](#links)
  - [Features](#features)
  - [Project statistics](#project-statistics)
  - [Lighthouse results](#lighthouse-results)
- [My process](#my-process)
  - [Built with](#built-with)
  - [Project structure](#project-structure)
  - [What I learned](#what-i-learned)
  - [Accessibility](#accessibility)
  - [Automated testing](#automated-testing)
  - [Code coverage](#code-coverage)
  - [Code refactoring](#code-refactoring)
  - [Performance optimization](#performance-optimization)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
  - [AI collaboration](#ai-collaboration)
- [Getting started](#getting-started)
- [Deployment](#deployment)
- [Author](#author)
- [Acknowledgments](#acknowledgments)

## Overview

### The challenge

Users should be able to:

- View the optimal layout depending on their device's screen size.
- See hover and focus states for interactive elements.
- Choose between metric and imperial measurement systems.
- Enter their height and weight.
- Calculate their Body Mass Index dynamically.
- View their BMI category.
- View their estimated healthy weight range.
- Receive validation feedback when entering invalid measurements.
- Navigate the calculator using the keyboard.
- Learn about BMI, healthy lifestyle habits, and the limitations of BMI.

This calculator is intended for educational purposes. BMI is a general screening indicator and does not provide a medical diagnosis or an individualized assessment of health.

### Screenshots

**Desktop**

![Desktop screenshot](./screenshots/desktop.png)

**Tablet**

![Tablet screenshot](./screenshots/tablet.png)

**Mobile**

![Mobile screenshot](./screenshots/mobile.png)

### Links

- Repository URL: [GitHub Repository](https://github.com/doomyhub229/32-body-mass-index-calculator)
- Live Site URL: [GitHub Pages](https://doomyhub229.github.io/32-body-mass-index-calculator/)

### Features

#### User interface

- Responsive mobile-first design.
- Mobile, tablet, and desktop layouts.
- Reusable React components.
- CSS custom properties and design tokens.
- Responsive CSS Grid and Flexbox layouts.
- Locally hosted Inter variable font.
- Optimized WOFF2 font format.
- Interactive radio buttons.
- Visible hover and keyboard focus states.
- Dynamic welcome and result states.

#### BMI calculator

- Metric measurement system.
- Imperial measurement system.
- Controlled React form inputs.
- Real-time BMI calculations.
- Automatic BMI classification.
- Dynamic healthy weight range calculations.
- Imperial weight conversion.
- Decimal measurement support.
- Automatic form reset when switching measurement systems.
- Conditional rendering based on the selected measurement system.
- Consistent BMI formatting near category boundaries.
- Invalid and incomplete measurement handling.

#### Form validation

- Positive number validation.
- Non-negative number validation.
- Whole-number validation for feet and stones.
- Imperial unit boundary validation.
- Zero total height and weight validation.
- Non-finite number validation.
- Dynamic validation messages.
- Accessible error descriptions.
- Automatic error removal after correcting measurements.

#### Accessibility

- Semantic HTML.
- Native radio buttons and number inputs.
- Accessible form names.
- Associated input labels.
- Semantic fieldsets and legends.
- Visually hidden labels and descriptions.
- Accessible measurement unit descriptions.
- Visible keyboard focus indicators.
- Dynamic screen reader announcements.
- Debounced result and error announcements.
- Timer cleanup.
- Outdated announcement removal.

#### Testing and code quality

- Vitest unit testing.
- React Testing Library component testing.
- Integration testing.
- Custom Hook testing.
- Fake timer testing.
- Boundary value testing.
- Edge case testing.
- Automated code coverage reports.
- ESLint.
- GitHub Actions CI/CD configuration.

### Project statistics

| Metric | Result |
|---|---:|
| Automated tests | 168 |
| Passing tests | 168/168 |
| Test suites | 7 |
| Statements coverage | 99.09% |
| Branch coverage | 99.29% |
| Functions coverage | 95.83% |
| Lines coverage | 99.06% |
| ESLint errors | 0 |
| ESLint warnings | 0 |
| Development commits before deployment preparation | 18 |
| Font size reduction | 59.3% |

These results represent the latest verified local testing and production build.

Coverage percentages refer to the tested BMI module rather than the entire application.


### Lighthouse results

The deployed application was audited using Google Chrome
Lighthouse 13.5.0 on December 14, 2026.

Both mobile and desktop audits achieved the maximum score
in all four categories.

| Category | Mobile | Desktop |
|---|---:|---:|
| Performance | 100/100 | 100/100 |
| Accessibility | 100/100 | 100/100 |
| Best Practices | 100/100 | 100/100 |
| SEO | 100/100 | 100/100 |
| **Average** | **100/100** | **100/100** |

#### Mobile performance metrics

| Metric | Result |
|---|---:|
| First Contentful Paint (FCP) | 1.3 s |
| Largest Contentful Paint (LCP) | 1.3 s |
| Total Blocking Time (TBT) | 0 ms |
| Cumulative Layout Shift (CLS) | 0.021 |
| Speed Index (SI) | 1.3 s |

#### Testing environment

- Lighthouse 13.5.0.
- Chromium 158.0.0.0.
- Simulated Moto G Power device.
- Slow 4G network throttling.
- Initial page load.
- Production deployment on GitHub Pages.

All recorded mobile performance metrics were within
the good performance range during the audit.

Lighthouse identified additional optimization opportunities,
including cache lifetimes, image delivery, explicit image
dimensions, and JavaScript delivery.

These results represent the recorded Lighthouse audits.
Scores may vary depending on the device, network conditions,
browser, and testing environment.

Automated accessibility scores do not guarantee full WCAG
compliance and do not replace manual accessibility testing.


## My process

### Built with

- Semantic HTML5 markup
- CSS3
- CSS custom properties
- CSS Design Tokens
- Flexbox
- CSS Grid
- Mobile-first workflow
- Responsive Media Queries
- JavaScript (ES6+)
- JSX
- [React](https://react.dev/)
- [Vite](https://vite.dev/)
- React Hooks
- Custom React Hooks
- [Vitest](https://vitest.dev/)
- [React Testing Library](https://testing-library.com/)
- Testing Library User Event
- Testing Library Jest DOM
- jsdom
- V8 Code Coverage
- ESLint
- Google Lighthouse
- FontTools
- Brotli
- WOFF2
- Git and GitHub
- GitHub Actions
- GitHub Pages
- Visual Studio Code

### Project structure

The application uses a feature-based architecture with separate presentation, business logic, validation, state management, and testing responsibilities.

The following tree shows the main project files. Component styles and individual assets are omitted for readability.

```text
32-body-mass-index-calculator/
├── .github/
│   └── workflows/
│       └── deploy.yml
├── public/
├── screenshots/
│   ├── desktop.png
│   ├── tablet.png
│   └── mobile.png
├── src/
│   ├── assets/
│   │   ├── fonts/
│   │   └── images/
│   ├── components/
│   │   ├── TipCard.jsx
│   │   └── LimitationCard.jsx
│   ├── features/
│   │   └── bmi/
│   │       ├── components/
│   │       │   ├── BMICalculator.jsx
│   │       │   ├── BMICalculator.test.jsx
│   │       │   ├── BMIResult.jsx
│   │       │   ├── BMIResult.test.jsx
│   │       │   ├── MeasurementInput.jsx
│   │       │   └── MeasurementInput.test.jsx
│   │       ├── hooks/
│   │       │   ├── useBMICalculator.js
│   │       │   ├── useBMICalculator.test.js
│   │       │   ├── useDebouncedValue.js
│   │       │   └── useDebouncedValue.test.js
│   │       └── utils/
│   │           ├── bmiCalculations.js
│   │           ├── bmiCalculations.test.js
│   │           ├── bmiValidation.js
│   │           └── bmiValidation.test.js
│   ├── styles/
│   │   ├── reset.css
│   │   ├── fonts.css
│   │   ├── tokens.css
│   │   └── global.css
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

### What I learned

This project helped me strengthen my understanding of React forms, state management, component architecture, business logic, accessibility, automated testing, and production optimization.

Unlike my previous e-commerce project, this application focuses more heavily on mathematical calculations, form validation, derived state, and automated testing.

#### React component architecture

I learned how to organize a React application into components with separate responsibilities.

The main application is composed of four sections:

```jsx
function App() {
    return (
        <main className="main">
            <HeroSection />
            <MeaningSection />
            <TipsSection />
            <LimitationsSection />
        </main>
    )
}
```

The BMI feature separates the calculator interface from reusable inputs, result presentation, state management, and mathematical utilities.

This makes the application easier to maintain, understand, extend, and test.

#### Controlled form inputs

I practiced managing form inputs using React state.

```jsx
<input
    type="number"
    name={name}
    value={value}
    onChange={onChange}
/>
```

React state acts as the single source of truth for the input values.

This allows validation and BMI calculations to update automatically whenever the user changes a measurement.

#### Consolidated state management

Instead of maintaining separate state variables for every measurement, I consolidated the measurements into a single object.

```jsx
const initialMeasurements = {
    height: '',
    weight: '',
    heightFeet: '',
    heightInches: '',
    weightStones: '',
    weightPounds: ''
}
```

```jsx
const [measurements, setMeasurements] =
    useState(initialMeasurements)
```

This reduced the complexity of managing multiple related form fields.

#### Dynamic property names

I learned how computed property names can update individual object properties dynamically.

```jsx
function handleMeasurementChange(event) {
    const { name, value } = event.target

    setMeasurements(previousMeasurements => ({
        ...previousMeasurements,
        [name]: value
    }))
}
```

This approach allows all six measurement inputs to share one event handler.

It also demonstrates immutable state updates and functional state updates.

#### Measurement systems

The calculator supports metric and imperial measurements.

```jsx
const [measurementSystem, setMeasurementSystem] =
    useState('metric')

const isMetric = measurementSystem === 'metric'
```

The selected measurement system determines which inputs are rendered.

```jsx
{isMetric ? (
    // Metric measurements
) : (
    // Imperial measurements
)}
```

Switching measurement systems resets the measurements and removes the previous BMI result.

#### Separating business logic

I learned how to extract mathematical calculations from React components into reusable JavaScript functions.

The metric BMI formula divides weight in kilograms by height in meters squared.

```js
export function calculateMetricBMI(height, weight) {
    const heightInMeters = height / 100

    return weight / heightInMeters ** 2
}
```

The imperial formula converts feet and stones into total inches and pounds.

```js
export function calculateImperialBMI(
    feet,
    inches,
    stones,
    pounds
) {
    const totalInches = feet * 12 + Number(inches)
    const totalPounds = stones * 14 + Number(pounds)

    return (totalPounds / totalInches ** 2) * 703
}
```

Keeping these functions independent of React makes them easier to reuse and test.

#### BMI classification

I implemented BMI classification using conditional statements.

```js
export function getBMICategory(bmi) {
    if (bmi < 18.5) return 'underweight'
    if (bmi < 25) return 'healthy weight'
    if (bmi < 30) return 'overweight'

    return 'obese'
}
```

| BMI range | Category |
|---|---|
| Below 18.5 | Underweight |
| 18.5 to below 25 | Healthy weight |
| 25 to below 30 | Overweight |
| 30 and above | Obese |

These general categories are intended for adults and have limitations.

BMI does not directly measure body fat, muscle mass, or overall health.

#### Healthy weight range

I implemented reusable functions to estimate a healthy weight range using BMI values from 18.5 to 24.9.

```js
export function getMetricHealthyWeightRange(height) {
    const heightInMeters = height / 100
    const heightSquared = heightInMeters ** 2

    return {
        min: 18.5 * heightSquared,
        max: 24.9 * heightSquared
    }
}
```

The imperial implementation converts the corresponding range into pounds and formats it using stones and pounds.

The displayed weight range is an estimate based on the selected BMI reference values, not an individualized medical recommendation.

#### Unit conversion

I practiced converting total pounds into stones and remaining pounds.

```js
export function convertPoundsToStones(totalPounds) {
    const roundedPounds = Math.round(totalPounds)

    return {
        stones: Math.floor(roundedPounds / 14),
        pounds: roundedPounds % 14
    }
}
```

This helped me understand mathematical rounding, integer division, and the modulo operator.

#### Form validation

I created reusable validation utilities instead of placing validation rules directly inside presentation components.

```js
export function isPositiveNumber(value) {
    if (
        typeof value !== 'string' &&
        typeof value !== 'number'
    ) return false

    if (String(value).trim() === '') return false

    const number = Number(value)

    return Number.isFinite(number) && number > 0
}
```

The validation system checks:

- Empty and incomplete measurements.
- Negative values.
- Zero total height and weight.
- Invalid numeric values.
- Infinity and NaN.
- Whole-number requirements.
- Imperial unit boundaries.

| Measurement | Validation rule |
|---|---|
| Metric height | Greater than zero |
| Metric weight | Greater than zero |
| Feet | Non-negative whole number |
| Inches | From zero to below 12 |
| Stones | Non-negative whole number |
| Pounds | From zero to below 14 |

For imperial measurements, total height and total weight must both be greater than zero.

An omitted imperial component is treated as zero when the corresponding total remains positive.

#### Custom Hooks

One of the most important concepts I practiced was extracting stateful logic into custom React hooks.

The `useBMICalculator` hook manages:

- Measurement system state.
- Measurement values.
- Form event handlers.
- Form reset behavior.
- Validation errors.
- BMI calculations.
- BMI classification.
- Healthy weight range formatting.

```jsx
const {
    measurementSystem,
    measurements,
    isMetric,
    errors,
    bmi,
    category,
    healthyWeightRange,
    handleMeasurementSystemChange,
    handleMeasurementChange
} = useBMICalculator()
```

The calculator component primarily focuses on rendering the user interface.

This improves separation of concerns and maintainability.

#### Derived state

I learned that not every calculated value needs its own React state variable.

BMI, category, validation results, and healthy weight range are derived from the current measurements.

Conceptually:

```js
const bmi = isValid
    ? calculateMetricBMI(height, weight)
    : null
```

These values are recalculated from their source data rather than synchronized through additional state variables.

This reduces duplicated state and unnecessary effects.

#### Side effects and cleanup functions

I used `useEffect` to manage timers for dynamic accessibility announcements.

```js
import { useEffect, useState } from 'react'

export function useDebouncedValue(value, delay = 700) {
    const [debouncedValue, setDebouncedValue] =
        useState(value)

    useEffect(() => {
        const timeoutId = setTimeout(() => {
            setDebouncedValue(value)
        }, delay)

        return () => clearTimeout(timeoutId)
    }, [value, delay])

    return debouncedValue
}
```

The cleanup function cancels outdated timers when the value changes or the component unmounts.

This helped me understand the relationship between React effects, browser timers, and component lifecycle behavior.

#### Debouncing

The calculator updates visual results immediately while delaying screen reader announcements.

A 700ms debounce reduces unnecessary announcements while the user is entering measurements.

The same custom hook is reused for BMI results and validation messages.

#### Accessible IDs with useId

I learned how React's `useId` hook can generate stable identifiers for accessible relationships.

```jsx
const titleId = useId()
```

```jsx
<h2 id={titleId}>
    Enter your details below
</h2>

<form aria-labelledby={titleId}>
    {/* Form controls */}
</form>
```

This associates the calculator form with its visible heading.

#### Accessible form descriptions

Each measurement input has an associated label and description.

```jsx
<input
    id={id}
    name={name}
    aria-invalid={Boolean(error)}
    aria-describedby={describedBy}
/>
```

```js
const describedBy = error
    ? `${id}-unit ${id}-error`
    : `${id}-unit`
```

The description includes the measurement unit and the validation error when one exists.

Abbreviated visual units are supplemented with complete accessible descriptions such as centimeters, kilograms, feet, inches, stones, and pounds.

#### Dynamic accessibility announcements

I implemented persistent ARIA live regions for dynamic content.

```jsx
<div
    className="visually-hidden"
    aria-live="polite"
    aria-atomic="true"
>
    {debouncedAnnouncement === announcement
        ? debouncedAnnouncement
        : ''}
</div>
```

This prevents outdated messages from remaining in the live region while the new announcement is being prepared.

The implementation is designed to announce updates without moving keyboard focus.

#### BMI precision and boundary consistency

During refactoring, I identified a potential inconsistency between the displayed BMI and its category.

For example, a BMI of 24.99 belongs to the healthy weight category, but rounding it to one decimal place produces 25.0.

I created a formatting utility that preserves the original precision when rounding would change the category.

```js
export function formatBMI(bmi) {
    const roundedBMI = Number(bmi.toFixed(1))

    if (
        getBMICategory(bmi) !==
        getBMICategory(roundedBMI)
    ) {
        return String(bmi)
    }

    return bmi.toFixed(1)
}
```

| Calculated BMI | Displayed BMI | Category |
|---:|---:|---|
| 18.49 | 18.49 | Underweight |
| 18.5 | 18.5 | Healthy weight |
| 23.148 | 23.1 | Healthy weight |
| 24.99 | 24.99 | Healthy weight |
| 25 | 25.0 | Overweight |
| 29.99 | 29.99 | Overweight |
| 30 | 30.0 | Obese |

The classification continues to use the unrounded value.

#### CSS custom properties and design system

I created reusable design tokens for colors, typography, spacing, gradients, font weights, and line heights.

```css
:root {
    --color-white: #ffffff;
    --color-grey-500: #5e6e85;
    --color-grey-300: #acc1de;
    --color-blue-900: #253347;
    --color-blue-500: #345ff6;
    --color-blue-300: #b3d3f1;
    --color-blue-100: #e1e7fe;
    --color-error: #b42318;

    --font-family-base: 'Inter', sans-serif;
}
```

Design tokens improve consistency and simplify maintenance.

#### Responsive layouts

I combined Flexbox and CSS Grid to implement the responsive design.

The application adapts its calculator layout, informational sections, lifestyle cards, and BMI limitation cards to different viewport sizes.

| Device | Viewport width |
|---|---|
| Mobile | Below 768px |
| Tablet | 768px–1023px |
| Desktop | 1024px and above |

The mobile-first workflow allows larger layouts to build on the base mobile styles.

### Accessibility

Accessibility was integrated throughout the development process.

Implemented accessibility features include:

- Semantic HTML elements.
- Logical heading hierarchy.
- Native form controls.
- Associated labels and inputs.
- Accessible form names.
- Semantic fieldsets and legends.
- Accessible measurement descriptions.
- Visible keyboard focus.
- Keyboard navigation.
- Radio button arrow-key navigation.
- `aria-labelledby`.
- `aria-describedby`.
- `aria-invalid`.
- `aria-hidden` for redundant decorative content.
- `aria-live` for dynamic announcements.
- `aria-atomic` for complete announcements.
- Debounced validation and result messages.
- Visually hidden accessible content.
- Responsive layouts and zoom considerations.

The project includes automated accessibility-related assertions using React Testing Library.

Manual browser and screen reader testing are also part of the quality assurance process.

Automated tests cannot confirm every aspect of real screen reader behavior or establish full WCAG compliance.

### Automated testing

This project introduced comprehensive automated testing with Vitest and React Testing Library.

I practiced three complementary testing approaches:

#### Unit testing

Unit tests verify mathematical functions and validation utilities independently of React.

```js
import { describe, expect, it } from 'vitest'
import { calculateMetricBMI } from './bmiCalculations'

describe('calculateMetricBMI', () => {
    it('calculates BMI using metric measurements', () => {
        expect(calculateMetricBMI(180, 75))
            .toBeCloseTo(23.15, 2)
    })
})
```

#### Parameterized testing

I used `it.each()` to test multiple inputs and category boundaries without duplicating test logic.

```js
it.each([
    [18.49, 'underweight'],
    [18.5, 'healthy weight'],
    [24.99, 'healthy weight'],
    [25, 'overweight'],
    [29.99, 'overweight'],
    [30, 'obese']
])('classifies BMI %s as %s', (bmi, category) => {
    expect(getBMICategory(bmi)).toBe(category)
})
```

#### Component and integration testing

React Testing Library verifies component behavior and user interactions.

```jsx
it('calculates metric BMI from user input', async () => {
    const user = userEvent.setup()

    render(<BMICalculator />)

    await user.type(
        screen.getByRole('spinbutton', { name: 'Height' }),
        '180'
    )

    await user.type(
        screen.getByRole('spinbutton', { name: 'Weight' }),
        '75'
    )

    expect(screen.getByText('23.1')).toBeVisible()
})
```

Integration tests use the real calculator components, validation functions, mathematical utilities, and custom hooks.

#### Custom Hook testing

I used `renderHook()` and `act()` to verify custom React hooks independently.

The tests cover:

- Initial state.
- State updates.
- Derived state.
- Measurement system changes.
- Form reset behavior.
- Validation errors.
- Debounced updates.
- Timer cancellation.
- Effect cleanup.

#### Fake timers

Vitest fake timers allow debounce behavior to be tested without waiting for real timeouts.

```js
vi.useFakeTimers()

act(() => {
    vi.advanceTimersByTime(700)
})
```

This makes timer-related tests deterministic and fast.

#### Testing results

| Test file | Tests | Status |
|---|---:|---|
| bmiCalculations.test.js | 33 | Passed |
| bmiValidation.test.js | 78 | Passed |
| BMICalculator.test.jsx | 13 | Passed |
| BMIResult.test.jsx | 14 | Passed |
| MeasurementInput.test.jsx | 12 | Passed |
| useBMICalculator.test.js | 12 | Passed |
| useDebouncedValue.test.js | 6 | Passed |
| **Total** | **168** | **Passed** |

All seven test suites passed during the latest local verification.

### Code coverage

Code coverage is measured using the Vitest V8 coverage provider.

| Coverage metric | Result |
|---|---:|
| Statements | 99.09% |
| Branches | 99.29% |
| Functions | 95.83% |
| Lines | 99.06% |

#### Coverage by file

| File | Statements | Branches | Functions | Lines |
|---|---:|---:|---:|---:|
| BMICalculator.jsx | 75% | 100% | 50% | 75% |
| BMIResult.jsx | 100% | 100% | 100% | 100% |
| MeasurementInput.jsx | 100% | 94.44% | 100% | 100% |
| useBMICalculator.js | 100% | 100% | 100% | 100% |
| useDebouncedValue.js | 100% | 100% | 100% | 100% |
| bmiCalculations.js | 100% | 100% | 100% | 100% |
| bmiValidation.js | 100% | 100% | 100% | 100% |

These results describe the files included in the coverage report.

High code coverage does not guarantee that every possible bug, browser behavior, or user interaction has been tested.

### Code refactoring

After completing the main functionality, I refactored the application to improve maintainability, accessibility, and performance.

The refactoring process included:

- Consolidating related form state into a single object.
- Replacing multiple input handlers with a shared handler.
- Extracting calculator logic into a custom hook.
- Separating mathematical functions from React components.
- Separating validation logic from presentation.
- Using derived state instead of duplicated state.
- Reusing accessible measurement input components.
- Reusing global accessibility utility classes.
- Extracting reusable debounce logic.
- Removing outdated accessibility announcements.
- Improving BMI precision near classification boundaries.
- Optimizing font assets.
- Excluding generated coverage files from ESLint.
- Adding regression tests.

Git commits were created throughout the development process to document independent implementation stages.

### Performance optimization

The largest asset in the original production build was the Inter variable TTF font.

I converted the font locally to WOFF2 using FontTools and Brotli.

#### Font optimization results

| Metric | Before | After |
|---|---:|---:|
| Font format | TTF | WOFF2 |
| Font size | 797.07 kB | 324.44 kB |
| Size saved | — | 472.63 kB |
| Size reduction | — | 59.3% |

The conversion preserves the original variable font without intentionally removing characters or font weights.

The original font license is retained.

```css
@font-face {
    font-family: 'Inter';
    src: url('../assets/fonts/Inter-VariableFont_slnt,wght.woff2')
        format('woff2');
    font-style: normal;
    font-weight: 100 900;
    font-display: swap;
}
```

#### Production build

| Asset | Size |
|---|---:|
| JavaScript | 240.92 kB |
| JavaScript (gzip) | 75.48 kB |
| CSS | 13.48 kB |
| CSS (gzip) | 2.91 kB |
| Inter WOFF2 font | 324.44 kB |
| WebP image | 33.54 kB |
| Logo SVG | 9.26 kB |

These values are taken from the latest verified local Vite build.

Actual network transfer sizes depend on hosting compression, caching, and browser behavior.

### Continued development

In future projects, I want to continue improving my knowledge of:

- Advanced React Hooks.
- Advanced Custom Hooks.
- React Router.
- Context API.
- useReducer.
- Global state management.
- REST API integration.
- Asynchronous JavaScript.
- Loading and error states.
- Advanced form handling.
- Schema-based validation.
- TypeScript.
- Advanced Vitest testing.
- React Testing Library.
- Mock Service Worker.
- Playwright.
- End-to-end testing.
- Automated accessibility testing.
- Manual screen reader testing.
- Web performance optimization.
- Scalable frontend architecture.
- Continuous Integration and Continuous Deployment.

Potential future improvements for this project include broader browser-level testing, additional extreme numeric input validation, and further refinement of healthy weight range presentation near BMI category boundaries.

My main goal is to become a professional Frontend Developer capable of building modern, responsive, accessible, tested, scalable, and maintainable web applications independently.

### Useful resources

- [React Documentation](https://react.dev/) - React components, hooks, and state management.
- [React Custom Hooks](https://react.dev/learn/reusing-logic-with-custom-hooks) - Reusable stateful logic.
- [React useEffect](https://react.dev/reference/react/useEffect) - Effects and cleanup functions.
- [React useId](https://react.dev/reference/react/useId) - Accessible identifiers.
- [MDN Web Docs](https://developer.mozilla.org/) - HTML, CSS, JavaScript, and browser APIs.
- [Vite Documentation](https://vite.dev/) - Development and production builds.
- [Vitest Documentation](https://vitest.dev/) - Automated testing.
- [Testing Library](https://testing-library.com/) - User-focused testing.
- [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/) - React component testing.
- [W3C Web Accessibility Initiative](https://www.w3.org/WAI/) - Web accessibility resources.
- [Google Lighthouse](https://developer.chrome.com/docs/lighthouse/) - Website auditing.
- [FontTools](https://fonttools.readthedocs.io/) - Font processing and conversion.
- [Frontend Mentor](https://www.frontendmentor.io/) - Practical frontend challenges.
- [GitHub Actions Documentation](https://docs.github.com/en/actions) - Automated workflows.
- [GitHub Pages Documentation](https://docs.github.com/en/pages) - Static website hosting.

### AI collaboration

I used ChatGPT as a learning assistant, technical mentor, implementation assistant, and code reviewer throughout this project.

The main purpose of AI collaboration was to improve my understanding of React, frontend architecture, testing, accessibility, and professional development workflows.

ChatGPT helped me with:

- Planning the development process.
- Analyzing project requirements.
- Creating a reusable design system.
- Organizing React components.
- Implementing responsive layouts.
- Understanding controlled form inputs.
- Consolidating React state.
- Implementing metric and imperial measurement systems.
- Separating mathematical business logic.
- Creating validation utilities.
- Creating reusable custom hooks.
- Understanding derived state.
- Improving accessible forms.
- Implementing dynamic accessibility announcements.
- Understanding effects and cleanup functions.
- Implementing debounce functionality.
- Writing unit tests.
- Writing component tests.
- Writing integration tests.
- Testing custom React hooks.
- Understanding fake timers.
- Debugging automated tests.
- Analyzing code coverage.
- Refactoring application logic.
- Optimizing font assets.
- Preparing Git commits.
- Configuring GitHub Actions.
- Preparing project documentation.

I followed a structured, step-by-step learning approach, implementing code, reviewing explanations, running tests, and validating changes locally.

AI provided code examples, complete components, utility functions, test suites, configuration files, and documentation when needed.

AI-generated suggestions required testing, review, and verification before being accepted into the project.

## Getting started

### Prerequisites

- Node.js 24.x
- npm
- Git

The project was developed using Node.js 24 and tested with Vite 8 and Vitest 5.

### Clone the repository

```bash
git clone https://github.com/doomyhub229/32-body-mass-index-calculator.git
```

Navigate to the project directory:

```bash
cd 32-body-mass-index-calculator
```

### Installation

Install the project dependencies:

```bash
npm ci
```

### Development server

Start the local development server:

```bash
npm run dev
```

Open the local URL displayed in the terminal.

### Available scripts

| Command | Description |
|---|---|
| npm run dev | Start the development server |
| npm run lint | Run ESLint |
| npm test | Run Vitest in interactive mode |
| npm run test:run | Run all tests once |
| npm run test:coverage | Generate a code coverage report |
| npm run build | Generate the production build |
| npm run preview | Preview the production build locally |

### Code quality

```bash
npm run lint -- --max-warnings=0
```

### Automated tests

```bash
npm run test:run
```

Expected results for the documented implementation:

```text
Test Files  7 passed (7)
Tests       168 passed (168)
```

### Code coverage

```bash
npm run test:coverage
```

The generated HTML coverage report is available at:

```text
coverage/index.html
```

The coverage directory is excluded from Git and ESLint.

### Production build

```bash
npm run build
```

The production files are generated inside the `dist` directory.

### Preview production build

```bash
npm run preview
```

Open the preview URL displayed in the terminal.

### Quality assurance

The application passed the following local checks before deployment preparation:

- 168 automated tests.
- Seven test suites.
- Code coverage generation.
- ESLint with zero errors and zero warnings.
- Production build generation.
- WOFF2 font integration.

## Deployment

The application is deployed using GitHub Pages and GitHub Actions.

### Vite configuration

The `base` property supports deployment inside the GitHub Pages repository subdirectory.

```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
    plugins: [react()],
    base: '/32-body-mass-index-calculator/'
})
```

### GitHub Actions workflow

The deployment workflow is located in:

```text
.github/workflows/deploy.yml
```

The configured workflow performs the following steps:

1. Checks out the repository.
2. Configures Node.js 24.
3. Installs project dependencies using npm ci.
4. Runs ESLint with zero warnings allowed.
5. Runs automated tests.
6. Generates the production build.
7. Configures GitHub Pages.
8. Uploads the production artifact.
9. Deploys the application.

Deployment depends on successful completion of the build and verification steps.

The workflow runs when changes are pushed to the `main` branch and can also be triggered manually.

### Live website

[GitHub Pages - BMI Calculator](https://doomyhub229.github.io/32-body-mass-index-calculator/)

The deployment status can be checked on the [GitHub Actions page](https://github.com/doomyhub229/32-body-mass-index-calculator/actions).

## Author

- Frontend Mentor - [@doomyhub229](https://www.frontendmentor.io/profile/doomyhub229)
- GitHub - [@doomyhub229](https://github.com/doomyhub229)

## Acknowledgments

Thanks to Frontend Mentor for providing realistic frontend development challenges and opportunities to practice modern web development.

Thanks to the maintainers of React, Vite, Vitest, Testing Library, and the open-source tools used throughout this project.

Special thanks to ChatGPT for providing technical explanations, implementation assistance, code reviews, debugging support, testing guidance, and refactoring assistance throughout the learning process.

---

Built with React, Vite, JavaScript, CSS, and Vitest.
