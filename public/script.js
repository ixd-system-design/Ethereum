
import * as d3 from "https://cdn.jsdelivr.net/npm/d3@7/+esm";

const getData = async () => {
  try {
    const response = await fetch('/api/ethereum');
    if (!response.ok) {
      throw new Error(`Price history request failed with HTTP ${response.status}.`);
    }

    const data = await response.json();
    if (!Array.isArray(data) || data.length === 0) {
      throw new Error('Price history response contains no price data.');
    }

    const transformedData = data.map(entry => ({
      date: new Date(entry.time_period_start),
      price: entry.rate_close
    }));
    createChart(transformedData);
  } catch (error) {
    document.querySelector('#content').textContent = 'Ethereum price data is unavailable. Please try again later.';
    console.error('Unable to load Ethereum price history:', error);
  }
};


const createChart = (transformedData) => {

  //
  const svg = d3.select("svg");

  // Define chart dimensions
  const width = 800;
  const height = 600;
  const margin = { top: 50, right: 50, bottom: 50, left: 50 };

  // Create a group for the chart elements
  const chartGroup = svg.append("g")
    .attr("transform", `translate(${margin.left}, ${margin.top})`);

  // Create scales
  const xScale = d3.scaleUtc()
    .domain(d3.extent(transformedData, d => d.date))
    .range([0, width - margin.left - margin.right]);

  const yScale = d3.scaleLinear()
    .domain([0, d3.max(transformedData, d => d.price)])
    .range([height - margin.bottom - margin.top, 0]);

  // Create a line generator
  const line = d3.line()
    .x(d => xScale(d.date))
    .y(d => yScale(d.price));

  // Draw the line
  chartGroup.append("path")
    .datum(transformedData)
    .attr("class", "line")
    .attr("d", line);

  // Add axes
  chartGroup.append("g")
    .attr("class", "x-axis")
    .attr("transform", `translate(0, ${height - margin.bottom - margin.top})`)
    .call(d3.axisBottom(xScale));

  chartGroup.append("g")
    .attr("class", "y-axis")
    .call(d3.axisLeft(yScale));



}

getData();
