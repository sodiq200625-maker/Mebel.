import { createContext, useContext } from 'react';

export const MoneyCtx = createContext({
  fmt: (amount) => '$' + Math.round(amount).toLocaleString(),
  currency: 'USD',
});

export const useMoney = () => useContext(MoneyCtx);
