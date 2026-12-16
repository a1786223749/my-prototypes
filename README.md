# 原型托管汇总

## 添加配套文档

在 `prd/` 或 `api/` 下新增 Markdown 文件。目录决定文档类型，中文文件名可以与原型目录不同。添加如下属性：

```yaml
---
title: 数字员工知识资产检索配置
prototype_key: knowledge-asset-binding
permalink: /prd/knowledge-retrieval-settings.html
---
```

`prototype_key` 对应 `_data/registry.yml` 中的原型 `key`。登记表内每个 `key` 唯一；多篇文档可以共用同一个 `prototype_key`，首页会在同一张卡片列出对应的 PRD 和 API 文档。每篇文档的 `permalink` 要独立，API 文档建议使用 `/api/<英文名>.html`。

这是公开仓库。即使文档没有出现在首页，提交到仓库的文件也可公开访问。

## M9高密度知识资产

原型链接：https://a1786223749.github.io/my-prototypes/ai-asset-library/#page=agent-config

- 知识资产管理：即高密度知识资产
- 工作空间：已废弃
- 沙箱管理：已废弃
- 智能体配置：即三方数字员工配置页


## M9智能体沙箱V2(已废弃)

原型链接：https://a1786223749.github.io/my-prototypes/sandbox-management/

- 全部沙箱
- Skill沙箱
- 智能体沙箱

## M10各类数字员工绑定知识资产

原型链接：https://a1786223749.github.io/my-prototypes/knowledge-asset-binding/

- AutoAgent节点
- 个人智能体、业务智能体
- 内容创作中心
- 企业知识助手
- 应用侧：
  - 工作台-内容创作中心
  - 工作台-内容创作中心结果(即运行态)
  - 工作台-企业知识助手

## M10知识资产绑定本体、Wiki

原型链接：https://a1786223749.github.io/my-prototypes/2026m10-knowledge-asset-config/

- 知识资产绑定本体
- 本体视图：查看各本体所绑定的资产列表，可以从本体侧绑定知识资产

  

