import {
  Card,
  Page,
  Layout,
  Link,
  Box,
  ResourceList,
  Text,
  Thumbnail,
  MediaCard,
  BlockStack,
  Loading,
  Frame,
  Scrollable,
  Button,
} from '@shopify/polaris'

import { useEffect } from 'react'
import { useApi } from '@/hooks/useApi'
import { useQuery } from '@tanstack/react-query'
import { PlusIcon } from '@shopify/polaris-icons'
import { useNavigate } from 'react-router-dom'

export default function HomePage() {
  const api = useApi()

  const { data, isLoading } = useQuery({
    queryKey: ['products'],
    queryFn: () => api.get(`/products`),
  })

  const products = data?.data || []

  useEffect(() => {
    console.log('Data Fetched', products)
  }, [products])

  const navigate = useNavigate()
  const redirect = (id: any) => {
    navigate(`/product/${id}`)
  }

  const productList = (
    <ResourceList
      items={products}
      renderItem={(item) => {
        const { id, title, handle, featuredMedia, vendor } = item

        return (
          <ResourceList.Item
            id={id}
            media={
              <Thumbnail
                source={featuredMedia?.image?.url}
                alt="Black orange scarf"
              />
            }
            url={``}
            accessibilityLabel={`View details for ${title}`}
          >
            <Text variant="bodyMd" fontWeight="bold" as="h3">
              {title}
            </Text>
            <div>Vendor: {vendor}</div>
            <Button onClick={() => redirect(handle)}>View</Button>
          </ResourceList.Item>
        )
      }}
    ></ResourceList>
  )
  return (
    <Page
      fullWidth
      title="Example Page"
      primaryAction={{
        content: 'Create product',
        icon: PlusIcon,
        accessibilityLabel: 'Create product',
      }}
    >
      <Layout>
        <Layout.Section variant="oneHalf">
          <Card>
            <Text as="h2" variant="headingLg" tone="success">
              Shopify Product List
            </Text>
            <p className="text-sm font-medium text-transparent bg-clip-text bg-gradient-to-br from-cyan-900 to-sky-400 mb-5">
              Fetch data from server
            </p>
            {isLoading ? (
              <Frame>
                <Loading />
              </Frame>
            ) : (
              productList
            )}
          </Card>
        </Layout.Section>
        <Layout.Section>
          <BlockStack gap="200">
            <Scrollable shadow style={{ height: '700px' }} focusable>
              <MediaCard
                portrait
                title="Getting Started"
                description="Discover how Shopify can power up your entrepreneurial journey."
                popoverActions={[{ content: 'Dismiss', onAction: () => {} }]}
              >
                <img
                  alt=""
                  width="100%"
                  height="100%"
                  style={{ objectFit: 'cover', objectPosition: 'center' }}
                  src="https://burst.shopifycdn.com/photos/photographer-working-at-his-desk.jpg?width=925&format=pjpg&exif=0&iptc=0"
                />
              </MediaCard>
              <MediaCard
                portrait
                title="Summer '25 Edition is here"
                description="New features, good vibes: Welcome to Summer '25 Edition."
                popoverActions={[{ content: 'Dismiss', onAction: () => {} }]}
              >
                <img
                  alt=""
                  width="100%"
                  height="100%"
                  style={{ objectFit: 'cover', objectPosition: 'center' }}
                  src="https://burst.shopifycdn.com/photos/startup-desk.jpg?width=925&format=pjpg&exif=0&iptc=0"
                />
              </MediaCard>
            </Scrollable>

            <Card>
              <Box paddingBlockEnd="200">
                <Link url="https://help.shopify.com/manual">
                  Help fulfilling orders
                </Link>
              </Box>
              <Box paddingBlockEnd="200">
                <Link url="shopify://admin/products">Products in Admin</Link>
              </Box>
              <Box paddingBlockEnd="200">
                <Link url="https://www.shopify.com/news/summer-25-edition-merchant">
                  Summer `25 Edition
                </Link>
              </Box>
            </Card>
          </BlockStack>
        </Layout.Section>
      </Layout>
    </Page>
  )
}
