import { renderHook, act } from '@testing-library/react'
import { useCounter } from '@/hooks/useCounter'

describe('useCounter hook', () => {
  it('初期値を指定できること', () => {
    // renderHook でフックを呼び出す
    const { result } = renderHook(() => useCounter(10))

    // 現在の値は result.current で取得する
    expect(result.current.count).toBe(10)
  })

  it('increment を呼ぶとカウントが増えること', () => {
    const { result } = renderHook(() => useCounter(0))

    // 状態を更新する関数を呼ぶときは必ず `act` で囲む必要がある
    act(() => {
      result.current.increment()
    })

    expect(result.current.count).toBe(1)
  })
})
