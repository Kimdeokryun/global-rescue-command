const { onRequest } = require("firebase-functions/v2/https");
const { onSchedule } = require("firebase-functions/v2/scheduler");
const logger = require("firebase-functions/logger");
const admin = require("firebase-admin");

admin.initializeApp();

// PayPal Webhook
exports.paypalWebhook = onRequest(async (req, res) => {
  const event = req.body;
  const eventType = event.event_type;

  logger.info("Received PayPal Webhook:", eventType);

  try {
    if (eventType === "PAYMENT.CAPTURE.COMPLETED") {
      const resource = event.resource;
      const customId = resource.custom_id;

      if (customId) {
        await admin.firestore().collection('users').doc(customId).update({
          tier: 'commander',
          credits: admin.firestore.FieldValue.increment(100)
        });
        await admin.firestore().collection('payments').add({
          transactionId: resource.id,
          amount: resource.amount.value,
          currency: resource.amount.currency_code,
          status: resource.status,
          productType: 'one_time',
          userId: customId,
          createdAt: admin.firestore.FieldValue.serverTimestamp()
        });
      }

    } else if (eventType === "BILLING.SUBSCRIPTION.CANCELLED") {
      const resource = event.resource;
      logger.info("Subscription Cancelled", resource.id);
    }

    res.status(200).send("Webhook Received");
  } catch (error) {
    logger.error("Error processing webhook:", error);
    res.status(500).send("Internal Server Error");
  }
});

// USGS Data Fetcher
exports.fetchUSGSData = onSchedule("every 5 minutes", async (event) => {
  logger.info("Fetching USGS Data...");
  try {
    // Fetch last 2.5 magnitude earthquakes (using native fetch in Node 18)
    const response = await fetch("https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/2.5_day.geojson");
    const data = await response.json();

    const batch = admin.firestore().batch();
    let count = 0;
    const processedIds = new Set();

    for (const feature of data.features) {
      const { id, properties, geometry } = feature;
      const { mag, place, time, title, url } = properties;
      const [lng, lat, depth] = geometry.coordinates;

      // Filter: Magnitude > 4.0 for "Game Worthy" events
      if (mag < 4.0) continue;

      // Deduplication Check (Simple)
      if (processedIds.has(id)) continue;
      processedIds.add(id);

      const missionRef = admin.firestore().collection('missions').doc(id);
      const docSnapshot = await missionRef.get();

      if (!docSnapshot.exists) {
        // Generate tactical description
        const description = `SEISMIC ALERT: Magnitude ${mag} detected near ${place}. Depth: ${depth}km. Immediate structural analysis and rescue team deployment authorized.`;

        batch.set(missionRef, {
          title: title || `Earthquake ${place}`,
          magnitude: mag,
          location: new admin.firestore.GeoPoint(lat, lng),
          lat: lat, // Helper for frontend
          lng: lng, // Helper for frontend
          depth: depth,
          place: place,
          time: admin.firestore.Timestamp.fromMillis(time),
          description: description,
          usgsUrl: url,
          status: 'active',
          createdAt: admin.firestore.FieldValue.serverTimestamp()
        });
        count++;
      }
    }

    if (count > 0) {
      await batch.commit();
      logger.info(`Successfully created ${count} new detection missions.`);
    } else {
      logger.info("No new significant seismic events detected.");
    }
  } catch (error) {
    logger.error("Error fetching/processing USGS data:", error);
  }
});
