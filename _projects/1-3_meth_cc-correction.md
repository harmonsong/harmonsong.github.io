---
layout: page_nav
title: Correcting noise correlations for overtones
description: Seismology
venue: Ongoing
summary: New ways to process noise correlations so that overtones stand out, not just the fundamental mode.
glance:
  question: Most correction methods target the fundamental mode. Can we process correlations so that overtones become clear too?
  approach: Test two related strategies, CCFC 1-1 and CCFC 1-2, against the standard workflow on a dense array in eastern South China.
  finding: Both make overtones much clearer in the spectrogram and raise the SNR of the fundamental mode.
img: assets/img/research/5/cover.png
thumb: /assets/img/thumbs/correction.webp
importance: 3
category: Methodology
related_publications: false
cited_keys:
    - fjwang
    - cjq2022
    - bensen2007
---

*This project is ongoing, last updated on October 10, 2024. The method itself will be shared once it has proven useful and entered peer review.*

## Motivation

Surface wave dispersion curves come from empirical Green's functions (EGFs), which are estimated from ambient noise cross-correlation functions (CCFs) {% cite bensen2007 %}. Prewhitening, one-bit normalization, stacking and noise-source analysis all aim to improve that estimate. I call these steps **CCF correction** (CCFC).

Some of them need extensive computation, and most focus on the fundamental mode. The frequency-Bessel transform (F-J) method {% cite fjwang %} can image several modes at once, but it needs high-quality EGFs to do so. Better stacking alone did not improve overtones significantly, as [my earlier comparison]({{ site.baseurl }}/projects/1-1_meth_nonlinear-stacking/) showed.

## The standard workflow

The baseline, called traditional CCFC (TCCFC) here, has four steps:

1. Remove the mean, trend and instrument response.
2. Apply prewhitening and one-bit normalization.
3. Cut the records into segments and cross-correlate them.
4. Stack all segments linearly.

## Test area

{% capture source %}{% cite cjq2022 %}{% endcapture %}
{% capture caption %}Tectonics and stations in the eastern South China Block. The red frame marks the area used here. Modified from {{ source }}.{% endcapture %}
{% capture notes %}(a) Regional tectonics. Thick solid lines are boundaries of the main tectonic units, thin lines are provincial boundaries, and the thick dashed line is the North-South Gravity Lineament. TLF, Tanlu fault; ZDF, Zhenghe-Dapu fault; SJPFZ, Shaoxing-Jiangshan-Pingxiang fault zone; SBB, Subei Basin; NCB, North China Basin; JHB, Jianghan Basin. Red straight lines locate velocity slices in the original paper. (b) Seismic stations.{% endcapture %}
{% include research_figure.liquid path="5/scb.jpg" width=2128 height=1348 n=1 alt="Tectonic map of eastern South China beside a map of seismic stations" caption=caption details=notes %}

## First results

{% include research_figure.liquid path="5/ccfc1.png" width=1400 height=800 n=2 alt="Correlation waveforms and dispersion spectrograms for the standard workflow and the two new strategies" caption="Waveforms (top) and dispersion spectrograms (bottom) from TCCFC, CCFC 1-1 and CCFC 1-2." %}

- **Waveforms:** the fundamental mode has a much higher SNR, and several multimodal strips appear.
- **Spectrograms:** the overtones are much clearer with both new strategies than with TCCFC.
