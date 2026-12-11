---
title: "ElasticRec: A Microservice-based Model Serving Architecture Enabling Elastic Resource Scaling for Recommendation Models"
description: "ISCA 2024 · Session 4B · ElasticRec：一种支持推荐模型弹性资源伸缩的微服务化模型服务架构"
tags:
  - "ISCA2024"
  - "Machine learning"
  - "recommendation model"
  - "resource management"
---

# ElasticRec: A Microservice-based Model Serving Architecture Enabling Elastic Resource Scaling for Recommendation Models

**中文标题：** ElasticRec：一种支持推荐模型弹性资源伸缩的微服务化模型服务架构

**所属 Session：** [Session 4B](index.md) · [ISCA 2024](../index.md)

**作者：** Yujeong Choi, Jiin Kim, Minsoo Rhu

**来源：** ISCA 2024，pp. 410–423；[DOI](https://doi.org/10.1109/ISCA59077.2024.00038)

## 英文摘要

With the increasing popularity of recommendation systems (RecSys), the demand for compute resources in datacenters has surged. However, the model-wise resource allocation employed in current RecSys model serving architectures falls short in effectively utilizing resources, leading to sub-optimal total cost of ownership. We propose ElasticRec, a model serving architecture for RecSys providing resource elasticity and high memory efficiency. ElasticRec is based on a microservice-based software architecture for fine-grained resource allocation, tailored to the heterogeneous resource demands of RecSys. Additionally, ElasticRec achieves high memory efficiency via our utility-based resource allocation. Overall, ElasticRec achieves an average 3.3× reduction in memory allocation size and 8.1× increase in memory utility, resulting in an average 1.6× reduction in deployment cost compared to state-of-the-art RecSys inference serving system.

## 中文摘要

随着推荐系统（RecSys）日益普及，数据中心对计算资源的需求急剧上升。然而，当前推荐系统模型服务架构所采用的按模型（model-wise）资源分配方式无法有效利用资源，导致总拥有成本（TCO）难以达到最优。我们提出 ElasticRec，一种面向推荐系统的模型服务架构，可提供资源弹性与高内存效率。ElasticRec 基于微服务的软件架构实现细粒度资源分配，以适应推荐系统异构的资源需求。此外，ElasticRec 通过基于效用的资源分配获得高内存效率。总体而言，与最先进的推荐系统推理服务系统相比，ElasticRec 平均将内存分配规模降低 3.3×、将内存效用提升 8.1×，从而使部署成本平均降低 1.6×。

## 英文关键词

Machine learning; recommendation model; resource management; resource scaling; microservice; model deployment

## 中文关键词

机器学习；推荐模型；资源管理；资源伸缩；微服务；模型部署

[返回 Session 4B](index.md) · [ISCA 2024 主页](../index.md)
