export function isPositiveNumber(value) {
    if (typeof value !== 'string' && typeof value !== 'number') {
        return false
    }

    if (String(value).trim() === '') {
        return false
    }

    const number = Number(value)

    return Number.isFinite(number) && number > 0
}

export function isNonNegativeNumber(value) {
    if (typeof value !== 'string' && typeof value !== 'number') {
        return false
    }

    if (String(value).trim() === '') {
        return false
    }

    const number = Number(value)

    return Number.isFinite(number) && number >= 0
}

/* Metric validation */

export function validateMetricMeasurements(height, weight) {
    const errors = {}

    if (height !== '' && !isPositiveNumber(height)) {
        errors.height = 'Enter a valid height greater than zero.'
    }

    if (weight !== '' && !isPositiveNumber(weight)) {
        errors.weight = 'Enter a valid weight greater than zero.'
    }

    const isComplete = height !== '' && weight !== ''

    return {
        errors,
        isValid: isComplete && Object.keys(errors).length === 0
    }
}

/* Imperial validation */

export function validateImperialMeasurements(
    feet,
    inches,
    stones,
    pounds
) {
    const errors = {}

    if (
        feet !== '' &&
        (!isNonNegativeNumber(feet) || !Number.isInteger(Number(feet)))
    ) {
        errors.heightFeet = 'Enter a non-negative whole number.'
    }

    if (
        inches !== '' &&
        (!isNonNegativeNumber(inches) || Number(inches) >= 12)
    ) {
        errors.heightInches = 'Enter a value from 0 to less than 12.'
    }

    if (
        stones !== '' &&
        (!isNonNegativeNumber(stones) || !Number.isInteger(Number(stones)))
    ) {
        errors.weightStones = 'Enter a non-negative whole number.'
    }

    if (
        pounds !== '' &&
        (!isNonNegativeNumber(pounds) || Number(pounds) >= 14)
    ) {
        errors.weightPounds = 'Enter a value from 0 to less than 14.'
    }

    const hasHeight = feet !== '' || inches !== ''
    const hasWeight = stones !== '' || pounds !== ''

    const totalInches = Number(feet) * 12 + Number(inches)
    const totalPounds = Number(stones) * 14 + Number(pounds)

    if (
        hasHeight &&
        totalInches <= 0 &&
        !errors.heightFeet &&
        !errors.heightInches
    ) {
        errors.heightFeet = 'Total height must be greater than zero.'
    }

    if (
        hasWeight &&
        totalPounds <= 0 &&
        !errors.weightStones &&
        !errors.weightPounds
    ) {
        errors.weightStones = 'Total weight must be greater than zero.'
    }

    return {
        errors,
        isValid:
            hasHeight &&
            hasWeight &&
            Number.isFinite(totalInches) &&
            Number.isFinite(totalPounds) &&
            totalInches > 0 &&
            totalPounds > 0 &&
            Object.keys(errors).length === 0
    }
}