export function calculateMetricBMI(height, weight) {
    const heightInMeters = height / 100

    return weight / (heightInMeters ** 2)
}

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

export function getBMICategory(bmi) {
    if (bmi < 18.5) {
        return 'underweight'
    }

    if (bmi < 25) {
        return 'healthy weight'
    }

    if (bmi < 30) {
        return 'overweight'
    }

    return 'obese'
}

export function getMetricHealthyWeightRange(height) {
    const heightInMeters = height / 100
    const heightSquared = heightInMeters ** 2

    return {
        min: 18.5 * heightSquared,
        max: 24.9 * heightSquared
    }
}

export function getImperialHealthyWeightRange(feet, inches) {
    const totalInches = feet * 12 + Number(inches)
    const heightSquared = totalInches ** 2

    return {
        min: (18.5 * heightSquared) / 703,
        max: (24.9 * heightSquared) / 703
    }
}

export function convertPoundsToStones(totalPounds) {
    const roundedPounds = Math.round(totalPounds)

    return {
        stones: Math.floor(roundedPounds / 14),
        pounds: roundedPounds % 14
    }
}

export function formatBMI(bmi) {
    const roundedBMI = Number(bmi.toFixed(1))

    if (getBMICategory(bmi) !== getBMICategory(roundedBMI)) {
        return String(bmi)
    }

    return bmi.toFixed(1)
}