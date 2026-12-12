---
title: "WingFuzz: Implementing Continuous Fuzzing for DBMSs"
description: "ATC 2024 · Correctness · WingFuzz：为 DBMS 实现持续模糊测试"
tags:
  - "ATC2024"
  - "DBMS fuzzing"
  - "continuous fuzzing"
  - "SQL grammar"
---

# WingFuzz: Implementing Continuous Fuzzing for DBMSs

**中文标题：** WingFuzz：为 DBMS 实现持续模糊测试

**所属 Session：** [Correctness](index.md) · [ATC 2024](../index.md)

**作者：** Jie Liang, Zhiyong Wu, Jingzhou Fu, Yiyuan Bai, Qiang Zhang, Shuimu Yulin Technology Co, Yu Jiang

**来源：** ATC 2024，pp. 479–492；[官方页面](https://www.usenix.org/conference/atc24/presentation/liang)

## 英文摘要

Database management systems (DBMSs) are critical components within software ecosystems, and their security and stability are paramount. In recent years, fuzzing has emerged as a prominent automated testing technique, effectively identifying vulnerabilities in various DBMSs. Nevertheless, many of these fuzzers require specific adaptation for a DBMS with a particular version. Employing these techniques to test enterprise-level DBMSs continuously poses challenges due to the diverse specifications of DBMSs and the code changes in their rapid version evolution. In this paper, we present the industry practice of implementing continuous DBMS fuzzing on enterprise-level DBMSs like ClickHouse. We summarize three main obstacles in implementing, namely the diverse SQL grammar in test case generation, the ongoing evolution of codebase in continuous testing, and the disturbance of noises during anomaly analysis. We propose WINGFUZZ, which utilizes specification-based noise-resilient anomaly assessment to address them. By working with the engineers in continuous DBMS fuzzing, we have found a total of 236 previously undiscovered bugs in 12 widely-used enterprise-level DBMSs including ClickHouse, DamengDB, and TenDB. Due to its favorable test results, our efforts received recognition and cooperation invitations from some DBMS vendors. For example, ClickHouse's CTO praised: "Which tool did you use to find this test case? We need to integrate it into our CI." and WINGFUZZ has been successfully integrated into its development process.

## 中文摘要

数据库管理系统（DBMS）是软件生态中的关键组件，其安全性与稳定性至关重要。近年来，模糊测试已成为一种突出的自动化测试技术，能有效发现各种 DBMS 中的漏洞。然而，许多此类模糊测试器需要针对某一特定版本的 DBMS 做专门适配。由于不同 DBMS 的规格各异，且其代码在快速版本演进中不断变化，用这些技术对企业级 DBMS 进行持续测试颇具挑战。本文介绍了在企业级 DBMS（如 ClickHouse）上实施持续 DBMS 模糊测试的工业实践。我们总结了实施中的三大障碍，即测试用例生成中 SQL 语法的多样性、持续测试中代码库的不断演进，以及异常分析过程中噪声的干扰。我们提出 WINGFUZZ，它利用基于规格的抗噪声异常评估来应对这些障碍。通过与从事持续 DBMS 模糊测试的工程师合作，我们在 ClickHouse、DamengDB 和 TenDB 等 12 个广泛使用的企业级 DBMS 中总共发现了 236 个此前未被发现的缺陷。凭借良好的测试结果，我们的工作获得了一些 DBMS 厂商的认可与合作邀请。例如，ClickHouse 的 CTO 称赞道：“你们用什么工具找到了这个测试用例？我们需要把它集成到我们的 CI 中。”并且 WINGFUZZ 已成功集成到其开发流程中。

## 英文关键词

DBMS fuzzing ; continuous fuzzing ; SQL grammar ; anomaly assessment ; bug detection

## 中文关键词

DBMS 模糊测试；持续模糊测试；SQL 语法；异常评估；缺陷检测

[返回 ATC 2024 主页](../index.md) · [官方日程](https://www.usenix.org/conference/atc24/technical-sessions)
