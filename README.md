# 美食外卖 Web 应用

## 项目介绍
这是一个面向 C 端用户的轻量化美食外卖 Web 应用，支持 "浏览菜品 - 加入购物车 - 提交订单 - 查看订单 - 个人中心管理" 核心流程。
- 采用简约清新的设计风格，适配移动端 + PC 端双端显示
- 使用原生 HTML+CSS+JavaScript 开发，无框架依赖
- 通过 LocalStorage 存储购物车/订单/地址等临时数据
- 前端模拟后端数据，无需真实后端服务

## 项目结构
```
project/
├── index.html              # 首页
├── dish-detail.html        # 菜品详情页
├── cart.html               # 购物车页面
├── order.html              # 订单确认页
├── order-success.html      # 订单成功页
├── my.html                 # 我的页面
├── my-orders.html          # 订单列表页
├── addresses.html          # 地址管理页
├── address-edit.html       # 地址编辑页
├── _redirects              # Netlify 配置文件
├── README.md               # 项目说明文档
├── css/
│   └── style.css           # 样式文件
├── js/
│   ├── common.js           # 公共函数和模拟数据
│   ├── index.js            # 首页逻辑
│   ├── dish-detail.js      # 菜品详情页逻辑
│   ├── cart.js             # 购物车页面逻辑
│   ├── order.js            # 订单确认页逻辑
│   ├── order-success.js    # 订单成功页逻辑
│   ├── my-orders.js        # 订单列表页逻辑
│   ├── addresses.js        # 地址管理页逻辑
│   ├── address-edit.js     # 地址编辑页逻辑
│   └── my.js               # 我的页面逻辑
└── images/                 # 图片资源文件夹
```

## 本地运行方式
1. 直接双击 `index.html` 文件即可在浏览器打开
2. 所有功能均正常运行，无跨域或路径错误
3. 页面跳转使用相对路径，确保本地打开时跳转正常

## 核心功能说明
### 购物车功能
- 添加商品到购物车（考虑规格和数量）
- 调整购物车商品数量
- 删除购物车商品
- 清空购物车
- 合计金额计算（含满30减5优惠）

### 订单功能
- 生成唯一订单号（OD+年份+月份+日期+随机数）
- 记录订单创建时间
- 关联收货地址信息
- 模拟支付方式选择

### 地址管理功能
- 新增收货地址
- 编辑收货地址
- 删除收货地址
- 设置默认地址

## 数据存储说明
使用 LocalStorage 存储以下数据：
- `cartList`：购物车列表
- `orderList`：订单列表
- `addressList`：地址列表

## 响应式适配
- 使用 Tailwind CSS 实现移动端和 PC 端适配
- 移动端底部导航固定在底部
- 菜品卡片在移动端单列排列，PC 端多列排列

## Netlify 部署步骤
1. 登录 Netlify 账号（www.netlify.com）
2. 点击 "Add new site" → "Import an existing project"
3. 选择 "GitHub"，关联存储项目代码的 GitHub 仓库
4. 选择部署分支（如 main 分支）
5. 构建命令留空，发布目录留空（默认根目录）
6. 点击 "Deploy site"，等待部署完成，获取部署链接

## 技术栈
- HTML5
- CSS3 (Tailwind CSS)
- JavaScript (ES6+)
- LocalStorage (数据存储)

## 浏览器兼容性
- Chrome、Safari、Edge 等主流浏览器
- 移动端适配 iPhone 12 及以上、主流安卓机型
- PC 端适配 1280px 及以上屏幕