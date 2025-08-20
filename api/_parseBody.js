export async function parseBody(req) {
  // If body already parsed by Vercel (req.body), return it.
  if (req.body && Object.keys(req.body).length > 0) return req.body;

  // Otherwise, read raw data
  return await new Promise((resolve, reject) => {
    let data = '';
    req.on('data', chunk => { data += chunk; });
    req.on('end', () => {
      if (!data) return resolve({});
      try {
        resolve(JSON.parse(data));
      } catch (e) {
        resolve({});
      }
    });
    req.on('error', err => reject(err));
  });
}