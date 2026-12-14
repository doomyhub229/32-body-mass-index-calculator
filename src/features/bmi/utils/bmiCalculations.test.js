import { describe, expect, it } from 'vitest'

import {
    calculateMetricBMI,
    calculateImperialBMI,
    getBMICategory,
    getMetricHealthyWeightRange,
    getImperialHealthyWeightRange,
    convertPoundsToStones,
    formatBMI
} from './bmiCalculations'

describe('calculateMetricBMI', () => {
    it('calculates BMI using metric measurements', () => {
        expect(calculateMetricBMI(180, 75)).toBeCloseTo(23.15, 2)
    })

    it('accepts numeric strings from form inputs', () => {
        expect(calculateMetricBMI('180', '75')).toBeCloseTo(23.15, 2)
    })

    it('supports decimal measurements', () => {
        expect(calculateMetricBMI(175.5, 70.5))
            .toBeCloseTo(22.89, 2)
    })
})

describe('calculateImperialBMI', () => {
    it('calculates BMI using imperial measurements', () => {
        expect(calculateImperialBMI(5, 11, 11, 11))
            .toBeCloseTo(23.01, 2)
    })

    it('accepts numeric strings from form inputs', () => {
        expect(calculateImperialBMI('5', '11', '11', '11'))
            .toBeCloseTo(23.01, 2)
    })

    it('supports zero inches and pounds', () => {
        expect(calculateImperialBMI(6, 0, 12, 0))
            .toBeCloseTo(22.78, 2)
    })
})

describe('getBMICategory', () => {
    it.each([
        [15, 'underweight'],
        [18.49, 'underweight'],
        [18.5, 'healthy weight'],
        [23.1, 'healthy weight'],
        [24.99, 'healthy weight'],
        [25, 'overweight'],
        [29.99, 'overweight'],
        [30, 'obese'],
        [40, 'obese']
    ])('classifies BMI %s as %s', (bmi, category) => {
        expect(getBMICategory(bmi)).toBe(category)
    })
})

describe('getMetricHealthyWeightRange', () => {
    it('calculates the healthy weight range in kilograms', () => {
        const result = getMetricHealthyWeightRange(180)

        expect(result.min).toBeCloseTo(59.94, 2)
        expect(result.max).toBeCloseTo(80.676, 3)
    })

    it('accepts height as a numeric string', () => {
        const result = getMetricHealthyWeightRange('180')

        expect(result.min).toBeCloseTo(59.94, 2)
        expect(result.max).toBeCloseTo(80.676, 3)
    })
})

describe('getImperialHealthyWeightRange', () => {
    it('calculates the healthy weight range in pounds', () => {
        const result = getImperialHealthyWeightRange(5, 11)

        expect(result.min).toBeCloseTo(132.66, 2)
        expect(result.max).toBeCloseTo(178.55, 2)
    })

    it('accepts numeric strings', () => {
        const result = getImperialHealthyWeightRange('5', '11')

        expect(result.min).toBeCloseTo(132.66, 2)
        expect(result.max).toBeCloseTo(178.55, 2)
    })
})

describe('convertPoundsToStones', () => {
    it('converts pounds into stones and remaining pounds', () => {
        expect(convertPoundsToStones(165)).toEqual({
            stones: 11,
            pounds: 11
        })
    })

    it('handles exact stone values', () => {
        expect(convertPoundsToStones(140)).toEqual({
            stones: 10,
            pounds: 0
        })
    })

    it('rounds pounds before conversion', () => {
        expect(convertPoundsToStones(139.9)).toEqual({
            stones: 10,
            pounds: 0
        })
    })

    it('handles zero pounds', () => {
        expect(convertPoundsToStones(0)).toEqual({
            stones: 0,
            pounds: 0
        })
    })
})

describe('formatBMI', () => {
    it.each([
        [23.148, '23.1'],
        [18.49, '18.49'],
        [18.5, '18.5'],
        [24.99, '24.99'],
        [25, '25.0'],
        [29.99, '29.99'],
        [30, '30.0'],
        [18.4999, '18.4999'],
        [24.9999, '24.9999'],
        [29.9999, '29.9999']
    ])('formats BMI %s as %s', (bmi, expected) => {
        expect(formatBMI(bmi)).toBe(expected)
    })
})