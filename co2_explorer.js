const MAP_DATA = [{"iso": "QAT", "country": "Qatar", "co2_pc": 38.61, "co2": 109.34, "share": 0.3, "pop": 2832000}, {"iso": "NCL", "country": "New Caledonia", "co2_pc": 29.864, "co2": 8.45, "share": 0.023, "pop": 283000}, {"iso": "TTO", "country": "Trinidad and Tobago", "co2_pc": 27.143, "co2": 37.86, "share": 0.104, "pop": 1395000}, {"iso": "KWT", "country": "Kuwait", "co2_pc": 25.56, "co2": 107.53, "share": 0.295, "pop": 4207000}, {"iso": "BRN", "country": "Brunei", "co2_pc": 20.99, "co2": 9.09, "share": 0.025, "pop": 433000}, {"iso": "BHR", "country": "Bahrain", "co2_pc": 20.935, "co2": 34.35, "share": 0.094, "pop": 1641000}, {"iso": "MNG", "country": "Mongolia", "co2_pc": 20.314, "co2": 65.51, "share": 0.18, "pop": 3225000}, {"iso": "ARE", "country": "United Arab Emirates", "co2_pc": 19.515, "co2": 190.68, "share": 0.523, "pop": 9771000}, {"iso": "SXM", "country": "Sint Maarten (Dutch part)", "co2_pc": 17.934, "co2": 0.75, "share": 0.002, "pop": 42000}, {"iso": "SAU", "country": "Saudi Arabia", "co2_pc": 16.988, "co2": 582.15, "share": 1.597, "pop": 34269000}, {"iso": "KAZ", "country": "Kazakhstan", "co2_pc": 16.915, "co2": 313.8, "share": 0.861, "pop": 18551000}, {"iso": "AUS", "country": "Australia", "co2_pc": 16.308, "co2": 411.02, "share": 1.128, "pop": 25203000}, {"iso": "USA", "country": "United States", "co2_pc": 16.06, "co2": 5284.7, "share": 14.502, "pop": 329064992}, {"iso": "LUX", "country": "Luxembourg", "co2_pc": 15.885, "co2": 9.79, "share": 0.027, "pop": 616000}, {"iso": "FRO", "country": "Faeroe Islands", "co2_pc": 14.592, "co2": 0.71, "share": 0.002, "pop": 49000}, {"iso": "TKM", "country": "Turkmenistan", "co2_pc": 14.414, "co2": 85.65, "share": 0.235, "pop": 5942000}, {"iso": "OMN", "country": "Oman", "co2_pc": 14.409, "co2": 71.69, "share": 0.197, "pop": 4975000}, {"iso": "BES", "country": "Bonaire Sint Eustatius and Saba", "co2_pc": 12.86, "co2": 0.33, "share": 0.001, "pop": 26000}, {"iso": "SPM", "country": "Saint Pierre and Miquelon", "co2_pc": 12.86, "co2": 0.08, "share": 0.0, "pop": 6000}, {"iso": "KOR", "country": "South Korea", "co2_pc": 11.933, "co2": 611.26, "share": 1.677, "pop": 51225000}, {"iso": "RUS", "country": "Russia", "co2_pc": 11.506, "co2": 1678.37, "share": 4.606, "pop": 145872000}, {"iso": "TWN", "country": "Taiwan", "co2_pc": 11.047, "co2": 262.64, "share": 0.721, "pop": 23774000}, {"iso": "EST", "country": "Estonia", "co2_pc": 10.474, "co2": 13.89, "share": 0.038, "pop": 1326000}, {"iso": "BMU", "country": "Bermuda", "co2_pc": 10.031, "co2": 0.63, "share": 0.002, "pop": 63000}, {"iso": "ISL", "country": "Iceland", "co2_pc": 9.798, "co2": 3.32, "share": 0.009, "pop": 339000}, {"iso": "AIA", "country": "Anguilla", "co2_pc": 9.553, "co2": 0.14, "share": 0.0, "pop": 15000}, {"iso": "CZE", "country": "Czechia", "co2_pc": 9.45, "co2": 101.01, "share": 0.277, "pop": 10689000}, {"iso": "IRN", "country": "Iran", "co2_pc": 9.402, "co2": 779.53, "share": 2.139, "pop": 82914000}, {"iso": "GRL", "country": "Greenland", "co2_pc": 9.099, "co2": 0.52, "share": 0.001, "pop": 57000}, {"iso": "NLD", "country": "Netherlands", "co2_pc": 9.056, "co2": 154.83, "share": 0.425, "pop": 17097000}, {"iso": "JPN", "country": "Japan", "co2_pc": 8.724, "co2": 1106.66, "share": 3.037, "pop": 126860000}, {"iso": "ABW", "country": "Aruba", "co2_pc": 8.666, "co2": 0.92, "share": 0.003, "pop": 106000}, {"iso": "POL", "country": "Poland", "co2_pc": 8.515, "co2": 322.63, "share": 0.885, "pop": 37888000}, {"iso": "DEU", "country": "Germany", "co2_pc": 8.405, "co2": 701.96, "share": 1.926, "pop": 83517000}, {"iso": "ZAF", "country": "South Africa", "co2_pc": 8.173, "co2": 478.61, "share": 1.313, "pop": 58558000}, {"iso": "BIH", "country": "Bosnia and Herzegovina", "co2_pc": 8.065, "co2": 26.62, "share": 0.073, "pop": 3301000}, {"iso": "NOR", "country": "Norway", "co2_pc": 7.89, "co2": 42.44, "share": 0.116, "pop": 5379000}, {"iso": "MYS", "country": "Malaysia", "co2_pc": 7.828, "co2": 250.09, "share": 0.686, "pop": 31950000}, {"iso": "AUT", "country": "Austria", "co2_pc": 7.649, "co2": 68.5, "share": 0.188, "pop": 8955000}, {"iso": "NZL", "country": "New Zealand", "co2_pc": 7.64, "co2": 36.54, "share": 0.1, "pop": 4783000}, {"iso": "IRL", "country": "Ireland", "co2_pc": 7.603, "co2": 37.12, "share": 0.102, "pop": 4882000}, {"iso": "ISR", "country": "Israel", "co2_pc": 7.533, "co2": 64.17, "share": 0.176, "pop": 8519000}, {"iso": "FIN", "country": "Finland", "co2_pc": 7.529, "co2": 41.65, "share": 0.114, "pop": 5532000}, {"iso": "LBY", "country": "Libya", "co2_pc": 6.851, "co2": 46.43, "share": 0.127, "pop": 6777000}, {"iso": "SGP", "country": "Singapore", "co2_pc": 6.71, "co2": 38.95, "share": 0.107, "pop": 5804000}, {"iso": "BLR", "country": "Belarus", "co2_pc": 6.611, "co2": 62.48, "share": 0.171, "pop": 9452000}, {"iso": "SVN", "country": "Slovenia", "co2_pc": 6.588, "co2": 13.7, "share": 0.038, "pop": 2079000}, {"iso": "SYC", "country": "Seychelles", "co2_pc": 6.358, "co2": 0.62, "share": 0.002, "pop": 98000}, {"iso": "SRB", "country": "Serbia", "co2_pc": 6.232, "co2": 54.67, "share": 0.15, "pop": 8772000}, {"iso": "AND", "country": "Andorra", "co2_pc": 6.11, "co2": 0.47, "share": 0.001, "pop": 77000}, {"iso": "SVK", "country": "Slovakia", "co2_pc": 6.105, "co2": 33.31, "share": 0.091, "pop": 5457000}, {"iso": "CYP", "country": "Cyprus", "co2_pc": 6.102, "co2": 7.32, "share": 0.02, "pop": 1199000}, {"iso": "TCA", "country": "Turks and Caicos Islands", "co2_pc": 6.091, "co2": 0.23, "share": 0.001, "pop": 38000}, {"iso": "BGR", "country": "Bulgaria", "co2_pc": 6.001, "co2": 42.01, "share": 0.115, "pop": 7000000}, {"iso": "MSR", "country": "Montserrat", "co2_pc": 5.879, "co2": 0.03, "share": 0.0, "pop": 5000}, {"iso": "VGB", "country": "British Virgin Islands", "co2_pc": 5.634, "co2": 0.17, "share": 0.0, "pop": 30000}, {"iso": "IRQ", "country": "Iraq", "co2_pc": 5.632, "co2": 221.38, "share": 0.608, "pop": 39310000}, {"iso": "HKG", "country": "Hong Kong", "co2_pc": 5.586, "co2": 41.54, "share": 0.114, "pop": 7436000}, {"iso": "ITA", "country": "Italy", "co2_pc": 5.567, "co2": 337.09, "share": 0.925, "pop": 60550000}, {"iso": "DNK", "country": "Denmark", "co2_pc": 5.557, "co2": 32.08, "share": 0.088, "pop": 5772000}, {"iso": "GBR", "country": "United Kingdom", "co2_pc": 5.477, "co2": 369.88, "share": 1.015, "pop": 67530000}, {"iso": "ESP", "country": "Espa\u00f1a", "co2_pc": 5.406, "co2": 252.68, "share": 0.693, "pop": 46737000}, {"iso": "BHS", "country": "Bahamas", "co2_pc": 5.088, "co2": 1.98, "share": 0.005, "pop": 389000}, {"iso": "ATG", "country": "Antigua and Barbuda", "co2_pc": 5.076, "co2": 0.49, "share": 0.001, "pop": 97000}, {"iso": "UKR", "country": "Ukraine", "co2_pc": 5.074, "co2": 223.23, "share": 0.613, "pop": 43994000}, {"iso": "HUN", "country": "Hungary", "co2_pc": 5.07, "co2": 49.1, "share": 0.135, "pop": 9685000}, {"iso": "LTU", "country": "Lithuania", "co2_pc": 4.885, "co2": 13.48, "share": 0.037, "pop": 2760000}, {"iso": "TUR", "country": "Turkey", "co2_pc": 4.856, "co2": 405.13, "share": 1.112, "pop": 83430000}, {"iso": "NRU", "country": "Nauru", "co2_pc": 4.818, "co2": 0.05, "share": 0.0, "pop": 11000}, {"iso": "PRT", "country": "Portugal", "co2_pc": 4.752, "co2": 48.6, "share": 0.133, "pop": 10226000}, {"iso": "LAO", "country": "Laos", "co2_pc": 4.577, "co2": 32.81, "share": 0.09, "pop": 7169000}, {"iso": "KNA", "country": "Saint Kitts and Nevis", "co2_pc": 4.575, "co2": 0.24, "share": 0.001, "pop": 53000}, {"iso": "SUR", "country": "Suriname", "co2_pc": 4.485, "co2": 2.61, "share": 0.007, "pop": 581000}, {"iso": "CHL", "country": "Chile", "co2_pc": 4.446, "co2": 84.27, "share": 0.231, "pop": 18952000}, {"iso": "CHE", "country": "Switzerland", "co2_pc": 4.386, "co2": 37.68, "share": 0.103, "pop": 8591000}, {"iso": "LVA", "country": "Latvia", "co2_pc": 4.333, "co2": 8.26, "share": 0.023, "pop": 1907000}, {"iso": "HRV", "country": "Croatia", "co2_pc": 4.33, "co2": 17.88, "share": 0.049, "pop": 4130000}, {"iso": "COK", "country": "Cook Islands", "co2_pc": 4.303, "co2": 0.08, "share": 0.0, "pop": 18000}, {"iso": "SWE", "country": "Sweden", "co2_pc": 4.261, "co2": 42.77, "share": 0.117, "pop": 10036000}, {"iso": "GNQ", "country": "Equatorial Guinea", "co2_pc": 4.155, "co2": 5.63, "share": 0.015, "pop": 1356000}, {"iso": "THA", "country": "Thailand", "co2_pc": 4.14, "co2": 288.28, "share": 0.791, "pop": 69626000}, {"iso": "BRB", "country": "Barbados", "co2_pc": 4.135, "co2": 1.19, "share": 0.003, "pop": 287000}, {"iso": "LBN", "country": "Lebanon", "co2_pc": 4.113, "co2": 28.2, "share": 0.077, "pop": 6856000}, {"iso": "NIU", "country": "Niue", "co2_pc": 4.077, "co2": 0.01, "share": 0.0, "pop": 2000}, {"iso": "ARG", "country": "Argentina", "co2_pc": 3.996, "co2": 178.94, "share": 0.491, "pop": 44781000}, {"iso": "DZA", "country": "Algeria", "co2_pc": 3.988, "co2": 171.71, "share": 0.471, "pop": 43053000}, {"iso": "AZE", "country": "Azerbaijan", "co2_pc": 3.963, "co2": 39.82, "share": 0.109, "pop": 10048000}, {"iso": "MNE", "country": "Montenegro", "co2_pc": 3.919, "co2": 2.46, "share": 0.007, "pop": 628000}, {"iso": "ROU", "country": "Romania", "co2_pc": 3.877, "co2": 75.08, "share": 0.206, "pop": 19365000}, {"iso": "MKD", "country": "North Macedonia", "co2_pc": 3.86, "co2": 8.04, "share": 0.022, "pop": 2083000}, {"iso": "LIE", "country": "Liechtenstein", "co2_pc": 3.837, "co2": 0.15, "share": 0.0, "pop": 38000}, {"iso": "MUS", "country": "Mauritius", "co2_pc": 3.69, "co2": 4.69, "share": 0.013, "pop": 1270000}, {"iso": "MLT", "country": "Malta", "co2_pc": 3.531, "co2": 1.55, "share": 0.004, "pop": 440000}, {"iso": "MEX", "country": "Mexico", "co2_pc": 3.437, "co2": 438.5, "share": 1.203, "pop": 127576000}, {"iso": "UZB", "country": "Uzbekistan", "co2_pc": 3.343, "co2": 110.25, "share": 0.303, "pop": 32982000}, {"iso": "MDV", "country": "Maldives", "co2_pc": 3.14, "co2": 1.67, "share": 0.005, "pop": 531000}, {"iso": "GUY", "country": "Guyana", "co2_pc": 3.053, "co2": 2.39, "share": 0.007, "pop": 783000}, {"iso": "PYF", "country": "French Polynesia", "co2_pc": 2.981, "co2": 0.83, "share": 0.002, "pop": 279000}, {"iso": "PAN", "country": "Panama", "co2_pc": 2.945, "co2": 12.5, "share": 0.034, "pop": 4246000}, {"iso": "MHL", "country": "Marshall Islands", "co2_pc": 2.764, "co2": 0.16, "share": 0.0, "pop": 59000}, {"iso": "BWA", "country": "Botswana", "co2_pc": 2.741, "co2": 6.32, "share": 0.017, "pop": 2304000}, {"iso": "JAM", "country": "Jamaica", "co2_pc": 2.719, "co2": 8.01, "share": 0.022, "pop": 2948000}, {"iso": "TUN", "country": "Tunisia", "co2_pc": 2.652, "co2": 31.01, "share": 0.085, "pop": 11695000}, {"iso": "JOR", "country": "Jordan", "co2_pc": 2.581, "co2": 26.07, "share": 0.072, "pop": 10102000}, {"iso": "GEO", "country": "Georgia", "co2_pc": 2.574, "co2": 10.29, "share": 0.028, "pop": 3997000}, {"iso": "GRD", "country": "Grenada", "co2_pc": 2.571, "co2": 0.29, "share": 0.001, "pop": 112000}, {"iso": "VNM", "country": "Vietnam", "co2_pc": 2.568, "co2": -300.0, "share": 0.68, "pop": 96462000}, {"iso": "DOM", "country": "Dominican Republic", "co2_pc": 2.549, "co2": 27.38, "share": 0.075, "pop": 10739000}, {"iso": "FJI", "country": "Fiji", "co2_pc": 2.536, "co2": 2.26, "share": 0.006, "pop": 890000}, {"iso": "EGY", "country": "Egypt", "co2_pc": 2.457, "co2": 246.64, "share": 0.677, "pop": 100388000}, {"iso": "ECU", "country": "Ecuador", "co2_pc": 2.333, "co2": 40.54, "share": 0.111, "pop": 17374000}, {"iso": "VCT", "country": "Saint Vincent and the Grenadines", "co2_pc": 2.317, "co2": 0.26, "share": 0.001, "pop": 111000}, {"iso": "CUB", "country": "Cuba", "co2_pc": 2.293, "co2": 25.99, "share": 0.071, "pop": 11333000}, {"iso": "IDN", "country": "Indonesia", "co2_pc": 2.282, "co2": 617.51, "share": 1.695, "pop": 270625984}, {"iso": "DMA", "country": "Dominica", "co2_pc": 2.245, "co2": 0.16, "share": 0.0, "pop": 72000}, {"iso": "BTN", "country": "Bhutan", "co2_pc": 2.237, "co2": 1.71, "share": 0.005, "pop": 763000}, {"iso": "BRA", "country": "Brazil", "co2_pc": 2.207, "co2": 465.72, "share": 1.278, "pop": 211050000}, {"iso": "GAB", "country": "Gabon", "co2_pc": 2.165, "co2": 4.71, "share": 0.013, "pop": 2173000}, {"iso": "ARM", "country": "Armenia", "co2_pc": 2.03, "co2": 6.01, "share": 0.016, "pop": 2958000}, {"iso": "COL", "country": "Colombia", "co2_pc": 2.03, "co2": 102.2, "share": 0.28, "pop": 50339000}, {"iso": "MAR", "country": "Morocco", "co2_pc": 1.972, "co2": 71.93, "share": 0.197, "pop": 36472000}, {"iso": "BOL", "country": "Bolivia", "co2_pc": 1.961, "co2": 22.57, "share": 0.062, "pop": 11513000}, {"iso": "ALB", "country": "Albania", "co2_pc": 1.936, "co2": 5.58, "share": 0.015, "pop": 2881000}, {"iso": "LCA", "country": "Saint Lucia", "co2_pc": 1.927, "co2": 0.35, "share": 0.001, "pop": 183000}, {"iso": "IND", "country": "India", "co2_pc": 1.915, "co2": 2616.45, "share": 7.18, "pop": 1366418048}, {"iso": "URY", "country": "Uruguay", "co2_pc": 1.842, "co2": 6.38, "share": 0.018, "pop": 3462000}, {"iso": "SHN", "country": "Saint Helena", "co2_pc": 1.837, "co2": 0.01, "share": 0.0, "pop": 6000}, {"iso": "KGZ", "country": "Kyrgyzstan", "co2_pc": 1.79, "co2": 11.48, "share": 0.032, "pop": 6416000}, {"iso": "TON", "country": "Tonga", "co2_pc": 1.686, "co2": 0.17, "share": 0.0, "pop": 104000}, {"iso": "CRI", "country": "Costa Rica", "co2_pc": 1.685, "co2": 8.51, "share": 0.023, "pop": 5048000}, {"iso": "PER", "country": "Peru", "co2_pc": 1.677, "co2": 54.53, "share": 0.15, "pop": 32510000}, {"iso": "NAM", "country": "Namibia", "co2_pc": 1.671, "co2": 4.17, "share": 0.011, "pop": 2495000}, {"iso": "BLZ", "country": "Belize", "co2_pc": 1.623, "co2": 0.63, "share": 0.002, "pop": 390000}, {"iso": "SYR", "country": "Syria", "co2_pc": 1.579, "co2": 26.96, "share": 0.074, "pop": 17070000}, {"iso": "PRK", "country": "North Korea", "co2_pc": 1.51, "co2": 38.76, "share": 0.106, "pop": 25666000}, {"iso": "MDA", "country": "Moldova", "co2_pc": 1.474, "co2": 5.96, "share": 0.016, "pop": 4043000}, {"iso": "WSM", "country": "Samoa", "co2_pc": 1.449, "co2": 0.28, "share": 0.001, "pop": 197000}, {"iso": "PHL", "country": "Philippines", "co2_pc": 1.334, "co2": 144.26, "share": 0.396, "pop": 108117000}, {"iso": "AGO", "country": "Angola", "co2_pc": 1.195, "co2": 38.02, "share": 0.104, "pop": 31825000}, {"iso": "PRY", "country": "Paraguay", "co2_pc": 1.174, "co2": 8.27, "share": 0.023, "pop": 7045000}, {"iso": "GTM", "country": "Guatemala", "co2_pc": 1.167, "co2": 20.51, "share": 0.056, "pop": 17581000}, {"iso": "LKA", "country": "Sri Lanka", "co2_pc": 1.165, "co2": 24.84, "share": 0.068, "pop": 21324000}, {"iso": "CPV", "country": "Cape Verde", "co2_pc": 1.153, "co2": 0.63, "share": 0.002, "pop": 550000}, {"iso": "PAK", "country": "Pakistan", "co2_pc": 1.149, "co2": 248.84, "share": 0.683, "pop": 216564992}, {"iso": "HND", "country": "Honduras", "co2_pc": 1.121, "co2": 10.93, "share": 0.03, "pop": 9746000}, {"iso": "LSO", "country": "Lesotho", "co2_pc": 1.046, "co2": 2.22, "share": 0.006, "pop": 2125000}, {"iso": "TUV", "country": "Tuvalu", "co2_pc": 1.019, "co2": 0.01, "share": 0.0, "pop": 12000}, {"iso": "KHM", "country": "Cambodia", "co2_pc": 0.972, "co2": 16.03, "share": 0.044, "pop": 16487000}, {"iso": "TJK", "country": "Tajikistan", "co2_pc": 0.963, "co2": 8.98, "share": 0.025, "pop": 9321000}, {"iso": "SLV", "country": "El Salvador", "co2_pc": 0.962, "co2": 6.21, "share": 0.017, "pop": 6454000}, {"iso": "MRT", "country": "Mauritania", "co2_pc": 0.904, "co2": 4.09, "share": 0.011, "pop": 4526000}, {"iso": "NIC", "country": "Nicaragua", "co2_pc": 0.848, "co2": 5.55, "share": 0.015, "pop": 6546000}, {"iso": "PNG", "country": "Papua New Guinea", "co2_pc": 0.808, "co2": 7.09, "share": 0.019, "pop": 8776000}, {"iso": "ZWE", "country": "Zimbabwe", "co2_pc": 0.708, "co2": 10.37, "share": 0.028, "pop": 14645000}, {"iso": "NGA", "country": "Nigeria", "co2_pc": 0.697, "co2": 140.03, "share": 0.384, "pop": 200964000}, {"iso": "BEN", "country": "Benin", "co2_pc": 0.678, "co2": 8.0, "share": 0.022, "pop": 11801000}, {"iso": "PSE", "country": "Palestine", "co2_pc": 0.663, "co2": 3.3, "share": 0.009, "pop": 4981000}, {"iso": "COG", "country": "Congo", "co2_pc": 0.642, "co2": 3.46, "share": 0.009, "pop": 5381000}, {"iso": "BGD", "country": "Bangladesh", "co2_pc": 0.627, "co2": 102.16, "share": 0.28, "pop": 163046000}, {"iso": "KIR", "country": "Kiribati", "co2_pc": 0.622, "co2": 0.07, "share": 0.0, "pop": 118000}, {"iso": "SEN", "country": "Senegal", "co2_pc": 0.603, "co2": 9.82, "share": 0.027, "pop": 16296000}, {"iso": "STP", "country": "Sao Tome and Principe", "co2_pc": 0.601, "co2": 0.13, "share": 0.0, "pop": 215000}, {"iso": "SDN", "country": "Sudan", "co2_pc": 0.537, "co2": 22.98, "share": 0.063, "pop": 42813000}, {"iso": "VUT", "country": "Vanuatu", "co2_pc": 0.516, "co2": 0.15, "share": 0.0, "pop": 300000}, {"iso": "GHA", "country": "Ghana", "co2_pc": 0.492, "co2": 14.96, "share": 0.041, "pop": 30418000}, {"iso": "NPL", "country": "Nepal", "co2_pc": 0.486, "co2": 13.91, "share": 0.038, "pop": 28609000}, {"iso": "MMR", "country": "Myanmar", "co2_pc": 0.485, "co2": 26.23, "share": 0.072, "pop": 54045000}, {"iso": "SLB", "country": "Solomon Islands", "co2_pc": 0.475, "co2": 0.32, "share": 0.001, "pop": 670000}, {"iso": "TLS", "country": "Timor", "co2_pc": 0.429, "co2": 0.55, "share": 0.002, "pop": 1293000}, {"iso": "TGO", "country": "Togo", "co2_pc": 0.404, "co2": 3.26, "share": 0.009, "pop": 8082000}, {"iso": "ZMB", "country": "Zambia", "co2_pc": 0.376, "co2": 6.72, "share": 0.018, "pop": 17861000}, {"iso": "YEM", "country": "Yemen", "co2_pc": 0.352, "co2": 10.26, "share": 0.028, "pop": 29162000}, {"iso": "KEN", "country": "Kenya", "co2_pc": 0.329, "co2": 17.32, "share": 0.048, "pop": 52574000}, {"iso": "COM", "country": "Comoros", "co2_pc": 0.297, "co2": 0.25, "share": 0.001, "pop": 851000}, {"iso": "CMR", "country": "Cameroon", "co2_pc": 0.293, "co2": 7.59, "share": 0.021, "pop": 25876000}, {"iso": "HTI", "country": "Haiti", "co2_pc": 0.291, "co2": 3.28, "share": 0.009, "pop": 11263000}, {"iso": "MOZ", "country": "Mozambique", "co2_pc": 0.287, "co2": 8.71, "share": 0.024, "pop": 30366000}, {"iso": "LBR", "country": "Liberia", "co2_pc": 0.268, "co2": 1.32, "share": 0.004, "pop": 4937000}, {"iso": "GMB", "country": "Gambia", "co2_pc": 0.249, "co2": 0.59, "share": 0.002, "pop": 2348000}, {"iso": "GIN", "country": "Guinea", "co2_pc": 0.247, "co2": 3.15, "share": 0.009, "pop": 12771000}, {"iso": "BFA", "country": "Burkina Faso", "co2_pc": 0.212, "co2": 4.3, "share": 0.012, "pop": 20321000}, {"iso": "ERI", "country": "Eritrea", "co2_pc": 0.208, "co2": 0.73, "share": 0.002, "pop": 3497000}, {"iso": "TZA", "country": "Tanzania", "co2_pc": 0.2, "co2": 11.63, "share": 0.032, "pop": 58005000}, {"iso": "MLI", "country": "Mali", "co2_pc": 0.173, "co2": 3.39, "share": 0.009, "pop": 19658000}, {"iso": "GNB", "country": "Guinea-Bissau", "co2_pc": 0.167, "co2": 0.32, "share": 0.001, "pop": 1921000}, {"iso": "MDG", "country": "Madagascar", "co2_pc": 0.149, "co2": 4.01, "share": 0.011, "pop": 26969000}, {"iso": "ETH", "country": "Ethiopia", "co2_pc": 0.145, "co2": 16.25, "share": 0.045, "pop": 112079000}, {"iso": "SSD", "country": "South Sudan", "co2_pc": 0.143, "co2": 1.58, "share": 0.004, "pop": 11062000}, {"iso": "SLE", "country": "Sierra Leone", "co2_pc": 0.131, "co2": 1.03, "share": 0.003, "pop": 7813000}, {"iso": "UGA", "country": "Uganda", "co2_pc": 0.125, "co2": 5.53, "share": 0.015, "pop": 44270000}, {"iso": "NER", "country": "Niger", "co2_pc": 0.092, "co2": 2.13, "share": 0.006, "pop": 23311000}, {"iso": "RWA", "country": "Rwanda", "co2_pc": 0.088, "co2": 1.11, "share": 0.003, "pop": 12627000}, {"iso": "MWI", "country": "Malawi", "co2_pc": 0.079, "co2": 1.47, "share": 0.004, "pop": 18629000}, {"iso": "CAF", "country": "Central African Republic", "co2_pc": 0.065, "co2": 0.31, "share": 0.001, "pop": 4745000}, {"iso": "TCD", "country": "Chad", "co2_pc": 0.065, "co2": 1.03, "share": 0.003, "pop": 15947000}, {"iso": "BDI", "country": "Burundi", "co2_pc": 0.05, "co2": 0.58, "share": 0.002, "pop": 11531000}, {"iso": "SOM", "country": "Somalia", "co2_pc": 0.044, "co2": 0.68, "share": 0.002, "pop": 15443000}, {"iso": "COD", "country": "Democratic Republic of Congo", "co2_pc": 0.026, "co2": 2.28, "share": 0.006, "pop": 86791000}, {"iso": "AFG", "country": "Afghanistan", "co2_pc": null, "co2": 10.72, "share": 290.0, "pop": 38042000}, {"iso": "DJI", "country": "Djibouti", "co2_pc": null, "co2": 0.4, "share": 0.001, "pop": 974000}, {"iso": "CHN", "country": "China", "co2_pc": null, "co2": 10174.68, "share": 27.921, "pop": 1433784064}, {"iso": "GRC", "country": "Greece", "co2_pc": null, "co2": 67.18, "share": 0.184, "pop": 10473000}, {"iso": "BEL", "country": "Belgium", "co2_pc": null, "co2": 99.71, "share": 0.274, "pop": 11539000}, {"iso": "SWZ", "country": "Eswatini", "co2_pc": null, "co2": 0.97, "share": 0.003, "pop": 1148000}, {"iso": "OWID_KOS", "country": "Kosovo", "co2_pc": null, "co2": 9.74, "share": 0.027, "pop": null}, {"iso": "WLF", "country": "Wallis and Futuna Islands", "co2_pc": null, "co2": 0.03, "share": 0.0, "pop": null}];
const TREND_DATA = {"China": [{"y": 1990, "v": 2420.79}, {"y": 1991, "v": 2538.03}, {"y": 1992, "v": 2653.19}, {"y": 1993, "v": 2835.8}, {"y": 1994, "v": 3010.24}, {"y": 1995, "v": 3265.06}, {"y": 1996, "v": 3408.35}, {"y": 1997, "v": 3414.55}, {"y": 1998, "v": 3265.9}, {"y": 1999, "v": 3258.14}, {"y": 2000, "v": 3349.3}, {"y": 2001, "v": 3426.14}, {"y": 2002, "v": 3782.44}, {"y": 2003, "v": 4452.31}, {"y": 2004, "v": 5125.89}, {"y": 2005, "v": 5771.17}, {"y": 2006, "v": 6377.75}, {"y": 2007, "v": 6861.75}, {"y": 2008, "v": 7375.19}, {"y": 2009, "v": 7758.81}, {"y": 2010, "v": 8500.54}, {"y": 2011, "v": 9388.2}, {"y": 2012, "v": 9633.9}, {"y": 2013, "v": 9796.53}, {"y": 2014, "v": 9820.36}, {"y": 2015, "v": 9683.2}, {"y": 2016, "v": 9552.52}, {"y": 2017, "v": 9750.73}, {"y": 2018, "v": 9956.57}, {"y": 2019, "v": 10174.68}], "United States": [{"y": 1990, "v": 5128.3}, {"y": 1991, "v": 5078.89}, {"y": 1992, "v": 5182.71}, {"y": 1993, "v": 5283.44}, {"y": 1994, "v": 5377.03}, {"y": 1995, "v": 5438.91}, {"y": 1996, "v": 5626.91}, {"y": 1997, "v": 5703.71}, {"y": 1998, "v": 5751.05}, {"y": 1999, "v": 5830.3}, {"y": 2000, "v": 5998.07}, {"y": 2001, "v": 5900.44}, {"y": 2002, "v": 5942.65}, {"y": 2003, "v": 5991.96}, {"y": 2004, "v": 6107.62}, {"y": 2005, "v": 6131.89}, {"y": 2006, "v": 6051.05}, {"y": 2007, "v": 6128.43}, {"y": 2008, "v": 5930.54}, {"y": 2009, "v": 5491.04}, {"y": 2010, "v": 5698.06}, {"y": 2011, "v": 5565.29}, {"y": 2012, "v": 5367.57}, {"y": 2013, "v": 5514.03}, {"y": 2014, "v": 5561.72}, {"y": 2015, "v": 5412.43}, {"y": 2016, "v": 5292.27}, {"y": 2017, "v": 5253.61}, {"y": 2018, "v": 5424.88}, {"y": 2019, "v": 5284.7}], "India": [{"y": 1990, "v": 578.69}, {"y": 1991, "v": 616.11}, {"y": 1992, "v": 656.22}, {"y": 1993, "v": 678.12}, {"y": 1994, "v": 717.13}, {"y": 1995, "v": 762.34}, {"y": 1996, "v": 826.15}, {"y": 1997, "v": 859.93}, {"y": 1998, "v": 877.94}, {"y": 1999, "v": 951.67}, {"y": 2000, "v": 978.43}, {"y": 2001, "v": 992.53}, {"y": 2002, "v": 1022.85}, {"y": 2003, "v": 1059.42}, {"y": 2004, "v": 1125.26}, {"y": 2005, "v": 1185.76}, {"y": 2006, "v": 1259.52}, {"y": 2007, "v": 1357.92}, {"y": 2008, "v": 1462.57}, {"y": 2009, "v": 1612.52}, {"y": 2010, "v": 1678.48}, {"y": 2011, "v": 1766.07}, {"y": 2012, "v": 1941.31}, {"y": 2013, "v": 2033.41}, {"y": 2014, "v": 2184.43}, {"y": 2015, "v": 2253.43}, {"y": 2016, "v": 2392.36}, {"y": 2017, "v": 2456.85}, {"y": 2018, "v": 2591.32}, {"y": 2019, "v": 2616.45}], "Russia": [{"y": 1990, "v": 2525.29}, {"y": 1991, "v": 2395.98}, {"y": 1992, "v": 1957.66}, {"y": 1993, "v": 1859.46}, {"y": 1994, "v": 1641.4}, {"y": 1995, "v": 1612.93}, {"y": 1996, "v": 1580.16}, {"y": 1997, "v": 1475.16}, {"y": 1998, "v": 1458.16}, {"y": 1999, "v": 1486.09}, {"y": 2000, "v": 1471.05}, {"y": 2001, "v": 1507.5}, {"y": 2002, "v": 1495.48}, {"y": 2003, "v": 1525.39}, {"y": 2004, "v": 1530.47}, {"y": 2005, "v": 1547.38}, {"y": 2006, "v": 1606.31}, {"y": 2007, "v": 1604.32}, {"y": 2008, "v": 1636.69}, {"y": 2009, "v": 1528.77}, {"y": 2010, "v": 1612.88}, {"y": 2011, "v": 1664.95}, {"y": 2012, "v": 1679.87}, {"y": 2013, "v": 1619.17}, {"y": 2014, "v": 1622.35}, {"y": 2015, "v": 1622.86}, {"y": 2016, "v": 1618.3}, {"y": 2017, "v": 1646.18}, {"y": 2018, "v": 1691.36}, {"y": 2019, "v": 1678.37}], "Japan": [{"y": 1990, "v": 1158.39}, {"y": 1991, "v": 1170.07}, {"y": 1992, "v": 1179.74}, {"y": 1993, "v": 1172.65}, {"y": 1994, "v": 1227.57}, {"y": 1995, "v": 1239.93}, {"y": 1996, "v": 1251.87}, {"y": 1997, "v": 1245.11}, {"y": 1998, "v": 1205.42}, {"y": 1999, "v": 1242.02}, {"y": 2000, "v": 1264.84}, {"y": 2001, "v": 1250.21}, {"y": 2002, "v": 1279.45}, {"y": 2003, "v": 1287.64}, {"y": 2004, "v": 1282.87}, {"y": 2005, "v": 1290.06}, {"y": 2006, "v": 1266.83}, {"y": 2007, "v": 1302.52}, {"y": 2008, "v": 1231.91}, {"y": 2009, "v": 1162.65}, {"y": 2010, "v": 1214.07}, {"y": 2011, "v": 1264.15}, {"y": 2012, "v": 1305.43}, {"y": 2013, "v": 1314.7}, {"y": 2014, "v": 1263.05}, {"y": 2015, "v": 1222.78}, {"y": 2016, "v": 1203.17}, {"y": 2017, "v": 1187.66}, {"y": 2018, "v": 1135.69}, {"y": 2019, "v": 1106.66}], "Iran": [{"y": 1990, "v": 209.24}, {"y": 1991, "v": 225.95}, {"y": 1992, "v": 226.96}, {"y": 1993, "v": 235.58}, {"y": 1994, "v": 263.52}, {"y": 1995, "v": 271.15}, {"y": 1996, "v": 274.01}, {"y": 1997, "v": 267.1}, {"y": 1998, "v": 306.01}, {"y": 1999, "v": 379.63}, {"y": 2000, "v": 369.26}, {"y": 2001, "v": 394.93}, {"y": 2002, "v": 397.8}, {"y": 2003, "v": 413.99}, {"y": 2004, "v": 442.09}, {"y": 2005, "v": 463.53}, {"y": 2006, "v": 503.79}, {"y": 2007, "v": 513.31}, {"y": 2008, "v": 534.91}, {"y": 2009, "v": 546.88}, {"y": 2010, "v": 564.03}, {"y": 2011, "v": 579.04}, {"y": 2012, "v": 600.68}, {"y": 2013, "v": 608.71}, {"y": 2014, "v": 641.92}, {"y": 2015, "v": 640.81}, {"y": 2016, "v": 648.06}, {"y": 2017, "v": 724.58}, {"y": 2018, "v": 755.4}, {"y": 2019, "v": 779.53}], "Germany": [{"y": 1990, "v": 1052.35}, {"y": 1991, "v": 1014.2}, {"y": 1992, "v": 965.89}, {"y": 1993, "v": 956.23}, {"y": 1994, "v": 939.63}, {"y": 1995, "v": 939.18}, {"y": 1996, "v": 959.12}, {"y": 1997, "v": 931.23}, {"y": 1998, "v": 923.28}, {"y": 1999, "v": 895.64}, {"y": 2000, "v": 899.78}, {"y": 2001, "v": 916.37}, {"y": 2002, "v": 899.82}, {"y": 2003, "v": 900.87}, {"y": 2004, "v": 886.97}, {"y": 2005, "v": 866.39}, {"y": 2006, "v": 878.0}, {"y": 2007, "v": 851.38}, {"y": 2008, "v": 854.71}, {"y": 2009, "v": 790.2}, {"y": 2010, "v": 832.67}, {"y": 2011, "v": 809.43}, {"y": 2012, "v": 813.89}, {"y": 2013, "v": 831.32}, {"y": 2014, "v": 792.68}, {"y": 2015, "v": 795.82}, {"y": 2016, "v": 800.51}, {"y": 2017, "v": 786.65}, {"y": 2018, "v": 755.36}, {"y": 2019, "v": 701.96}], "Indonesia": [{"y": 1990, "v": 150.29}, {"y": 1991, "v": 180.62}, {"y": 1992, "v": 203.58}, {"y": 1993, "v": 219.76}, {"y": 1994, "v": 222.85}, {"y": 1995, "v": 226.54}, {"y": 1996, "v": 255.07}, {"y": 1997, "v": 280.74}, {"y": 1998, "v": 215.97}, {"y": 1999, "v": 243.95}, {"y": 2000, "v": 265.8}, {"y": 2001, "v": 297.53}, {"y": 2002, "v": 307.36}, {"y": 2003, "v": 316.65}, {"y": 2004, "v": 339.85}, {"y": 2005, "v": 343.34}, {"y": 2006, "v": 346.44}, {"y": 2007, "v": 376.87}, {"y": 2008, "v": 417.56}, {"y": 2009, "v": 447.1}, {"y": 2010, "v": 428.17}, {"y": 2011, "v": 508.07}, {"y": 2012, "v": 526.38}, {"y": 2013, "v": 411.19}, {"y": 2014, "v": 416.82}, {"y": 2015, "v": 507.01}, {"y": 2016, "v": 568.19}, {"y": 2017, "v": 531.01}, {"y": 2018, "v": 576.58}, {"y": 2019, "v": 617.51}], "South Korea": [{"y": 1990, "v": 247.44}, {"y": 1991, "v": 262.04}, {"y": 1992, "v": 282.19}, {"y": 1993, "v": 321.84}, {"y": 1994, "v": 344.26}, {"y": 1995, "v": 373.99}, {"y": 1996, "v": 401.53}, {"y": 1997, "v": 427.79}, {"y": 1998, "v": 363.55}, {"y": 1999, "v": 398.32}, {"y": 2000, "v": 445.44}, {"y": 2001, "v": 448.55}, {"y": 2002, "v": 463.63}, {"y": 2003, "v": 462.41}, {"y": 2004, "v": 478.61}, {"y": 2005, "v": 459.35}, {"y": 2006, "v": 465.61}, {"y": 2007, "v": 493.35}, {"y": 2008, "v": 505.78}, {"y": 2009, "v": 506.76}, {"y": 2010, "v": 565.96}, {"y": 2011, "v": 588.4}, {"y": 2012, "v": 583.63}, {"y": 2013, "v": 591.54}, {"y": 2014, "v": 586.55}, {"y": 2015, "v": 595.39}, {"y": 2016, "v": 617.96}, {"y": 2017, "v": 620.61}, {"y": 2018, "v": 634.93}, {"y": 2019, "v": 611.26}], "Saudi Arabia": [{"y": 1990, "v": 185.49}, {"y": 1991, "v": 267.39}, {"y": 1992, "v": 285.07}, {"y": 1993, "v": 313.33}, {"y": 1994, "v": 307.47}, {"y": 1995, "v": 234.71}, {"y": 1996, "v": 258.26}, {"y": 1997, "v": 215.8}, {"y": 1998, "v": 207.23}, {"y": 1999, "v": 225.98}, {"y": 2000, "v": 296.35}, {"y": 2001, "v": 296.57}, {"y": 2002, "v": 325.68}, {"y": 2003, "v": 326.52}, {"y": 2004, "v": 394.58}, {"y": 2005, "v": 395.86}, {"y": 2006, "v": 431.29}, {"y": 2007, "v": 386.51}, {"y": 2008, "v": 432.34}, {"y": 2009, "v": 465.84}, {"y": 2010, "v": 517.72}, {"y": 2011, "v": 497.66}, {"y": 2012, "v": 563.18}, {"y": 2013, "v": 540.8}, {"y": 2014, "v": 601.9}, {"y": 2015, "v": 645.41}, {"y": 2016, "v": 565.75}, {"y": 2017, "v": 579.42}, {"y": 2018, "v": 576.76}, {"y": 2019, "v": 582.15}], "South Africa": [{"y": 1990, "v": 312.97}, {"y": 1991, "v": 326.07}, {"y": 1992, "v": 301.37}, {"y": 1993, "v": 320.39}, {"y": 1994, "v": 338.62}, {"y": 1995, "v": 361.64}, {"y": 1996, "v": 363.67}, {"y": 1997, "v": 385.46}, {"y": 1998, "v": 377.31}, {"y": 1999, "v": 374.83}, {"y": 2000, "v": 378.25}, {"y": 2001, "v": 371.52}, {"y": 2002, "v": 356.36}, {"y": 2003, "v": 404.17}, {"y": 2004, "v": 449.08}, {"y": 2005, "v": 415.93}, {"y": 2006, "v": 446.62}, {"y": 2007, "v": 464.8}, {"y": 2008, "v": 494.64}, {"y": 2009, "v": 502.26}, {"y": 2010, "v": 466.93}, {"y": 2011, "v": 473.95}, {"y": 2012, "v": 461.14}, {"y": 2013, "v": 455.87}, {"y": 2014, "v": 481.88}, {"y": 2015, "v": 451.59}, {"y": 2016, "v": 460.04}, {"y": 2017, "v": 466.1}, {"y": 2018, "v": 472.0}, {"y": 2019, "v": 478.61}], "Brazil": [{"y": 1990, "v": 206.92}, {"y": 1991, "v": 217.23}, {"y": 1992, "v": 218.38}, {"y": 1993, "v": 228.33}, {"y": 1994, "v": 239.47}, {"y": 1995, "v": 255.58}, {"y": 1996, "v": 281.19}, {"y": 1997, "v": 296.58}, {"y": 1998, "v": 308.31}, {"y": 1999, "v": 316.28}, {"y": 2000, "v": 324.23}, {"y": 2001, "v": 332.99}, {"y": 2002, "v": 327.44}, {"y": 2003, "v": 317.51}, {"y": 2004, "v": 333.68}, {"y": 2005, "v": 342.09}, {"y": 2006, "v": 341.95}, {"y": 2007, "v": 356.92}, {"y": 2008, "v": 380.35}, {"y": 2009, "v": 360.09}, {"y": 2010, "v": 411.24}, {"y": 2011, "v": 429.96}, {"y": 2012, "v": 460.1}, {"y": 2013, "v": 495.05}, {"y": 2014, "v": 523.89}, {"y": 2015, "v": 495.21}, {"y": 2016, "v": 478.44}, {"y": 2017, "v": 484.59}, {"y": 2018, "v": 466.65}, {"y": 2019, "v": 465.72}], "Mexico": [{"y": 1990, "v": 317.04}, {"y": 1991, "v": 330.13}, {"y": 1992, "v": 332.78}, {"y": 1993, "v": 338.07}, {"y": 1994, "v": 351.53}, {"y": 1995, "v": 331.6}, {"y": 1996, "v": 345.77}, {"y": 1997, "v": 368.64}, {"y": 1998, "v": 388.36}, {"y": 1999, "v": 390.52}, {"y": 2000, "v": 396.07}, {"y": 2001, "v": 410.7}, {"y": 2002, "v": 411.97}, {"y": 2003, "v": 437.76}, {"y": 2004, "v": 438.86}, {"y": 2005, "v": 463.99}, {"y": 2006, "v": 476.56}, {"y": 2007, "v": 479.79}, {"y": 2008, "v": 492.98}, {"y": 2009, "v": 475.9}, {"y": 2010, "v": 463.78}, {"y": 2011, "v": 484.17}, {"y": 2012, "v": 496.3}, {"y": 2013, "v": 490.13}, {"y": 2014, "v": 481.13}, {"y": 2015, "v": 481.98}, {"y": 2016, "v": 484.63}, {"y": 2017, "v": 461.24}, {"y": 2018, "v": 451.08}, {"y": 2019, "v": 438.5}], "Australia": [{"y": 1990, "v": 278.43}, {"y": 1991, "v": 279.87}, {"y": 1992, "v": 284.91}, {"y": 1993, "v": 289.24}, {"y": 1994, "v": 294.01}, {"y": 1995, "v": 305.41}, {"y": 1996, "v": 312.36}, {"y": 1997, "v": 320.8}, {"y": 1998, "v": 334.69}, {"y": 1999, "v": 344.06}, {"y": 2000, "v": 350.19}, {"y": 2001, "v": 357.67}, {"y": 2002, "v": 362.21}, {"y": 2003, "v": 369.73}, {"y": 2004, "v": 383.2}, {"y": 2005, "v": 386.51}, {"y": 2006, "v": 392.68}, {"y": 2007, "v": 399.84}, {"y": 2008, "v": 404.42}, {"y": 2009, "v": 407.46}, {"y": 2010, "v": 405.5}, {"y": 2011, "v": 404.17}, {"y": 2012, "v": 406.51}, {"y": 2013, "v": 397.94}, {"y": 2014, "v": 394.12}, {"y": 2015, "v": 401.56}, {"y": 2016, "v": 411.03}, {"y": 2017, "v": 415.1}, {"y": 2018, "v": 415.95}, {"y": 2019, "v": 411.02}], "Turkey": [{"y": 1990, "v": 151.51}, {"y": 1991, "v": 157.98}, {"y": 1992, "v": 163.92}, {"y": 1993, "v": 171.01}, {"y": 1994, "v": 167.43}, {"y": 1995, "v": 180.9}, {"y": 1996, "v": 199.52}, {"y": 1997, "v": 212.01}, {"y": 1998, "v": 212.04}, {"y": 1999, "v": 207.8}, {"y": 2000, "v": 229.79}, {"y": 2001, "v": 213.49}, {"y": 2002, "v": 220.98}, {"y": 2003, "v": 236.48}, {"y": 2004, "v": 244.46}, {"y": 2005, "v": 264.2}, {"y": 2006, "v": 281.65}, {"y": 2007, "v": 312.74}, {"y": 2008, "v": 309.32}, {"y": 2009, "v": 315.36}, {"y": 2010, "v": 314.38}, {"y": 2011, "v": 339.48}, {"y": 2012, "v": 353.67}, {"y": 2013, "v": 345.22}, {"y": 2014, "v": 361.68}, {"y": 2015, "v": 381.33}, {"y": 2016, "v": 401.24}, {"y": 2017, "v": 425.33}, {"y": 2018, "v": 419.19}, {"y": 2019, "v": 405.13}]};
const WORLD_TREND = [{"y": 1990, "v": 21261.43}, {"y": 1991, "v": 21256.67}, {"y": 1992, "v": 20997.67}, {"y": 1993, "v": 21250.56}, {"y": 1994, "v": 21377.89}, {"y": 1995, "v": 21812.7}, {"y": 1996, "v": 22445.1}, {"y": 1997, "v": 22543.06}, {"y": 1998, "v": 22397.84}, {"y": 1999, "v": 22679.42}, {"y": 2000, "v": 23336.73}, {"y": 2001, "v": 23555.16}, {"y": 2002, "v": 23923.21}, {"y": 2003, "v": 25133.33}, {"y": 2004, "v": 26394.13}, {"y": 2005, "v": 27291.08}, {"y": 2006, "v": 28223.01}, {"y": 2007, "v": 29081.74}, {"y": 2008, "v": 29726.96}, {"y": 2009, "v": 29338.88}, {"y": 2010, "v": 30910.5}, {"y": 2011, "v": 31987.32}, {"y": 2012, "v": 32518.6}, {"y": 2013, "v": 32728.62}, {"y": 2014, "v": 33006.2}, {"y": 2015, "v": 32940.01}, {"y": 2016, "v": 32946.74}, {"y": 2017, "v": 33362.85}, {"y": 2018, "v": 34083.8}, {"y": 2019, "v": 33588.28}];
const SCATTER_DATA = [{"iso": "AFG", "country": "Afghanistan", "co2_pc": 0.191, "gdp_pc": 1817.0, "pop": 35383000, "co2": 6.75}, {"iso": "ALB", "country": "Albania", "co2_pc": 1.558, "gdp_pc": 11903.0, "pop": 2886000, "co2": 4.5}, {"iso": "DZA", "country": "Algeria", "co2_pc": 3.67, "gdp_pc": 13169.0, "pop": 40551000, "co2": 148.84}, {"iso": "AGO", "country": "Angola", "co2_pc": 1.183, "gdp_pc": 5131.0, "pop": 28842000, "co2": 34.11}, {"iso": "ARG", "country": "Argentina", "co2_pc": 4.388, "gdp_pc": 18847.0, "pop": 43508000, "co2": 190.93}, {"iso": "ARM", "country": "Armenia", "co2_pc": 1.757, "gdp_pc": 9532.0, "pop": 2936000, "co2": 5.16}, {"iso": "AUS", "country": "Australia", "co2_pc": 16.941, "gdp_pc": 44100.0, "pop": 24263000, "co2": 411.03}, {"iso": "AUT", "country": "Austria", "co2_pc": 7.673, "gdp_pc": 45158.0, "pop": 8747000, "co2": 67.11}, {"iso": "AZE", "country": "Azerbaijan", "co2_pc": 3.829, "gdp_pc": 14893.0, "pop": 9736000, "co2": 37.28}, {"iso": "BHR", "country": "Bahrain", "co2_pc": 22.018, "gdp_pc": 39327.0, "pop": 1426000, "co2": 31.4}, {"iso": "BGD", "country": "Bangladesh", "co2_pc": 0.48, "gdp_pc": 3374.0, "pop": 157976992, "co2": 75.86}, {"iso": "BRB", "country": "Barbados", "co2_pc": 4.492, "gdp_pc": 10338.0, "pop": 286000, "co2": 1.28}, {"iso": "BLR", "country": "Belarus", "co2_pc": 6.382, "gdp_pc": 19056.0, "pop": 9446000, "co2": 60.28}, {"iso": "BEL", "country": "Belgium", "co2_pc": 8.79, "gdp_pc": 39457.0, "pop": 11354000, "co2": 99.81}, {"iso": "BEN", "country": "Benin", "co2_pc": 0.62, "gdp_pc": 2140.0, "pop": 10872000, "co2": 6.74}, {"iso": "BOL", "country": "Bolivia", "co2_pc": 1.876, "gdp_pc": 6084.0, "pop": 11032000, "co2": 20.69}, {"iso": "BIH", "country": "Bosnia and Herzegovina", "co2_pc": 6.418, "gdp_pc": 12366.0, "pop": 3386000, "co2": 21.73}, {"iso": "BWA", "country": "Botswana", "co2_pc": 2.932, "gdp_pc": 15161.0, "pop": 2160000, "co2": 6.33}, {"iso": "BRA", "country": "Brazil", "co2_pc": 2.321, "gdp_pc": 13630.0, "pop": 206163008, "co2": 478.44}, {"iso": "BGR", "country": "Bulgaria", "co2_pc": 6.341, "gdp_pc": 17897.0, "pop": 7152000, "co2": 45.35}, {"iso": "BFA", "country": "Burkina Faso", "co2_pc": 0.181, "gdp_pc": 1634.0, "pop": 18646000, "co2": 3.38}, {"iso": "BDI", "country": "Burundi", "co2_pc": 0.042, "gdp_pc": 732.0, "pop": 10488000, "co2": 0.44}, {"iso": "KHM", "country": "Cambodia", "co2_pc": 0.617, "gdp_pc": 3339.0, "pop": 15766000, "co2": 9.72}, {"iso": "CMR", "country": "Cameroon", "co2_pc": 0.345, "gdp_pc": 2830.0, "pop": 23927000, "co2": 8.26}, {"iso": "CPV", "country": "Cape Verde", "co2_pc": 1.014, "gdp_pc": 6782.0, "pop": 531000, "co2": 0.54}, {"iso": "CAF", "country": "Central African Republic", "co2_pc": 0.065, "gdp_pc": 751.0, "pop": 4538000, "co2": 0.3}, {"iso": "TCD", "country": "Chad", "co2_pc": 0.068, "gdp_pc": 1784.0, "pop": 14562000, "co2": 0.99}, {"iso": "CHL", "country": "Chile", "co2_pc": 4.622, "gdp_pc": 21473.0, "pop": 18209000, "co2": 84.15}, {"iso": "CHN", "country": "China", "co2_pc": 6.755, "gdp_pc": 11951.0, "pop": 1414049024, "co2": 9552.52}, {"iso": "COL", "country": "Colombia", "co2_pc": 2.092, "gdp_pc": 12662.0, "pop": 48175000, "co2": 100.8}, {"iso": "COM", "country": "Comoros", "co2_pc": 0.253, "gdp_pc": 1711.0, "pop": 796000, "co2": 0.2}, {"iso": "COG", "country": "Congo", "co2_pc": 0.743, "gdp_pc": 4198.0, "pop": 4981000, "co2": 3.7}, {"iso": "CRI", "country": "Costa Rica", "co2_pc": 1.617, "gdp_pc": 13929.0, "pop": 4899000, "co2": 7.92}, {"iso": "HRV", "country": "Croatia", "co2_pc": 4.302, "gdp_pc": 22164.0, "pop": 4209000, "co2": 18.11}, {"iso": "CYP", "country": "Cyprus", "co2_pc": 6.298, "gdp_pc": 22684.0, "pop": 1170000, "co2": 7.37}, {"iso": "CZE", "country": "Czechia", "co2_pc": 10.041, "gdp_pc": 30888.0, "pop": 10619000, "co2": 106.63}, {"iso": "COD", "country": "Democratic Republic of Congo", "co2_pc": 0.025, "gdp_pc": 861.0, "pop": 78789000, "co2": 2.0}, {"iso": "DNK", "country": "Denmark", "co2_pc": 6.477, "gdp_pc": 45351.0, "pop": 5711000, "co2": 36.99}, {"iso": "DJI", "country": "Djibouti", "co2_pc": 0.429, "gdp_pc": 3094.0, "pop": 929000, "co2": 0.4}, {"iso": "DMA", "country": "Dominica", "co2_pc": 2.529, "gdp_pc": 10186.0, "pop": 71000, "co2": 0.18}, {"iso": "DOM", "country": "Dominican Republic", "co2_pc": 2.369, "gdp_pc": 14330.0, "pop": 10398000, "co2": 24.63}, {"iso": "ECU", "country": "Ecuador", "co2_pc": 2.396, "gdp_pc": 10248.0, "pop": 16491000, "co2": 39.51}, {"iso": "EGY", "country": "Egypt", "co2_pc": 2.472, "gdp_pc": 11753.0, "pop": 94447000, "co2": 233.52}, {"iso": "SLV", "country": "El Salvador", "co2_pc": 1.044, "gdp_pc": 8074.0, "pop": 6356000, "co2": 6.64}, {"iso": "GNQ", "country": "Equatorial Guinea", "co2_pc": 5.108, "gdp_pc": 19669.0, "pop": 1215000, "co2": 6.21}, {"iso": "EST", "country": "Estonia", "co2_pc": 13.195, "gdp_pc": 25577.0, "pop": 1317000, "co2": 17.38}, {"iso": "ETH", "country": "Ethiopia", "co2_pc": 0.139, "gdp_pc": 1776.0, "pop": 103603000, "co2": 14.43}, {"iso": "FIN", "country": "Finland", "co2_pc": 8.59, "gdp_pc": 38378.0, "pop": 5498000, "co2": 47.23}, {"iso": "GAB", "country": "Gabon", "co2_pc": 2.639, "gdp_pc": 12414.0, "pop": 2008000, "co2": 5.3}, {"iso": "GMB", "country": "Gambia", "co2_pc": 0.247, "gdp_pc": 1824.0, "pop": 2149000, "co2": 0.53}, {"iso": "GEO", "country": "Georgia", "co2_pc": 2.467, "gdp_pc": 12856.0, "pop": 4015000, "co2": 9.9}, {"iso": "DEU", "country": "Germany", "co2_pc": 9.739, "gdp_pc": 47692.0, "pop": 82194000, "co2": 800.51}, {"iso": "GHA", "country": "Ghana", "co2_pc": 0.581, "gdp_pc": 3511.0, "pop": 28482000, "co2": 16.55}, {"iso": "GRC", "country": "Greece", "co2_pc": 6.723, "gdp_pc": 24870.0, "pop": 10615000, "co2": 71.37}, {"iso": "GTM", "country": "Guatemala", "co2_pc": 0.988, "gdp_pc": 6513.0, "pop": 16583000, "co2": 16.38}, {"iso": "GIN", "country": "Guinea", "co2_pc": 0.234, "gdp_pc": 1718.0, "pop": 11738000, "co2": 2.74}, {"iso": "GNB", "country": "Guinea-Bissau", "co2_pc": 0.164, "gdp_pc": 1337.0, "pop": 1782000, "co2": 0.29}, {"iso": "HTI", "country": "Haiti", "co2_pc": 0.298, "gdp_pc": 1583.0, "pop": 10840000, "co2": 3.23}, {"iso": "HND", "country": "Honduras", "co2_pc": 1.031, "gdp_pc": 4254.0, "pop": 9271000, "co2": 9.55}, {"iso": "HKG", "country": "Hong Kong", "co2_pc": 5.989, "gdp_pc": 46935.0, "pop": 7244000, "co2": 43.39}, {"iso": "HUN", "country": "Hungary", "co2_pc": 4.86, "gdp_pc": 24198.0, "pop": 9753000, "co2": 47.4}, {"iso": "ISL", "country": "Iceland", "co2_pc": 10.535, "gdp_pc": 43368.0, "pop": 332000, "co2": 3.5}, {"iso": "IND", "country": "India", "co2_pc": 1.806, "gdp_pc": 5708.0, "pop": 1324516992, "co2": 2392.36}, {"iso": "IDN", "country": "Indonesia", "co2_pc": 2.172, "gdp_pc": 10246.0, "pop": 261556000, "co2": 568.19}, {"iso": "IRN", "country": "Iran", "co2_pc": 8.145, "gdp_pc": 15711.0, "pop": 79564000, "co2": 648.06}, {"iso": "IRQ", "country": "Iraq", "co2_pc": 5.309, "gdp_pc": 14859.0, "pop": 36611000, "co2": 194.36}, {"iso": "IRL", "country": "Ireland", "co2_pc": 8.524, "gdp_pc": 55792.0, "pop": 4696000, "co2": 40.03}, {"iso": "ISR", "country": "Israel", "co2_pc": 7.881, "gdp_pc": 32926.0, "pop": 8109000, "co2": 63.91}, {"iso": "ITA", "country": "Italy", "co2_pc": 5.878, "gdp_pc": 35112.0, "pop": 60663000, "co2": 356.56}, {"iso": "JAM", "country": "Jamaica", "co2_pc": 2.802, "gdp_pc": 7335.0, "pop": 2906000, "co2": 8.14}, {"iso": "JPN", "country": "Japan", "co2_pc": 9.417, "gdp_pc": 36004.0, "pop": 127763000, "co2": 1203.17}, {"iso": "JOR", "country": "Jordan", "co2_pc": 2.511, "gdp_pc": 9253.0, "pop": 9554000, "co2": 23.99}, {"iso": "KAZ", "country": "Kazakhstan", "co2_pc": 16.175, "gdp_pc": 23554.0, "pop": 17831000, "co2": 288.42}, {"iso": "KEN", "country": "Kenya", "co2_pc": 0.35, "gdp_pc": 3058.0, "pop": 49052000, "co2": 17.15}, {"iso": "KWT", "country": "Kuwait", "co2_pc": 25.67, "gdp_pc": 71519.0, "pop": 3957000, "co2": 101.57}, {"iso": "KGZ", "country": "Kyrgyzstan", "co2_pc": 1.587, "gdp_pc": 5591.0, "pop": 6074000, "co2": 9.64}, {"iso": "LAO", "country": "Laos", "co2_pc": 2.083, "gdp_pc": 6484.0, "pop": 6846000, "co2": 14.26}, {"iso": "LVA", "country": "Latvia", "co2_pc": 3.658, "gdp_pc": 23208.0, "pop": 1974000, "co2": 7.22}, {"iso": "LBN", "country": "Lebanon", "co2_pc": 3.947, "gdp_pc": 11784.0, "pop": 6714000, "co2": 26.5}, {"iso": "LSO", "country": "Lesotho", "co2_pc": 1.137, "gdp_pc": 2838.0, "pop": 2075000, "co2": 2.36}, {"iso": "LBR", "country": "Liberia", "co2_pc": 0.296, "gdp_pc": 762.0, "pop": 4587000, "co2": 1.36}, {"iso": "LBY", "country": "Libya", "co2_pc": 6.599, "gdp_pc": 8158.0, "pop": 6492000, "co2": 42.84}, {"iso": "LTU", "country": "Lithuania", "co2_pc": 4.612, "gdp_pc": 25974.0, "pop": 2890000, "co2": 13.33}, {"iso": "LUX", "country": "Luxembourg", "co2_pc": 15.683, "gdp_pc": 69653.0, "pop": 579000, "co2": 9.08}, {"iso": "MDG", "country": "Madagascar", "co2_pc": 0.135, "gdp_pc": 1283.0, "pop": 24894000, "co2": 3.36}, {"iso": "MWI", "country": "Malawi", "co2_pc": 0.073, "gdp_pc": 1045.0, "pop": 17205000, "co2": 1.26}, {"iso": "MYS", "country": "Malaysia", "co2_pc": 8.04, "gdp_pc": 22389.0, "pop": 30685000, "co2": 246.72}, {"iso": "MLI", "country": "Mali", "co2_pc": 0.173, "gdp_pc": 1427.0, "pop": 17965000, "co2": 3.11}, {"iso": "MLT", "country": "Malta", "co2_pc": 3.21, "gdp_pc": 27802.0, "pop": 436000, "co2": 1.4}, {"iso": "MRT", "country": "Mauritania", "co2_pc": 0.663, "gdp_pc": 2920.0, "pop": 4164000, "co2": 2.76}, {"iso": "MUS", "country": "Mauritius", "co2_pc": 3.443, "gdp_pc": 20137.0, "pop": 1262000, "co2": 4.35}, {"iso": "MEX", "country": "Mexico", "co2_pc": 3.929, "gdp_pc": 15243.0, "pop": 123333000, "co2": 484.63}, {"iso": "MDA", "country": "Moldova", "co2_pc": 1.204, "gdp_pc": 5075.0, "pop": 4066000, "co2": 4.9}, {"iso": "MNG", "country": "Mongolia", "co2_pc": 8.287, "gdp_pc": 11014.0, "pop": 3056000, "co2": 25.32}, {"iso": "MNE", "country": "Montenegro", "co2_pc": 3.214, "gdp_pc": 18768.0, "pop": 627000, "co2": 2.02}, {"iso": "MAR", "country": "Morocco", "co2_pc": 1.738, "gdp_pc": 7516.0, "pop": 35126000, "co2": 61.03}, {"iso": "MOZ", "country": "Mozambique", "co2_pc": 0.278, "gdp_pc": 1170.0, "pop": 27830000, "co2": 7.73}, {"iso": "MMR", "country": "Myanmar", "co2_pc": 0.48, "gdp_pc": 6391.0, "pop": 53045000, "co2": 25.47}, {"iso": "NAM", "country": "Namibia", "co2_pc": 1.749, "gdp_pc": 12129.0, "pop": 2358000, "co2": 4.12}, {"iso": "NPL", "country": "Nepal", "co2_pc": 0.324, "gdp_pc": 2754.0, "pop": 27263000, "co2": 8.84}, {"iso": "NLD", "country": "Netherlands", "co2_pc": 9.792, "gdp_pc": 49408.0, "pop": 16981000, "co2": 166.28}, {"iso": "NZL", "country": "New Zealand", "co2_pc": 7.355, "gdp_pc": 34127.0, "pop": 4659000, "co2": 34.27}, {"iso": "NIC", "country": "Nicaragua", "co2_pc": 0.864, "gdp_pc": 4612.0, "pop": 6304000, "co2": 5.45}, {"iso": "NER", "country": "Niger", "co2_pc": 0.099, "gdp_pc": 814.0, "pop": 20789000, "co2": 2.06}, {"iso": "NGA", "country": "Nigeria", "co2_pc": 0.628, "gdp_pc": 5324.0, "pop": 185960000, "co2": 116.77}, {"iso": "MKD", "country": "North Macedonia", "co2_pc": 3.358, "gdp_pc": 14014.0, "pop": 2081000, "co2": 6.99}, {"iso": "NOR", "country": "Norway", "co2_pc": 8.469, "gdp_pc": 76176.0, "pop": 5251000, "co2": 44.47}, {"iso": "OMN", "country": "Oman", "co2_pc": 13.403, "gdp_pc": 37508.0, "pop": 4479000, "co2": 60.03}, {"iso": "PAK", "country": "Pakistan", "co2_pc": 0.998, "gdp_pc": 5009.0, "pop": 203631008, "co2": 203.15}, {"iso": "PAN", "country": "Panama", "co2_pc": 2.592, "gdp_pc": 19767.0, "pop": 4037000, "co2": 10.46}, {"iso": "PRY", "country": "Paraguay", "co2_pc": 1.055, "gdp_pc": 8713.0, "pop": 6778000, "co2": 7.15}, {"iso": "PER", "country": "Peru", "co2_pc": 1.693, "gdp_pc": 11479.0, "pop": 30926000, "co2": 52.36}, {"iso": "PHL", "country": "Philippines", "co2_pc": 1.179, "gdp_pc": 7573.0, "pop": 103664000, "co2": 122.24}, {"iso": "POL", "country": "Poland", "co2_pc": 8.529, "gdp_pc": 26323.0, "pop": 37989000, "co2": 324.01}, {"iso": "PRT", "country": "Portugal", "co2_pc": 4.886, "gdp_pc": 27600.0, "pop": 10326000, "co2": 50.46}, {"iso": "QAT", "country": "Qatar", "co2_pc": 38.498, "gdp_pc": 113037.0, "pop": 2654000, "co2": 102.17}, {"iso": "ROU", "country": "Romania", "co2_pc": 3.83, "gdp_pc": 20661.0, "pop": 19796000, "co2": 75.81}, {"iso": "RUS", "country": "Russia", "co2_pc": 11.14, "gdp_pc": 22853.0, "pop": 145275008, "co2": 1618.3}, {"iso": "RWA", "country": "Rwanda", "co2_pc": 0.09, "gdp_pc": 1731.0, "pop": 11669000, "co2": 1.05}, {"iso": "LCA", "country": "Saint Lucia", "co2_pc": 1.852, "gdp_pc": 9783.0, "pop": 180000, "co2": 0.33}, {"iso": "STP", "country": "Sao Tome and Principe", "co2_pc": 0.596, "gdp_pc": 3550.0, "pop": 203000, "co2": 0.12}, {"iso": "SAU", "country": "Saudi Arabia", "co2_pc": 17.438, "gdp_pc": 46235.0, "pop": 32443000, "co2": 565.75}, {"iso": "SEN", "country": "Senegal", "co2_pc": 0.658, "gdp_pc": 2646.0, "pop": 14994000, "co2": 9.86}, {"iso": "SRB", "country": "Serbia", "co2_pc": 5.086, "gdp_pc": 13779.0, "pop": 8854000, "co2": 45.04}, {"iso": "SYC", "country": "Seychelles", "co2_pc": 6.183, "gdp_pc": 24079.0, "pop": 96000, "co2": 0.59}, {"iso": "SLE", "country": "Sierra Leone", "co2_pc": 0.127, "gdp_pc": 879.0, "pop": 7329000, "co2": 0.93}, {"iso": "SGP", "country": "Singapore", "co2_pc": 7.123, "gdp_pc": 68624.0, "pop": 5654000, "co2": 40.27}, {"iso": "SVK", "country": "Slovakia", "co2_pc": 6.417, "gdp_pc": 26461.0, "pop": 5442000, "co2": 34.92}, {"iso": "SVN", "country": "Slovenia", "co2_pc": 6.951, "gdp_pc": 28525.0, "pop": 2074000, "co2": 14.42}, {"iso": "ZAF", "country": "South Africa", "co2_pc": 8.185, "gdp_pc": 11529.0, "pop": 56208000, "co2": 460.04}, {"iso": "KOR", "country": "South Korea", "co2_pc": 12.121, "gdp_pc": 36287.0, "pop": 50983000, "co2": 617.96}, {"iso": "ESP", "country": "Espa\u00f1a", "co2_pc": 5.592, "gdp_pc": 31737.0, "pop": 46634000, "co2": 260.76}, {"iso": "LKA", "country": "Sri Lanka", "co2_pc": 1.095, "gdp_pc": 11988.0, "pop": 21021000, "co2": 23.03}, {"iso": "SDN", "country": "Sudan", "co2_pc": 0.485, "gdp_pc": 4266.0, "pop": 39847000, "co2": 19.31}, {"iso": "SWE", "country": "Sweden", "co2_pc": 4.369, "gdp_pc": 44734.0, "pop": 9836000, "co2": 42.97}, {"iso": "CHE", "country": "Switzerland", "co2_pc": 4.677, "gdp_pc": 62649.0, "pop": 8380000, "co2": 39.19}, {"iso": "SYR", "country": "Syria", "co2_pc": 1.632, "gdp_pc": 3776.0, "pop": 17466000, "co2": 28.51}, {"iso": "TWN", "country": "Taiwan", "co2_pc": 11.232, "gdp_pc": 41705.0, "pop": 23618000, "co2": 265.28}, {"iso": "TJK", "country": "Tajikistan", "co2_pc": 0.728, "gdp_pc": 3407.0, "pop": 8664000, "co2": 6.3}, {"iso": "TZA", "country": "Tanzania", "co2_pc": 0.199, "gdp_pc": 2526.0, "pop": 53049000, "co2": 10.54}, {"iso": "THA", "country": "Thailand", "co2_pc": 4.084, "gdp_pc": 13948.0, "pop": 68971000, "co2": 281.7}, {"iso": "TGO", "country": "Togo", "co2_pc": 0.412, "gdp_pc": 1565.0, "pop": 7510000, "co2": 3.1}, {"iso": "TTO", "country": "Trinidad and Tobago", "co2_pc": 29.065, "gdp_pc": 25992.0, "pop": 1378000, "co2": 40.05}, {"iso": "TUN", "country": "Tunisia", "co2_pc": 2.566, "gdp_pc": 10439.0, "pop": 11304000, "co2": 29.01}, {"iso": "TUR", "country": "Turkey", "co2_pc": 5.026, "gdp_pc": 19667.0, "pop": 79828000, "co2": 401.24}, {"iso": "TKM", "country": "Turkmenistan", "co2_pc": 12.392, "gdp_pc": 20841.0, "pop": 5662000, "co2": 70.16}, {"iso": "UGA", "country": "Uganda", "co2_pc": 0.121, "gdp_pc": 1946.0, "pop": 39649000, "co2": 4.8}, {"iso": "UKR", "country": "Ukraine", "co2_pc": 5.238, "gdp_pc": 9594.0, "pop": 44714000, "co2": 234.2}, {"iso": "ARE", "country": "United Arab Emirates", "co2_pc": 24.419, "gdp_pc": 70185.0, "pop": 9361000, "co2": 228.58}, {"iso": "GBR", "country": "United Kingdom", "co2_pc": 6.02, "gdp_pc": 38915.0, "pop": 66298000, "co2": 399.11}, {"iso": "USA", "country": "United States", "co2_pc": 16.384, "gdp_pc": 53248.0, "pop": 323016000, "co2": 5292.27}, {"iso": "URY", "country": "Uruguay", "co2_pc": 1.906, "gdp_pc": 19629.0, "pop": 3424000, "co2": 6.53}, {"iso": "UZB", "country": "Uzbekistan", "co2_pc": 3.347, "gdp_pc": 9128.0, "pop": 31442000, "co2": 105.22}, {"iso": "VNM", "country": "Vietnam", "co2_pc": 1.98, "gdp_pc": 6141.0, "pop": 93640000, "co2": 185.43}, {"iso": "YEM", "country": "Yemen", "co2_pc": 0.384, "gdp_pc": 2309.0, "pop": 27168000, "co2": 10.43}, {"iso": "ZMB", "country": "Zambia", "co2_pc": 0.296, "gdp_pc": 3519.0, "pop": 16363000, "co2": 4.84}, {"iso": "ZWE", "country": "Zimbabwe", "co2_pc": 0.771, "gdp_pc": 1793.0, "pop": 14030000, "co2": 10.81}];
const TOP15 = ["China", "United States", "India", "Russia", "Japan", "Iran", "Germany", "Indonesia", "South Korea", "Saudi Arabia", "South Africa", "Brazil", "Mexico", "Australia", "Turkey"];

// TABS
document.querySelectorAll('.tab').forEach(t => {
  t.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(x => x.classList.remove('active'));
    document.querySelectorAll('.panel').forEach(x => x.classList.remove('active'));
    t.classList.add('active');
    document.getElementById('panel-' + t.dataset.tab).classList.add('active');
    if (t.dataset.tab === 'trend') drawTrendChart();
    if (t.dataset.tab === 'scatter') drawScatter();
  });
});

// TOOLTIP
const tooltip = document.getElementById('tooltip');
function showTT(e, html) {
  tooltip.innerHTML = html;
  tooltip.style.display = 'block';
  moveTooltip(e);
}
function moveTooltip(e) {
  let x = e.clientX + 14, y = e.clientY - 10;
  if (x + 230 > window.innerWidth) x = e.clientX - 230;
  tooltip.style.left = x + 'px';
  tooltip.style.top = y + 'px';
}
function hideTT() { tooltip.style.display = 'none'; }
document.addEventListener('mousemove', e => { if (tooltip.style.display === 'block') moveTooltip(e); });

// MAP
let currentMetric = 'co2_pc';
const metricCfg = {
  co2_pc: { max: 40, mid: 10, fmt: v => v.toFixed(1) + ' t', midLabel: '10 t', maxLabel: '40 t' },
  co2:    { max: 5500, mid: 1000, fmt: v => v.toFixed(0) + ' Mt', midLabel: '1000 Mt', maxLabel: '5500 Mt' },
  share:  { max: 30, mid: 5, fmt: v => v.toFixed(2) + '%', midLabel: '5%', maxLabel: '30%' }
};

const colorInterp = d3.scaleSequential()
  .interpolator(d3.interpolateRgbBasis(['#14532d','#166534','#16a34a','#4ade80','#fbbf24','#ef4444']));

const isoToData = {};
MAP_DATA.forEach(d => isoToData[d.iso] = d);

const NUM_TO_ISO = {
  4:'AFG',8:'ALB',12:'DZA',24:'AGO',32:'ARG',36:'AUS',40:'AUT',50:'BGD',56:'BEL',
  64:'BTN',68:'BOL',76:'BRA',100:'BGR',104:'MMR',116:'KHM',120:'CMR',124:'CAN',
  152:'CHL',156:'CHN',170:'COL',178:'COG',180:'COD',188:'CRI',191:'HRV',192:'CUB',
  203:'CZE',208:'DNK',218:'ECU',818:'EGY',222:'SLV',231:'ETH',246:'FIN',250:'FRA',
  266:'GAB',276:'DEU',288:'GHA',300:'GRC',320:'GTM',324:'GIN',332:'HTI',340:'HND',
  348:'HUN',356:'IND',360:'IDN',364:'IRN',368:'IRQ',372:'IRL',376:'ISR',380:'ITA',
  388:'JAM',392:'JPN',400:'JOR',398:'KAZ',404:'KEN',408:'PRK',410:'KOR',414:'KWT',
  418:'LAO',422:'LBN',430:'LBR',434:'LBY',458:'MYS',466:'MLI',484:'MEX',504:'MAR',
  508:'MOZ',516:'NAM',524:'NPL',528:'NLD',554:'NZL',558:'NIC',562:'NER',566:'NGA',
  578:'NOR',586:'PAK',591:'PAN',600:'PRY',604:'PER',608:'PHL',616:'POL',620:'PRT',
  634:'QAT',642:'ROU',643:'RUS',682:'SAU',686:'SEN',694:'SLE',706:'SOM',710:'ZAF',
  724:'ESP',728:'SSD',736:'SDN',752:'SWE',756:'CHE',760:'SYR',762:'TJK',764:'THA',
  768:'TGO',780:'TTO',788:'TUN',792:'TUR',800:'UGA',804:'UKR',784:'ARE',826:'GBR',
  840:'USA',858:'URY',860:'UZB',862:'VEN',704:'VNM',887:'YEM',894:'ZMB',716:'ZWE',
  44:'BHS',48:'BHR',51:'ARM',84:'BLZ',96:'BRN',112:'BLR',140:'CAF',144:'LKA',
  148:'TCD',174:'COM',204:'BEN',212:'DMA',214:'DOM',232:'ERI',233:'EST',242:'FJI',
  262:'DJI',268:'GEO',270:'GMB',296:'KIR',308:'GRD',316:'GUM',328:'GUY',344:'HKG',
  352:'ISL',417:'KGZ',426:'LSO',428:'LVA',440:'LTU',442:'LUX',450:'MDG',454:'MWI',
  462:'MDV',470:'MLT',478:'MRT',480:'MUS',496:'MNG',498:'MDA',520:'NRU',540:'NCL',
  548:'VUT',570:'NIU',583:'FSM',585:'PLW',598:'PNG',626:'TLS',646:'RWA',659:'KNA',
  662:'LCA',670:'VCT',678:'STP',690:'SYC',702:'SGP',703:'SVK',705:'SVN',740:'SUR',
  748:'SWZ',795:'TKM',798:'TUV',807:'MKD',854:'BFA',882:'WSM',
};

async function drawMap() {
  const svg = d3.select('#world-map');
  const W = svg.node().parentElement.clientWidth || 900;
  const H = 480;
  svg.attr('viewBox', `0 0 ${W} ${H}`);

  const proj = d3.geoNaturalEarth1().scale(W/6.5).translate([W/2, H/2]);
  const pathGen = d3.geoPath().projection(proj);

  const zoom = d3.zoom().scaleExtent([1,8]).on('zoom', e => g.attr('transform', e.transform));
  svg.call(zoom);

  document.getElementById('zoom-in').onclick = () => svg.transition().call(zoom.scaleBy, 1.5);
  document.getElementById('zoom-out').onclick = () => svg.transition().call(zoom.scaleBy, 0.67);
  document.getElementById('zoom-reset').onclick = () => svg.transition().call(zoom.transform, d3.zoomIdentity);

  let geo;
  try {
    geo = await d3.json('https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json');
  } catch(e) {
    svg.append('text').attr('x',W/2).attr('y',H/2).attr('text-anchor','middle')
      .attr('fill','#6b8f6b').attr('font-size','12px').text('Error carregant el mapa.');
    return;
  }

  const countries = topojson.feature(geo, geo.objects.countries);
  const g = svg.append('g');

  g.append('path').datum({type:'Sphere'}).attr('d',pathGen)
    .attr('fill','#0d1a0d').attr('stroke','#1e2e1e').attr('stroke-width',0.5);
  g.append('path').datum(d3.geoGraticule()()).attr('d',pathGen)
    .attr('fill','none').attr('stroke','rgba(30,46,30,0.3)').attr('stroke-width',0.3);

  function getColor(iso) {
    const d = iso ? isoToData[iso] : null;
    if (!d || d[currentMetric] == null) return '#1e2e1e';
    return colorInterp(d[currentMetric]);
  }

  function updateColors() {
    const cfg = metricCfg[currentMetric];
    colorInterp.domain([0, cfg.max]);
    document.getElementById('leg-mid').textContent = cfg.midLabel;
    document.getElementById('leg-max').textContent = cfg.maxLabel;
    g.selectAll('.cp').attr('fill', function() { return getColor(d3.select(this).attr('data-iso')); });
  }

  g.selectAll('.cp')
    .data(countries.features).enter().append('path')
    .attr('class','country-path cp')
    .attr('d', pathGen)
    .attr('data-iso', d => NUM_TO_ISO[d.id] || '')
    .attr('fill', d => getColor(NUM_TO_ISO[d.id]))
    .on('mouseenter', function(event, d) {
      const iso = NUM_TO_ISO[d.id];
      const cd = iso ? isoToData[iso] : null;
      if (!cd) return;
      showTT(event, `<div class="tt-name">${cd.country}</div>
        <div class="tt-row"><span>CO\u2082/c\u00e0pita</span><span class="tt-val">${cd.co2_pc != null ? cd.co2_pc.toFixed(2)+' t' : 'N/D'}</span></div>
        <div class="tt-row"><span>CO\u2082 total</span><span class="tt-val">${cd.co2 != null ? cd.co2.toFixed(1)+' Mt' : 'N/D'}</span></div>
        <div class="tt-row"><span>% global</span><span class="tt-val">${cd.share != null ? cd.share.toFixed(2)+'%' : 'N/D'}</span></div>`);
    })
    .on('mouseleave', hideTT)
    .on('click', function(event, d) {
      const iso = NUM_TO_ISO[d.id];
      const cd = iso ? isoToData[iso] : null;
      if (!cd) return;
      g.selectAll('.cp').classed('selected', false);
      d3.select(this).classed('selected', true);
      document.getElementById('cc-name').textContent = cd.country;
      document.getElementById('cc-pc').textContent = cd.co2_pc != null ? cd.co2_pc.toFixed(2)+' t' : 'N/D';
      document.getElementById('cc-co2').textContent = cd.co2 != null ? cd.co2.toFixed(1)+' Mt' : 'N/D';
      document.getElementById('cc-share').textContent = cd.share != null ? cd.share.toFixed(2)+'%' : 'N/D';
      document.getElementById('cc-pop').textContent = cd.pop != null ? (cd.pop/1e6).toFixed(2)+' M' : 'N/D';
    });

  document.querySelectorAll('.metric-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.metric-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentMetric = btn.dataset.metric;
      updateColors();
    });
  });

  updateColors();
}

// TREND
const TCOLORS = ['#4ade80','#60a5fa','#f472b6','#fb923c','#a78bfa','#34d399','#fbbf24','#f87171','#818cf8','#2dd4bf','#e879f9','#facc15','#86efac','#93c5fd','#fca5a5'];
let selCountries = ['China','United States','India','Russia','Germany'];

function buildTrendList() {
  const list = document.getElementById('trend-country-list');
  list.innerHTML = '';
  TOP15.forEach((c, i) => {
    const item = document.createElement('div');
    item.className = 'cl-item' + (selCountries.includes(c) ? ' active' : '');
    item.innerHTML = `<span class="cl-dot" style="background:${TCOLORS[i]}"></span>${c}`;
    item.addEventListener('click', () => {
      if (selCountries.includes(c)) {
        if (selCountries.length > 1) { selCountries = selCountries.filter(x => x !== c); item.classList.remove('active'); }
      } else { selCountries.push(c); item.classList.add('active'); }
      drawTrendChart();
    });
    list.appendChild(item);
  });
}

function drawTrendChart() {
  const svg = d3.select('#trend-chart');
  svg.selectAll('*').remove();
  const W = svg.node().parentElement.clientWidth - 48 || 650;
  const H = 400;
  const m = {top:20, right:130, bottom:45, left:58};
  const w = W - m.left - m.right, h = H - m.top - m.bottom;
  svg.attr('viewBox', `0 0 ${W} ${H}`);
  const g = svg.append('g').attr('transform', `translate(${m.left},${m.top})`);

  const x = d3.scaleLinear().domain([1990,2019]).range([0,w]);
  let allVals = [];
  selCountries.forEach(c => { if(TREND_DATA[c]) TREND_DATA[c].forEach(d => { if(d.v) allVals.push(d.v); }); });
  const y = d3.scaleLinear().domain([0, d3.max(allVals)*1.05]).range([h,0]).nice();

  g.append('g').attr('class','grid').call(d3.axisLeft(y).tickSize(-w).tickFormat('').ticks(5));
  g.append('g').attr('class','grid').attr('transform',`translate(0,${h})`).call(d3.axisBottom(x).tickSize(-h).tickFormat('').ticks(10));
  g.append('g').attr('class','axis').attr('transform',`translate(0,${h})`).call(d3.axisBottom(x).tickFormat(d3.format('d')).ticks(10));
  g.append('g').attr('class','axis').call(d3.axisLeft(y).ticks(5).tickFormat(d => d >= 1000 ? (d/1000).toFixed(1)+'k' : d));

  g.append('text').attr('x',w/2).attr('y',h+38).attr('text-anchor','middle')
    .attr('fill','#3a5a3a').attr('font-size','.6rem').attr('font-family','IBM Plex Mono').text('Any');
  g.append('text').attr('transform','rotate(-90)').attr('x',-h/2).attr('y',-48)
    .attr('text-anchor','middle').attr('fill','#3a5a3a').attr('font-size','.6rem').attr('font-family','IBM Plex Mono').text('CO\u2082 total (Mt)');

  const line = d3.line().x(d=>x(d.y)).y(d=>y(d.v)).defined(d=>d.v!=null).curve(d3.curveMonotoneX);

  selCountries.forEach((c, ci) => {
    const data = TREND_DATA[c]; if (!data) return;
    const idx = TOP15.indexOf(c);
    const color = TCOLORS[idx >= 0 ? idx : ci % TCOLORS.length];
    g.append('path').datum(data).attr('fill','none').attr('stroke',color)
      .attr('stroke-width',2).attr('d',line).attr('opacity',0.9);
    const last = data.filter(d=>d.v!=null).slice(-1)[0];
    if (last) {
      g.append('text').attr('x',x(last.y)+5).attr('y',y(last.v))
        .attr('fill',color).attr('font-size','.58rem').attr('font-family','IBM Plex Mono')
        .attr('dominant-baseline','middle').text(c.length>12?c.substring(0,11)+'\u2026':c);
    }
  });

  const hoverLine = g.append('line').attr('stroke','rgba(74,222,128,.3)').attr('stroke-width',1)
    .attr('stroke-dasharray','4,2').attr('y1',0).attr('y2',h).style('display','none');

  svg.on('mousemove', function(event) {
    const [mx] = d3.pointer(event, g.node());
    const year = Math.round(x.invert(mx));
    if (year < 1990 || year > 2019) { hideTT(); hoverLine.style('display','none'); return; }
    hoverLine.style('display','block').attr('x1',x(year)).attr('x2',x(year));
    let html = `<div class="tt-name">Any ${year}</div>`;
    selCountries.forEach(c => {
      const d = TREND_DATA[c]?.find(r => r.y === year);
      if (d?.v != null) {
        const idx = TOP15.indexOf(c);
        const color = TCOLORS[idx >= 0 ? idx : 0];
        html += `<div class="tt-row"><span style="color:${color}">${c}</span><span class="tt-val">${d.v.toFixed(0)} Mt</span></div>`;
      }
    });
    showTT(event, html);
  }).on('mouseleave', () => { hideTT(); hoverLine.style('display','none'); });
}

// SCATTER
let xScaleType = 'log';

function drawScatter() {
  const svg = d3.select('#scatter-chart');
  svg.selectAll('*').remove();
  const W = svg.node().parentElement.clientWidth - 48 || 800;
  const H = 500;
  const m = {top:20, right:30, bottom:65, left:68};
  const w = W - m.left - m.right, h = H - m.top - m.bottom;
  svg.attr('viewBox', `0 0 ${W} ${H}`);
  const g = svg.append('g').attr('transform', `translate(${m.left},${m.top})`);

  const valid = SCATTER_DATA.filter(d => d.gdp_pc > 0 && d.co2_pc > 0 && d.pop > 0);

  // X: log or linear
  const xMin = d3.min(valid, d=>d.gdp_pc);
  const xMax = d3.max(valid, d=>d.gdp_pc);
  const x = xScaleType === 'log'
    ? d3.scaleLog().domain([xMin*0.8, xMax*1.3]).range([0,w])
    : d3.scaleLinear().domain([0, xMax*1.05]).range([0,w]).nice();

  // Y: always linear
  const y = d3.scaleLinear().domain([0, d3.max(valid,d=>d.co2_pc)*1.05]).range([h,0]).nice();

  const rScale = d3.scaleSqrt().domain([0, d3.max(valid,d=>d.co2||0)]).range([3,18]);

  // Grid
  g.append('g').attr('class','grid').call(d3.axisLeft(y).tickSize(-w).tickFormat('').ticks(6));
  g.append('g').attr('class','grid').attr('transform',`translate(0,${h})`)
    .call(d3.axisBottom(x).tickSize(-h).tickFormat('').ticks(6));

  // X axis — few, well-spaced ticks
  const xFmt = d => {
    if(d>=1000000) return '$'+(d/1000000).toFixed(0)+'M';
    if(d>=1000) return '$'+(d/1000).toFixed(0)+'k';
    return '$'+d;
  };
  const xAxis = xScaleType === 'log'
    ? d3.axisBottom(x).tickValues([1000,3000,10000,30000,100000]).tickFormat(xFmt)
    : d3.axisBottom(x).ticks(6).tickFormat(xFmt);
  g.append('g').attr('class','axis').attr('transform',`translate(0,${h})`).call(xAxis)
    .selectAll('text').style('font-size','.62rem');

  // Y axis
  g.append('g').attr('class','axis').call(d3.axisLeft(y).ticks(6).tickFormat(d=>d+' t'));

  // Axis labels
  g.append('text').attr('x',w/2).attr('y',h+50).attr('text-anchor','middle')
    .attr('fill','#3a5a3a').attr('font-size','.63rem').attr('font-family','IBM Plex Mono')
    .text('PIB per c\u00e0pita (USD, 2016)');
  g.append('text').attr('transform','rotate(-90)').attr('x',-h/2).attr('y',-55)
    .attr('text-anchor','middle').attr('fill','#3a5a3a').attr('font-size','.63rem').attr('font-family','IBM Plex Mono')
    .text('CO\u2082 per c\u00e0pita (t)');

  const colorFn = d3.scaleLinear()
    .domain([0,5,15,30,40])
    .range(['#166534','#4ade80','#fbbf24','#f87171','#dc2626']).clamp(true);

  const sorted = [...valid].sort((a,b) => (b.co2||0)-(a.co2||0));

  g.selectAll('.dot')
    .data(sorted).enter().append('circle')
    .attr('cx', d=>x(d.gdp_pc)).attr('cy', d=>y(d.co2_pc))
    .attr('r', d=>rScale(d.co2||0))
    .attr('fill', d=>colorFn(d.co2_pc)).attr('opacity',0.7)
    .attr('stroke','rgba(0,0,0,.25)').attr('stroke-width',.5).style('cursor','pointer')
    .on('mouseenter', function(event, d) {
      d3.select(this).raise().attr('opacity',1).attr('stroke','#4ade80').attr('stroke-width',1.5);
      showTT(event, `<div class="tt-name">${d.country}</div>
        <div class="tt-row"><span>CO\u2082/c\u00e0pita</span><span class="tt-val">${d.co2_pc.toFixed(2)} t</span></div>
        <div class="tt-row"><span>PIB/c\u00e0pita</span><span class="tt-val">$${d3.format(',')(Math.round(d.gdp_pc))}</span></div>
        <div class="tt-row"><span>CO\u2082 total</span><span class="tt-val">${d.co2?.toFixed(1) ?? 'N/D'} Mt</span></div>
        <div class="tt-row"><span>Poblaci\u00f3</span><span class="tt-val">${(d.pop/1e6).toFixed(1)} M</span></div>`);
    })
    .on('mouseleave', function() {
      d3.select(this).attr('opacity',0.7).attr('stroke','rgba(0,0,0,.25)').attr('stroke-width',.5);
      hideTT();
    });

  // Labels for notable countries
  const labelOffsets = {
    'China':         [6,-8],'United States':[6,-8],'India':[6,6],
    'Germany':       [6,-8],'Qatar':[6,-8],'Saudi Arabia':[6,8],
    'Australia':     [6,-8],'Brazil':[6,6],'Russia':[6,-8],
    'Japan':         [6,6],'Norway':[6,-8],'Switzerland':[6,8],
    'South Korea':   [6,-8],'Canada':[6,-8],
    'Kuwait':        [-68,-8],'Trinidad and Tobago':[-108,6],
  };
  g.selectAll('.dlabel')
    .data(valid.filter(d=>d.country in labelOffsets)).enter().append('text')
    .attr('x', d=>x(d.gdp_pc)+(labelOffsets[d.country][0]))
    .attr('y', d=>y(d.co2_pc)+(labelOffsets[d.country][1]))
    .attr('font-size','.55rem').attr('font-family','IBM Plex Mono')
    .attr('fill','rgba(180,220,180,.75)').text(d=>d.country);
}

document.querySelectorAll('.scale-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.scale-btn').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    xScaleType = btn.dataset.scale;
    drawScatter();
  });
});

// Init
window.addEventListener('DOMContentLoaded', () => {
  drawMap();
  buildTrendList();
});
