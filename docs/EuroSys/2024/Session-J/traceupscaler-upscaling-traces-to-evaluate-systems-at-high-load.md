---
title: "TraceUpscaler: Upscaling Traces to Evaluate Systems at High Load"
description: "EuroSys 2024 · Session J · TraceUpscaler：放大轨迹以在高负载下评估系统"
tags:
  - "EuroSys2024"
  - "Analysis"
  - "Testing and Verification of Systems"
  - "Cloud Computing"
---

# TraceUpscaler: Upscaling Traces to Evaluate Systems at High Load

**中文标题：** TraceUpscaler：放大轨迹以在高负载下评估系统

**所属 Session：** [Session J](index.md) · [EuroSys 2024](../index.md)

**作者：** Sultan Mahmud Sajal, Timothy Zhu, Bhuvan Urgaonkar（The Pennsylvania State University）；Siddhartha Sen（Microsoft Research）

**来源：** EuroSys 2024，pp. 942–961；[DOI](https://doi.org/10.1145/3627703.3629581)

**获奖：** EuroSys 2024 **Best Paper Runner-up**

## 英文摘要

Trace replay is a common approach for evaluating systems by rerunning historical traffic patterns, but it is not always possible to find suitable real-world traces at the desired level of system load. Experimenting with higher traffic loads requires upscaling a trace to artificially increase the load. Unfortunately, most prior research has adopted ad-hoc approaches for upscaling, and there has not been a systematic study of how the upscaling approach impacts the results. One common approach is to count the arrivals in a predefined time-interval and multiply these counts by a factor, but this requires generating new requests/jobs according to some model (e.g., a Poisson process), which may not be realistic. Another common approach is to divide all the timestamps in the trace by an upscaling factor to squeeze the requests into a shorter time period. However, this can distort temporal patterns within the input trace. This paper evaluates the pros and cons of existing trace upscaling techniques and introduces a new approach, TraceUpscaler, that avoids the drawbacks of existing methods. The key idea behind TraceUpscaler is to decouple the arrival timestamps from the request parameters/data and upscale just the arrival timestamps in a way that preserves temporal patterns within the input trace. Ourwork applies to open-loop traffic where requests have arrival timestamps that aren't dependent on previous request completions. We evaluate TraceUpscaler under multiple experimental settings using both real-world and synthetic traces. Through our study, we identify the trace characteristics that affect the quality of upscaling in existing approaches and show how TraceUpscaler.

## 中文摘要

轨迹重放是通过重新运行历史流量模式来评估系统的一种常见方法，但并不总能找到在所需系统负载水平下合适的真实世界轨迹。要针对更高的流量负载进行实验，就需要放大轨迹，以人为地提高负载。遗憾的是，大多数先前的研究都采用了临时拼凑式的放大方法，而且还没有关于放大方法如何影响结果的系统性研究。一种常见的方法是统计预定义时间区间内的到达数，并将这些计数乘以一个系数，但这需要根据某种模型（例如泊松过程）生成新的请求/作业，而这样做可能并不真实。另一种常见方法是把轨迹中的所有时间戳除以一个放大系数，从而将请求挤压到更短的时间段内。然而，这会扭曲输入轨迹中的时间模式。本文评估了现有轨迹放大技术的优缺点，并引入了一种新的方法 TraceUpscaler，它避免了现有方法的缺陷。TraceUpscaler 背后的核心思想是将到达时间戳与请求参数/数据解耦，只对到达时间戳进行放大，且以保留输入轨迹中时间模式的方式进行。我们的工作适用于开环流量，即请求的到达时间戳不依赖于先前请求的完成。我们使用真实世界轨迹和合成轨迹，在多种实验设置下评估 TraceUpscaler。通过我们的研究，我们识别出了影响现有方法放大质量的轨迹特征，并展示了 TraceUpscaler 是如何做到的。

## 英文关键词

Analysis; Testing and Verification of Systems; Cloud Computing; Measurement; Workloads

## 中文关键词

分析；系统测试与验证；云计算；测量；工作负载

[返回 Session J](index.md) · [EuroSys 2024 主页](../index.md)
