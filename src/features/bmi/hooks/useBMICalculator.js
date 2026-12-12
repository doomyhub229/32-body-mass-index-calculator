import { useState } from 'react'

import {
    calculateMetricBMI,
    calculateImperialBMI,
    getBMICategory,
    getMetricHealthyWeightRange,
    getImperialHealthyWeightRange,
    convertPoundsToStones
} from '../utils/bmiCalculations'

import {
    validateMetricMeasurements,
    validateImperialMeasurements
} from '../utils/bmiValidation'

/* Initial measurements */

const initialMeasurements = {
    height: '',
    weight: '',
    heightFeet: '',
    heightInches: '',
    weightStones: '',
    weightPounds: ''
}

/* Custom Hook */

export function useBMICalculator() {
    const [measurementSystem, setMeasurementSystem] = useState('metric')
    const [measurements, setMeasurements] = useState(initialMeasurements)

    const {
        height,
        weight,
        heightFeet,
        heightInches,
        weightStones,
        weightPounds
    } = measurements

    /* Event handlers */

    function resetMeasurements() {
        setMeasurements({ ...initialMeasurements })
    }

    function handleMeasurementSystemChange(event) {
        const nextSystem = event.target.value

        if (nextSystem === measurementSystem) return

        setMeasurementSystem(nextSystem)
        resetMeasurements()
    }

    function handleMeasurementChange(event) {
        const { name, value } = event.target

        setMeasurements((previousMeasurements) => ({
            ...previousMeasurements,
            [name]: value
        }))
    }

    /* Measurement validation */

    const isMetric = measurementSystem === 'metric'

    const { errors, isValid } = isMetric
        ? validateMetricMeasurements(height, weight)
        : validateImperialMeasurements(
            heightFeet,
            heightInches,
            weightStones,
            weightPounds
        )

    /* Derived BMI */

    const calculatedBMI = isValid
        ? isMetric
            ? calculateMetricBMI(height, weight)
            : calculateImperialBMI(
                heightFeet,
                heightInches,
                weightStones,
                weightPounds
            )
        : null

    const bmi =
        Number.isFinite(calculatedBMI) && calculatedBMI > 0
            ? calculatedBMI
            : null

    const category = bmi !== null
        ? getBMICategory(bmi)
        : null

    /* Healthy weight range */

    const healthyWeightRange = bmi !== null
        ? isMetric
            ? getMetricHealthyWeightRange(height)
            : getImperialHealthyWeightRange(
                heightFeet,
                heightInches
            )
        : null

    let formattedWeightRange = ''

    if (
        healthyWeightRange &&
        Number.isFinite(healthyWeightRange.min) &&
        Number.isFinite(healthyWeightRange.max)
    ) {
        if (isMetric) {
            formattedWeightRange =
                `${healthyWeightRange.min.toFixed(1)}kg - ${healthyWeightRange.max.toFixed(1)}kg`
        } else {
            const min = convertPoundsToStones(healthyWeightRange.min)
            const max = convertPoundsToStones(healthyWeightRange.max)

            formattedWeightRange =
                `${min.stones}st ${min.pounds}lbs - ${max.stones}st ${max.pounds}lbs`
        }
    }

    const hasResult = bmi !== null && formattedWeightRange !== ''

    /* Public Hook API */

    return {
        measurementSystem,
        measurements,
        isMetric,
        errors,
        bmi: hasResult ? bmi : null,
        category: hasResult ? category : null,
        healthyWeightRange: formattedWeightRange,
        handleMeasurementSystemChange,
        handleMeasurementChange
    }
}