---
title: "Automatic Root Cause Analysis via Large Language Models for Cloud Incidents"
description: "EuroSys 2024 · Session H · 面向云上事故的基于大语言模型的自动根因分析"
tags:
  - "EuroSys2024"
  - "Root Cause Analysis"
  - "Large Language Models"
  - "Cloud Systems"
---

# Automatic Root Cause Analysis via Large Language Models for Cloud Incidents

**中文标题：** 面向云上事故的基于大语言模型的自动根因分析

**所属 Session：** [Session H](index.md) · [EuroSys 2024](../index.md)

**作者：** Yinfang Chen（University of Illinois at Urbana-Champaign, Champaign, USA）；Huaibing Xie（Peking University, Beijing, China）；Minghua Ma（Microsoft, Beijing, China）；Yu Kang（Microsoft, Shanghai, China）；Xin Gao, Liu Shi, Yunjie Cao, Xuedong Gao, Hao Fan（Microsoft, Suzhou, China）；Ming WEN（Huazhong University of Science and Technology, Wuhan, China）；Jun Zeng（National University of Singapore, Singapore）；Supriyo Ghosh（Microsoft, Bengaluru, India）；Xuchao Zhang（Microsoft, Redmond, USA）；Chaoyun Zhang, Qingwei Lin（Microsoft, Beijing, China）；Saravan Rajmohan（Microsoft, Redmond, USA）；Dongmei Zhang（Microsoft, Beijing, China）；Tianyin Xu（University of Illinois at Urbana-Champaign, Champaign, USA）

**来源：** EuroSys 2024，pp. 674–688；[DOI](https://doi.org/10.1145/3627703.3629553)

## 英文摘要

Ensuring the reliability and availability of cloud services necessitates efficient root cause analysis (RCA) for cloud incidents. Traditional RCA methods, which rely on manual investigations of data sources such as logs and traces, are often laborious, error-prone, and challenging for on-call engineers. In this paper, we introduce RCACopilot, an innovative on-call system empowered by the large language model for automating RCA of cloud incidents. RCACopilot matches incoming incidents to corresponding incident handlers based on their alert types, aggregates the critical runtime diagnostic information, predicts the incident's root cause category, and provides an explanatory narrative. We evaluate RCACopilot using a real-world dataset consisting of a year's worth of incidents from Microsoft. Our evaluation demonstrates that RCACopilot achieves RCA accuracy up to 0.766. Furthermore, the diagnostic information collection component of RCACopilot has been successfully in use at Microsoft for over four years.

## 中文摘要

确保云服务的可靠性与可用性，需要对云上事故进行高效的根因分析（root cause analysis，RCA）。传统的 RCA 方法依赖对日志、调用链等数据源的人工排查，往往十分费力、容易出错，对值班工程师而言颇具挑战。本文提出 RCACopilot，一个由大语言模型赋能、用于自动完成云上事故根因分析的新型值班系统。RCACopilot 依据告警类型将新发生的事故匹配到相应的事故处理器，汇聚关键的运行时诊断信息，预测事故的根因类别，并给出具有解释性的叙述说明。我们使用来自微软、包含整整一年事故的真实数据集对 RCACopilot 进行评估。评估结果表明，RCACopilot 的 RCA 准确率最高可达 0.766。此外，RCACopilot 的诊断信息采集组件已在微软成功投入使用超过四年。

## 英文关键词

Root Cause Analysis; Large Language Models; Cloud Systems

## 中文关键词

根因分析；大语言模型；云系统

[返回 Session H](index.md) · [EuroSys 2024 主页](../index.md)
