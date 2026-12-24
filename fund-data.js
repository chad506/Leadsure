// ============================================
// FUND-DATA.JS — Shared position data
// Single source of truth for all pages
// ============================================

const SHARED_FINNHUB_KEY = 'd6kqa11r01qmopd1net0d6kqa11r01qmopd1netg';

// Bump DATA_VERSION whenever positions, costs, or prices change — invalidates all localStorage caches
const DATA_VERSION = '2026-12-23-1';

// Date when price/prevClose were last set (YYYY-MM-DD in US/Pacific)
// On a new trading day, pages auto-reset price = prevClose so Today P&L starts at $0
const PRICES_AS_OF = '2026-12-23';

// Realized P&L from closed positions (CHGG: -$449.07, RIOT: -$1,189.30, U: -$1,336.68, HPP: -$3,496.09, MDB: -$1,234.20, BXP: -$968.24, GPN: -$863.85, AXTI: -$734.82, SPG: -$774.07, DUOL: -$782.97, PL: -$1,712.79, KEEL: -$2,141.57, ACN: -$1,954.75, WOLF: -$1,736.83, GLOB: -$1,380.86, WIX: -$3,709.56, FLEX: -$1,002.41, ON: -$1,382.23, WPP: -$2,817.22, WDAY: -$1,816.46, TASK: -$1,039.00, CWK: -$729.88, NOW: -$630.53, ADBE: -$599.03, FN: -$769.44, GLW: -$457.82, AMKR: -$638.93, IREN: -$748.51, CNXC: -$634.64, CRM: -$981.26, APLD: -$751.55, AMSC: -$440.22, REMX: -$901.62, ARM: +$3,779.27, AAOI: -$661.01, CIEN: -$785.92, ONTO: -$37.72, VRT: -$71.00, WULF: -$179.30, CORZ: +$44.71; Oct 2–Dec 15 closes per Schwab realized G/L incl. ANT call trims: +5,899.50)
const SHARED_REALIZED_PNL = -32817.87;

// Sold positions
const SOLD_POSITIONS = [
  {"symbol": "CHGG", "name": "Chegg Inc", "direction": "Short", "qty": 7690, "costBasis": 0.65, "exitPrice": 0.71, "realizedPnl": -449.07, "entryDate": "Mar 4", "exitDate": "Mar 31"},
  {"symbol": "RIOT", "name": "Riot Platforms Inc", "direction": "Long", "qty": 303, "costBasis": 16.52, "exitPrice": 12.59, "realizedPnl": -1189.3, "entryDate": "Mar 4", "exitDate": "Mar 31"},
  {"symbol": "U", "name": "Unity Software Inc", "direction": "Short", "qty": 244, "costBasis": 20.52, "exitPrice": 26, "realizedPnl": -1336.68, "entryDate": "Mar 4", "exitDate": "Apr 30"},
  {"symbol": "HPP", "name": "Hudson Pacific Properties", "direction": "Short", "qty": 1244, "costBasis": 6.39, "exitPrice": 9.2, "realizedPnl": -3496.09, "entryDate": "Mar 4", "exitDate": "Apr 30"},
  {"symbol": "MDB", "name": "MongoDB Inc", "direction": "Short", "qty": 20, "costBasis": 250.37, "exitPrice": 312.08, "realizedPnl": -1234.2, "entryDate": "Mar 4", "exitDate": "May 29"},
  {"symbol": "BXP", "name": "BXP Inc", "direction": "Short", "qty": 98, "costBasis": 51.05, "exitPrice": 60.93, "realizedPnl": -968.24, "entryDate": "Mar 11", "exitDate": "May 29"},
  {"symbol": "GPN", "name": "Global Payments Inc", "direction": "Short", "qty": 78, "costBasis": 64.06, "exitPrice": 75.14, "realizedPnl": -863.85, "entryDate": "Apr 9", "exitDate": "May 29"},
  {"symbol": "AXTI", "name": "AXT Inc", "direction": "Long", "qty": 41, "costBasis": 120.85, "exitPrice": 102.93, "realizedPnl": -734.82, "entryDate": "May 13", "exitDate": "May 29"},
  {"symbol": "SPG", "name": "Simon Property Group", "direction": "Short", "qty": 26, "costBasis": 194.33, "exitPrice": 224.1, "realizedPnl": -774.07, "entryDate": "Mar 11", "exitDate": "Jun 30"},
  {"symbol": "DUOL", "name": "Duolingo Inc", "direction": "Short", "qty": 50, "costBasis": 99.7, "exitPrice": 115.35, "realizedPnl": -782.97, "entryDate": "Mar 4", "exitDate": "Jun 30"},
  {"symbol": "PL", "name": "Planet Labs PBC", "direction": "Long", "qty": 99, "costBasis": 50.5, "exitPrice": 33.2, "realizedPnl": -1712.79, "entryDate": "May 26", "exitDate": "Jun 30"},
  {"symbol": "KEEL", "name": "Keel Infrastructure", "direction": "Long", "qty": 721, "costBasis": 6.94, "exitPrice": 3.96, "realizedPnl": -2141.57, "entryDate": "Jun 22", "exitDate": "Jul 31"},
  {"symbol": "ACN", "name": "Accenture plc", "direction": "Short", "qty": 42, "costBasis": 119.76, "exitPrice": 166.3, "realizedPnl": -1954.75, "entryDate": "Jun 22", "exitDate": "Jul 31"},
  {"symbol": "WOLF", "name": "Wolfspeed Inc", "direction": "Long", "qty": 138, "costBasis": 36.19, "exitPrice": 23.6, "realizedPnl": -1736.83, "entryDate": "May 6", "exitDate": "Jul 31"},
  {"symbol": "GLOB", "name": "Globant SA", "direction": "Short", "qty": 175, "costBasis": 28.61, "exitPrice": 36.5, "realizedPnl": -1380.86, "entryDate": "Jun 30", "exitDate": "Jul 31"},
  {"symbol": "WIX", "name": "Wix.com Ltd", "direction": "Short", "qty": 112, "costBasis": 44.93, "exitPrice": 78.05, "realizedPnl": -3709.56, "entryDate": "Jun 30", "exitDate": "Aug 18"},
  {"symbol": "FLEX", "name": "Flex Ltd", "direction": "Long", "qty": 34, "costBasis": 146.38, "exitPrice": 116.9, "realizedPnl": -1002.41, "entryDate": "May 13", "exitDate": "Aug 19"},
  {"symbol": "ON", "name": "ON Semiconductor Corp", "direction": "Long", "qty": 47, "costBasis": 105.41, "exitPrice": 76.0, "realizedPnl": -1382.23, "entryDate": "May 6", "exitDate": "Aug 20"},
  {"symbol": "WPP", "name": "WPP PLC", "direction": "Short", "qty": 293, "costBasis": 17.09, "exitPrice": 26.71, "realizedPnl": -2817.22, "entryDate": "Mar 4", "exitDate": "Aug 20"},
  {"symbol": "WDAY", "name": "Workday Inc", "direction": "Short", "qty": 34, "costBasis": 145.57, "exitPrice": 199.0, "realizedPnl": -1816.46, "entryDate": "Mar 4", "exitDate": "Aug 20"},
  {"symbol": "TASK", "name": "TaskUs Inc", "direction": "Short", "qty": 750, "costBasis": 6.67, "exitPrice": 8.06, "realizedPnl": -1039.0, "entryDate": "Apr 7", "exitDate": "Aug 20"},
  {"symbol": "CWK", "name": "Cushman & Wakefield", "direction": "Short", "qty": 373, "costBasis": 13.38, "exitPrice": 15.34, "realizedPnl": -729.88, "entryDate": "Mar 4", "exitDate": "Aug 20"},
  {"symbol": "NOW", "name": "ServiceNow Inc", "direction": "Short", "qty": 44, "costBasis": 114.35, "exitPrice": 128.68, "realizedPnl": -630.53, "entryDate": "Mar 4", "exitDate": "Aug 20"},
  {"symbol": "ADBE", "name": "Adobe Inc", "direction": "Short", "qty": 21, "costBasis": 245.24, "exitPrice": 273.77, "realizedPnl": -599.03, "entryDate": "Mar 18", "exitDate": "Aug 20"},
  {"symbol": "FN", "name": "Fabrinet", "direction": "Long", "qty": 10, "costBasis": 506.94, "exitPrice": 429.99, "realizedPnl": -769.44, "entryDate": "Mar 11", "exitDate": "Aug 21"},
  {"symbol": "GLW", "name": "Corning Inc", "direction": "Long", "qty": 31, "costBasis": 159.77, "exitPrice": 145.0, "realizedPnl": -457.82, "entryDate": "Apr 8", "exitDate": "Aug 24"},
  {"symbol": "AMKR", "name": "Amkor Technology", "direction": "Long", "qty": 91, "costBasis": 55.01, "exitPrice": 47.99, "realizedPnl": -638.93, "entryDate": "Apr 9", "exitDate": "Aug 24"},
  {"symbol": "IREN", "name": "IREN Ltd", "direction": "Long", "qty": 107, "costBasis": 46.99, "exitPrice": 39.99, "realizedPnl": -748.51, "entryDate": "Apr 14", "exitDate": "Aug 24"},
  {"symbol": "CNXC", "name": "Concentrix Corp", "direction": "Short", "qty": 208, "costBasis": 23.99, "exitPrice": 27.04, "realizedPnl": -634.64, "entryDate": "Jun 22", "exitDate": "Sep 4"},
  {"symbol": "CRM", "name": "Salesforce Inc", "direction": "Short", "qty": 26, "costBasis": 195.71, "exitPrice": 233.45, "realizedPnl": -981.26, "entryDate": "Mar 4", "exitDate": "Sep 4"},
  {"symbol": "APLD", "name": "Applied Digital Corp", "direction": "Long", "qty": 163, "costBasis": 30.61, "exitPrice": 26.0, "realizedPnl": -751.55, "entryDate": "Apr 14", "exitDate": "Sep 4"},
  {"symbol": "AMSC", "name": "American Superconductor", "direction": "Long", "qty": 163, "costBasis": 30.7, "exitPrice": 28.0, "realizedPnl": -440.22, "entryDate": "Mar 18", "exitDate": "Sep 4"},
  {"symbol": "REMX", "name": "VanEck Rare Earth ETF", "direction": "Long", "qty": 54, "costBasis": 92.91, "exitPrice": 76.21, "realizedPnl": -901.62, "entryDate": "Mar 11", "exitDate": "Sep 4"},
  {"symbol": "ARM", "name": "Arm Holdings PLC", "direction": "Long", "qty": 70, "costBasis": 173.91, "exitPrice": 227.9, "realizedPnl": 3779.27, "entryDate": "Mar 4", "exitDate": "Sep 4"},
  {"symbol": "AAOI", "name": "Applied Optoelectronics", "direction": "Long", "qty": 43, "costBasis": 115.4, "exitPrice": 100.03, "realizedPnl": -661.01, "entryDate": "Apr 7", "exitDate": "Sep 4"},
  {"symbol": "CIEN", "name": "Ciena Corp", "direction": "Long", "qty": 14, "costBasis": 361.81, "exitPrice": 305.67, "realizedPnl": -785.92, "entryDate": "Mar 18", "exitDate": "Sep 4"},
  {"symbol": "ONTO", "name": "Onto Innovation Inc", "direction": "Long", "qty": 19, "costBasis": 256.26, "exitPrice": 254.27, "realizedPnl": -37.72, "entryDate": "Apr 10", "exitDate": "Sep 4"},
  {"symbol": "VRT", "name": "Vertiv Holdings", "direction": "Long", "qty": 20, "costBasis": 251.97, "exitPrice": 248.42, "realizedPnl": -71.0, "entryDate": "Mar 4", "exitDate": "Oct 1"},
  {"symbol": "WULF", "name": "TeraWulf Inc", "direction": "Long", "qty": 320, "costBasis": 15.61, "exitPrice": 15.04, "realizedPnl": -179.3, "entryDate": "Mar 4", "exitDate": "Oct 1"},
  {"symbol": "CORZ", "name": "Core Scientific Inc", "direction": "Long", "qty": 309, "costBasis": 16.17, "exitPrice": 16.31, "realizedPnl": 44.71, "entryDate": "Mar 4", "exitDate": "Oct 1"},
  {"symbol": "WDC", "name": "Western Digital Corp", "direction": "Long", "qty": 21, "costBasis": 400.4219, "exitPrice": 418.77, "realizedPnl": 386.84, "entryDate": "Apr 10", "exitDate": "Oct 2"},
  {"symbol": "FCG", "name": "First Trust Natural Gas ETF", "direction": "Long", "qty": 174, "costBasis": 28.7799, "exitPrice": 29.0, "realizedPnl": 38.38, "entryDate": "Mar 11", "exitDate": "Oct 5"},
  {"symbol": "CRWV", "name": "CoreWeave Inc", "direction": "Long", "qty": 62, "costBasis": 80.1685, "exitPrice": 84.0, "realizedPnl": 237.43, "entryDate": "Mar 4", "exitDate": "Oct 8"},
  {"symbol": "HUT", "name": "Hut 8 Corp", "direction": "Long", "qty": 106, "costBasis": 76.8658, "exitPrice": 80.0, "realizedPnl": 332.58, "entryDate": "Apr 10", "exitDate": "Oct 8"},
  {"symbol": "CTSH", "name": "Cognizant Technology", "direction": "Short", "qty": 77, "costBasis": 64.9697, "exitPrice": 62.98, "realizedPnl": 153.21, "entryDate": "Mar 4", "exitDate": "Oct 14"},
  {"symbol": "CRDO", "name": "Credo Technology Group", "direction": "Long", "qty": 32, "costBasis": 157.14, "exitPrice": 151.36, "realizedPnl": -185.06, "entryDate": "Apr 14", "exitDate": "Oct 23"},
  {"symbol": "ACLS", "name": "Axcelis Technologies", "direction": "Long", "qty": 48, "costBasis": 103.86, "exitPrice": 101.91, "realizedPnl": -93.7, "entryDate": "Apr 8", "exitDate": "Oct 30"},
  {"symbol": "COHR", "name": "Coherent Corp", "direction": "Long", "qty": 20, "costBasis": 252.4025, "exitPrice": 215.85, "realizedPnl": -731.14, "entryDate": "Mar 11", "exitDate": "Oct 30"},
  {"symbol": "SITM", "name": "SiTime Corp", "direction": "Long", "qty": 10, "costBasis": 525.18, "exitPrice": 449.29, "realizedPnl": -758.86, "entryDate": "Apr 22", "exitDate": "Oct 30"},
  {"symbol": "STX", "name": "Seagate Technology", "direction": "Long", "qty": 14, "costBasis": 599.675, "exitPrice": 614.65, "realizedPnl": 212.45, "entryDate": "Apr 8", "exitDate": "Nov 2"},
  {"symbol": "COPX", "name": "Global X Copper Miners ETF", "direction": "Long", "qty": 62, "costBasis": 80.215, "exitPrice": 70.19, "realizedPnl": -621.64, "entryDate": "Mar 11", "exitDate": "Nov 5"},
  {"symbol": "PSFE", "name": "Paysafe Ltd", "direction": "Short", "qty": 666, "costBasis": 7.5016, "exitPrice": 4.0, "realizedPnl": 2332.07, "entryDate": "Mar 11", "exitDate": "Nov 12"},
  {"symbol": "NBIS", "name": "Nebius Group", "direction": "Long", "qty": 100, "costBasis": 161.0942, "exitPrice": 103.38, "realizedPnl": -5771.63, "entryDate": "Mar 11", "exitDate": "Nov 19"},
  {"symbol": "DELL", "name": "Dell Technologies", "direction": "Long", "qty": 30, "costBasis": 206.4433, "exitPrice": 321.17, "realizedPnl": 3449.42, "entryDate": "Apr 8", "exitDate": "Nov 19"},
  {"symbol": "MU", "name": "Micron Technology", "direction": "Long", "qty": 20, "costBasis": 652.473, "exitPrice": 715.13, "realizedPnl": 3719.23, "entryDate": "Mar 4", "exitDate": "Nov 19"},
  {"symbol": "AGNT", "name": "AGNT Inc (fka eXp World)", "direction": "Short", "qty": 811, "costBasis": 6.1698, "exitPrice": 2.5, "realizedPnl": 2976.21, "entryDate": "Mar 11", "exitDate": "Nov 19"},
  {"symbol": "INTU", "name": "Intuit Inc", "direction": "Short", "qty": 12, "costBasis": 437.9, "exitPrice": 284.34, "realizedPnl": 1842.72, "entryDate": "Mar 4", "exitDate": "Nov 20"},
  {"symbol": "MU", "name": "Micron Technology", "direction": "Long", "qty": 5, "costBasis": 1092.82, "exitPrice": 599.46, "realizedPnl": -1477.72, "entryDate": "Mar 4", "exitDate": "Nov 20"},
  {"symbol": "SNDK", "name": "SanDisk Corp", "direction": "Long", "qty": 40, "costBasis": 114.462, "exitPrice": 79.87, "realizedPnl": -1383.75, "entryDate": "Apr 14", "exitDate": "Nov 20"},
  {"symbol": "NVDA", "name": "NVIDIA Corp", "direction": "Long", "qty": 40, "costBasis": 183.288, "exitPrice": 167.82, "realizedPnl": 0.0, "entryDate": "Mar 18", "exitDate": "Nov 23"},
  {"symbol": "SPCX", "name": "SpaceX (Space Exploration Technologies)", "direction": "Long", "qty": 50, "costBasis": 147.77, "exitPrice": 125.0, "realizedPnl": -1138.63, "entryDate": "Sep 4", "exitDate": "Nov 24"},
  {"symbol": "ANT", "name": "Anthropic PBC", "direction": "Long", "qty": 50, "costBasis": 105.0, "exitPrice": 79.63, "realizedPnl": 0.0, "entryDate": "Nov 19", "exitDate": "Nov 24"},
  {"symbol": "ANT", "name": "Anthropic PBC", "direction": "Long", "qty": 50, "costBasis": 112.6858, "exitPrice": 74.47, "realizedPnl": -1276.58, "entryDate": "Nov 19", "exitDate": "Nov 25"},
  {"symbol": "NVDA", "name": "NVIDIA Corp", "direction": "Long", "qty": 60, "costBasis": 178.688, "exitPrice": 148.3, "realizedPnl": -1901.88, "entryDate": "Mar 18", "exitDate": "Nov 30"},
  {"symbol": "NVDA", "name": "NVIDIA Corp", "direction": "Long", "qty": 30, "costBasis": 175.7617, "exitPrice": 151.89, "realizedPnl": -1432.48, "entryDate": "Mar 18", "exitDate": "Nov 30"},
  {"symbol": "DAVE", "name": "Dave Inc", "direction": "Long", "qty": 18, "costBasis": 285.685, "exitPrice": 244.32, "realizedPnl": -744.57, "entryDate": "Apr 22", "exitDate": "Nov 30"},
  {"symbol": "NVDA", "name": "NVIDIA Corp", "direction": "Long", "qty": 30, "costBasis": 188.7873, "exitPrice": 140.0, "realizedPnl": -2927.42, "entryDate": "Mar 18", "exitDate": "Dec 4"},
  {"symbol": "TSM", "name": "Taiwan Semiconductor", "direction": "Long", "qty": 15, "costBasis": 362.3993, "exitPrice": 359.99, "realizedPnl": -36.1, "entryDate": "Mar 4", "exitDate": "Dec 4"},
  {"symbol": "ANT 150C 1/28", "name": "Anthropic $150 Call, Jan 21 2028 (2 contracts)", "direction": "Long", "qty": 200, "costBasis": 10.3451, "exitPrice": 22.7145, "realizedPnl": 2473.87, "entryDate": "Nov 25", "exitDate": "Dec 4"},
  {"symbol": "CAT", "name": "Caterpillar Inc", "direction": "Long", "qty": 7, "costBasis": 700.72, "exitPrice": 563.09, "realizedPnl": -960.61, "entryDate": "Mar 11", "exitDate": "Dec 7"},
  {"symbol": "ANT 150C 1/28", "name": "Anthropic $150 Call, Jan 21 2028 (2 contracts)", "direction": "Long", "qty": 200, "costBasis": 10.3451, "exitPrice": 22.5245, "realizedPnl": 2435.87, "entryDate": "Nov 25", "exitDate": "Dec 8"},
  {"symbol": "ANT 150C 1/28", "name": "Anthropic $150 Call, Jan 21 2028 (2 contracts)", "direction": "Long", "qty": 200, "costBasis": 10.3452, "exitPrice": 21.9345, "realizedPnl": 2317.86, "entryDate": "Nov 25", "exitDate": "Dec 8"},
  {"symbol": "LZ", "name": "LegalZoom.com Inc", "direction": "Short", "qty": 745, "costBasis": 6.71, "exitPrice": 4.0, "realizedPnl": 2018.95, "entryDate": "Mar 4", "exitDate": "Dec 15"},
  {"symbol": "UPWK", "name": "Upwork Inc", "direction": "Short", "qty": 370, "costBasis": 13.5248, "exitPrice": 7.0, "realizedPnl": 2414.18, "entryDate": "Mar 4", "exitDate": "Dec 15"}
];

// Add-on lots (informational only — already included in POSITIONS totals). Fills reconciled to Schwab cost basis Oct 1 2026.
const ADDON_POSITIONS = [
  {"symbol": "ARM", "name": "Arm Holdings PLC", "direction": "Long", "qty": 19, "costBasis": 155.22, "entryDate": "Mar 31", "note": "Added to biggest long winner (+13.10%)"},
  {"symbol": "HPP", "name": "Hudson Pacific Properties", "direction": "Short", "qty": 534, "costBasis": 5.51, "entryDate": "Mar 31", "note": "Added to biggest short winner (+13.73%)"},
  {"symbol": "BE", "name": "Bloom Energy Corp", "direction": "Long", "qty": 15, "costBasis": 272.97, "entryDate": "Apr 30", "note": "Added to biggest April long winner"},
  {"symbol": "MRVL", "name": "Marvell Technology", "direction": "Long", "qty": 25, "costBasis": 164.88, "entryDate": "Apr 30", "note": "Added to biggest April long winner"},
  {"symbol": "MU", "name": "Micron Technology", "direction": "Long", "qty": 4, "costBasis": 954.09, "entryDate": "May 29", "note": "Added to May long winner"},
  {"symbol": "NBIS", "name": "Nebius Group", "direction": "Long", "qty": 18, "costBasis": 222.2, "entryDate": "May 29", "note": "Added to May long winner"},
  {"symbol": "ARM", "name": "Arm Holdings PLC", "direction": "Long", "qty": 12, "costBasis": 353.13, "entryDate": "May 29", "note": "Second add-on to biggest long winner"},
  {"symbol": "DELL", "name": "Dell Technologies", "direction": "Long", "qty": 10, "costBasis": 407.45, "entryDate": "May 29", "note": "Added to May long winner"},
  {"symbol": "MRVL", "name": "Marvell Technology", "direction": "Long", "qty": 14, "costBasis": 299.21, "entryDate": "Jun 30", "note": "Month-end add-on to winner"},
  {"symbol": "SNDK", "name": "SanDisk Corp", "direction": "Long", "qty": 2, "costBasis": 2263.37, "entryDate": "Jun 30", "note": "Month-end add-on to winner"},
  {"symbol": "ALAB", "name": "Astera Labs Inc", "direction": "Long", "qty": 9, "costBasis": 484.56, "entryDate": "Jun 30", "note": "Month-end add-on to winner"},
  {"symbol": "HUT", "name": "Hut 8 Corp", "direction": "Long", "qty": 29, "costBasis": 107.96, "entryDate": "Jul 31", "note": "Month-end add-on to winner"},
  {"symbol": "STX", "name": "Seagate Technology", "direction": "Long", "qty": 4, "costBasis": 856.34, "entryDate": "Jul 31", "note": "Month-end add-on to winner"},
  {"symbol": "WDC", "name": "Western Digital Corp", "direction": "Long", "qty": 6, "costBasis": 544.2, "entryDate": "Jul 31", "note": "Month-end add-on to winner"},
  {"symbol": "DELL", "name": "Dell Technologies", "direction": "Long", "qty": 8, "costBasis": 404.36, "entryDate": "Jul 31", "note": "Month-end add-on to winner"},
  {"symbol": "SNDK", "name": "SanDisk Corp", "direction": "Long", "qty": 6, "costBasis": 1687.49, "entryDate": "Sep 4", "note": "Added to biggest storage winner (+11.9% day)"},
  {"symbol": "MU", "name": "Micron Technology", "direction": "Long", "qty": 14, "costBasis": 1092.82, "entryDate": "Oct 1", "note": "Added to 2x winner (fill +101% vs cost)"},
  {"symbol": "AEHR", "name": "Aehr Test Systems", "direction": "Long", "qty": 53, "costBasis": 102.43, "entryDate": "Oct 1", "note": "Added to 2x winner (fill +100% vs cost)"},
  {"symbol": "DELL", "name": "Dell Technologies", "direction": "Long", "qty": 15, "costBasis": 545.05, "entryDate": "Oct 1", "note": "Added to 2x winner (fill +99% vs cost)"},
  {"symbol": "NBIS", "name": "Nebius Group", "direction": "Long", "qty": 79, "costBasis": 245.735, "entryDate": "Oct 2", "note": "Added 79 sh"},
  {"symbol": "MU", "name": "Micron Technology", "direction": "Long", "qty": 10, "costBasis": 818.69, "entryDate": "Nov 11", "note": "Added 10 sh"},
  {"symbol": "TSM", "name": "Taiwan Semiconductor", "direction": "Long", "qty": 16, "costBasis": 412.367, "entryDate": "Nov 11", "note": "Added 16 sh"},
  {"symbol": "AMD", "name": "Advanced Micro Devices Inc", "direction": "Long", "qty": 15, "costBasis": 553.37, "entryDate": "Nov 11", "note": "Doubled position"},
  {"symbol": "ANT", "name": "Anthropic PBC", "direction": "Long", "qty": 50, "costBasis": 89.9, "entryDate": "Nov 20", "note": "Sixth 50-sh lot"}
];

// Active positions — THE source of truth (20 positions; aligned to Schwab …991 on Dec 17 2026)
const POSITIONS = [
  {"symbol": "BE", "name": "Bloom Energy Corp", "sector": "Energy", "industry": "Electrical Equipment & Parts", "marketCap": 78138107600, "direction": "Long", "qty": 46, "price": 217.51, "costBasis": 198.6, "prevClose": 207.01},
  {"symbol": "CBRE", "name": "CBRE Group Inc", "sector": "Real Estate", "industry": "Real Estate Services", "marketCap": 37864869360, "direction": "Short", "qty": 35, "price": 137.75, "costBasis": 141.82, "prevClose": 136.43},
  {"symbol": "FVRR", "name": "Fiverr International", "sector": "Technology", "industry": "Internet Content & Information", "marketCap": 306479941, "direction": "Short", "qty": 463, "price": 7.09, "costBasis": 10.82, "prevClose": 7.35},
  {"symbol": "LITE", "name": "Lumentum Holdings", "sector": "Technology", "industry": "Communication Equipment", "marketCap": 79888164853, "direction": "Long", "qty": 8, "price": 643.99, "costBasis": 652.68, "prevClose": 632.87},
  {"symbol": "MU", "name": "Micron Technology", "sector": "Technology", "industry": "Semiconductors", "marketCap": 1191780771655, "direction": "Long", "qty": 15, "price": 771.03, "costBasis": 1140.34, "prevClose": 773.915},
  {"symbol": "TSM", "name": "Taiwan Semiconductor", "sector": "Technology", "industry": "Semiconductors", "marketCap": 1694640111089, "direction": "Long", "qty": 15, "price": 349.85, "costBasis": 412.37, "prevClose": 347.09},
  {"symbol": "MRVL", "name": "Marvell Technology", "sector": "Technology", "industry": "Semiconductors", "marketCap": 222171388114, "direction": "Long", "qty": 94, "price": 164.58, "costBasis": 142.01, "prevClose": 161.53},
  {"symbol": "Z", "name": "Zillow Group Inc", "sector": "Technology", "industry": "Internet Content & Information", "marketCap": 7729430000, "direction": "Short", "qty": 113, "price": 27.04, "costBasis": 44.4, "prevClose": 27.42},
  {"symbol": "NBIS", "name": "Nebius Group", "sector": "Technology", "industry": "Internet Content & Information", "marketCap": 63508100770, "direction": "Long", "qty": 50, "price": 95.31, "costBasis": 245.74, "prevClose": 93.03},
  {"symbol": "BMBL", "name": "Bumble Inc", "sector": "Technology", "industry": "Software - Application", "marketCap": 337825724, "direction": "Short", "qty": 1429, "price": 6.02, "costBasis": 3.5, "prevClose": 6.04},
  {"symbol": "AEHR", "name": "Aehr Test Systems", "sector": "Technology", "industry": "Semiconductor Equipment", "marketCap": 3232641833, "direction": "Long", "qty": 150, "price": 52.64, "costBasis": 69.36, "prevClose": 52.06},
  {"symbol": "TTD", "name": "The Trade Desk Inc", "sector": "Technology", "industry": "Advertising Technology", "marketCap": 5756037229, "direction": "Short", "qty": 242, "price": 15.02, "costBasis": 20.64, "prevClose": 15.43},
  {"symbol": "DELL", "name": "Dell Technologies", "sector": "Technology", "industry": "Computer Hardware", "marketCap": 345805852375, "direction": "Long", "qty": 30, "price": 360.77, "costBasis": 475.25, "prevClose": 348.72},
  {"symbol": "INTC", "name": "Intel Corp", "sector": "Technology", "industry": "Semiconductors", "marketCap": 611655263788, "direction": "Long", "qty": 78, "price": 58, "costBasis": 64.47, "prevClose": 56.87},
  {"symbol": "SNDK", "name": "SanDisk Corp", "sector": "Technology", "industry": "Data Storage", "marketCap": 250525855121, "direction": "Long", "qty": 72, "price": 87.315, "costBasis": 216.21, "prevClose": 86.34},
  {"symbol": "ALAB", "name": "Astera Labs Inc", "sector": "Technology", "industry": "Semiconductors", "marketCap": 60471703084, "direction": "Long", "qty": 35, "price": 211.97, "costBasis": 268.61, "prevClose": 208.36},
  {"symbol": "AMD", "name": "Advanced Micro Devices Inc", "sector": "Technology", "industry": "Semiconductors", "marketCap": 988643177619, "direction": "Long", "qty": 30, "price": 487.62, "costBasis": 448.67, "prevClose": 475.64},
  {"symbol": "SPCX", "name": "SpaceX (Space Exploration Technologies)", "sector": "Industrials", "industry": "Space Launch & Satellite Internet", "marketCap": 1993657834927, "direction": "Long", "qty": 150, "price": 154.91, "costBasis": 147.77, "prevClose": 150.35, "entryDate": "2026-09-04"},
  {"symbol": "ANT", "name": "Anthropic PBC", "sector": "Technology", "industry": "AI Models", "marketCap": 1800000000000, "direction": "Long", "qty": 200, "price": 152.91, "costBasis": 108.31, "prevClose": 137.85},
  {"symbol": "ANT 150C 1/28", "name": "Anthropic $150 Call, Jan 21 2028 (28 contracts, qty in shares)", "sector": "Technology", "industry": "Options \u2014 ANT call", "marketCap": 1800000000000, "direction": "Long", "qty": 2800, "price": 49.15, "costBasis": 22.8695, "prevClose": 36.8902, "assetType": "option", "underlying": "ANT", "contracts": 28, "multiplier": 100, "noQuote": true},
];
