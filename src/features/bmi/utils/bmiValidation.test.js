import { describe, expect, it } from 'vitest'

import {
    isPositiveNumber,
    isNonNegativeNumber,
    validateMetricMeasurements,
    validateImperialMeasurements
} from './bmiValidation'

describe('isPositiveNumber', () => {
    it.each([
        1,
        180,
        75.5,
        '180',
        '75.5'
    ])('accepts positive value %s', (value) => {
        expect(isPositiveNumber(value)).toBe(true)
    })

    it.each([
        0,
        '0',
        -1,
        '-10',
        '',
        ' ',
        'abc',
        NaN,
        Infinity,
        -Infinity,
        null,
        undefined,
        true,
        {}
    ])('rejects invalid value %s', (value) => {
        expect(isPositiveNumber(value)).toBe(false)
    })
})

describe('isNonNegativeNumber', () => {
    it.each([
        0,
        '0',
        1,
        10.5,
        '10.5'
    ])('accepts non-negative value %s', (value) => {
        expect(isNonNegativeNumber(value)).toBe(true)
    })

    it.each([
        -1,
        '-10',
        '',
        ' ',
        'abc',
        NaN,
        Infinity,
        -Infinity,
        null,
        undefined,
        false,
        {}
    ])('rejects invalid value %s', (value) => {
        expect(isNonNegativeNumber(value)).toBe(false)
    })
})

describe('validateMetricMeasurements', () => {
    it('accepts valid metric measurements', () => {
        expect(validateMetricMeasurements('180', '75'))
            .toEqual({
                errors: {},
                isValid: true
            })
    })

    it('accepts decimal measurements', () => {
        expect(validateMetricMeasurements('175.5', '70.5').isValid)
            .toBe(true)
    })

    it('handles an empty form without displaying errors', () => {
        expect(validateMetricMeasurements('', ''))
            .toEqual({
                errors: {},
                isValid: false
            })
    })

    it('rejects incomplete measurements', () => {
        expect(validateMetricMeasurements('180', ''))
            .toEqual({
                errors: {},
                isValid: false
            })
    })

    it.each(['0', '-180', 'abc', Infinity, NaN])(
        'rejects invalid height %s',
        (height) => {
            const result = validateMetricMeasurements(height, '75')

            expect(result.isValid).toBe(false)
            expect(result.errors.height).toBeDefined()
        }
    )

    it.each(['0', '-75', 'abc', Infinity, NaN])(
        'rejects invalid weight %s',
        (weight) => {
            const result = validateMetricMeasurements('180', weight)

            expect(result.isValid).toBe(false)
            expect(result.errors.weight).toBeDefined()
        }
    )

    it('returns errors for both invalid fields', () => {
        const result = validateMetricMeasurements('-180', '-75')

        expect(result.isValid).toBe(false)
        expect(result.errors.height).toBeDefined()
        expect(result.errors.weight).toBeDefined()
    })
})

describe('validateImperialMeasurements', () => {
    it('accepts valid imperial measurements', () => {
        expect(validateImperialMeasurements('5', '11', '11', '11'))
            .toEqual({
                errors: {},
                isValid: true
            })
    })

    it('accepts zero inches and pounds', () => {
        expect(validateImperialMeasurements('6', '0', '12', '0').isValid)
            .toBe(true)
    })

    it('accepts decimal inches and pounds', () => {
        expect(validateImperialMeasurements('5', '10.5', '11', '5.5').isValid)
            .toBe(true)
    })

    it('treats omitted secondary measurements as zero', () => {
        expect(validateImperialMeasurements('6', '', '12', '').isValid)
            .toBe(true)
    })

    it('handles an empty form without displaying errors', () => {
        expect(validateImperialMeasurements('', '', '', ''))
            .toEqual({
                errors: {},
                isValid: false
            })
    })

    it('rejects incomplete measurements', () => {
        expect(validateImperialMeasurements('6', '0', '', '').isValid)
            .toBe(false)
    })

    it('rejects zero total height', () => {
        const result = validateImperialMeasurements('0', '0', '12', '0')

        expect(result.isValid).toBe(false)
        expect(result.errors.heightFeet).toBeDefined()
    })

    it('rejects zero total weight', () => {
        const result = validateImperialMeasurements('6', '0', '0', '0')

        expect(result.isValid).toBe(false)
        expect(result.errors.weightStones).toBeDefined()
    })

    it.each(['-1', '5.5', 'abc', Infinity])(
        'rejects invalid feet %s',
        (feet) => {
            const result = validateImperialMeasurements(feet, '0', '12', '0')

            expect(result.isValid).toBe(false)
            expect(result.errors.heightFeet).toBeDefined()
        }
    )

    it.each(['-1', '12', '13', 'abc', Infinity])(
        'rejects invalid inches %s',
        (inches) => {
            const result = validateImperialMeasurements('6', inches, '12', '0')

            expect(result.isValid).toBe(false)
            expect(result.errors.heightInches).toBeDefined()
        }
    )

    it.each(['-1', '11.5', 'abc', Infinity])(
        'rejects invalid stones %s',
        (stones) => {
            const result = validateImperialMeasurements('6', '0', stones, '0')

            expect(result.isValid).toBe(false)
            expect(result.errors.weightStones).toBeDefined()
        }
    )

    it.each(['-1', '14', '15', 'abc', Infinity])(
        'rejects invalid pounds %s',
        (pounds) => {
            const result = validateImperialMeasurements('6', '0', '12', pounds)

            expect(result.isValid).toBe(false)
            expect(result.errors.weightPounds).toBeDefined()
        }
    )

    it('accepts values just below imperial unit limits', () => {
        expect(
            validateImperialMeasurements('5', '11.99', '11', '13.99').isValid
        ).toBe(true)
    })
})