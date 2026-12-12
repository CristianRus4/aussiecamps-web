/**
 * Australian Institute of Petroleum weekly averages for the week ending 2026-12-06, in cents per
 * litre: [unleaded petrol, diesel]. Row order matches the fuel price table's labels in
 * `toolStrings`: Sydney, Melbourne, Brisbane, Adelaide, Perth, Canberra, Hobart, Darwin, the five
 * largest cities (the unweighted average of Sydney, Melbourne, Brisbane, Adelaide and Perth), the
 * national regional average and regional Northern Territory.
 */
export const fuelPrices: [number, number][] = [
  [191.6, 245.7], [188.1, 245.9], [191.9, 248.2], [184.1, 236.9], [188.2, 240.0],
  [209.2, 264.6], [194.3, 243.2], [220.0, 249.9], [188.7, 243.3], [202.7, 252.4], [265.2, 314.1],
];

/** The five-city averages in A$ a litre, rounded to the cent: the calculator's default and the worked example. */
export const fuelBenchmark = { petrol: Math.round(fuelPrices[8][0]) / 100, diesel: Math.round(fuelPrices[8][1]) / 100 };
