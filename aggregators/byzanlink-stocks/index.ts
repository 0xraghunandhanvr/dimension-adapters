import { FetchOptions, SimpleAdapter } from "../../adapters/types";
import { CHAIN } from "../../helpers/chains";
import { httpGet } from "../../utils/fetchURL";

const chainConfig: Record<string, { id: number; start: string }> = {
  [CHAIN.BASE]: { id: 8453, start: "2026-10-07" },
  [CHAIN.ARBITRUM]: { id: 42161, start: "2026-11-19" },
  [CHAIN.ETHEREUM]: { id: 1, start: "2026-11-23" },
  [CHAIN.SOLANA]: { id: 101, start: "2026-11-19" },
};

const fetch = async (options: FetchOptions) => {
  const url = `https://markets.byzanlink.com/api/v1/volume/daily?chainId=${chainConfig[options.chain].id}&timestamps=${options.startOfDay}`;
  const day = (await httpGet(url)).data?.volumes?.[0];
  if (!day?.complete) throw new Error(`Byzanlink volume for ${options.chain} on ${options.dateString} is missing or not complete yet`);

  return { dailyVolume: day.volumeUsd };
};

const adapter: SimpleAdapter = {
  version: 1,
  fetch,
  adapter: chainConfig,
  doublecounted: true,
};

export default adapter;
