# Calculate API

A simple Express API that returns sum and average from an array of numbers.

## Route
POST /calculate

Body:
{
  "numbers": [1, 2, 3, 4]
}

Response:
{
  "sum": 10,
  "average": 2.5
}

## Run the project
npm install
node app.js
