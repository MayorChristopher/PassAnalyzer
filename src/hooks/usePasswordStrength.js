import { useState, useEffect, useCallback, useRef } from 'react'
import { evaluatePassword as apiEvaluate } from '../services/api'
import { evaluatePassword as localEvaluate } from '../services/strengthEvaluator'

function debounce(fn, delay) {
  let timer
  return (...args) => {
    clearTimeout(timer)
    timer = setTimeout(() => fn(...args), delay)
  }
}

export function usePasswordStrength(password, profile = {}) {
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [source, setSource] = useState('idle') // 'api' | 'local' | 'idle'
  const userId = sessionStorage.getItem('userId')

  const evaluate = useCallback(
    debounce(async (pwd, prof) => {
      if (!pwd || pwd.length < 3) {
        setResult(null)
        setSource('idle')
        return
      }
      setLoading(true)
      try {
        const data = await apiEvaluate(pwd, userId, 'personalized')
        setResult(data)
        setSource('api')
      } catch {
        // Fallback to client-side evaluation
        const data = localEvaluate(pwd, prof)
        setResult(data)
        setSource('local')
      } finally {
        setLoading(false)
      }
    }, 300),
    [userId]
  )

  useEffect(() => {
    evaluate(password, profile)
  }, [password])

  return { result, loading, source }
}
