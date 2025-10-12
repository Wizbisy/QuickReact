"use client"

import { WagmiProvider, createConfig, http, useChainId, useSwitchChain } from "wagmi"
import { base } from "wagmi/chains"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { injected } from "wagmi/connectors"
import { useEffect } from "react"

const config = createConfig({
  chains: [base],
  connectors: [injected()],
  transports: {
    [base.id]: http(), 
  },
})

const queryClient = new QueryClient()

function ChainAutoSwitcher() {
  const chainId = useChainId()
  const { switchChain } = useSwitchChain()

  useEffect(() => {
    if (chainId && chainId !== base.id) {
      switchChain({ chainId: base.id })
    }
  }, [chainId, switchChain])

  return null
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <ChainAutoSwitcher />
        {children}
      </QueryClientProvider>
    </WagmiProvider>
  )
}
