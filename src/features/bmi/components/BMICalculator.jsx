import './BMICalculator.css'
import BMIResult from './BMIResult'

import MeasurementInput from './MeasurementInput'

function BMICalculator() {
    return (
        <div className="bmi-calculator">
            <h2 className="bmi-calculator__title">
                Enter your details below
            </h2>

            <form className="bmi-calculator__form">
                <fieldset className="bmi-calculator__units">
                    <legend>Measurement system</legend>

                    <div className="bmi-calculator__unit">
                        <input
                            type="radio"
                            name="measurement-system"
                            id="metric"
                            value="metric"
                            defaultChecked
                        />
                        <label htmlFor="metric">Metric</label>
                    </div>

                    <div className="bmi-calculator__unit">
                        <input
                            type="radio"
                            name="measurement-system"
                            id="imperial"
                            value="imperial"
                        />
                        <label htmlFor="imperial">Imperial</label>
                    </div>
                </fieldset>

                <div className="bmi-calculator__measurements">
                    <MeasurementInput
                        id="height"
                        label="Height"
                        unit="cm"
                    />

                    <MeasurementInput
                        id="weight"
                        label="Weight"
                        unit="kg"
                    />
                </div>
            </form>

            <BMIResult />
        </div>
    )
}

export default BMICalculator