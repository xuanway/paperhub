---
title: "FreePart: Hardening Data Processing Software via Framework-based Partitioning and Isolation"
description: "ASPLOS 2024 · Session 3B · FreePart：通过基于框架的分区与隔离加固数据处理软件"
tags:
  - "ASPLOS2024"
  - "software isolation"
  - "framework API"
  - "vulnerability"
---

# FreePart: Hardening Data Processing Software via Framework-based Partitioning and Isolation

**中文标题：** FreePart：通过基于框架的分区与隔离加固数据处理软件

**所属 Session：** [Session 3B](index.md) · [ASPLOS 2024](../index.md)

**作者：** Ali Ahad, Gang Wang, Chung Hwan Kim, Suman Jana, Zhiqiang Lin, Yonghwi Kwon

**来源：** ASPLOS 2024 第 4 卷，pp. 169–188；[DOI](https://doi.org/10.1145/3623278.3624760)

## 英文摘要

Data processing oriented software, especially machine learning applications, are heavily dependent on standard frameworks/libraries such as TensorFlow and OpenCV. As those frameworks have gained significant popularity, the exploitation of vulnerabilities in the frameworks has become a critical security concern. While software isolation can minimize the impact of exploitation, existing approaches suffer from difficulty analyzing complex program dependencies or excessive overhead, making them ineffective in practice. We propose FreePart, a framework-focused software partitioning technique specialized for data processing applications. It is based on an observation that the execution of a data processing application, including data flows and usage of critical data, is closely related to the invocations of framework APIs. Hence, we conduct a temporal partitioning of the host application’s execution based on the invocations of framework APIs and the data objects used by the APIs. By focusing on data accesses at runtime instead of static program code, it provides effective and practical isolation from the perspective of data. Our evaluation on 23 applications using popular frameworks (e.g., OpenCV, Caffe, PyTorch, and TensorFlow) shows that FreePart is effective against all attacks composed of 18 real-world vulnerabilities with a low overhead (3.68%).

## 中文摘要

面向数据处理的软件，尤其是机器学习应用，严重依赖 TensorFlow 与 OpenCV 等标准框架/库。随着这些框架获得极大的普及，利用框架中的漏洞进行攻击已成为关键的安全问题。尽管软件隔离可以最小化漏洞利用的影响，但现有方法受困于难以分析复杂的程序依赖或开销过高，在实践中效果不佳。我们提出 FreePart，一种专为数据处理应用设计的以框架为中心的软件分区技术。它基于一个观察：数据处理应用的执行（包括数据流与关键数据的使用）与框架 API 的调用密切相关。因此，我们根据框架 API 的调用以及这些 API 所使用的数据对象，对宿主应用的执行进行时序分区。通过关注运行时的数据访问而非静态程序代码，它从数据的视角提供了有效且实用的隔离。我们在使用流行框架（例如 OpenCV、Caffe、PyTorch 和 TensorFlow）的 23 个应用上进行评估，表明 FreePart 能有效防御由 18 个真实世界漏洞构成的所有攻击，同时开销很低（3.68%）。

## 英文关键词

software isolation ; framework API ; vulnerability ; data processing ; temporal partitioning

## 中文关键词

软件隔离；框架 API；漏洞；数据处理；时序分区

[返回 Session 3B](index.md) · [ASPLOS 2024 主页](../index.md)