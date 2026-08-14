const digitsInput = document.getElementById("digits");
const calculateButton = document.getElementById("calculate");
const copyButton = document.getElementById("copy");

const result = document.getElementById("result");
const status = document.getElementById("status");


calculateButton.addEventListener("click", calculatePi);

copyButton.addEventListener("click", copyPi);


// Allow pressing Enter to calculate
digitsInput.addEventListener("keydown", (event) => {

    if (event.key === "Enter") {
        calculatePi();
    }

});


function calculatePi() {

    const digits = Number(digitsInput.value);


    // Validate input

    if (!Number.isInteger(digits) || digits < 1) {

        status.textContent =
            "Enter a positive whole number.";

        result.value = "";

        return;
    }


    // Prevent multiple calculations

    calculateButton.disabled = true;

    result.value = "";

    status.textContent = "Calculating π...";


    // Give the browser time to update the UI

    setTimeout(() => {

        try {

            // Start timer

            const startTime = performance.now();


            /*
             * Decimal.js precision is measured in
             * significant digits.
             *
             * We add a few guard digits so that
             * rounding does not affect the requested
             * result.
             */

            Decimal.set({
                precision: digits + 10
            });


            // Calculate π

            const pi = Decimal.acos(-1);


            // Convert π to a string

            let piString = pi.toFixed(digits);


            // Remove unnecessary trailing zeroes

            piString = piString.replace(/0+$/, "");


            // End timer

            const endTime = performance.now();

            const timeTaken =
                (endTime - startTime) / 1000;


            // Display result

            result.value = piString;


            status.textContent =
                `Calculated ${digits.toLocaleString()} digits in ` +
                `${formatTime(timeTaken)}`;


        } catch (error) {

            console.error(error);

            status.textContent =
                "An error occurred while calculating π.";

        }


        calculateButton.disabled = false;

    }, 50);

}


function formatTime(seconds) {

    if (seconds < 1) {

        return `${(seconds * 1000).toFixed(2)} ms`;

    }

    return `${seconds.toFixed(3)} seconds`;

}


async function copyPi() {

    if (!result.value) {

        return;

    }


    try {

        await navigator.clipboard.writeText(result.value);

        copyButton.textContent = "Copied!";


        setTimeout(() => {

            copyButton.textContent = "Copy π";

        }, 1500);


    } catch (error) {

        console.error(error);

        copyButton.textContent = "Copy failed";


        setTimeout(() => {

            copyButton.textContent = "Copy π";

        }, 1500);

    }

}