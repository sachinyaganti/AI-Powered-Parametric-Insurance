🌟 Overview

Gig workers such as Swiggy delivery partners rely heavily on daily earnings. External disruptions like heavy rain, extreme heat, and poor air quality can reduce working hours, leading to 20–30% income loss.

👉 This project introduces an AI-powered parametric insurance system that:

🌦️ Detects disruptions in real time

🤖 Predicts income loss using AI

⚡ Automatically triggers claims

💸 Instantly compensates workers (simulated)

💡 Zero paperwork • Zero delays • Zero manual claims

🎨 UI/UX Design (Figma)

👉 View Dashboard Design Here:
🔗 https://www.figma.com/make/NmyXQTnOzdbZ2U4HKFlajD/INCOME-SHIELD?p=f&t=qdv95SBWS66mvUP9-0&fullscreen=1

✨ Design Highlights

📊 Clean risk visualization dashboards

🌦️ Real-time weather + AQI indicators

💰 Earnings protection tracker

⚡ Instant claim notifications

📍 Location-based risk insights

🎯 Problem Statement
👤 Target Persona

Swiggy Delivery Rider (Urban India)

Works 8–10 hours/day

Earns ₹500–₹1200/day

Income highly dependent on weather & environmental conditions

🚨 Real-Life Scenario

Ravi – Swiggy Rider, Hyderabad

🌧️ Heavy rain → Orders drop

⏱️ Works only 3 hours instead of 9

💸 Loses around ₹400 income

👉 Problem: No income protection
👉 Solution: Fully automated compensation system

🔄 System Workflow


💰 Weekly Premium Model
📌 Formula
Weekly Premium = Base Price + (Risk Score × Factor)
📊 Example
Parameter	Value
Base Price	₹50
Risk Score	0.8
Factor	40

👉 Premium = ₹82/week

💡 Key Insight

📈 High-risk zones → Higher premium

⚖️ Fair & sustainable pricing

⚡ Parametric Trigger System (Core Innovation)
Condition	Trigger
🌧️ Rain > 50mm	Claim
🌡️ Temperature > 42°C	Claim
🌫️ AQI > 300	Claim

👉 No manual claims required

🤖 AI/ML Components
1️⃣ Risk Prediction Model

Type: Regression / Classification

Inputs:

Weather forecast

Location

Historical disruptions

Output:

📊 Risk Score (0–1)

2️⃣ Fraud Detection Model

Type: Anomaly Detection

Detects:

Fake GPS

Repeated claims

Suspicious patterns

3️⃣ Income Estimation Model (Bonus)

Predicts daily earnings

Enables dynamic compensation

🧱 System Architecture
Frontend (React)
       ↓
Backend (Spring Boot - Java)
       ↓
Core Engines (AI + Logic)
       ↓
External APIs (Weather, AQI, Maps)
       ↓
Payment Gateway (Razorpay)
📊 Dashboard Preview

(Use screenshots from your Figma or app here)

👤 Worker Dashboard

Active coverage

Risk level

Claim history

Earnings protected

🏢 Admin Dashboard

Risk heatmaps

Fraud alerts

Claim analytics

⚙️ Tech Stack
Layer	Technology
Frontend	React / HTML-CSS
Backend	Java (Spring Boot)
AI/ML	Python / ML Models
APIs	Weather API, AQI API
Payments	Razorpay
Design	Figma
🧪 Development Roadmap
🥇 Phase 1 – Prototype

Login system

Plan selection

Mock triggers

🥈 Phase 2 – Intelligence

AI risk scoring

Fraud detection

Real APIs

🥉 Phase 3 – Automation

Smart pricing

Full automation

Map-based risk zones

🚀 Key Innovations

⚡ Zero-touch insurance

🤖 AI-driven pricing

🌦️ Real-time triggers

🔍 Fraud detection

💸 Instant payouts

📌 Future Enhancements

📍 Live GPS tracking

📊 Personalized risk profiles

🧾 Blockchain claim records

🤝 Swiggy/Zomato integration
