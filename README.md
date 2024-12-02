# Ethereum
[![Open in Coder](https://ixdcoder.com/open-in-coder.svg)](https://ixdcoder.com/templates/Node/workspace?name=Etherium&mode=auto&param.git_repo=https://bender.sheridanc.on.ca/system-design/etherium&param.code_template=custom)

This project charts an up-to-date history of the price of Etherium over the last 30 days. Data is gathered by NodeJS via the [CoinAPI](https://www.coinapi.io/), and published via an Express API endpoint to the frontend. The frontend itself leverages [D3.js](https://d3js.org/) to construct a line chart with custom labels and axes. 