const express = require('express');
const cors = require('cors');
const { Blockchain, Transaction } = require('./blockchain');
const { createWallet, sign } = require('./wallet');

const app = express();
app.use(cors());
app.use(express.json());

// 全局链实例
let chain = new Blockchain();

/**
 * GET /blocks
 * 返回整个区块链
 */
app.get('/blocks', (req, res) => {
  res.json(chain.chain);
});

/**
 * GET /balance/:addr
 * 查询某个地址余额
 */
app.get('/balance/:addr', (req, res) => {
  const address = req.params.addr;
  const balance = chain.balance(address);
  res.json({ balance });
});

/**
 * POST /transaction
 * 用于提交已签名的交易（直接发送交易池）
 */
app.post('/transaction', (req, res) => {
  const { from, to, amount, signature } = req.body;

  const tx = new Transaction(from, to, amount, signature);

  try {
    chain.createTx(tx);
    res.json({ status: 'ok', message: 'Transaction added to pending pool' });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

/**
 * POST /wallet
 * 创建新的钱包（前端不做签名）
 */
app.post('/wallet', (req, res) => {
  const wallet = createWallet(); // 返回 {privateKey, publicKey, address}
  res.json(wallet);
});

/**
 * POST /send
 * 钱包 UI 提交的交易（在后端签名并加入链）
 * 参数：from, to, amount, privateKey
 * 后端会自动签名
 */
app.post('/send', (req, res) => {
  const { from, to, amount, privateKey } = req.body;

  if (!from || !to || !amount || !privateKey) {
    return res.status(400).json({ error: 'Missing fields' });
  }

  // 对交易进行数字签名
  const signature = sign(privateKey, { from, to, amount });

  const tx = new Transaction(from, to, amount, signature);

  try {
    chain.createTx(tx);
    res.json({ status: 'pending', tx });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

/**
 * GET /mine/:miner
 * 挖矿
 */
app.get('/mine/:miner', (req, res) => {
  const miner = req.params.miner;

  chain.mine(miner);

  res.json({ status: 'mined', miner });
});

/**
 * 启动服务器
 */
app.listen(3000, () => console.log('Blockchain server running on port 3000'));
