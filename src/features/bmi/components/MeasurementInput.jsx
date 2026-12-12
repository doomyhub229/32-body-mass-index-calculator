import './MeasurementInput.css'

function MeasurementInput({
    id,
    name = id,
    label,
    unit,
    value,
    onChange,
    hideLabel = false,
    error = '',
    max,
    step = 'any'
}) {
    const describedBy = error
        ? `${id}-unit ${id}-error`
        : `${id}-unit`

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

            <div
                className={`measurement-input__field${
                    error ? ' measurement-input__field--invalid' : ''
                }`}
            >
                <input
                    className="measurement-input__control"
                    id={id}
                    name={name}
                    type="number"
                    placeholder="0"
                    min="0"
                    max={max}
                    step={step}
                    value={value}
                    onChange={onChange}
                    aria-invalid={Boolean(error)}
                    aria-describedby={describedBy}
                />

                <span
                    className="measurement-input__unit"
                    id={`${id}-unit`}
                >
                    {unit}
                </span>
            </div>

            {error && (
                <p
                    className="measurement-input__error"
                    id={`${id}-error`}
                >
                    {error}
                </p>
            )}
        </div>
    )
}

export default MeasurementInput