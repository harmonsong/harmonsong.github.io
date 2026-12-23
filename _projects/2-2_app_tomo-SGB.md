---
layout: page_nav
title: Imaging the San Jacinto Fault Zone
description: Seismology
venue: Published in Seismological Research Letters
summary: A high-resolution shear wave velocity model of the Sagebrush Flat site, built with FJ-PST.
links:
  - label: Paper
    url: https://doi.org/10.1785/0220240465
  - label: PDF
    url: /assets/pdf/srl-2024465.1.pdf
glance:
  question: What does the shallow structure look like where the Clark fault splits into several branches?
  approach: Apply FJ-PST to a dense nodal array, invert multimodal dispersion curves, and merge the profiles into a 3D model.
  finding: The model reveals two buried low-velocity channels, a trapping structure, an inferred fault and notable lateral changes along the fault branches.
img: assets/img/research/4/cover.png
thumb: /assets/img/thumbs/sanjacinto.webp
importance: 1
category: Application
related_publications: true
cited_keys:
    - sgb
    - wade2018
    - mordret2019
    - share2020
---

## The site

The Sagebrush Flat (SGB) site lies on the Clark fault, a strand of the San Jacinto fault zone in Southern California. A dense nodal array recorded ambient noise there, with stations about 10 m apart along rows and rows about 30 m apart {% cite sgb %}.

Three exposed faults (F102, F104 and F106) cross the array from northwest to southeast. A fourth, F105, lies to the northeast. It has been inferred but not observed in the field. This picture draws on lithology and surface fault traces {% cite wade2018 %}, an earlier $$V_s$$ model {% cite mordret2019 %} and surface mapping {% cite share2020 %}.

{% capture notes %}(a) Lithology and damage intensity, modified from Share et al. (2020). CVP, Coahuila Valley Pluton; BVC, Burnt Valley Complex; Qa, Quaternary sediments; Qb, Plio-Pleistocene Bautista Formation; Qaf, alluvial fan; Qc, colluvium. Colored dots show the damage intensity of the rock. The solid red line is the strike-slip fault observed by Wade (2018), and the dashed red line marks inferred faults. (b) The array over relief calculated within a 10 m radius, with topography from the B4 lidar project (Bevis et al., 2005). Blue lines are the USGS traces of F106, F104 and F102 from left to right (Dor et al., 2006). Solid red lines are the same faults from Wade (2018), and the dashed red line is the inferred fault. Black lines tagged with row numbers locate the slices in Figures 7 and 8.{% endcapture %}
{% include research_figure.liquid path="4/geo.png" width=1806 height=714 n=1 alt="Geological map of the fault zone beside a map of the station array and fault traces" caption="Geology of the site (a) and the station array with fault traces (b)." details=notes %}

## Choosing subarray sizes

[FJ-PST]({{ site.baseurl }}/projects/1-2_meth_partition/) tests small *probes* inside larger *targets*. Both must be at least half a wavelength wide at their lowest useful frequency, which sets their size:

| | Lowest frequency | Highest phase velocity | Aperture needed | Size chosen |
| :-- | :-- | :-- | :-- | :-- |
| Target | about 3 Hz | about 900 m/s | about 150 m | 120 m square (170 m aperture) |
| Probe | about 9 Hz | about 800 m/s | about 50 m | 60 m square |

The frequencies come from where the spectrogram bifurcates: at about 3 Hz for the entire array, and between about 9 and 16 Hz for the targets.

{% capture notes %}Column (a) shows each subarray in blue, the entire array in black and the subarray centroid in red. Column (b) shows the F-J spectrograms. Row 1 is the entire array, row 2 a 120 m target and row 3 a 60 m probe. The red dashed box marks the first bifurcation of the entire array.{% endcapture %}
{% include research_figure.liquid path="4/Initial.png" width=2115 height=2637 n=2 alt="Station maps and dispersion spectrograms for the entire array, a target and a probe" caption="Spectrograms for the entire array, a target and a probe. Smaller subarrays resolve higher frequencies without bifurcation." details=notes %}

## From noise to a 3D model

1. **Generate subarrays** with the partition similarity test, using all possible targets and probes (Figure 3a to 3d).
2. **Compute spectrograms** by applying the F-J transform to the correlations of each subarray (3e, 3f).
3. **Invert the curves.** Pick multimodal dispersion curves and invert them with the BFGS method for a 1D $$V_s$$ profile (3h, 3i).
4. **Merge the profiles** into a 3D $$V_s$$ model by Kriging interpolation (3g).

{% capture notes %}(a) Targets and probes. Black dots are stations, solid lines fault branches and dashed lines inferred faults. Green dots and hollow blue circles are the centroids of targets and probes. Yellow and brown triangles are the stations of a sample target and probe, with centroids at the red star and red cross. (b) Relative error of the probes within this target. (c) The resulting subarray, with target stations in yellow, probe stations in green and the final subarray in blue. (d) Centroids of all targets (blue circles) and generated subarrays (green stars). S is the sample subarray. (e) Frequency-domain correlations of S. (f) Its F-J spectrogram. (g) A slice of the final 3D model at 100 m depth. (h) The 1D profile from the Broyden-Fletcher-Goldfarb-Shanno inversion. (i) Dispersion curves picked from (f).{% endcapture %}
{% include research_figure.liquid path="4/fjpst_workflow.png" width=8422 height=6416 n=3 alt="Nine panels following one sample subarray from station selection to the final velocity model" caption="The workflow for one sample subarray, from station selection to the final model." details=notes %}

## Results

### Phase velocity

{% include research_figure.liquid path="4/phase.png" width=3457 height=3262 n=4 alt="Maps of phase velocity at three frequencies and of the highest mode extracted" caption="Fundamental mode phase velocity at 4 Hz (a), 8 Hz (b) and 15 Hz (c), and the highest mode extracted for each subarray (d)." %}

### Buried channels and a trapping structure

{% capture notes %}(a) and (b) show Vs and its perturbation from the left, (c) and (d) from the right. Solid black lines are USGS fault traces (Dor et al., 2006), and the dashed black line is F105 as inferred by Wade (2018). Dashed red lines mark the two buried channels. Dashed blue lines mark the trapping structure, buried channel 2 and a possible buried F105.{% endcapture %}
{% include research_figure.liquid path="4/vs1.png" width=3449 height=2632 n=5 alt="Three-dimensional views of vertical velocity slices across the fault branches" caption="Vertical slices through the 3D model, with the two buried channels in dashed red." details=notes %}

{% include research_figure.liquid path="4/vs2.png" width=2481 height=3508 n=6 alt="Horizontal velocity slices at increasing depth" caption="Depth slices at 10 to 30 m (a), 40 to 80 m (b), 80 to 120 m (c) and 130 to 170 m (d). The dashed red line is buried channel 1, and the dotted red line is channel 2." %}

### Changes along the fault branches

{% capture notes %}(a) Vs and (b) Vs perturbation. Dashed black and solid gray vertical lines are the fault traces from USGS (Dor et al., 2006) and Wade (2018). Three velocity contours are drawn to make the variations easier to see. Solid black lines indicate the reverse fault mechanism.{% endcapture %}
{% include research_figure.liquid path="4/vs4.png" width=2773 height=3371 n=7 alt="Vertical velocity slices for rows 8 to 12" caption="Vertical slices from Row 8 to Row 12, located in Figure 1b." details=notes %}

{% include research_figure.liquid path="4/vs5.png" width=2773 height=3371 n=8 alt="Vertical velocity slices for rows 12 to 17" caption="Vertical slices from Row 12 to Row 17, with the same markings as Figure 7." %}

The level of detail suggests that FJ-PST is well suited to tomography of complex subsurface structures.
