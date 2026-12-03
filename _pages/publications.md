---
layout: page
permalink: /publications/
title: Publications
nav: true
nav_order: 2
---

<link rel="stylesheet" href="{{ '/assets/css/portfolio.css' | relative_url | bust_file_cache }}">

<div class="publication-tools">
  <div>
    <label for="bibsearch">Filter publications</label>
    {% include bib_search.liquid %}
  </div>

<a class="portfolio-action" href="https://scholar.google.com/citations?user={{ site.data.socials.scholar_userid }}">Google Scholar</a>

</div>

<div class="publications">

{% bibliography %}

</div>
