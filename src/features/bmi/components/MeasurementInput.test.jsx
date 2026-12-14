// @vitest-environment jsdom

import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import '@testing-library/jest-dom/vitest'

import MeasurementInput from './MeasurementInput'

const defaultProps = {
    id: 'height',
    name: 'height',
    label: 'Height',
    unit: 'cm',
    value: '',
    onChange: vi.fn()
}

afterEach(() => {
    cleanup()
    vi.clearAllMocks()
})

describe('MeasurementInput', () => {
    it('renders an accessible input with its label', () => {
        render(<MeasurementInput {...defaultProps} />)

        expect(
            screen.getByRole('spinbutton', { name: 'Height' })
        ).toBeInTheDocument()
    })

    it('renders the measurement unit', () => {
        render(<MeasurementInput {...defaultProps} />)

        expect(screen.getByText('cm')).toBeVisible()
    })

    it('provides an accessible unit description', () => {
        render(<MeasurementInput {...defaultProps} />)

        expect(
            screen.getByRole('spinbutton')
        ).toHaveAccessibleDescription('centimeters')
    })

    it('renders a controlled input value', () => {
        render(
            <MeasurementInput {...defaultProps} value="180" />
        )

        expect(screen.getByRole('spinbutton')).toHaveValue(180)
    })

    it('calls onChange when the user enters a value', async () => {
        const user = userEvent.setup()
        const onChange = vi.fn()

        render(
            <MeasurementInput
                {...defaultProps}
                onChange={onChange}
            />
        )

        await user.type(screen.getByRole('spinbutton'), '1')

        expect(onChange).toHaveBeenCalledTimes(1)
    })

    it('marks a valid input as not invalid', () => {
        render(<MeasurementInput {...defaultProps} />)

        expect(
            screen.getByRole('spinbutton')
        ).toHaveAttribute('aria-invalid', 'false')
    })

    it('displays a validation error', () => {
        render(
            <MeasurementInput
                {...defaultProps}
                error="Enter a valid height."
            />
        )

        expect(
            screen.getByText('Enter a valid height.')
        ).toBeVisible()
    })

    it('marks an invalid input appropriately', () => {
        render(
            <MeasurementInput
                {...defaultProps}
                error="Enter a valid height."
            />
        )

        expect(
            screen.getByRole('spinbutton')
        ).toHaveAttribute('aria-invalid', 'true')
    })

    it('associates the error with the input', () => {
        render(
            <MeasurementInput
                {...defaultProps}
                error="Enter a valid height."
            />
        )

        expect(
            screen.getByRole('spinbutton')
        ).toHaveAccessibleDescription(
            'centimeters Enter a valid height.'
        )
    })

    it('preserves accessibility when the label is visually hidden', () => {
        render(
            <MeasurementInput
                {...defaultProps}
                hideLabel
            />
        )

        expect(
            screen.getByRole('spinbutton', { name: 'Height' })
        ).toBeInTheDocument()

        expect(screen.getByText('Height'))
            .toHaveClass('visually-hidden')
    })

    it('supports custom step and maximum values', () => {
        render(
            <MeasurementInput
                {...defaultProps}
                step="1"
                max="12"
            />
        )

        const input = screen.getByRole('spinbutton')

        expect(input).toHaveAttribute('step', '1')
        expect(input).toHaveAttribute('max', '12')
    })

    it('supports keyboard focus', async () => {
        const user = userEvent.setup()

        render(<MeasurementInput {...defaultProps} />)

        await user.tab()

        expect(screen.getByRole('spinbutton')).toHaveFocus()
    })
})