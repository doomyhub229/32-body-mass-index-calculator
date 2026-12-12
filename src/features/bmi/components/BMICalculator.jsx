import { useState } from 'react'

import './BMICalculator.css'
import BMIResult from './BMIResult'

import MeasurementInput from './MeasurementInput'

function BMICalculator() {

    const [measurementSystem, setMeasurementSystem] = useState('metric')
    const [height, setHeight] = useState('')
    const [weight, setWeight] = useState('')
    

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
                            checked={measurementSystem === 'metric'}
                            onChange={(event) => setMeasurementSystem(event.target.value)}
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
                            onChange={(event) => setMeasurementSystem(event.target.value)}
                        />
                        <label htmlFor="imperial">Imperial</label>
                    </div>
                </fieldset>

                <div className="bmi-calculator__measurements">
                    <MeasurementInput
                        id="height"
                        label="Height"
                        unit="cm"
                        value={height}
                        onChange={(event) => setHeight(event.target.value)}
                    />

                    <MeasurementInput
                        id="weight"
                        label="Weight"
                        unit="kg"
                        value={weight}
                        onChange={(event) => setWeight(event.target.value)}
                    />
                </div>
            </form>

            <BMIResult />
        </div>
    )
}

export default BMICalculator