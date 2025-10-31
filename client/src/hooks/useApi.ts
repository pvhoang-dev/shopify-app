import axios from 'axios'
import { useMemo } from 'react'
import { useAppBridge } from '@shopify/app-bridge-react';

export function useApi() {
  const shopify = useAppBridge()

  const api = useMemo(() => {
    const instance = axios.create({
      baseURL: '/api',
    })

    
    // To check if the token is set or wait the request until it's set
    instance.interceptors.request.use(async (config) => {
      const freshToken = await shopify.idToken(); // v4
      config.headers['Authorization'] = `Bearer ${freshToken}`
      config.headers['X-Requested-With'] = 'XMLHttpRequest'

      return config
    })

    return instance
  }, [])

  return api
}

