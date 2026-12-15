const { onRequest } = require("firebase-functions/https");
const logger = require("firebase-functions/logger");

exports.testRewrite = onRequest({
    region: "asia-southeast1"
}, (request, response) => {
    logger.info("Hello logs!", { structuredData: true });
    response.send("Hello from Firebase!");
});
