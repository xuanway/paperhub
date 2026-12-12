---
title: "Dordis: Efficient Federated Learning with Dropout-Resilient Differential Privacy"
description: "EuroSys 2024 · Session F · Dordis：具有掉线韧性的差分隐私高效联邦学习"
tags:
  - "EuroSys2024"
  - "Federated Learning"
  - "Distributed Differential Privacy"
  - "Client Dropout"
---

# Dordis: Efficient Federated Learning with Dropout-Resilient Differential Privacy

**中文标题：** Dordis：具有掉线韧性的差分隐私高效联邦学习

**所属 Session：** [Session F](index.md) · [EuroSys 2024](../index.md)

**作者：** Zhifeng Jiang, Wei Wang（Hong Kong University of Science and Technology）；Ruichuan Chen（Nokia Bell Labs）

**来源：** EuroSys 2024，pp. 472–488；[DOI](https://doi.org/10.1145/3627703.3629559)

## 英文摘要

Federated learning (FL) is increasingly deployed among multiple clients to train a shared model over decentralized data. To address privacy concerns, FL systems need to safeguard the clients' data from disclosure during training and control data leakage through trained models when exposed to untrusted domains. Distributed differential privacy (DP) offers an appealing solution in this regard as it achieves a balanced tradeoff between privacy and utility without a trusted server. However, existing distributed DP mechanisms are impractical in the presence of client dropout, resulting in poor privacy guarantees or degraded training accuracy. In addition, these mechanisms suffer from severe efficiency issues. We present Dordis, a distributed diff eren tially private FL framework that is highly efficient and resilient to client dropout. Specifically, we develop a novel 'add-then-remove' scheme that enforces a required noise level precisely in each training round, even if some sampled clients drop out. This ensures that the privacy budget is utilized prudently, despite unpredictable client dynamics. To boost performance, Dordis operates as a distributed parallel architecture via encapsulating the communication and computation operations into stages. It automatically divides the global model aggregation into several chunk-aggregation tasks and pipelines them for optimal speedup. Large-scale deployment evaluations demonstrate that Dordis efficiently handles client dropout in various realistic FL scenarios, achieving the optimal privacy utility tradeoff and accelerating training by up to 2.4× compared to existing solutions.

## 中文摘要

联邦学习（FL）正越来越多地被部署在多个客户端之间，以在去中心化的数据之上训练一个共享模型。为了解决隐私方面的顾虑，FL 系统需要在训练期间保护客户端的数据不被泄露，并在训练好的模型暴露于不可信领域时控制经由该模型发生的数据泄漏。分布式差分隐私（DP）在这方面提供了一种颇具吸引力的解决方案，因为它在没有可信服务器的情况下，在隐私与效用之间取得了平衡的折衷。然而，现有的分布式 DP 机制在存在客户端掉线的情况下并不可行，会导致隐私保证变差或训练精度下降。此外，这些机制还存在严重的效率问题。我们提出 Dordis，一个分布式差分隐私 FL 框架，它既高效又能抵御客户端掉线。具体来说，我们设计了一种新颖的「先加噪声再移除」方案，即使在部分被采样的客户端掉线的情况下，也能在每一轮训练中精确地施加所需的噪声水平。这确保了尽管客户端的动态变化难以预测，隐私预算仍能被审慎地使用。为了提升性能，Dordis 以分布式并行架构运行，将通信与计算操作封装成多个阶段。它自动将全局模型聚合划分为若干个分块聚合任务，并对它们进行流水线化编排以获得最优的加速比。大规模部署评估表明，Dordis 在各种真实的 FL 场景中都能高效地处理客户端掉线，实现了最优的隐私—效用折衷，并且与现有方案相比将训练加速最多达 2.4×。

## 英文关键词

Federated Learning; Distributed Differential Privacy; Client Dropout; Secure Aggregation; Pipeline

## 中文关键词

联邦学习；分布式差分隐私；客户端掉线；安全聚合；流水线

## 代码与研究制品

- 代码仓库：[https://github.com/SamuelGong/Dordis](https://github.com/SamuelGong/Dordis)

以上入口来自论文正文或 Artifact 附录。

[返回 Session F](index.md) · [EuroSys 2024 主页](../index.md)
