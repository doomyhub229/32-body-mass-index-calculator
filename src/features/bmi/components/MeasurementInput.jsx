import './MeasurementInput.css'

function MeasurementInput({
    id,
    label,
    unit,
    value,
    onChange,
    hideLabel = false
}) {
    return (
        <div className="measurement-input">
            <label
                className={
                    hideLabel
                        ? 'visually-hidden'
                        : 'measurement-input__label'
                }
                htmlFor={id}
            >
                {label}
            </label>

            <div className="measurement-input__field">
                <input
                    className="measurement-input__control"
                    id={id}
                    name={id}
                    type="number"
                    placeholder="0"
                    min="0"
                    step="any"
                    aria-describedby={`${id}-unit`}
                    value={value}
                    onChange={onChange}
                />

                <span
                    className="measurement-input__unit"
                    id={`${id}-unit`}
                >
                    {unit}
                </span>
            </div>
        </div>
    )
}

export default MeasurementInput