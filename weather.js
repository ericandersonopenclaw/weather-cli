#!/usr/bin/env node
/**
 * weather - Simple weather CLI using wttr.in
 * Usage: weather [location]
 */

const https = require('https');

const args = process.argv.slice(2);

if (args.includes('--help') || args.includes('-h')) {
  console.log(`weather 🦞 - Simple weather CLI

Usage: weather [location]

Examples:
  weather              # Default location
  weather London
  weather "New York"
`);
  process.exit(0);
}

const location = args[0] || '';
const url = `https://wttr.in/${encodeURIComponent(location)}?format=j1`;

https.get(url, (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    try {
      const json = JSON.parse(data);
      const current = json.current_condition[0];
      console.log(`\n🌤️  Weather for ${current.areaName?.[0]?.value || location || 'your location'}`);
      console.log('─'.repeat(40));
      console.log(`Temperature: ${current.temp_C}°C (${current.temp_F}°F)`);
      console.log(`Condition:   ${current.weatherDesc?.[0]?.value}`);
      console.log(`Humidity:    ${current.humidity}%`);
      console.log(`Wind:        ${current.windspeedKmph} km/h`);
      console.log(`Feels like:  ${current.FeelsLikeC}°C`);
    } catch (e) {
      console.log('❌ Could not fetch weather. Try a different location.');
    }
  });
}).on('error', () => {
  console.log('❌ Could not connect to weather service');
});
