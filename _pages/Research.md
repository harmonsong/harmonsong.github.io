---
layout: page
title: Research
permalink: /Research/
description: I apply mathematics, physics, and computer science to real-world problems in Earth science. Here is a summary of my research.
nav: true
nav_order: 3
display_categories: [Methodology, Application]
---

{% for category in page.display_categories %}
{% assign categorized_projects = site.projects | where: "category", category | sort: "importance" %}

<section class="split" id="{{ category }}">
  <h2 class="split-side">{{ category }}</h2>
  <div class="split-main">
    {% for project in categorized_projects %}
      {% include work_row.liquid project=project title=project.pgtitle summary=project.summary show_meta=true %}
    {% endfor %}
  </div>
</section>
{% endfor %}
