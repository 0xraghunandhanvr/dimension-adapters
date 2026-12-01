import { FetchOptions, SimpleAdapter } from "../../adapters/types";
import { fetchDailyVolumeFromByzanlinkAPI } from "../../helpers/aggregators/byzanlink";
import { CHAIN } from "../../helpers/chains";

const fetch = async (options: FetchOptions) => {
  const dailyVolume = await fetchDailyVolumeFromByzanlinkAPI(options);
  return { dailyVolume };
};

const adapter: SimpleAdapter = {
  version: 1,
  fetch,
  adapter: {
    [CHAIN.BASE]: { start: "2026-10-07" },
    [CHAIN.ARBITRUM]: { start: "2026-11-19" },
    [CHAIN.ETHEREUM]: { start: "2026-11-23" },
    [CHAIN.SOLANA]: { start: "2026-11-19" },
  },
  doublecounted: true,
};

export default adapter;
