---
layout: about
title: About
permalink: /
subtitle: Robotics Researcher and Engineer

profile:
  align: left
  image: prof_pic.jpg
  image_circular: false # crops the image to make it circular

social: true # includes social icons at the bottom of the page

announcements:
  enabled: false # includes a list of news items
  scrollable: true # adds a vertical scroll bar if there are more than 3 news items
  limit: 5 # leave blank to include all the news in the `_news` folder

latest_posts:
  enabled: false
  scrollable: true # adds a vertical scroll bar if there are more than 3 new posts items
  limit: 3 # leave blank to include all the blog posts
---

<link rel="stylesheet" href="{{ '/assets/css/portfolio.css' | relative_url | bust_file_cache }}">

<div class="research-intro" markdown="1">

<p class="research-lead">I’m interested in controlling highly dynamic robotic systems, from sensing and state estimation through dynamics modeling, motion planning, and control on hardware.</p>

In table tennis, a robot has a fraction of a second to predict where the ball will go, and spin changes both its flight and its bounce. During my PhD at the University of Tübingen, in collaboration with Sony AI on the [Ace project](https://ace.ai.sony/), I worked on estimating spin from event cameras and bounce sounds, modeling how the ball rebounds from different racket rubbers, and using hybrid optimal control to plan spin-controlled serves. Accurately modeling ball dynamics also helped us build [TT4D]({{ '/publications/#rahmanian2026tt4d' | relative_url }}), a dataset of about 150 hours of table tennis reconstructed in 3D from single-camera match videos.

I’m on the Whole Body Control team at Wandercraft.

<div class="portfolio-actions">
  <a class="portfolio-action portfolio-action-primary" href="{{ '/publications/' | relative_url }}">Publications</a>
  <a class="portfolio-action" href="{{ '/cv/' | relative_url }}">CV</a>
</div>

</div>

<section class="publications latest-publications" aria-labelledby="latest-publications">

<h2 id="latest-publications">Latest publications</h2>

{% bibliography --group_by none --max 3 %}

</section>
