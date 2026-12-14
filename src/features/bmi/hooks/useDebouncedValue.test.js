// @vitest-environment jsdom

import {
    afterEach,
    beforeEach,
    describe,
    expect,
    it,
    vi
} from 'vitest'

import {
    act,
    cleanup,
    renderHook
} from '@testing-library/react'

import { useDebouncedValue } from './useDebouncedValue'

beforeEach(() => {
    vi.useFakeTimers()
})

afterEach(() => {
    cleanup()
    vi.useRealTimers()
})

describe('useDebouncedValue', () => {
    it('returns the initial value immediately', () => {
        const { result } = renderHook(() =>
            useDebouncedValue('initial')
        )

        expect(result.current).toBe('initial')
    })

    it('delays updates until the debounce period finishes', () => {
        const { result, rerender } = renderHook(
            ({ value }) => useDebouncedValue(value, 700),
            {
                initialProps: {
                    value: 'initial'
                }
            }
        )

        rerender({ value: 'updated' })

        expect(result.current).toBe('initial')

        act(() => {
            vi.advanceTimersByTime(699)
        })

        expect(result.current).toBe('initial')

        act(() => {
            vi.advanceTimersByTime(1)
        })

        expect(result.current).toBe('updated')
    })

    it('cancels previous updates when the value changes rapidly', () => {
        const { result, rerender } = renderHook(
            ({ value }) => useDebouncedValue(value, 700),
            {
                initialProps: {
                    value: 'initial'
                }
            }
        )

        rerender({ value: 'first' })

        act(() => {
            vi.advanceTimersByTime(300)
        })

        rerender({ value: 'second' })

        act(() => {
            vi.advanceTimersByTime(400)
        })

        expect(result.current).toBe('initial')

        act(() => {
            vi.advanceTimersByTime(300)
        })

        expect(result.current).toBe('second')
    })

    it('supports a custom debounce delay', () => {
        const { result, rerender } = renderHook(
            ({ value }) => useDebouncedValue(value, 200),
            {
                initialProps: {
                    value: 'initial'
                }
            }
        )

        rerender({ value: 'updated' })

        act(() => {
            vi.advanceTimersByTime(200)
        })

        expect(result.current).toBe('updated')
    })

    it('uses the default 700ms debounce delay', () => {
        const { result, rerender } = renderHook(
            ({ value }) => useDebouncedValue(value),
            {
                initialProps: {
                    value: 'initial'
                }
            }
        )

        rerender({ value: 'updated' })

        act(() => {
            vi.advanceTimersByTime(699)
        })

        expect(result.current).toBe('initial')

        act(() => {
            vi.advanceTimersByTime(1)
        })

        expect(result.current).toBe('updated')
    })

    it('clears pending timers when the hook unmounts', () => {
        const { rerender, unmount } = renderHook(
            ({ value }) => useDebouncedValue(value, 700),
            {
                initialProps: {
                    value: 'initial'
                }
            }
        )

        rerender({ value: 'updated' })

        expect(vi.getTimerCount()).toBeGreaterThan(0)

        unmount()

        expect(vi.getTimerCount()).toBe(0)
    })
})