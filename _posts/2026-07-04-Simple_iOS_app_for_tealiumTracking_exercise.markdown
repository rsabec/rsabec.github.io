---
layout: post
title:  "Water Delivery Tracker"
date:   2025-07-28 1:00:00 -0800
categories: Tealium Swift iOS Programming  
project_topic: "iOS & Analytics"
project_summary: "An iPhone app for logging water deliveries and meter readings, estimating what’s left in the tank, and knowing when to order another delivery."
featured_project: true
project_report: /water_delivery_tracker_project_report.html
project_image: /images/water-delivery-tracker/dashboard.jpg
project_image_alt: "Water Delivery Tracker dashboard showing an estimated tank level and recommended delivery date for a demo property"
---

I built Water Delivery Tracker for properties that depend on trucked-in water. A cumulative meter shows how much water has passed through it, but it takes a delivery history to work out what’s left in the tank. I wanted to answer one practical question from my phone. **When should I order the next delivery?**

I log meter readings and mark each delivery as either a full refill or a known number of gallons. The app uses those records to estimate the current tank level and forecast when it will reach the safety reserve or run empty. Monthly and yearly charts show how usage changes over time, and each property has its own tank settings and history.

## App screenshots {#app-screens}

Screenshots from the iPhone Simulator using sample records.

<div class="project-gallery">
  <figure>
    <a href="{{ page.project_image | relative_url }}">
      <img src="{{ page.project_image | relative_url }}" alt="{{ page.project_image_alt | escape }}" loading="lazy">
    </a>
    <figcaption><strong>Dashboard.</strong> See the estimated tank level, recent daily usage, and when to schedule the next delivery.</figcaption>
  </figure>
  <figure>
    <a href="{{ '/images/water-delivery-tracker/history.jpg' | relative_url }}">
      <img src="{{ '/images/water-delivery-tracker/history.jpg' | relative_url }}" alt="History screen with a daily water usage chart and monthly consumption totals" loading="lazy">
    </a>
    <figcaption><strong>History.</strong> Compare water usage by month or year and see when deliveries arrived.</figcaption>
  </figure>
  <figure>
    <a href="{{ '/images/water-delivery-tracker/add-event.jpg' | relative_url }}">
      <img src="{{ '/images/water-delivery-tracker/add-event.jpg' | relative_url }}" alt="Add Event form with a date, meter reading field, and delivery type picker" loading="lazy">
    </a>
    <figcaption><strong>Log a delivery.</strong> Record a full refill or the gallons delivered and add a meter reading when available.</figcaption>
  </figure>
</div>

## How it works

The app uses SwiftUI for the interface, SwiftData for local storage, and Swift Charts for the usage history. An optional Victron tank sensor can supplement the manual logs. I also used the app to test Tealium event tracking and privacy preferences.

The [project report]({{ page.project_report | relative_url }}) covers the calculation rules and how the app evolved.
