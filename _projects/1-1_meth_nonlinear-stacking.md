---
layout: page_nav
title: Nonlinear stacking for the F-J method
description: Seismology
venue: AGU 2023 highlighted poster
summary: Which way of stacking noise correlations gives the clearest dispersion spectrogram?
links:
  - label: Poster (PDF)
    url: /assets/pdf/AGU2023.pdf
glance:
  question: Nonlinear stacking cleans up noise correlations. Does it also help the F-J method, which uses the full waveform?
  approach: Stack USArray correlations linearly and with three nonlinear methods, then compare waveforms and dispersion spectrograms.
  finding: FPS suits the F-J method best. PWS gives the cleanest waveforms but contaminates the spectrogram.
img: assets/img/research/1/cover_stacking.png
thumb: /assets/img/thumbs/stacking.webp
importance: 2
category: Methodology
related_publications: false
cited_keys:
    - fps
    - rmss
    - pws
    - fjwang
    - leakingLi
---

## Why stacking matters

Ambient noise tomography recovers empirical Green's functions (EGFs) by stacking many short cross-correlation functions (CCFs). The usual choice is linear stacking (LS). Nonlinear methods raise the signal-to-noise ratio (SNR), but they can also alter the waveform.

That matters for the frequency-Bessel transform (F-J) method, which uses the complete EGF waveform to image several surface wave modes at once. Three common nonlinear methods are tested here against LS:

- **PWS**, phase-weighted stacking {% cite pws %}
- **RMSS**, root-mean-square ratio selection stacking {% cite rmss %}
- **FPS**, frequency-domain probability selection stacking {% cite fps %}

## The F-J method

The F-J method turns correlations $$C(r,\omega)$$ into a dispersion spectrogram $$I(\omega,k)$$ with a Bessel function integral over distance $$r$$:

$$I(\omega,k) = \int_0^{+\infty}C(r,\omega)\, J_0(kr)\, r\,dr$$

Here $$\omega$$ is angular frequency, $$k$$ is wavenumber, and $$J_0$$ is the zeroth-order Bessel function of the first kind. Dispersion curves follow the local maxima of $$I$$. Besides the fundamental mode, the method recovers overtones {% cite fjwang %} and even leaking modes {% cite leakingLi %}.

## Effect on waveforms

{% include research_figure.liquid path="1/egfs_time.png" width=1500 height=800 n=1 alt="Six record sections of correlation waveforms against station distance, one for each stacking method" caption="Time-domain EGFs from each stacking method. PWS suppresses the background noise most strongly." %}

## Effect on dispersion

The ranking changes in the dispersion spectrogram. FPS gives a sharper and more continuous picture, while PWS adds curves that look like overtones but are artifacts.

{% include research_figure.liquid path="1/fj.png" width=2000 height=1000 n=2 alt="Six dispersion spectrograms of velocity against frequency, one for each stacking method" caption="Dispersion spectrograms by frequency." %}

{% include research_figure.liquid path="1/fjt.png" width=2000 height=1000 n=3 alt="Six dispersion spectrograms of velocity against period, one for each stacking method" caption="The same comparison by period. The extra curves in the PWS panels are artifacts, not overtones." %}

## Takeaways

| Method | Waveform SNR | Dispersion spectrogram |
| :----- | :----------- | :--------------------- |
| PWS | Greatly improved | Badly damaged by artifacts |
| RMSS | Mildly affected | Mildly affected, some straight artifacts removed |
| FPS | Slightly improved | Better resolution and continuity across modes |

A cleaner waveform does not guarantee a better dispersion result. Among the methods tested, FPS is the best nonlinear choice for the F-J method.
