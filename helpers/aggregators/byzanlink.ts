import { FetchOptions } from "../../adapters/types";
import { httpGet } from "../../utils/fetchURL";
import { CHAIN } from "../chains";

export const BYZANLINK_CHAIN_IDS: Record<string, number> = {
  [CHAIN.BASE]: 8453,
  [CHAIN.ARBITRUM]: 42161,
  [CHAIN.ETHEREUM]: 1,
  [CHAIN.SOLANA]: 101,
};

export async function fetchDailyVolumeFromByzanlinkAPI(options: FetchOptions): Promise<number> {
  const chainId = BYZANLINK_CHAIN_IDS[options.chain];
  if (!chainId) throw new Error(`Byzanlink does not support ${options.chain}`);
  const url = `https://markets.byzanlink.com/api/v1/volume/daily?chainId=${chainId}&timestamps=${options.startOfDay}`;
  const day = (await httpGet(url)).data?.volumes?.[0];
  if (!day?.complete) throw new Error(`Byzanlink volume for ${options.chain} on ${options.dateString} is missing or not complete yet`);
  return day.volumeUsd;
}
