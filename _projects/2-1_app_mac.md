---
layout: page_nav
title: MAC waves in Earth's outer core
description: Core dynamics
venue: Undergraduate research
summary: Numerical simulations of the waves that may drive year-to-year changes in Earth's magnetic field.
glance:
  question: Satellites see the magnetic field change over a few years. What in the core moves that fast?
  approach: Solve the linearized equations of Magnetic-Archimedes-Coriolis (MAC) waves for their eigenmodes, and compare these with observations.
  finding: Weakly damped modes near m = 6 and m = 7 resemble the observed patterns, which partly supports MAC waves as the cause.
img: assets/img/research/3/chaos1.png
thumb: /assets/img/thumbs/mac.webp
thumb_fit: cover
importance: 2
category: Application
related_publications: true
cited_keys:
    - mac
    - mclin
    - chaos7
    - gillet2021
---

## A fast signal from the core

Satellite data from 2000 to 2020 show the magnetic field changing from year to year, with a source in Earth's core. The periods are close to the Alfvén time scale (about 2 years) and far shorter than the core's overturn time (about 150 years), so slow core flow cannot explain them.

Recent work {% cite gillet2021 %} points to MAC waves instead. These waves travel through the liquid outer core under three forces: the **Lorentz** force (magnetic), **buoyancy** (Archimedes) and the **Coriolis** force. If simulated waves match the observations, they can also tell us about the physical properties of the core.

{% include video.liquid path="assets/video/chaos7.mp4" class="img-fluid" controls=true %}
<p class="video-caption"><strong>Video.</strong> Observed changes in the geomagnetic field, from the CHAOS-7 model {% cite chaos7 %}.</p>

## Simulating the waves

The full problem is too complex for a theoretical solution. I built a MATLAB program on top of Prof. Yufeng Lin's earlier work on MC waves, using spherical harmonics and a simplified core. It solves three linearized equations, for flow $$\vec{u}$$, magnetic field $$\vec{b}$$ and temperature $$\Theta$$:

$$
\left\{
\begin{aligned}
    \frac{\partial \vec{u}}{\partial t} + 2(\vec{\Omega} \times \vec{u}) &= -\frac{1}{\rho} \nabla p + \frac{1}{\rho \mu_0} (\nabla \times \vec{b}_0) \times \vec{B}_0 + \nu \nabla^2 \vec{u} - \alpha g \Theta r \hat{r} \\
    \frac{\partial \vec{b}}{\partial t} &= \nabla \times (\vec{u} \times \vec{B}_0) + \eta \nabla^2 \vec{b} \\
    \frac{\partial \Theta}{\partial t} + \vec{u} \cdot \nabla T(r) &= \kappa \nabla^2 \Theta \\
\end{aligned}
\right.
$$

Each eigenmode predicts a pattern of magnetic change at the surface, which can be compared with observations. See {% cite mac %} for the derivation and {% cite mclin %} for the parameters.

## Simulation and observation

Two weakly damped modes resemble the observed patterns at different latitudes.

<div class="figure-pair">
{% include research_figure.liquid path="3/chaos1.png" width=443 height=302 n=1 alt="World map of observed magnetic variation, strongest near the equator" caption="Observed variation, strongest at low latitudes." %}
{% include research_figure.liquid path="3/mode1.png" width=1094 height=625 n=2 alt="Simulated mode with alternating patches along the equator" caption="Simulated mode with m = 6 and w = 0.0595, similar to the low-latitude pattern." %}
</div>

<div class="figure-pair">
{% include research_figure.liquid path="3/chaos2.png" width=955 height=468 n=3 alt="World map of the observed magnetic variation in 2006.7, with elongated patches at high latitudes" caption="Observed variation in 2006.7, with elongated patches at high latitudes." %}
{% include research_figure.liquid path="3/mode2.png" width=1094 height=625 n=4 alt="Simulated mode with slanted stripes at high latitudes" caption="Simulated mode with m = 7 and w = 0.002, similar to the high-latitude pattern." %}
</div>

## Takeaways

- **Overall:** the match partly supports MAC waves, in a layer at the top of the outer core, as the main cause of the interannual variations seen by satellites.
- **Higher frequencies** (near w = 0.6): the Coriolis force dominates, and waves travel along the rotation axis, mostly at mid to high latitudes.
- **Lower frequencies** (near w = 0.001): buoyancy and the magnetic field matter more, and waves travel at lower latitudes.
