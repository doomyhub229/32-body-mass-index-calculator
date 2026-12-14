// @vitest-environment jsdom

import {
    afterEach,
    describe,
    expect,
    it,
    vi
} from 'vitest'

import {
    act,
    cleanup,
    render,
    screen
} from '@testing-library/react'

import '@testing-library/jest-dom/vitest'

import BMIResult from './BMIResult'

const emptyResult = {
    bmi: null,
    category: null,
    healthyWeightRange: ''
}

const validResult = {
    bmi: 23.148,
    category: 'healthy weight',
    healthyWeightRange: '59.9kg - 80.7kg'
}

afterEach(() => {
    cleanup()
    vi.useRealTimers()
})

describe('BMIResult', () => {
    it('renders the welcome state', () => {
        render(<BMIResult {...emptyResult} />)

        expect(
            screen.getByRole('heading', { name: 'Welcome!' })
        ).toBeInTheDocument()
    })

    it('renders instructions when BMI is unavailable', () => {
        render(<BMIResult {...emptyResult} />)

        expect(
            screen.getByText(/enter your height and weight/i)
        ).toBeInTheDocument()
    })

    it('renders a formatted BMI result', () => {
        render(<BMIResult {...validResult} />)

        expect(screen.getByText('23.1')).toBeVisible()
    })

    it('renders the BMI category', () => {
        render(<BMIResult {...validResult} />)

        expect(
            screen.getByText(
                /your BMI category is healthy weight/i,
                { selector: 'p' }
            )
        ).toBeVisible()
    })

    it('renders the healthy weight range', () => {
        render(<BMIResult {...validResult} />)

        expect(
            screen.getByText('59.9kg - 80.7kg.')
        ).toBeVisible()
    })

    it('applies the active result class', () => {
        const { container } = render(
            <BMIResult {...validResult} />
        )

        expect(
            container.querySelector('.bmi-result')
        ).toHaveClass('bmi-result--active')
    })

    it('does not apply the active class in the welcome state', () => {
        const { container } = render(
            <BMIResult {...emptyResult} />
        )

        expect(
            container.querySelector('.bmi-result')
        ).not.toHaveClass('bmi-result--active')
    })

    it('provides an accessible live region', () => {
        const { container } = render(
            <BMIResult {...emptyResult} />
        )

        const liveRegion = container.querySelector(
            '[aria-live="polite"]'
        )

        expect(liveRegion).toBeInTheDocument()

        expect(liveRegion)
            .toHaveAttribute('aria-atomic', 'true')
    })

    it('debounces screen reader result announcements', () => {
        vi.useFakeTimers()

        const { container, rerender } = render(
            <BMIResult {...emptyResult} />
        )

        const liveRegion = container.querySelector(
            '[aria-live="polite"]'
        )

        rerender(<BMIResult {...validResult} />)

        expect(screen.getByText('23.1')).toBeVisible()

        expect(liveRegion).toBeEmptyDOMElement()

        act(() => {
            vi.advanceTimersByTime(700)
        })

        expect(liveRegion)
            .toHaveTextContent('Your BMI is 23.1.')
    })

    it('returns to the welcome state when BMI is reset', () => {
        const { rerender } = render(
            <BMIResult {...validResult} />
        )

        rerender(<BMIResult {...emptyResult} />)

        expect(
            screen.getByRole('heading', { name: 'Welcome!' })
        ).toBeInTheDocument()

        expect(screen.queryByText('23.1'))
            .not.toBeInTheDocument()
    })

    it.each([
        [18.49, 'underweight'],
        [24.99, 'healthy weight'],
        [29.99, 'overweight']
    ])('preserves BMI precision near category boundaries', (
        bmi,
        category
    ) => {
        render(
            <BMIResult
                bmi={bmi}
                category={category}
                healthyWeightRange="59.9kg - 80.7kg"
            />
        )

        expect(
            screen.getByText(String(bmi), { selector: 'p' })
        ).toBeVisible()
    })

    it('clears outdated announcements immediately after reset', () => {
        vi.useFakeTimers()

        const { container, rerender } = render(
            <BMIResult {...validResult} />
        )

        const liveRegion = container.querySelector(
            '[aria-live="polite"]'
        )

        expect(liveRegion).toHaveTextContent('Your BMI is 23.1.')

        rerender(<BMIResult {...emptyResult} />)

        expect(liveRegion).toBeEmptyDOMElement()

        act(() => {
            vi.advanceTimersByTime(700)
        })

        expect(liveRegion)
            .toHaveTextContent('BMI result is not available.')
    })
})