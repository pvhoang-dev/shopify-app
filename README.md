<div align="center">
  <h1>Shopify App Starter 🔮</h1>
  <p>
    The Fast-Track to Flawless Shopify Apps ✨
  </p>
</div>

This is a fork of [App Starter Nest](https://github.com/storetools/App-Starter-Nest) we use but now using the `@shopify/shopify-app-express` package.

## Development Getting Started

1. Clone this repo

2. In `/server` folder, copy `.env.example` to `.env` and fill in the values
3. Run `yarn`
4. Run `yarn migrate:dev`
5. Run `yarn dev`

## Notes

### Install packages

This is a yarn workspace so when you want to install a package run this:

```sh
# Client
yarn workspace client add package-name
# Or
cd client
yarn add package-name

# Server
yarn workspace server add package-name
# Or
cd server
yarn add package-name

```

### Graphql Codegen

Typing GraphQL operations: https://shopify.dev/docs/api/shopify-app-remix/v2/guide-graphql-types

The GraphQL clients provided in this package can use Codegen to automatically parse and create types for your queries and mutations.

Configuration: `server/.graphqlrc.ts`

## Features

### 1. Swagger

Visit `/tools/swagger` to see swagger. The API calls are authenticated automatically when used within the app embed

### 2. Tailwind

Tailwind CSS works out of the box

```html
<h1
  className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-pink-300 to-red-600 mb-5"
>
  Products
</h1>
```

### 3. Shopify CLI

Run development server using shopify CLI without having to update any URLs

```sh
yarn dev
```

### 4. useApi hook

Use the `useApi` hook to fetch data which sends authenticated requests to the nest js BE

```ts
const api = useApi();

const { data, isLoading } = useQuery({
  queryKey: ['products'],
  queryFn: () => api.get(`/products`),
})
```

### 5. @ShopSession() and @ShopClient() Nest Decorators

Use the `@ShopSession()` to fetch the session from the the request
Use `ShopClient(type) client` to get a rest or a graphql client in the controller

```ts
@Get()
async fetchProducts(@ShopSession() session) {
  const products = await this.productService.fetchProducts(session);
  return products?.data || [];
}

@Get()
async fetchProducts(@ShopClient('gql') gqlClient) {
  // use client to fetch
}
```

## Software Used

- Shopify App CLI
- NestJS
- PrismaJS
- Tailwind CSS
- Postgres
- Swagger

## FAQ

### Can I build Shopify Extensions?

Yes, Just generate the extension using the Shopify CLI like how you would with the other templates. It will live inside an `extensions` folder created by shopify. Dev server will work out of the box.

### Does HMR work on development server?

Yes

### Typescript?

Yes

### Tests?

You can write tests as you would on Nest js: https://docs.nestjs.com/fundamentals/testing

## Important

Make sure you add in your `shopify.app.xyz.toml` the following. So the server always start first for vite proxy to work properly.

```toml
web_directories = [ "server", "client" ]
```

### Deployment

Prepare your environment variables

```.env
DATABASE_URL="postgresql://username:password@host:5432/db"
SHOPIFY_API_KEY=
SHOPIFY_API_SECRET=
HOST=
NODE_ENV=production
PORT=3008
SCOPES="read_products"
```

Build your app

```toml
cd client && yarn build
cd server && SHOPIFY_API_KEY=your-api-key yarn build

node ./server/dist/main.js
```

Deploy app configuration to Shopify Partner

```terminal
shopify app deploy --config=prod
```
