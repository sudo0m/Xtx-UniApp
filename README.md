# 小兔鲜儿 UniApp 商城项目（Vue3 + TypeScript）

> 一个基于 `uni-app` + `Vue3` + `TypeScript` 的多端电商项目，覆盖首页、分类、商品详情、购物车、下单支付、订单管理、地址管理、个人中心等核心购物流程。

## 1. 项目简介

本项目是一个完整的移动端商城应用，支持 H5 / 微信小程序等多端构建。项目采用分层结构设计（页面层、组件层、服务层、状态层），并通过统一请求封装和 Pinia 持久化提升可维护性与开发效率。

## 2. 项目截图

| 首页 | 分类页 | 商品详情页 |
| --- | --- | --- |
| ![首页](docs/screenshots/01-home.png) | ![分类页](docs/screenshots/02-category.png) | ![商品详情页](docs/screenshots/03-goods-detail.png) |

| 购物车页 | 订单列表页 | 我的页面 |
| --- | --- | --- | 
| ![购物车页](docs/screenshots/04-cart.png) | ![订单列表页](docs/screenshots/05-order-list.png) | ![我的页面](docs/screenshots/06-my.png) |

## 3. 技术栈

- 框架：`uni-app`、`Vue 3`、`Vite`
- 语言：`TypeScript`
- 状态管理：`Pinia` + `pinia-plugin-persistedstate`
- 样式：`SCSS`
- 网络请求：`uni.request` 二次封装（统一拦截器、Token 注入、异常处理）
- 组件机制：`easycom` 自动导入、业务组件封装（如轮播、猜你喜欢、SKU 选择）

## 4. 核心功能

- 首页：轮播图、分类导航、热门推荐、猜你喜欢、下拉刷新与上拉加载
- 分类：商品分类浏览
- 商品详情：图片预览、规格选择（SKU）、加入购物车、立即购买
- 登录鉴权：微信小程序授权登录 + 模拟登录，登录态持久化
- 购物车：商品管理与结算入口
- 订单流程：预订单、提交订单、订单详情、订单列表、再次购买
- 地址管理：地址列表、地址编辑、下单地址选择
- 个人中心：个人资料、订单快捷入口、设置页面

## 5. 工程亮点

1. **统一请求层封装**：实现 BaseURL 拼接、超时控制、请求头注入、401 自动清理登录态并跳转登录，减少重复代码并提升容错能力。
2. **状态持久化方案**：基于 `Pinia` + 插件对会员信息进行跨页面、跨会话缓存，优化登录体验。
3. **分包与预下载优化**：将会员、订单模块拆分为分包并配置预下载策略，降低主包体积与首屏加载压力。
4. **组件化复用**：抽离导航栏、轮播、猜你喜欢、面板类组件与组合式逻辑，提升页面开发效率。

## 6. 目录结构（精简）

```text
src/
├─ pages/             # 主包页面：首页/分类/购物车/我的/登录/商品详情
├─ pagesMember/       # 会员分包：资料/设置/地址
├─ pagesOrder/        # 订单分包：创建/详情/列表/支付结果
├─ components/        # 通用与业务组件
├─ services/          # API 服务层
├─ stores/            # Pinia 状态管理
├─ composables/       # 组合式逻辑封装
├─ types/             # TypeScript 类型声明
└─ utils/             # 通用工具（如 http 封装）
```

## 7. 快速开始

### 7.1 安装依赖

```bash
npm install
```

### 7.2 本地运行

```bash
# H5
npm run dev:h5

# 微信小程序
npm run dev:mp-weixin
```

### 7.3 构建

```bash
# H5
npm run build:h5

# 微信小程序
npm run build:mp-weixin
```

