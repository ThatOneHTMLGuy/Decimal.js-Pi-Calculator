# π Calculator

A simple high-precision Pi (π) Calculator built with HTML, CSS, and JavaScript, using the Decimal.js library for arbitrary-precision decimal calculations.

# Features

- Calculate a custom number of digits of π.
- Uses Decimal.js for high-precision arithmetic.
- Uses "Decimal.acos(-1)" to calculate π.
- Shows the calculation time.
- Shows the number of digits calculated.
- Copy the calculated π value with one button.
- Press Enter to start the calculation.
- Responsive design for mobile and desktop.
- Dark-themed interface.
- No build tools required.

# Technologies Used

- HTML
- CSS
- JavaScript
- Decimal.js

# Project Structure

```text
Pi Calculator/
├── index.html
├── style.css
└── script.js
```

# How to Use

1. Open "index.html" in a modern web browser.
2. Enter the number of digits of π you want to calculate.
3. Press Calculate π.
4. Wait for the calculation to finish.
5. The calculated value of π will appear in the text box.
6. Press Copy π to copy the result to your clipboard.

You can also press Enter after entering the number of digits.

# Example

If you enter:

100

The calculator produces:

3.14159265358979323846264338327950288419716939937510...

The status will display something similar to:

Calculated 100 digits in 0.02 seconds

The calculation time depends on your device and browser.

# 🔴 Live Demo
- __[Decimal.js Pi Calculator](https://thatonehtmlguy.github.io/Decimal.js-Pi-Calculator/)__

# Decimal.js

This project uses Decimal.js to perform arbitrary-precision decimal calculations.

The library is loaded in "index.html":

```html
<script src="https://cdnjs.cloudflare.com/ajax/libs/decimal.js/10.4.3/decimal.min.js"></script>
```

The requested precision is configured dynamically:

```js
Decimal.set({
    precision: digits + 10
});
```

The calculator then calculates π using:

```js
const pi = Decimal.acos(-1);
```

Extra precision is used internally to reduce rounding problems.

# Precision Limitations

Although Decimal.js supports arbitrary-precision decimal arithmetic, this calculator is not designed for unlimited digits.

Very large precision requests can result in:

[DecimalError] precision limit exceeded

Performance also decreases as the requested number of digits increases.

For extremely large calculations, a specialised π implementation using algorithms such as binary-splitting Chudnovsky can provide significantly better performance.

# Copy Feature

The Copy π button uses the browser's Clipboard API:

```js
navigator.clipboard.writeText(result.value);
```

After successfully copying the result, the button temporarily changes to:

Copied!

# Timing

The calculator uses the browser's high-resolution timer:

```js
performance.now()
```

The result is displayed in milliseconds for very fast calculations and seconds for longer calculations.

Example:

Calculated 1,000 digits in 12.35 ms

# Browser Compatibility

The project requires a modern browser with support for:

- JavaScript
- Decimal.js
- "async/await"
- "navigator.clipboard"
- "performance.now()"

Modern versions of Chrome, Edge, Firefox, and Safari should support the required features.

# Internet Requirement

The current version loads Decimal.js from cdnjs, so an internet connection is required to load the library.

For completely offline use, download "decimal.min.js" and place it inside the project folder.

The structure would then become:

```text
Pi Calculator/
├── index.html
├── style.css
├── script.js
└── decimal.min.js
```

Then replace the CDN script with:

```html
<script src="decimal.min.js"></script>
```

# Future Improvements

Possible improvements include:

- Faster π algorithms.
- Binary-splitting Chudnovsky implementation.
- Web Workers for calculations without freezing the UI.
- Progress indicators for very large calculations.
- Download π as a ".txt" file.
- Calculation history.
- Automatic digit-limit detection.
- Better handling of extremely large precision values.
