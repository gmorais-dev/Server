function sendJson(res, statusCode, data) {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');

  if (statusCode === 204) {
    res.end();
    return;
  }

  res.end(JSON.stringify(data));
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';

    req.on('data', (chunk) => {
      body += chunk;
    });

    req.on('end', () => {
      if (!body) {
        resolve({});
        return;
      }

      try {
        resolve(JSON.parse(body));
      } catch (error) {
        const invalidJsonError = new Error('JSON invalido');
        invalidJsonError.statusCode = 400;
        reject(invalidJsonError);
      }
    });

    req.on('error', reject);
  });
}

module.exports = {
  sendJson,
  readJsonBody
};
