---
title: "ExtMem: Enabling Application-Aware Virtual Memory Management for Data-Intensive Applications"
description: "ATC 2024 · Operating Systems 1 · ExtMem：为数据密集型应用提供应用感知的虚拟内存管理"
tags:
  - "ATC2024"
  - "virtual memory management"
  - "application-specific memory management"
  - "data-intensive applications"
---

# ExtMem: Enabling Application-Aware Virtual Memory Management for Data-Intensive Applications

**中文标题：** ExtMem：为数据密集型应用提供应用感知的虚拟内存管理

**所属 Session：** [Operating Systems 1](index.md) · [ATC 2024](../index.md)

**作者：** Sepehr Jalalian, Shaurya Patel, Milad Rezaei Hajidehi, Margo Seltzer, Alexandra Fedorova

**来源：** ATC 2024，pp. 397–408；[官方页面](https://www.usenix.org/conference/atc24/presentation/jalalian)

## 英文摘要

Operating system memory managers often fall short in supporting memory-hungry applications. The problem is even more critical today, with disaggregated memory and new memory technologies and in the presence of tera-scale machine learning models, large-scale graph processing, and other memory-intensive applications. Past attempts to provide application-specific memory management either required significant inkernel changes or suffered from high overhead. We present EXTMEM , a flexible framework for providing application-specific memory management. It differs from prior solutions in three ways: (1) It is compatible with today's Linux deployments, (2) it is a general-purpose substrate for addressing various memory and storage backends, and (3) it is performant in multi-threaded environments. EXTMEM allows for easy and rapid prototyping of new memory management algorithms, easy collection of memory patterns and statistics, and immediate deployment of isolated custom memory management.

## 中文摘要

操作系统内存管理器在支持内存需求极大的应用时往往力有不逮。在内存分解（disaggregated memory）、新型内存技术出现，以及存在万亿参数级机器学习模型、大规模图处理和其他内存密集型应用的今天，这一问题更为严峻。过去为提供应用特定内存管理所做的尝试，要么需要大量内核修改，要么承受高开销。我们提出 EXT MEM，一个用于提供应用特定内存管理的灵活框架。它与既有方案有三点不同：(1) 与当今的 Linux 部署兼容；(2) 是面向各种内存与存储后端的通用底座；(3) 在多线程环境中性能良好。EXT MEM 使得新内存管理算法能够便捷而快速地原型开发、内存模式与统计信息得以便捷收集，并使隔离的定制内存管理可以即时部署。

## 英文关键词

virtual memory management ; application-specific memory management ; data-intensive applications ; disaggregated memory ; multithreaded environments

## 中文关键词

虚拟内存管理；应用特定内存管理；数据密集型应用；内存分解；多线程环境

[返回 ATC 2024 主页](../index.md) · [官方日程](https://www.usenix.org/conference/atc24/technical-sessions)
