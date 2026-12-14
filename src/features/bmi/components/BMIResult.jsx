import './BMIResult.css'

import { useDebouncedValue } from '../hooks/useDebouncedValue'
import { formatBMI } from '../utils/bmiCalculations'

function BMIResult({ bmi, category, healthyWeightRange }) {
    const hasResult = bmi !== null
    const formattedBMI = hasResult ? formatBMI(bmi) : ''

    const announcement = hasResult
        ? `Your BMI is ${formattedBMI}. Your BMI category is ${category}. Your healthy weight range is ${healthyWeightRange}.`
        : 'BMI result is not available.'

    const debouncedAnnouncement = useDebouncedValue(announcement)

    return (
        <>
            <div
                className={`bmi-result${
                    hasResult ? ' bmi-result--active' : ''
                }`}
            >
                {hasResult ? (
                    <>
                        <div className="bmi-result__summary">
                            <h3 className="bmi-result__label">
                                Your BMI is...
                            </h3>

                            <p className="bmi-result__value">
                                {formattedBMI}
                            </p>
                        </div>

                        <p className="bmi-result__description">
                            Your BMI category is {category}. Your healthy
                            weight range is{' '}
                            <strong>{healthyWeightRange}.</strong>
                        </p>
                    </>
                ) : (
                    <>
                        <h3 className="bmi-result__title">
                            Welcome!
                        </h3>

                        <p className="bmi-result__description">
                            Enter your height and weight and you’ll see
                            your BMI result here.
                        </p>
                    </>
                )}
            </div>

            <div
                className="visually-hidden"
                aria-live="polite"
                aria-atomic="true"
            >
                {debouncedAnnouncement === announcement
                    ? debouncedAnnouncement
                    : ''}
            </div>
        </>
    )
}

export default BMIResult