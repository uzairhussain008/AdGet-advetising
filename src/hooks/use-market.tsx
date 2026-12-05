import React, { createContext, useContext, useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import type { MarketCode } from '@/data/site';

interface MarketContextValue {
  market: MarketCode;
  marketPath: '/ae' | '/us';
  isUs: boolean;
  isAe: boolean;
}

const MarketContext = createContext<MarketContextValue>({
  market: 'ae',
  marketPath: '/ae',
  isUs: false,
  isAe: true,
});

export const MarketProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const routeMarket: MarketCode | null = location.pathname.startsWith('/us')
    ? 'us'
    : location.pathname.startsWith('/ae')
    ? 'ae'
    : null;

  const [rememberedMarket, setRememberedMarket] = useState<MarketCode>(routeMarket || 'ae');

  useEffect(() => {
    if (routeMarket) {
      setRememberedMarket(routeMarket);
    }
  }, [routeMarket]);

  const market = routeMarket || rememberedMarket;
  const marketPath: '/ae' | '/us' = market === 'us' ? '/us' : '/ae';

  return (
    <MarketContext.Provider
      value={{
        market,
        marketPath,
        isUs: market === 'us',
        isAe: market === 'ae',
      }}
    >
      {children}
    </MarketContext.Provider>
  );
};

export const useMarket = (): MarketContextValue => useContext(MarketContext);
