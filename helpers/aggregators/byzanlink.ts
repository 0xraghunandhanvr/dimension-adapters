import { FetchOptions } from "../../adapters/types";
import { httpGet } from "../../utils/fetchURL";
import { CHAIN } from "../chains";

export const BYZANLINK_CHAIN_IDS: Record<string, number> = {
  [CHAIN.BASE]: 8453,
  [CHAIN.ARBITRUM]: 42161,
  [CHAIN.ETHEREUM]: 1,
  [CHAIN.SOLANA]: 101,
  [CHAIN.OPTIMISM]: 10,
  [CHAIN.FLARE]: 14,
  [CHAIN.CRONOS]: 25,
  [CHAIN.ROOTSTOCK]: 30,
  [CHAIN.TELOS]: 40,
  [CHAIN.XDC]: 50,
  [CHAIN.BSC]: 56,
  [CHAIN.TOMOCHAIN]: 88,
  [CHAIN.XDAI]: 100,
  [CHAIN.FUSE]: 122,
  [CHAIN.UNICHAIN]: 130,
  [CHAIN.POLYGON]: 137,
  [CHAIN.MONAD]: 143,
  [CHAIN.SONIC]: 146,
  [CHAIN.XLAYER]: 196,
  [CHAIN.FRAXTAL]: 252,
  [CHAIN.ERA]: 324,
  [CHAIN.WC]: 480,
  [CHAIN.FLOW]: 747,
  [CHAIN.STABLE]: 988,
  [CHAIN.HYPERLIQUID]: 999,
  [CHAIN.METIS]: 1088,
  [CHAIN.SEI]: 1329,
  [CHAIN.VANA]: 1480,
  [CHAIN.PHAROS]: 1672,
  [CHAIN.INJECTIVE]: 1776,
  [CHAIN.SONEIUM]: 1868,
  [CHAIN.RONIN]: 2020,
  [CHAIN.ABSTRACT]: 2741,
  [CHAIN.MORPH]: 2818,
  [CHAIN.TEMPO]: 4217,
  [CHAIN.MEGAETH]: 4326,
  [CHAIN.ROBINHOOD]: 4663,
  [CHAIN.MANTLE]: 5000,
  [CHAIN.SOMNIA]: 5031,
  [CHAIN.ARC]: 5042,
  [CHAIN.KLAYTN]: 8217,
  [CHAIN.PLASMA]: 9745,
  [CHAIN.IMX]: 13371,
  [CHAIN.OG]: 16661,
  [CHAIN.APECHAIN]: 33139,
  [CHAIN.MODE]: 34443,
  [CHAIN.ARBITRUM_NOVA]: 42170,
  [CHAIN.CELO]: 42220,
  [CHAIN.ETHERLINK]: 42793,
  [CHAIN.HEMI]: 43111,
  [CHAIN.AVAX]: 43114,
  [CHAIN.INK]: 57073,
  [CHAIN.LINEA]: 59144,
  [CHAIN.BERACHAIN]: 80094,
  [CHAIN.PLUME]: 98866,
  [CHAIN.ELYSIUM]: 99901,
  [CHAIN.SCROLL]: 534352,
  [CHAIN.KATANA]: 747474,
};

export async function fetchDailyVolumeFromByzanlinkAPI(options: FetchOptions): Promise<number> {
  const chainId = BYZANLINK_CHAIN_IDS[options.chain];
  if (!chainId) throw new Error(`Byzanlink does not support ${options.chain}`);
  const url = `https://markets.byzanlink.com/api/v1/volume/daily?chainId=${chainId}&timestamps=${options.startOfDay}`;
  const day = (await httpGet(url)).data?.volumes?.[0];
  if (!day?.complete) throw new Error(`Byzanlink volume for ${options.chain} on ${options.dateString} is missing or not complete yet`);
  return day.volumeUsd;
}
