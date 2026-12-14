// @vitest-environment jsdom

import { afterEach, describe, expect, it } from 'vitest'

import {
    act,
    cleanup,
    renderHook
} from '@testing-library/react'

import { useBMICalculator } from './useBMICalculator'

afterEach(cleanup)

function updateMeasurement(result, name, value) {
    act(() => {
        result.current.handleMeasurementChange({
            target: { name, value }
        })
    })
}

function changeMeasurementSystem(result, value) {
    act(() => {
        result.current.handleMeasurementSystemChange({
            target: { value }
        })
    })
}

describe('useBMICalculator', () => {
    it('initializes the metric measurement system', () => {
        const { result } = renderHook(() => useBMICalculator())

        expect(result.current.measurementSystem).toBe('metric')
        expect(result.current.isMetric).toBe(true)
    })

    it('initializes all measurements as empty strings', () => {
        const { result } = renderHook(() => useBMICalculator())

        expect(result.current.measurements).toEqual({
            height: '',
            weight: '',
            heightFeet: '',
            heightInches: '',
            weightStones: '',
            weightPounds: ''
        })
    })

    it('initializes without a BMI result', () => {
        const { result } = renderHook(() => useBMICalculator())

        expect(result.current.bmi).toBeNull()
        expect(result.current.category).toBeNull()
        expect(result.current.healthyWeightRange).toBe('')
        expect(result.current.errors).toEqual({})
    })

    it('updates individual measurements', () => {
        const { result } = renderHook(() => useBMICalculator())

        updateMeasurement(result, 'height', '180')

        expect(result.current.measurements.height).toBe('180')
        expect(result.current.measurements.weight).toBe('')
    })

    it('calculates derived metric BMI', () => {
        const { result } = renderHook(() => useBMICalculator())

        updateMeasurement(result, 'height', '180')
        updateMeasurement(result, 'weight', '75')

        expect(result.current.bmi).toBeCloseTo(23.15, 2)

        expect(result.current.category)
            .toBe('healthy weight')

        expect(result.current.healthyWeightRange)
            .toBe('59.9kg - 80.7kg')
    })

    it('switches to the imperial measurement system', () => {
        const { result } = renderHook(() => useBMICalculator())

        changeMeasurementSystem(result, 'imperial')

        expect(result.current.measurementSystem)
            .toBe('imperial')

        expect(result.current.isMetric).toBe(false)
    })

    it('calculates derived imperial BMI', () => {
        const { result } = renderHook(() => useBMICalculator())

        changeMeasurementSystem(result, 'imperial')

        updateMeasurement(result, 'heightFeet', '5')
        updateMeasurement(result, 'heightInches', '11')
        updateMeasurement(result, 'weightStones', '11')
        updateMeasurement(result, 'weightPounds', '11')

        expect(result.current.bmi).toBeCloseTo(23.01, 2)

        expect(result.current.category)
            .toBe('healthy weight')

        expect(result.current.healthyWeightRange)
            .toBe('9st 7lbs - 12st 11lbs')
    })

    it('resets measurements when the system changes', () => {
        const { result } = renderHook(() => useBMICalculator())

        updateMeasurement(result, 'height', '180')
        updateMeasurement(result, 'weight', '75')

        changeMeasurementSystem(result, 'imperial')

        expect(
            Object.values(result.current.measurements)
                .every((value) => value === '')
        ).toBe(true)

        expect(result.current.bmi).toBeNull()
    })

    it('preserves measurements when selecting the current system', () => {
        const { result } = renderHook(() => useBMICalculator())

        updateMeasurement(result, 'height', '180')

        changeMeasurementSystem(result, 'metric')

        expect(result.current.measurements.height).toBe('180')
    })

    it('returns validation errors for invalid measurements', () => {
        const { result } = renderHook(() => useBMICalculator())

        updateMeasurement(result, 'height', '0')
        updateMeasurement(result, 'weight', '75')

        expect(result.current.errors.height).toBeDefined()
        expect(result.current.bmi).toBeNull()
    })

    it('clears validation errors after correcting measurements', () => {
        const { result } = renderHook(() => useBMICalculator())

        updateMeasurement(result, 'height', '0')
        updateMeasurement(result, 'weight', '75')

        expect(result.current.errors.height).toBeDefined()

        updateMeasurement(result, 'height', '180')

        expect(result.current.errors).toEqual({})
        expect(result.current.bmi).toBeCloseTo(23.15, 2)
    })

    it('removes the BMI result when measurements become incomplete', () => {
        const { result } = renderHook(() => useBMICalculator())

        updateMeasurement(result, 'height', '180')
        updateMeasurement(result, 'weight', '75')

        expect(result.current.bmi).not.toBeNull()

        updateMeasurement(result, 'weight', '')

        expect(result.current.bmi).toBeNull()
        expect(result.current.category).toBeNull()
        expect(result.current.healthyWeightRange).toBe('')
    })
})