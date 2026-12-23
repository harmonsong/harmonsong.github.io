---
layout: page_nav
title: FJ-PST, a partition similarity test for subarrays
description: Seismology
venue: Published in Seismological Research Letters
summary: A quantitative way to choose subarrays, so that each one samples a single velocity structure.
links:
  - label: Paper
    url: https://doi.org/10.1785/0220240465
  - label: PDF
    url: /assets/pdf/srl-2024465.1.pdf
glance:
  question: The F-J method assumes a layered Earth beneath each subarray. How do we choose subarrays where the structure changes sharply?
  approach: Split each large subarray into small probes, and keep only the probes whose dispersion curves agree.
  finding: The refined subarrays follow structural boundaries and mitigate the split fundamental mode seen with the traditional method.
img: assets/img/research/2/cover_dispersion.png
thumb: /assets/img/thumbs/partition.webp
importance: 1
category: Methodology
related_publications: false
cited_keys:
    - fjwang
    - leakingLi
    - sgb
    - synLi
---

## The problem

Dense arrays can resolve fine structure near faults, and the frequency-Bessel transform (F-J) method {% cite fjwang %} extracts broadband, multimodal dispersion curves from them. Each subarray, however, yields one local velocity profile. If the subarray straddles two different structures, its dispersion spectrogram **bifurcates** into two sets of curves {% cite synLi %}.

{% capture notes %}(a) The model in the x-z plane. The first layer is 5 km thick from 0 to 260 km (Model 1) and 10 km thick from 310 to 560 km (Model 2), with a 50 km transition between them. The earthquake (red star) is 1 km deep, and 1,000 stations (blue triangles) sit 0.4 km apart on the surface. (b) Theoretical dispersion curves of Model 1 (black) and Model 2 (red). (c) Spectrum from all records. Black and white points are the theoretical curves of Models 1 and 2, also in (d) to (f). (d) Spectrum from stations at 60 to 250 km. (e) Spectrum from stations at 200 to 400 km. Green points are the fundamental mode of the average model in the transition area. (f) Spectrum from stations at 350 to 500 km.{% endcapture %}
{% include research_figure.liquid path="2/synLi.jpg" width=2128 height=1385 n=1 alt="Synthetic model with a step in layer thickness, and the dispersion spectra from different station ranges" caption="A synthetic test with two structures. Using all stations mixes the dispersion curves of both." details=notes %}

The traditional workflow slides regular circles or squares across the array. This works at lithospheric scale, but complex structures need irregular subarrays, and choosing those by hand is slow.

## The F-J method in brief

The method integrates noise correlations $$\tilde{C}(r,\omega)$$ over interstation distance $$r$$ to obtain the spectrogram $$I(\omega,k)$$:

$$I(\omega,k) = \int_0^{+\infty}\tilde{C}(r,\omega)\, J_0(kr)\, r\,dr \tag{1}\label{eq1}$$

Peaks of the spectrogram trace the Rayleigh wave dispersion curves. The Bessel function $$J_0$$ comes from assuming axial symmetry, so the ground beneath a subarray should have a **layered velocity structure**.

<details class="aside" markdown="1">
<summary>Where the integral comes from</summary>

A frequency-wavenumber transform of the correlations gives

$$I(\omega,\mathbf{k}) = \frac{1}{2\pi} \int_{-\infty}^{+\infty} \int_{-\infty}^{+\infty} \tilde{C}(r,\omega)\, e^{i\mathbf{k}\cdot \mathbf{r}}\,d\Sigma(\mathbf{r})$$

In cylindrical coordinates with axial symmetry, $$\frac{1}{2\pi} \int_{0}^{2\pi} e^{ikr\cos\theta}\, d\theta = J_{0}(kr)$$ reduces this to the one-dimensional integral above.
</details>

## Measuring similarity

Two dispersion curves $$c_1$$ and $$c_2$$, picked at $$N$$ frequencies, are compared by their relative error (RE):

$$e_{12} = \frac{\sum_{i=1}^{N} \left|c_1(f_i)-c_2(f_i)\right|}{\sum_{i=1}^{N}\max[c_1(f_i),c_2(f_i)]}\tag{2}\label{eq2}$$

{% include research_figure.liquid path="2/cover_dispersion.png" width=640 height=480 n=2 narrow=true alt="Two dispersion curves with the area between them shaded green and the area below shaded gray" caption="Relative error is the green area between the curves divided by the gray area." %}

## The test, step by step

1. **Define targets and probes.** A *target* is a large subarray of fixed shape. *Probes* are smaller subarrays inside it. Their sizes follow from the aperture rule below.
2. **Compare the probes.** The probe nearest the target's center is the reference. Compute the RE of every other probe against it.
3. **Keep the similar ones.** Merge the probes with RE below 0.05 into a new subarray.
4. **Check the result.** Keep only subarrays made of more than four adjacent probes, and confirm that the bifurcation is mitigated. For difficult cases, repeat with thresholds between 0.02 and 0.1.

The **aperture rule** requires an array at least half a wavelength wide at its lowest frequency:

$$ r_{max} \geq \frac{\lambda_{max}}{2} = \frac{c(f_{min})}{2 f_{min}} \tag{3} \label{eq3}$$

For targets, $$f_{min}$$ is where the spectrogram of the entire array first bifurcates. For probes, it is the start of the target's own bifurcation range.

{% capture notes %}(a) Targets and probes. The target (black hollow circles) spans two one-dimensional structures (orange and green backgrounds). Each probe here has three stations, and Probe A, nearest the target centroid, is the reference. Cyan probes share its structure, yellow probes span both, and red probes cover the other. (b) Relative error. Red dots and blue triangles are dispersion points from an outlier and the reference probe. The slashed gray area is the absolute error, and dividing it by the gray area gives RE. (c) New subarray. Probes with similar curves (cyan) are combined. Leaving out the other stations shifts the centroid.{% endcapture %}
{% include research_figure.liquid path="2/pstworkflow.png" width=3506 height=922 n=3 alt="Three panels showing probes inside a target, their dispersion curves, and the refined subarray" caption="The partition similarity test. Probes that match the reference probe form the new subarray." details=notes %}

## Does it work?

We compared both methods on a dense nodal array at the San Jacinto Fault Zone {% cite sgb %}. With traditional subarrays, the fundamental mode bifurcates severely. FJ-PST detects the boundaries and adapts the subarrays to mitigate the problem.

{% include research_figure.liquid path="2/fjs.png" width=2622 height=3575 n=4 alt="Maps and dispersion spectrograms for five subarrays, comparing the traditional method with FJ-PST" caption="Five subarrays compared. (a) FJ-PST subarrays in blue and the nearest traditional ones in green. (b) Traditional spectrograms, with bifurcation in the red dashed boxes. (c) FJ-PST spectrograms." %}

**Next:** see how the method maps a fault zone in [Imaging the San Jacinto Fault Zone]({{ site.baseurl }}/projects/2-2_app_tomo-SGB/).
