
const crypto=require('crypto');

function createWallet(){
  const {privateKey,publicKey}=crypto.generateKeyPairSync('ec',{namedCurve:'secp256k1'});
  const priv=privateKey.export({type:'pkcs8',format:'pem'});
  const pub=publicKey.export({type:'spki',format:'pem'});
  const address=crypto.createHash('sha256').update(pub).digest('hex').slice(0,40);
  return {privateKey:priv,publicKey:pub,address};
}

function signTransaction(privateKey,tx){
  const sign=crypto.createSign('SHA256');
  sign.update(tx.from+tx.to+tx.amount);
  return sign.sign(privateKey,'hex');
}

module.exports={createWallet,signTransaction, sign: signTransaction};
