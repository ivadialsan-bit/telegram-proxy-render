const express = require('express');
const axios = require('axios');
const app = express();
app.use(express.json());

app.all('/bot:token/*', async (req, res) => {
  const token = req.params.token;
  const path = req.params[0];
  const url = `https://api.telegram.org/bot${token}/${path}`;
  try {
    const response = await axios({
      method: req.method,
      url,
      data: req.body,
      params: req.query
    });
    res.json(response.data);
  } catch (e) {
    res.status(e.response?.status || 500).json(e.response?.data || { error: e.message });
  }
});

app.listen(process.env.PORT || 3000, () => console.log('TG proxy running'));
