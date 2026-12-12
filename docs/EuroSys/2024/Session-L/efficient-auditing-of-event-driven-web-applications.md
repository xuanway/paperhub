---
title: "Efficient Auditing of Event-driven Web Applications"
description: "EuroSys 2024 · Session L · 事件驱动 Web 应用的高效审计"
tags:
  - "EuroSys2024"
  - "Execution Integrity"
  - "Web applications"
  - "JavaScript"
---

# Efficient Auditing of Event-driven Web Applications

**中文标题：** 事件驱动 Web 应用的高效审计

**所属 Session：** [Session L](index.md) · [EuroSys 2024](../index.md)

**作者：** Ioanna Tzialla（NYU and Google）；Jeffery Wang（NYU）；Jingyi Zhu（ETH Zurich）；Aurojit Panda, Michael Walfish（NYU）

**来源：** EuroSys 2024，pp. 1208–1224；[DOI](https://doi.org/10.1145/3627703.3650089)

## 英文摘要

When a deployer of a web application puts that application on a server (on-prem or cloud), how can they be sure that the application is executing as intended? This paper studies how the deployer can e f ciently check that the execution is faithful. We seek mechanisms that: (i) work with web applications that are built with modern event-driven web frameworks, (ii) impose tolerable computation and communication overheads on the web server, and (iii) are complete and sound. We exhibit such a mechanism, based on a new record-replay algorithm. We have implemented our algorithm in Karousos, a system that audits Node.js web applications.

## 中文摘要

当某个 Web 应用的部署者把该应用放到一台服务器上运行时（无论是部署在自有本地机房，还是部署在云上），他们怎样才能确信该应用正在按照预期的方式执行？本文研究部署者如何能够高效地检查一次执行是否忠实于程序应有的行为。我们所要寻求的机制需要满足以下三个条件：(i) 能够与现代的事件驱动 Web 框架所构建的 Web 应用配合工作；(ii) 对 Web 服务器所施加的计算开销与通信开销都是可以容忍的；(iii) 既是完备的，又是可靠的。我们展示了这样一种机制，它建立于一种新的记录—重放算法之上。我们已经在 Karousos 中实现了我们的算法，该系统的用途正是审计用 Node.js 编写的 Web 应用。

## 英文关键词

Execution Integrity; Web applications; JavaScript

## 中文关键词

执行完整性；Web 应用；JavaScript

[返回 Session L](index.md) · [EuroSys 2024 主页](../index.md)
