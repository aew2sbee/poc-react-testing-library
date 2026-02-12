import { renderHook, act } from '@testing-library/react'
import { useCounter } from '@/hooks/useCounter'

describe('useCounter hook', () => {
  test('初期値を指定できること', () => {
    // renderHook でフックを呼び出す
    const { result } = renderHook(() => useCounter(10))

    // 現在の値は result.current で取得する
    expect(result.current.count).toBe(10)
  })
  test('incrementを呼ぶとカウントが1になる', () => {
    const { result } = renderHook(() => useCounter(0))

    // 状態を更新する関数を呼ぶときは必ず `act` で囲む必要がある
    act(() => {
      result.current.increment()
    })

    expect(result.current.count).toBe(1)
  })
  test('incrementを2回呼ぶとカウントが2になる', () => {
    const { result } = renderHook(() => useCounter(0))

    // 状態を更新する関数を呼ぶときは必ず `act` で囲む必要がある
    act(() => {
      result.current.increment()
      result.current.increment()
    })

    expect(result.current.count).toBe(2)
  })
  test('decrementを呼ぶとカウントが0になる', () => {
    const { result } = renderHook(() => useCounter(1))

    // 状態を更新する関数を呼ぶときは必ず `act` で囲む必要がある
    act(() => {
      result.current.decrement()
    })

    expect(result.current.count).toBe(0)
  })
})
