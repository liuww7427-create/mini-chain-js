
const crypto=require('crypto');

class Transaction{
  constructor(from,to,amount,signature){
    this.from=from;
    this.to=to;
    this.amount=amount;
    this.signature=signature;
  }
}

class Block{
  constructor(index,timestamp,transactions,previousHash=''){
    this.index=index;
    this.timestamp=timestamp;
    this.transactions=transactions;
    this.previousHash=previousHash;
    this.nonce=0;
    this.hash=this.calculateHash();
  }
  calculateHash(){
    return crypto.createHash('sha256')
      .update(this.index+this.previousHash+this.timestamp+JSON.stringify(this.transactions)+this.nonce)
      .digest('hex');
  }
  mineBlock(difficulty){
    while(this.hash.substring(0,difficulty)!==Array(difficulty+1).join("0")){
      this.nonce++;
      this.hash=this.calculateHash();
    }
    console.log("Mined:",this.hash);
  }
}

class Blockchain{
  constructor(){
    this.chain=[this.createGenesis()];
    this.difficulty=2;
    this.pending=[];
    this.reward=10;
  }
  createGenesis(){ return new Block(0,Date.now(),[],"0"); }
  getLatest(){ return this.chain[this.chain.length-1]; }

  verifySignature(tx){
    if(!tx.from) return true;
    const verify=crypto.createVerify('SHA256');
    verify.update(tx.from+tx.to+tx.amount);
    return verify.verify(tx.from,tx.signature,'hex');
  }

  createTx(tx){
    if(!this.verifySignature(tx)) throw new Error("Bad signature");
    this.pending.push(tx);
  }

  mine(miner){
    const block=new Block(this.chain.length,Date.now(),this.pending,this.getLatest().hash);
    block.mineBlock(this.difficulty);
    this.chain.push(block);
    this.pending=[{from:null,to:miner,amount:this.reward}];
  }

  balanceOf(addr){
    let bal=0;
    for(const b of this.chain){
      for(const t of b.transactions){
        if(t.from===addr) bal-=t.amount;
        if(t.to===addr) bal+=t.amount;
      }
    }
    return bal;
  }

  balance(addr){
    return this.balanceOf(addr);
  }
}

module.exports={Blockchain,Transaction,Block};
