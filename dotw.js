const dateInput = document.getElementById("date-input");
const calculateButton = document.getElementById("calculate-button");
const result = document.getElementById("result");

function leap_year(year) {
    if (year % 4 === 0) {
        if (year % 100 === 0) {
            if (year % 400 === 0) {
                return true;
            } else {
                return false;
            }
        } else {
            return true;
        }
    } else {
        return false;
    }
}


function day_of_the_year(date) {
    const month = Number(date.slice(2, 4));
    const day = Number(date.slice(0, 2));
    const year = Number(date.slice(4, 8));

    if (year < 1 || month < 1 || month > 12) {
        throw new Error("Please enter a valid date in DDMMYYYY format.");
    }

    let days_in_month;

    if (leap_year(year)) {
        days_in_month = [31, 29, 31, 30, 31, 30,
                         31, 31, 30, 31, 30, 31];
    } else {
        days_in_month = [31, 28, 31, 30, 31, 30,
                         31, 31, 30, 31, 30, 31];
    }

    if (day < 1 || day > days_in_month[month - 1]) {
        throw new Error("Please enter a valid date in DDMMYYYY format.");
    }

    return days_in_month.slice(0, month - 1).reduce(
        (total, days) => total + days, 0
    ) + day;
}


function century_code(date) {
    const century = Number(date.slice(4, 6));
    const num1 = century % 4;

    if (num1 === 0) {
        return 2;
    } else if (num1 === 1) {
        return 0;
    } else if (num1 === 2) {
        return 5;
    } else if (num1 === 3) {
        return 3;
    }
}


function days_after_doomsday(dayoftheyear, full_year) {
    let doomsdays;

    if (!leap_year(full_year)) {
        doomsdays = [3, 59, 73, 94, 129, 157,
                     192, 220, 248, 283, 311, 346];
    } else {
        doomsdays = [4, 60, 74, 95, 130, 158,
                     193, 221, 249, 284, 312, 347];
    }

    for (let n = 11; n >= 0; n--) {
        if (dayoftheyear >= doomsdays[n]) {
            return dayoftheyear - doomsdays[n];
        }
    }

    return dayoftheyear - doomsdays[0];
}


function calculate_dotw(date) {
    if (!/^\d{8}$/.test(date)) {
        throw new Error("Please enter a valid date in DDMMYYYY format.");
    }

    const dayoftheyear = day_of_the_year(date);
    const number_1 = century_code(date);

    const year = Number(date.slice(6, 8));
    const full_year = Number(date.slice(4, 8));

    const number_2 = Math.floor(year / 12);
    const number_3 = year % 12;
    const number_4 = Math.floor(number_3 / 4);

    const number_5 = days_after_doomsday(dayoftheyear, full_year);

    const total = number_1 + number_2 + number_3 + number_4 + number_5;

    // JavaScript handles negative remainders differently from Python.
    // This makes the result match Python's modulo behaviour.
    const number_6 = ((total % 7) + 7) % 7;

    const days = [
        "Sunday", "Monday", "Tuesday", "Wednesday",
        "Thursday", "Friday", "Saturday"
    ];

    return {
        leap_year: leap_year(full_year),
        day: days[number_6],
        day_of_year: dayoftheyear,
        century_code: number_1,
        year_product: number_2,
        year_remainder: number_3,
        year_quotient: number_4,
        days_after_doomsday: number_5
    };
}


function display_result() {
    const date = dateInput.value.trim();

    try {
        const data = calculate_dotw(date);

        result.innerHTML = `
            <h2>${data.day}</h2>
            <h3>Calculation breakdown</h3>
            <p>Leap year: ${data.leap_year ? "Yes" : "No"}</p>
            <p>Day of the year: ${data.day_of_year}</p>
            <p>Century code: ${data.century_code}</p>
            <p>Year product: ${data.year_product}</p>
            <p>Year remainder: ${data.year_remainder}</p>
            <p>Year quotient: ${data.year_quotient}</p>
            <p>Days after Doomsday: ${data.days_after_doomsday}</p>
        `;

    } catch (error) {
        result.textContent = error.message;
    }
}


calculateButton.addEventListener("click", display_result);

// Also allow the user to press Enter to calculate.
dateInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        display_result();
    }
});