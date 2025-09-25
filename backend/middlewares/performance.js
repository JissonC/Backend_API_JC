// middlewares/performance.js

let counter = 0;

const performance = (req, res, next) => {
  // Log del método y URL
  console.log(`${req.method} ${req.url}`);

  // Log del body si existe
  if (req.body && Object.keys(req.body).length > 0) {
    console.log("Body:", JSON.stringify(req.body, null, 2));
  }

  console.log("--------------------------------");
  console.log("Request IP:", req.ip);
  console.log("Request Time:", new Date().toISOString());

  // Contador de requests
  counter += 1;
  req.counter = counter;

  // Log de headers
  console.log("Headers:", req.headers);

  next();
};

export default performance;
