import './MeasurementInput.css'
import { useDebouncedValue } from '../hooks/useDebouncedValue'

const unitDescriptions = {
    cm: 'centimeters',
    kg: 'kilograms',
    ft: 'feet',
    in: 'inches',
    st: 'stones',
    lbs: 'pounds'
}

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

    const errorAnnouncement = error
        ? `${label}: ${error}`
        : ''

    const debouncedError = useDebouncedValue(errorAnnouncement)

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
                className={`measurement-input__field${error ? ' measurement-input__field--invalid' : ''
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
                    aria-hidden="true"
                >
                    {unit}
                </span>

                <span
                    className="visually-hidden"
                    id={`${id}-unit`}
                >
                    {unitDescriptions[unit] ?? unit}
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

            <div
                className="visually-hidden"
                aria-live="polite"
                aria-atomic="true"
            >
                {debouncedError === errorAnnouncement
                    ? debouncedError
                    : ''}
            </div>
        </div>
    )
}

export default MeasurementInput