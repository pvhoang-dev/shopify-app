export const GET_PRODUCTS_QUERY = `#graphql
    query GetProducts($first: Int!, $query: String) {
        products(first: $first, query: $query) {
            nodes {
                id
                title
                description
                tags
                handle
                vendor
                options(first: 20) {
                    id
                    name
                    values
                }
                compareAtPriceRange {
                    minVariantCompareAtPrice {
                        amount
                        currencyCode
                    }
                }
                priceRangeV2 {
                    minVariantPrice {
                        amount
                        currencyCode
                    }
                }
                featuredMedia {
                    ... on MediaImage {
                        image {
                            url
                        }
                    }
                }
                media(first: 5) {
                    nodes {
                        ... on MediaImage {
                            image {
                                url
                            }
                        }
                    }
                }
                variants(first: 10) {
                    nodes {
                        id
                        title
                        inventoryQuantity
                        selectedOptions {
                            name
                            value
                        }
                        image {
                            url
                        }
                        compareAtPrice
                        price
                    }
                }
                metafields(first: 20, namespace: "custom") {
                        nodes {
                            namespace
                            key
                            value
                        }
                    }
                collections(first: 20) {
                    nodes {
                        id
                        title
                        handle
                        metafields(first: 20, namespace: "custom") {
                            nodes {
                                namespace
                                key
                                value
                            }
                        }
                    }
                }
            }
        }
    }
`

export const GET_PRODUCT_INVENTORY_QUERY = `#graphql
    query GetProductInventory($first: Int!) {
        inventoryItems(first: $first) {
            nodes {
            id
            sku
            tracked
            variant {
                id
                title
                product {
                id
                title
                }
            }
            inventoryLevels(first: 5) {
                nodes {
                id
                location {
                    id
                    name
                }
                quantities(names: ["available", "on_hand", "committed", "reserved", "damaged"]) {
                    name
                    quantity
                }
                }
            }
            }
        }
    }
`
