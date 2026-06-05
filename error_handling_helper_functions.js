// TODO: Create a function that validates user input
function validateInput(input) {
    if (typeof input !== "string") {
        throw new TypeError("input must be a string");
    }
    if (input.trim() === "") {
        throw new Error("Input cannot be empty");
    }
}


try {
    console.log(validateInput(" Hello World")); // "Hello World"
    console.log(validateInput(123)); // Throws TypeError
} catch (error) {
    console.error("Validation Error:", error.message);
}

// TODO: Create a function that demonstrates multiple error types 
function riskyOperation(value) {
    if (typeof value !== "number") {
        throw new TypeError("Value must be a number");
    }
    if (value < 0) {
        throw new RangeError("value cannot be negative");
    }
    return Math.sqrt(value);
}

try {
    console.log(riskyOperation(25)); // 5
    console.log(riskyOperation(-5)); // Throws RangeError
} catch (error) {
    if (error instanceof TypeError) {
        console.error("Type Error:", error.message);
    } else if (error instanceof RangeError) {
        console.error("Range Error:", error.message);
    } else {
        console.error("General Error:", error.message);
    }
}

// TODO: Create a collection of helper functions for string manipulation 
const stringHelpers = {
    capitalize: (str) => str.charAt(0).toUpperCase() + str.slice(1),
    reverse: (str) => str.split("").reverse().join(""),
    countWords: (str) => str.trim().split(/\s+/).length,
    isPalindrome: (str) => {
        const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, '');
        return cleaned === cleaned.split("").reverse().join("");
    }
};

console.log(stringHelpers.capitalize("hello"));
console.log(stringHelpers.reverse("world"));
console.log(stringHelpers.countWords("Hello world from JS"));
console.log(stringHelpers.isPalindrome("Racecar"));

// TODO: Create helper functions for array operations
const arrayHelpers = {
    unique: (arr) => [...new Set(arr)],
    sum: (arr) => arr.reduce((acc, num) => acc + num, 0),
    average: (arr) => arr.length ? arrayHelpers.sum(arr) / arr.length : 0,
    flatten: (arr) => arr.flat(Infinity),
    chunk: (arr, size) => {
        const result = [];
        for (let i = 0; i < arr.length; i += size) {
            result.push(arr.slice(i, i + size));
        }
        return result;
    }
};

console.log(arrayHelpers.unique([1, 2, 2, 3]));
console.log(arrayHelpers.sum([10, 20, 30]));
console.log(arrayHelpers.average([10, 20, 30]));
console.log(arrayHelpers.flatten([1, [2, [3, 4]]]));
console.log(arrayHelpers.chunk([1,2,3,4,5], 2))