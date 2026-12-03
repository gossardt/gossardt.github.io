---
layout: page
permalink: /repositories/
title: Repositories
description:
nav: true
nav_order: 4
---

<link rel="stylesheet" href="{{ '/assets/css/portfolio.css' | relative_url | bust_file_cache }}">

{% if site.data.repositories.github_users %}

## GitHub users

<div class="repositories d-flex flex-wrap flex-md-row flex-column justify-content-between align-items-center">
  {% for user in site.data.repositories.github_users %}
    {% include repository/repo_user.liquid username=user %}
  {% endfor %}
</div>

---

{% if site.repo_trophies.enabled %}
{% for user in site.data.repositories.github_users %}
{% if site.data.repositories.github_users.size > 1 %}

  <h4>{{ user }}</h4>
  {% endif %}
  <div class="repositories d-flex flex-wrap flex-md-row flex-column justify-content-between align-items-center">
  {% include repository/repo_trophies.liquid username=user %}
  </div>

---

{% endfor %}
{% endif %}
{% endif %}

{% if site.data.repositories.github_repos %}

<ul class="repository-list">
  {% for repo in site.data.repositories.github_repos %}
    <li>
      <a href="https://github.com/{{ repo.path }}" aria-labelledby="repo-{{ forloop.index }}" aria-describedby="repo-description-{{ forloop.index }} repo-meta-{{ forloop.index }}">
        <strong id="repo-{{ forloop.index }}"><i class="fa-solid fa-book-bookmark" aria-hidden="true"></i> {{ repo.path }}</strong>
        <span id="repo-description-{{ forloop.index }}">{{ repo.description }}</span>
        <span class="repository-meta" id="repo-meta-{{ forloop.index }}">
          <span class="repository-language">{{ repo.language }}</span>
          <span><i class="fa-regular fa-star" aria-hidden="true"></i> <span class="sr-only">Stars</span> {{ repo.stars }}</span>
          <span><i class="fa-solid fa-code-fork" aria-hidden="true"></i> <span class="sr-only">Forks</span> {{ repo.forks }}</span>
        </span>
      </a>
    </li>
  {% endfor %}
</ul>
{% endif %}
