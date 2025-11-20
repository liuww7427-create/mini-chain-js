
async function createWallet(){
  console.log('fetch:', fetch);
  
  const res = await fetch("http://localhost:3000/wallet",{method:"POST"});
  const data = await res.json();
  document.getElementById("wallet").textContent = JSON.stringify(data,null,2);
}

async function checkBalance(){
  const addr=document.getElementById("addr").value;
  const res=await fetch("http://localhost:3000/balance/"+addr);
  const data=await res.json();
  document.getElementById("balance").textContent=JSON.stringify(data,null,2);
}

async function sendTx(){
  const body={
    from: document.getElementById("fromPub").value,
    to: document.getElementById("to").value,
    amount: Number(document.getElementById("amount").value),
    privateKey: document.getElementById("priv").value
  };
  const res = await fetch("http://localhost:3000/send",{method:"POST",headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
  const data = await res.json();
  document.getElementById("tx").textContent=JSON.stringify(data,null,2);
}
