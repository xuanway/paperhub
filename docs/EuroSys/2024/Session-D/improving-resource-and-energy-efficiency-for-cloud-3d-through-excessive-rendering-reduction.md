---
title: "Improving Resource and Energy Efficiency for Cloud 3D through Excessive Rendering Reduction"
description: "EuroSys 2024 · Session D · 通过削减过度渲染提升云 3D 的资源与能效"
tags:
  - "EuroSys2024"
  - "Cloud Graphics Rendering"
  - "Resource and Energy Efficiency"
  - "FPS Gaps"
---

# Improving Resource and Energy Efficiency for Cloud 3D through Excessive Rendering Reduction

**中文标题：** 通过削减过度渲染提升云 3D 的资源与能效

**所属 Session：** [Session D](index.md) · [EuroSys 2024](../index.md)

**作者：** Tianyi Liu, Jerry Lucas（University of Texas at San Antonio）；Sen He（University of Arizona）；Tongping Liu（University of Massachusetts Amherst）；Xiaoyin Wang, Wei Wang（University of Texas at San Antonio）

**来源：** EuroSys 2024，pp. 317–332；[DOI](https://doi.org/10.1145/3627703.3650064)

## 英文摘要

The rise of cloud gaming makes interactive 3D applications an emerging type of data center workload. However, the excessive rendering in current cloud 3D systems leads to large gaps between the cloud and client frame rates (FPS, frames per second), thus wasting resources and power. Although FPS regulation can remove excessive rendering, due to the highly varying frame processing time and the use of rendering delays, existing cloud FPS regulation solutions have low FPS and slow motion-to-photon (MtP) latency, causing violations of Quality-of-Service (QoS) requirements. In this paper, we present a novel cloud FPS regulation solution, called OnDemand Rendering (ODR). ODR employs multi-buffering, dynamic rendering delay/acceleration, and input processing priori tization to reduce excessive rendering and ensure QoS satisfaction. ODR was evaluated in our private cloud and Google cloud. Evaluation results showed that ODR effectively removed excessive rendering, thus improving DRAM performance by 19% and reducing power usage by 16% over no FPS regulation. Better memory efficiency also allowed ODR to increase client FPS by 5.5%. Moreover, ODR reduced average MtP latency by more than 92% and outperformed existing FPS regulations. More importantly, ODR's high FPS and low latency make it feasible to deploy 3D applications to conventional public clouds.

## 中文摘要

云游戏的兴起使交互式 3D 应用成为一类新兴的数据中心负载。然而当前云 3D 系统中的过度渲染导致云端与客户端的帧率（FPS，每秒帧数）之间存在巨大落差，从而浪费资源与电力。尽管帧率调控可以消除过度渲染，但由于帧处理时间高度波动且使用了渲染延迟，现有云帧率调控方案帧率偏低、动作到光子（MtP）时延过高，造成服务质量（QoS）要求被违背。本文提出一种新颖的云帧率调控方案——按需渲染（OnDemand Rendering，ODR）。ODR 采用多缓冲、动态渲染延迟/加速以及输入处理优先级化，以削减过度渲染并确保 QoS 达标。作者在自有私有云与 Google 云上评估了 ODR。评估结果显示，ODR 有效消除了过度渲染，相较不进行帧率调控的情形将 DRAM 性能提升 19%、功耗降低 16%。更好的内存效率还使 ODR 把客户端帧率提高了 5.5%。此外，ODR 将平均 MtP 时延降低 92% 以上，并优于现有帧率调控方案。更重要的是，ODR 的高帧率与低时延使把 3D 应用部署到常规公有云成为可行。

## 英文关键词

Cloud Graphics Rendering; Resource and Energy Efficiency; FPS Gaps; OnDemand Rendering; Priority Frames

## 中文关键词

云图形渲染；资源与能效；帧率落差；按需渲染；优先级帧

[返回 Session D](index.md) · [EuroSys 2024 主页](../index.md)
