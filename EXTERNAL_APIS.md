# Income Shield — Required External APIs

This document lists all the third-party APIs and services needed to bring **Income Shield** to production.

---

## 🌦️ 1. Weather — OpenWeatherMap

| Field | Value |
|-------|-------|
| **API** | [OpenWeatherMap](https://openweathermap.org/api) |
| **Usage** | Fetch real-time temperature, rainfall, wind, AQI for any Indian city |
| **Endpoint** | `GET https://api.openweathermap.org/data/2.5/weather?q={city}&appid={KEY}` |
| **Free Tier** | 1,000 calls/day |
| **Key Env Var** | `OPENWEATHER_API_KEY` |
| **Spring Boot call** | Add to `WeatherService.java` via `RestTemplate` |

---

## 📍 2. Maps — Google Maps JavaScript API

| Field | Value |
|-------|-------|
| **API** | [Google Maps JS API](https://developers.google.com/maps/documentation/javascript) |
| **Usage** | Show delivery route heatmap, display user location, coverage zones |
| **Enable APIs** | Maps JS API + Geocoding API + Places API |
| **Key Env Var** | `VITE_GOOGLE_MAPS_KEY` (React) |
| **Cost** | $200 free credit/month |

---

## 📱 3. SMS OTP — MSG91 (Indian provider, recommended)

| Field | Value |
|-------|-------|
| **API** | [MSG91](https://msg91.com/api) |
| **Usage** | Send real OTP SMS to Indian mobile numbers (+91) |
| **Endpoint** | `POST https://api.msg91.com/api/v5/otp` |
| **Cost** | ~₹0.14 per SMS |
| **Key Env Var** | `MSG91_AUTH_KEY`, `MSG91_SENDER_ID`, `MSG91_TEMPLATE_ID` |
| **Alternative** | [Twilio](https://twilio.com) — global but slightly pricier |

> **Current dev mode**: OTP is printed to Spring Boot console. Set `app.otp.on-console=false` and add MSG91 config to switch to real SMS.

---

## 🤖 4. AI Chatbot — Google Gemini API

| Field | Value |
|-------|-------|
| **API** | [Google Generative AI / Gemini](https://developers.generativeai.google/) |
| **Usage** | In-app AI assistant ("How do I file a claim?", "What's my risk today?") |
| **Model** | `gemini-1.5-flash` (free tier, low latency) |
| **Endpoint** | `POST https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key={KEY}` |
| **Key Env Var** | `GEMINI_API_KEY` |
| **React pkg** | `npm install @google/generative-ai` |

---

## 💳 5. Payments — Razorpay

| Field | Value |
|-------|-------|
| **API** | [Razorpay](https://razorpay.com/docs/api/) |
| **Usage** | Auto-trigger claim payouts to worker's bank account / UPI |
| **Spring Boot** | `POST https://api.razorpay.com/v1/payouts` + add `razorpay-java` SDK |
| **Maven** | `<artifactId>razorpay-java</artifactId><version>1.4.5</version>` |
| **Key Env Var** | `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET` |
| **Free** | No monthly fee; transaction charges apply |

---

## 📧 6. Email — SendGrid

| Field | Value |
|-------|-------|
| **API** | [SendGrid](https://sendgrid.com) |
| **Usage** | Send welcome email, claim approved/paid notifications |
| **Spring Boot** | `spring-boot-starter-mail` + SMTP or SendGrid Java SDK |
| **Maven** | `<artifactId>sendgrid-java</artifactId><version>4.9.3</version>` |
| **Key Env Var** | `SENDGRID_API_KEY` |
| **Free Tier** | 100 emails/day |

---

## 🔔 7. Push Notifications — Firebase FCM

| Field | Value |
|-------|-------|
| **API** | [Firebase Cloud Messaging](https://firebase.google.com/docs/cloud-messaging) |
| **Usage** | Real-time push: "Claim ₹500 approved!", "High rain alert in Hyderabad" |
| **React pkg** | `npm install firebase` |
| **Spring Boot** | `firebase-admin` SDK |
| **Key Env Var** | `FIREBASE_SERVICE_ACCOUNT_JSON` |
| **Cost** | Free tier: unlimited |

---

## 🌐 8. Air Quality — AQICN / OpenAQ

| Field | Value |
|-------|-------|
| **API** | [AQICN](https://aqicn.org/api/) |
| **Usage** | Live AQI data for Indian cities (used in risk score calculation) |
| **Endpoint** | `GET https://api.waqi.info/feed/{city}/?token={KEY}` |
| **Free Tier** | 1,000 calls/day |
| **Key Env Var** | `AQICN_API_KEY` |

---

## 🔑 Environment Setup Summary

Create a `.env` file in `frontend/`:
```
VITE_GOOGLE_MAPS_KEY=your_google_maps_key
VITE_API_BASE_URL=http://localhost:8080
VITE_GEMINI_KEY=your_gemini_key
```

Create `application-prod.properties` in `backend/src/main/resources/`:
```properties
OPENWEATHER_API_KEY=your_key
MSG91_AUTH_KEY=your_key
MSG91_SENDER_ID=INCOME
MSG91_TEMPLATE_ID=your_template
RAZORPAY_KEY_ID=your_key
RAZORPAY_KEY_SECRET=your_secret
SENDGRID_API_KEY=your_key
GEMINI_API_KEY=your_key
AQICN_API_KEY=your_key
```

---

## 📬 Postman Collection — Quick Test Sequence

Use these in order after starting Spring Boot:

```
1. POST  http://localhost:8080/api/auth/send-otp
   Body: { "phone": "9876543210" }
   → Note OTP from console log

2. POST  http://localhost:8080/api/auth/verify-otp
   Body: { "phone": "9876543210", "otp": "XXXXXX" }
   → Copy token from response

3. POST  http://localhost:8080/api/auth/register
   Header: Authorization: Bearer <token>
   Body: { "name": "Ravi Kumar", "city": "Hyderabad", "vehicleType": "Scooter", "dailyHours": 8 }

4. GET   http://localhost:8080/api/users/me
   Header: Authorization: Bearer <token>

5. POST  http://localhost:8080/api/policies
   Header: Authorization: Bearer <token>

6. GET   http://localhost:8080/api/policies/my
   Header: Authorization: Bearer <token>

7. POST  http://localhost:8080/api/claims/trigger
   Header: Authorization: Bearer <token>
   Body: { "triggerType": "RAIN", "reason": "Heavy Rain 78mm", "triggerValue": 78.0 }

8. GET   http://localhost:8080/api/claims/my
   Header: Authorization: Bearer <token>

9. POST  http://localhost:8080/api/risk/score
   Body: { "rainfall": 55.0, "temperature": 38.0, "aqi": 260 }
```
