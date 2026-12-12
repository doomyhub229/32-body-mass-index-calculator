import { useId } from 'react'

import './BMICalculator.css'

import BMIResult from './BMIResult'
import MeasurementInput from './MeasurementInput'
import { useBMICalculator } from '../hooks/useBMICalculator'

function BMICalculator() {
    const titleId = useId()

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

    return (
        <div className="bmi-calculator">
            <h2
                id={titleId}
                className="bmi-calculator__title"
            >
                Enter your details below
            </h2>

            <form
                className="bmi-calculator__form"
                aria-labelledby={titleId}
                onSubmit={(event) => event.preventDefault()}
                noValidate
            >
                <fieldset className="bmi-calculator__units">
                    <legend className="visually-hidden">
                        Measurement system
                    </legend>

                    <div className="bmi-calculator__unit">
                        <input
                            type="radio"
                            name="measurement-system"
                            id="metric"
                            value="metric"
                            checked={isMetric}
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
                            checked={!isMetric}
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
                                name="height"
                                label="Height"
                                unit="cm"
                                value={measurements.height}
                                onChange={handleMeasurementChange}
                                error={errors.height}
                            />

                            <MeasurementInput
                                id="weight"
                                name="weight"
                                label="Weight"
                                unit="kg"
                                value={measurements.weight}
                                onChange={handleMeasurementChange}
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
                                        name="heightFeet"
                                        label="Height (feet)"
                                        unit="ft"
                                        value={measurements.heightFeet}
                                        onChange={handleMeasurementChange}
                                        error={errors.heightFeet}
                                        step="1"
                                        hideLabel
                                    />

                                    <MeasurementInput
                                        id="height-inches"
                                        name="heightInches"
                                        label="Height (inches)"
                                        unit="in"
                                        value={measurements.heightInches}
                                        onChange={handleMeasurementChange}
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
                                        name="weightStones"
                                        label="Weight (stones)"
                                        unit="st"
                                        value={measurements.weightStones}
                                        onChange={handleMeasurementChange}
                                        error={errors.weightStones}
                                        step="1"
                                        hideLabel
                                    />

                                    <MeasurementInput
                                        id="weight-pounds"
                                        name="weightPounds"
                                        label="Weight (pounds)"
                                        unit="lbs"
                                        value={measurements.weightPounds}
                                        onChange={handleMeasurementChange}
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
                bmi={bmi}
                category={category}
                healthyWeightRange={healthyWeightRange}
            />
        </div>
    )
}

export default BMICalculator