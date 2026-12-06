import './BMIResult.css'

function BMIResult() {
    return (
        <div className="bmi-result">
            <h3 className="bmi-result__title">
                Welcome!
            </h3>

            <p className="bmi-result__description">
                Enter your height and weight and you’ll see
                your BMI result here
            </p>
        </div>
    )
}

export default BMIResult