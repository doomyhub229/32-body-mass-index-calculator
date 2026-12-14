// @vitest-environment jsdom

import { afterEach, describe, expect, it } from 'vitest'

import {
    cleanup,
    render,
    screen
} from '@testing-library/react'

import userEvent from '@testing-library/user-event'
import '@testing-library/jest-dom/vitest'

import BMICalculator from './BMICalculator'

afterEach(cleanup)

describe('BMICalculator integration', () => {
    it('renders an accessible calculator form', () => {
        render(<BMICalculator />)

        expect(
            screen.getByRole('form', {
                name: 'Enter your details below'
            })
        ).toBeInTheDocument()
    })

    it('uses the metric system by default', () => {
        render(<BMICalculator />)

        expect(
            screen.getByRole('radio', { name: 'Metric' })
        ).toBeChecked()

        expect(
            screen.getByRole('radio', { name: 'Imperial' })
        ).not.toBeChecked()
    })

    it('renders metric measurement inputs', () => {
        render(<BMICalculator />)

        expect(
            screen.getByRole('spinbutton', { name: 'Height' })
        ).toBeInTheDocument()

        expect(
            screen.getByRole('spinbutton', { name: 'Weight' })
        ).toBeInTheDocument()
    })

    it('renders the initial welcome state', () => {
        render(<BMICalculator />)

        expect(
            screen.getByRole('heading', { name: 'Welcome!' })
        ).toBeInTheDocument()
    })

    it('calculates metric BMI from user input', async () => {
        const user = userEvent.setup()

        render(<BMICalculator />)

        await user.type(
            screen.getByRole('spinbutton', { name: 'Height' }),
            '180'
        )

        await user.type(
            screen.getByRole('spinbutton', { name: 'Weight' }),
            '75'
        )

        expect(screen.getByText('23.1')).toBeVisible()

        expect(
            screen.getByText(
                /your BMI category is healthy weight/i,
                { selector: 'p' }
            )
        ).toBeVisible()
    })

    it('does not calculate BMI for incomplete measurements', async () => {
        const user = userEvent.setup()

        render(<BMICalculator />)

        await user.type(
            screen.getByRole('spinbutton', { name: 'Height' }),
            '180'
        )

        expect(
            screen.getByRole('heading', { name: 'Welcome!' })
        ).toBeInTheDocument()
    })

    it('renders imperial measurement inputs', async () => {
        const user = userEvent.setup()

        render(<BMICalculator />)

        await user.click(
            screen.getByRole('radio', { name: 'Imperial' })
        )

        expect(
            screen.getByRole('spinbutton', {
                name: 'Height (feet)'
            })
        ).toBeInTheDocument()

        expect(
            screen.getByRole('spinbutton', {
                name: 'Height (inches)'
            })
        ).toBeInTheDocument()

        expect(
            screen.getByRole('spinbutton', {
                name: 'Weight (stones)'
            })
        ).toBeInTheDocument()

        expect(
            screen.getByRole('spinbutton', {
                name: 'Weight (pounds)'
            })
        ).toBeInTheDocument()
    })

    it('calculates imperial BMI from user input', async () => {
        const user = userEvent.setup()

        render(<BMICalculator />)

        await user.click(
            screen.getByRole('radio', { name: 'Imperial' })
        )

        await user.type(
            screen.getByRole('spinbutton', {
                name: 'Height (feet)'
            }),
            '5'
        )

        await user.type(
            screen.getByRole('spinbutton', {
                name: 'Height (inches)'
            }),
            '11'
        )

        await user.type(
            screen.getByRole('spinbutton', {
                name: 'Weight (stones)'
            }),
            '11'
        )

        await user.type(
            screen.getByRole('spinbutton', {
                name: 'Weight (pounds)'
            }),
            '11'
        )

        expect(screen.getByText('23.0')).toBeVisible()
    })

    it('resets measurements when switching systems', async () => {
        const user = userEvent.setup()

        render(<BMICalculator />)

        await user.type(
            screen.getByRole('spinbutton', { name: 'Height' }),
            '180'
        )

        await user.type(
            screen.getByRole('spinbutton', { name: 'Weight' }),
            '75'
        )

        expect(screen.getByText('23.1')).toBeVisible()

        await user.click(
            screen.getByRole('radio', { name: 'Imperial' })
        )

        expect(
            screen.getByRole('heading', { name: 'Welcome!' })
        ).toBeInTheDocument()

        await user.click(
            screen.getByRole('radio', { name: 'Metric' })
        )

        expect(
            screen.getByRole('spinbutton', { name: 'Height' })
        ).toHaveValue(null)

        expect(
            screen.getByRole('spinbutton', { name: 'Weight' })
        ).toHaveValue(null)
    })

    it('displays a validation error for zero height', async () => {
        const user = userEvent.setup()

        render(<BMICalculator />)

        const heightInput = screen.getByRole('spinbutton', {
            name: 'Height'
        })

        await user.type(heightInput, '0')

        expect(heightInput)
            .toHaveAttribute('aria-invalid', 'true')

        expect(
            screen.getByText(
                'Enter a valid height greater than zero.'
            )
        ).toBeVisible()
    })

    it('clears validation errors after correcting input', async () => {
        const user = userEvent.setup()

        render(<BMICalculator />)

        const heightInput = screen.getByRole('spinbutton', {
            name: 'Height'
        })

        await user.type(heightInput, '0')
        await user.clear(heightInput)
        await user.type(heightInput, '180')

        expect(heightInput)
            .toHaveAttribute('aria-invalid', 'false')

        expect(
            screen.queryByText(
                'Enter a valid height greater than zero.'
            )
        ).not.toBeInTheDocument()
    })

    it('rejects inches outside the permitted range', async () => {
        const user = userEvent.setup()

        render(<BMICalculator />)

        await user.click(
            screen.getByRole('radio', { name: 'Imperial' })
        )

        const inchesInput = screen.getByRole('spinbutton', {
            name: 'Height (inches)'
        })

        await user.type(inchesInput, '12')

        expect(inchesInput)
            .toHaveAttribute('aria-invalid', 'true')

        expect(
            screen.getByText('Enter a value from 0 to less than 12.')
        ).toBeVisible()
    })

    it('supports keyboard navigation through the form', async () => {
        const user = userEvent.setup()

        render(<BMICalculator />)

        await user.tab()

        expect(
            screen.getByRole('radio', { name: 'Metric' })
        ).toHaveFocus()

        await user.tab()

        expect(
            screen.getByRole('spinbutton', { name: 'Height' })
        ).toHaveFocus()

        await user.tab()

        expect(
            screen.getByRole('spinbutton', { name: 'Weight' })
        ).toHaveFocus()
    })
})