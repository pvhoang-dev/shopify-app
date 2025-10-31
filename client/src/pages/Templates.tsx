import { useApi } from '@/hooks/useApi'
import {
  Page,
  Layout,
  Banner,
  FormLayout,
  TextField,
  Card,
  Badge,
} from '@shopify/polaris'
import { useQuery } from '@tanstack/react-query'
import { useEffect } from 'react'

export default function Templates() {
  const api = useApi()

  const { data, isLoading } = useQuery({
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
        backAction={{ content: 'Products', url: '#' }}
        title="3/4 inch Leather pet collar"
        titleMetadata={<Badge tone="success">Paid</Badge>}
        subtitle="Perfect for any pet"
        compactTitle
        primaryAction={{ content: 'Save', disabled: true }}
        secondaryActions={[
          {
            content: 'Duplicate',
            accessibilityLabel: 'Secondary action label',
            onAction: () => alert('Duplicate action'),
          },
          {
            content: 'View on your store',
            onAction: () => alert('View on your store action'),
          },
        ]}
        actionGroups={[
          {
            title: 'Promote',
            actions: [
              {
                content: 'Share on Facebook',
                accessibilityLabel: 'Individual action label',
                onAction: () => alert('Share on Facebook action'),
              },
            ],
          },
        ]}
        pagination={{
          hasPrevious: true,
          hasNext: true,
        }}
      >
        <Card>
          <p>Credit card information</p>
        </Card>
      </Page>
      <Page>
        <Layout>
          <Layout.Section>
            <Banner title="Order archived" onDismiss={() => {}}>
              <p>This order was archived on March 7, 2017 at 3:12pm EDT.</p>
            </Banner>
          </Layout.Section>
          <Layout.AnnotatedSection
            id="storeDetails"
            title="Store details"
            description="Shopify and your customers will use this information to contact you."
          >
            <Card>
              <FormLayout>
                <TextField
                  label="Store name"
                  onChange={() => {}}
                  autoComplete="off"
                />
                <TextField
                  type="email"
                  label="Account email"
                  onChange={() => {}}
                  autoComplete="email"
                />
              </FormLayout>
            </Card>
          </Layout.AnnotatedSection>
        </Layout>
      </Page>
    </>
  )
}
