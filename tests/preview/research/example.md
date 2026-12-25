---
slug: vertebrae-segmentation
title: "Checking vertebra labels in 3D CT"
theme: medical-imaging
status: ongoing
draft: true
paper_ids: []
grant_ids: []
---

## Question

Can anatomical ordering help identify vertebra labels that need review?

## Method

I inspect model predictions in three orthogonal views. I compare the
spatial order of the predicted levels and flag disconnected components.

## Evaluation plan

Compare flagged cases with reviewed reference labels. Report both missed
errors and correctly labeled vertebrae that were flagged unnecessarily.

## Limitations

A partial scan can omit vertebral levels. Anatomical variation can also
make a simple ordering rule unreliable.
