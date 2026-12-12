import { useState } from 'react'

import './BMICalculator.css'
import BMIResult from './BMIResult'
import MeasurementInput from './MeasurementInput'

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

function BMICalculator() {
    const [measurementSystem, setMeasurementSystem] = useState('metric')

    // Metric state

    const [height, setHeight] = useState('')
    const [weight, setWeight] = useState('')

    // Imperial state

    const [heightFeet, setHeightFeet] = useState('')
    const [heightInches, setHeightInches] = useState('')
    const [weightStones, setWeightStones] = useState('')
    const [weightPounds, setWeightPounds] = useState('')

    // Measurement reset

    function resetMeasurements() {
        setHeight('')
        setWeight('')
        setHeightFeet('')
        setHeightInches('')
        setWeightStones('')
        setWeightPounds('')
    }

    // Event handlers

    function handleMeasurementSystemChange(event) {
        const nextSystem = event.target.value

        if (nextSystem === measurementSystem) return

        setMeasurementSystem(nextSystem)
        resetMeasurements()
    }

    function handleHeightChange(event) {
        setHeight(event.target.value)
    }

    function handleWeightChange(event) {
        setWeight(event.target.value)
    }

    function handleHeightFeetChange(event) {
        setHeightFeet(event.target.value)
    }

    function handleHeightInchesChange(event) {
        setHeightInches(event.target.value)
    }

    function handleWeightStonesChange(event) {
        setWeightStones(event.target.value)
    }

    function handleWeightPoundsChange(event) {
        setWeightPounds(event.target.value)
    }

    // Measurement validation

    const isMetric = measurementSystem === 'metric'

    const { errors, isValid } = isMetric
        ? validateMetricMeasurements(height, weight)
        : validateImperialMeasurements(
            heightFeet,
            heightInches,
            weightStones,
            weightPounds
        )

    // Derived BMI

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

    // Healthy weight range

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

    return (
        <div className="bmi-calculator">
            <h2 className="bmi-calculator__title">
                Enter your details below
            </h2>

            <form
                className="bmi-calculator__form"
                onSubmit={(event) => event.preventDefault()}
                noValidate
            >
                <fieldset className="bmi-calculator__units">
                    <legend>Measurement system</legend>

                    <div className="bmi-calculator__unit">
                        <input
                            type="radio"
                            name="measurement-system"
                            id="metric"
                            value="metric"
                            checked={measurementSystem === 'metric'}
                            onChange={handleMeasurementSystemChange}
                        />
                        <label htmlFor="metric">Metric</label>
                    </div>

                    <div className="bmi-calculator__unit">
                        <input
                            type="radio"
                            name="measurement-system"
                            id="imperial"
                            value="imperial"
                            checked={measurementSystem === 'imperial'}
                            onChange={handleMeasurementSystemChange}
                        />
                        <label htmlFor="imperial">Imperial</label>
                    </div>
                </fieldset>

                <div
                    className={`bmi-calculator__measurements bmi-calculator__measurements--${measurementSystem}`}
                >
                    {isMetric ? (
                        <>
                            <MeasurementInput
                                id="height"
                                label="Height"
                                unit="cm"
                                value={height}
                                onChange={handleHeightChange}
                                error={errors.height}
                            />

                            <MeasurementInput
                                id="weight"
                                label="Weight"
                                unit="kg"
                                value={weight}
                                onChange={handleWeightChange}
                                error={errors.weight}
                            />
                        </>
                    ) : (
                        <>
                            <fieldset className="bmi-calculator__group">
                                <legend className="bmi-calculator__group-label">
                                    Height
                                </legend>

                                <div className="bmi-calculator__pair">
                                    <MeasurementInput
                                        id="height-feet"
                                        label="Height (feet)"
                                        unit="ft"
                                        value={heightFeet}
                                        onChange={handleHeightFeetChange}
                                        error={errors.heightFeet}
                                        step="1"
                                        hideLabel
                                    />

                                    <MeasurementInput
                                        id="height-inches"
                                        label="Height (inches)"
                                        unit="in"
                                        value={heightInches}
                                        onChange={handleHeightInchesChange}
                                        error={errors.heightInches}
                                        hideLabel
                                    />
                                </div>
                            </fieldset>

                            <fieldset className="bmi-calculator__group">
                                <legend className="bmi-calculator__group-label">
                                    Weight
                                </legend>

                                <div className="bmi-calculator__pair">
                                    <MeasurementInput
                                        id="weight-stones"
                                        label="Weight (stones)"
                                        unit="st"
                                        value={weightStones}
                                        onChange={handleWeightStonesChange}
                                        error={errors.weightStones}
                                        step="1"
                                        hideLabel
                                    />

                                    <MeasurementInput
                                        id="weight-pounds"
                                        label="Weight (pounds)"
                                        unit="lbs"
                                        value={weightPounds}
                                        onChange={handleWeightPoundsChange}
                                        error={errors.weightPounds}
                                        hideLabel
                                    />
                                </div>
                            </fieldset>
                        </>
                    )}
                </div>
            </form>

            <BMIResult
                bmi={hasResult ? bmi : null}
                category={category}
                healthyWeightRange={formattedWeightRange}
            />
        </div>
    )
}

export default BMICalculator