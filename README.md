# 📘 MiniChain —— 完整加强版教程文档

MiniChain 是一个使用 Node.js、原生 crypto、前端页面构建的教学型迷你区块链系统。
本项目包含区块链核心、API 服务、区块浏览器与钱包前端。

## 📂 目录结构
```
MINI-CHAIN-ENHANCED/
│── blockchain.js  负责区块、交易、挖矿、奖励等
│── miner.js        
│── package.json
│── README.md
│── server.js       提供HTTP API
│── wallet.js。     负责创建钱包、公私钥、地址、签名
│
├── explorer/       区块浏览器
│   ├── index.html
│   └── explorer.js
│
└── wallet-ui/       网页钱包
    ├── index.html
    └── wallet-ui.js
```

## 🚀 快速开始

### 1. 安装依赖
```
npm install
```

### 2. 启动后端
```
node server.js
```

### 3. 查看 Explorer（区块链浏览器）
打开：
```
explorer/index.html
```

### 4. 打开 Wallet UI（钱包界面）
打开：
```
wallet-ui/index.html
```

## 🔧 核心模块说明

### ✔ blockchain.js
实现：
- 区块结构
- SHA-256 哈希
- PoW 挖矿
- 交易池
- 余额计算
- 签名验证

### ✔ wallet.js
- ECDSA 公私钥生成
- 地址生成
- 数字签名

### ✔ server.js
REST API：
```
GET /blocks
GET /balance/:address
POST /transaction
GET /mine/:miner
POST /wallet
POST /send
```

### ✔ explorer
展示区块链：

- 区块高度
- 时间戳
- nonce
- 哈希
- 交易列表

### ✔ wallet-ui
提供：
- 创建钱包
- 查询余额
- 发交易（前端签名 → 后端校验）

## 🧩 交易处理流程
```
Wallet UI → 生成交易并签名
       ↓
server.js 验证签名 → 进入 pending pool
       ↓
mine() 挖矿写入区块
```

## 🧱 挖矿机制
Pow（工作量证明）：
```
hash 前缀满足 "00"
```

## ❗ 常见问题

### Explorer 无法显示？
必须先运行： `node server.js`

### 交易为什么没写入区块？
必须挖矿： `GET /mine/<minerAddr>`

### 余额无变化？
交易进入区块后余额才更新。

## 🎉 完成
你已拥有完整前后端迷你区块链系统，可用于学习、演示与扩展。

1、代币的生产。 挖矿时给矿工发奖励
2、新建一个用户  创建新钱包，地址就是用户
3、完成代币的转账  发送签名交易+挖矿
4、矿工。 制定矿工地址，挖出区块
5、区块链浏览器 explorer页面查看高度、块信息
