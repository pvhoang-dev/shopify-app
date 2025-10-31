import Routes from '@/Routes'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { GraphQLProvider, PolarisProvider } from './components/providers'
import { NavMenu } from '@shopify/app-bridge-react'

export default function App() {
  // Any .tsx or .jsx files in /pages will become a route
  // See documentation for <Routes /> for more info
  const pages = import.meta.globEager('./pages/**/!(*.test.[jt]sx)*.([jt]sx)')
  
  return (
    <PolarisProvider>
      <GraphQLProvider>
        <NavMenu>
          <a href="/" rel="home">
            Home
          </a>
          <a href="/templates">Templates</a>
          <a href="/settings">Settings</a>
          {!import.meta.env.PROD && <a href="/tools/swagger">Swagger</a>}
        </NavMenu>
        <Routes pages={pages} />
        <ReactQueryDevtools />
      </GraphQLProvider>
    </PolarisProvider>
  )
}
