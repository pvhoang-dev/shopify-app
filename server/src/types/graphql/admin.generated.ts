/* eslint-disable eslint-comments/disable-enable-pair */
/* eslint-disable eslint-comments/no-unlimited-disable */
/* eslint-disable */
import * as AdminTypes from './admin.types';

export type GetProductsQueryVariables = AdminTypes.Exact<{
  first: AdminTypes.Scalars['Int']['input'];
  query?: AdminTypes.InputMaybe<AdminTypes.Scalars['String']['input']>;
}>;


export type GetProductsQuery = { products: { nodes: Array<(
      Pick<AdminTypes.Product, 'id' | 'title' | 'vendor' | 'description' | 'tags' | 'handle'>
      & { options: Array<Pick<AdminTypes.ProductOption, 'id' | 'name' | 'values'>>, compareAtPriceRange?: AdminTypes.Maybe<{ minVariantCompareAtPrice: Pick<AdminTypes.MoneyV2, 'amount' | 'currencyCode'> }>, priceRangeV2: { minVariantPrice: Pick<AdminTypes.MoneyV2, 'amount' | 'currencyCode'> }, featuredMedia?: AdminTypes.Maybe<{ image?: AdminTypes.Maybe<Pick<AdminTypes.Image, 'url'>> }>, media: { nodes: Array<{ image?: AdminTypes.Maybe<Pick<AdminTypes.Image, 'url'>> }> }, variants: { nodes: Array<(
          Pick<AdminTypes.ProductVariant, 'id' | 'title' | 'inventoryQuantity' | 'compareAtPrice' | 'price'>
          & { selectedOptions: Array<Pick<AdminTypes.SelectedOption, 'name' | 'value'>>, image?: AdminTypes.Maybe<Pick<AdminTypes.Image, 'url'>> }
        )> }, metafields: { nodes: Array<Pick<AdminTypes.Metafield, 'namespace' | 'key' | 'value'>> }, collections: { nodes: Array<(
          Pick<AdminTypes.Collection, 'id' | 'title' | 'handle'>
          & { metafields: { nodes: Array<Pick<AdminTypes.Metafield, 'namespace' | 'key' | 'value'>> } }
        )> } }
    )> } };

export type GetProductInventoryQueryVariables = AdminTypes.Exact<{
  first: AdminTypes.Scalars['Int']['input'];
}>;


export type GetProductInventoryQuery = { inventoryItems: { nodes: Array<(
      Pick<AdminTypes.InventoryItem, 'id' | 'sku' | 'tracked'>
      & { variant: (
        Pick<AdminTypes.ProductVariant, 'id' | 'title'>
        & { product: Pick<AdminTypes.Product, 'id' | 'title'> }
      ), inventoryLevels: { nodes: Array<(
          Pick<AdminTypes.InventoryLevel, 'id'>
          & { location: Pick<AdminTypes.Location, 'id' | 'name'>, quantities: Array<Pick<AdminTypes.InventoryQuantity, 'name' | 'quantity'>> }
        )> } }
    )> } };

interface GeneratedQueryTypes {
  "#graphql\n    query GetProducts($first: Int!, $query: String) {\n        products(first: $first, query: $query) {\n            nodes {\n                id\n                title\n                vendor\n                description\n                tags\n                handle\n                vendor\n                options(first: 20) {\n                    id\n                    name\n                    values\n                }\n                compareAtPriceRange {\n                    minVariantCompareAtPrice {\n                        amount\n                        currencyCode\n                    }\n                }\n                priceRangeV2 {\n                    minVariantPrice {\n                        amount\n                        currencyCode\n                    }\n                }\n                featuredMedia {\n                    ... on MediaImage {\n                        image {\n                            url\n                        }\n                    }\n                }\n                media(first: 5) {\n                    nodes {\n                        ... on MediaImage {\n                            image {\n                                url\n                            }\n                        }\n                    }\n                }\n                variants(first: 10) {\n                    nodes {\n                        id\n                        title\n                        inventoryQuantity\n                        selectedOptions {\n                            name\n                            value\n                        }\n                        image {\n                            url\n                        }\n                        compareAtPrice\n                        price\n                    }\n                }\n                metafields(first: 20, namespace: \"custom\") {\n                        nodes {\n                            namespace\n                            key\n                            value\n                        }\n                    }\n                collections(first: 20) {\n                    nodes {\n                        id\n                        title\n                        handle\n                        metafields(first: 20, namespace: \"custom\") {\n                            nodes {\n                                namespace\n                                key\n                                value\n                            }\n                        }\n                    }\n                }\n            }\n        }\n    }\n": {return: GetProductsQuery, variables: GetProductsQueryVariables},
  "#graphql\n    query GetProductInventory($first: Int!) {\n        inventoryItems(first: $first) {\n            nodes {\n            id\n            sku\n            tracked\n            variant {\n                id\n                title\n                product {\n                id\n                title\n                }\n            }\n            inventoryLevels(first: 5) {\n                nodes {\n                id\n                location {\n                    id\n                    name\n                }\n                quantities(names: [\"available\", \"on_hand\", \"committed\", \"reserved\", \"damaged\"]) {\n                    name\n                    quantity\n                }\n                }\n            }\n            }\n        }\n    }\n": {return: GetProductInventoryQuery, variables: GetProductInventoryQueryVariables},
}

interface GeneratedMutationTypes {
}
declare module '@shopify/admin-api-client' {
  type InputMaybe<T> = AdminTypes.InputMaybe<T>;
  interface AdminQueries extends GeneratedQueryTypes {}
  interface AdminMutations extends GeneratedMutationTypes {}
}
