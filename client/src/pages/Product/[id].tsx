import { useApi } from '@/hooks/useApi'
import {
  Page,
  Card,
  Badge,
} from '@shopify/polaris'
import { useQuery } from '@tanstack/react-query'
import { useEffect } from 'react'
import { useParams } from 'react-router-dom'

export default function ProductDetails() {
  const api = useApi()
  const { id } = useParams()
  const { data } = useQuery({
    queryKey: ['products'],
    queryFn: () => api.get(`/products`),
  })

  const products = data?.data || []

  useEffect(() => {
    console.log('Data Fetched', products)
  }, [products])

  return (
    <>
      <Page
        title="Details page with param"
        titleMetadata={<Badge tone="success">{`ID ${String(id)}`}</Badge>}
        compactTitle
        primaryAction={{ content: 'Save', disabled: true }}
      >
        <Card>
          <p>Page details information</p>
        </Card>
      </Page>
    </>
  )
}
