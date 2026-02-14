const express = require("express");
const { MercadoPagoConfig, Preference } = require("mercadopago");

const app = express();

app.use(express.json());

const client = new MercadoPagoConfig({
  accessToken: process.env.MP_ACCESS_TOKEN,
});

app.get("/crear-preferencia", async (req, res) => {
  try {
    const preference = new Preference(client);

    const response = await preference.create({
      body: {
        items: [
          {
            title: "Servicio Digital",
            quantity: 1,
            unit_price: 1500,
          },
        ],
        back_urls: {
          success: "https://google.com",
          failure: "https://google.com",
          pending: "https://google.com",
        },
        auto_return: "approved",
      },
    });

    console.log("Respuesta MercadoPago:", response);

    res.redirect(response.init_point);

  } catch (error) {
    console.error("Error:", error);
    res.status(500).send("Error al crear preferencia");
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Servidor activo en puerto", PORT);
});
