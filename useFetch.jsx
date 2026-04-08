import { useState, useEffect, useCallback } from 'react'

export function useFetch(url) {
  const [data, setData] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)
  const [params, setParams] = useState({})

  const fetchData = useCallback(
    async (fetchParams = {}) => {
      const controller = new AbortController()

      setIsLoading(true)
      setError(null)
      setData(null)

      const query = new URLSearchParams(fetchParams).toString()
      const fullUrl = query ? `${url}?${query}` : url

      try {
        const res = await fetch(fullUrl, { signal: controller.signal })
        if (!res.ok) throw new Error(res.status)
        const json = await res.json()
        setData(json)
      } catch (err) {
        if (err.name !== 'AbortError') setError(err)
      } finally {
        setIsLoading(false)
      }

      return () => controller.abort()
    },
    [url],
  )
  import { useState, useEffect, useCallback, useRef } from 'react'

  export function useFetch(url) {
    const [data, setData] = useState(null)
    const [isLoading, setIsLoading] = useState(true)
    const [error, setError] = useState(null)
    const optionsRef = useRef({})

    const fetchData = useCallback(
      async (fetchOptions = {}) => {
        const controller = new AbortController()
        const { params = {}, method = 'GET', headers = {}, body } = fetchOptions

        setIsLoading(true)
        setError(null)
        setData(null)

        const query = new URLSearchParams(params).toString()
        const fullUrl = query ? `${url}?${query}` : url

        try {
          const res = await fetch(fullUrl, {
            signal: controller.signal,
            method,
            headers: {
              'Content-Type': 'application/json',
              ...headers,
            },
            body: body ? JSON.stringify(body) : undefined,
          })

          if (!res.ok) throw new Error(`Ошибка: ${res.status} ${res.statusText}`)

          const json = await res.json()
          setData(json)
        } catch (err) {
          if (err.name !== 'AbortError') setError(err)
        } finally {
          setIsLoading(false)
        }

        return () => controller.abort()
      },
      [url],
    )

    useEffect(() => {
      fetchData(optionsRef.current)
    }, [fetchData])

    const refetch = useCallback(
      (options = {}) => {
        optionsRef.current = options
        fetchData(options)
      },
      [fetchData],
    )

    return { data, isLoading, error, refetch }
  }

  useEffect(() => {
    fetchData(params)
  }, [fetchData])

  const refetch = useCallback(
    ({ params = {} } = {}) => {
      setParams(params)
      fetchData(params)
    },
    [fetchData],
  )

  return { data, isLoading, error, refetch }
}
