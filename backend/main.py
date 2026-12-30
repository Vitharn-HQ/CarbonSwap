from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import time
import hashlib
import json

app = FastAPI(title="CarbonSwap API", version="1.0.0")

from fastapi.responses import JSONResponse
@app.middleware("http")
async def review_only_guard(request, call_next):
    if request.method not in {"GET", "HEAD", "OPTIONS"}:
        return JSONResponse({"detail": "Research prototype: interactive actions are disabled; no real-world processing."}, status_code=503)
    return await call_next(request)


app.add_middleware(
    CORSMiddleware,
    allow_origins=[f"http://{host}:{port}" for host in ("localhost", "127.0.0.1") for port in range(3000, 3020)],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Simulated blockchain ledger
class Blockchain:
    def __init__(self):
        self.chain = []
        self.pending_transactions = []
        self.create_block(proof=1, previous_hash='0')
    
    def create_block(self, proof, previous_hash):
        block = {
            'index': len(self.chain) + 1,
            'timestamp': time.time(),
            'transactions': self.pending_transactions,
            'proof': proof,
            'previous_hash': previous_hash
        }
        self.pending_transactions = []
        self.chain.append(block)
        return block
    
    def get_last_block(self):
        return self.chain[-1]
    
    def proof_of_work(self, previous_proof):
        new_proof = 1
        check_proof = False
        
        while not check_proof:
            hash_operation = hashlib.sha256(
                str(new_proof**2 - previous_proof**2).encode()
            ).hexdigest()
            
            if hash_operation[:4] == '0000':
                check_proof = True
            else:
                new_proof += 1
        
        return new_proof
    
    def hash(self, block):
        encoded_block = json.dumps(block, sort_keys=True).encode()
        return hashlib.sha256(encoded_block).hexdigest()
    
    def add_transaction(self, buyer, seller, amount, credit_id):
        self.pending_transactions.append({
            'buyer': buyer,
            'seller': seller,
            'amount': amount,
            'credit_id': credit_id,
            'timestamp': time.time()
        })
        return self.get_last_block()['index'] + 1

blockchain = Blockchain()

# Simulated data
carbon_credits = [
    {
        "id": 1,
        "name": "Amazon Rainforest Reforestation",
        "project_type": "Forestry",
        "location": "Brazil",
        "price": 45.50,
        "available": 5000,
        "total": 10000,
        "verification": "Verra",
        "co2_offset": 50000
    },
    {
        "id": 2,
        "name": "Solar Farm Initiative",
        "project_type": "Renewable Energy",
        "location": "India",
        "price": 38.00,
        "available": 3200,
        "total": 8000,
        "verification": "Gold Standard",
        "co2_offset": 32000
    },
    {
        "id": 3,
        "name": "Wind Energy Project",
        "project_type": "Renewable Energy",
        "location": "Denmark",
        "price": 52.75,
        "available": 1800,
        "total": 5000,
        "verification": "Verra",
        "co2_offset": 18000
    },
    {
        "id": 4,
        "name": "Mangrove Restoration",
        "project_type": "Blue Carbon",
        "location": "Indonesia",
        "price": 61.00,
        "available": 2500,
        "total": 6000,
        "verification": "Gold Standard",
        "co2_offset": 25000
    },
    {
        "id": 5,
        "name": "Clean Cookstoves Program",
        "project_type": "Community",
        "location": "Kenya",
        "price": 28.50,
        "available": 4500,
        "total": 12000,
        "verification": "Verra",
        "co2_offset": 45000
    },
    {
        "id": 6,
        "name": "Hydroelectric Plant",
        "project_type": "Renewable Energy",
        "location": "Norway",
        "price": 42.25,
        "available": 2800,
        "total": 7000,
        "verification": "Gold Standard",
        "co2_offset": 28000
    }
]

transactions = [
    {
        "id": 1,
        "project": "Amazon Rainforest Reforestation",
        "type": "Purchase",
        "amount": 150,
        "time": "2 hours ago",
        "hash": "0x8f3a...2b1c"
    },
    {
        "id": 2,
        "project": "Solar Farm Initiative",
        "type": "Purchase",
        "amount": 320,
        "time": "5 hours ago",
        "hash": "0x7d2e...9a3f"
    },
    {
        "id": 3,
        "project": "Wind Energy Project",
        "type": "Sale",
        "amount": 85,
        "time": "1 day ago",
        "hash": "0x4c1b...6e8d"
    },
    {
        "id": 4,
        "project": "Mangrove Restoration",
        "type": "Purchase",
        "amount": 200,
        "time": "2 days ago",
        "hash": "0x2a9f...3c7e"
    }
]

wallet = {
    "balance": 1250.00,
    "credits_owned": [
        {"id": 1, "amount": 150},
        {"id": 2, "amount": 320}
    ]
}

class TradeRequest(BaseModel):
    credit_id: int
    amount: float

@app.get("/")
async def root():
    return {"message": "CarbonSwap API - Decentralized Carbon Credit Marketplace"}

@app.get("/credits")
async def get_credits():
    return carbon_credits

@app.get("/transactions")
async def get_transactions():
    return transactions

@app.get("/wallet")
async def get_wallet():
    return wallet

@app.post("/trade")
async def execute_trade(trade: TradeRequest):
    """
    Execute carbon credit trade on blockchain.
    In production, this would:
    - Validate buyer/seller wallets
    - Execute smart contract on Ethereum/Polygon
    - Record transaction on immutable ledger
    - Update carbon credit registry
    - Emit transfer event
    """
    
    # Find credit
    credit = next((c for c in carbon_credits if c["id"] == trade.credit_id), None)
    if not credit:
        raise HTTPException(statusory_code=404, detail="Credit not found")
    
    if trade.amount > credit["available"]:
        raise HTTPException(status_code=400, detail="Insufficient credits available")
    
    # Calculate cost
    total_cost = trade.amount * credit["price"]
    
    # Check wallet balance
    if total_cost > wallet["balance"]:
        raise HTTPException(status_code=400, detail="Insufficient wallet balance")
    
    # Execute blockchain transaction
    block_index = blockchain.add_transaction(
        buyer="user_wallet",
        seller="project_owner",
        amount=trade.amount,
        credit_id=trade.credit_id
    )
    
    # Mine block (simplified)
    last_block = blockchain.get_last_block()
    proof = blockchain.proof_of_work(last_block['proof'])
    previous_hash = blockchain.hash(last_block)
    blockchain.create_block(proof, previous_hash)
    
    # Update credit availability
    credit["available"] -= trade.amount
    
    # Update wallet
    wallet["balance"] -= total_cost
    
    # Add to transactions
    new_tx = {
        "id": len(transactions) + 1,
        "project": credit["name"],
        "type": "Purchase",
        "amount": trade.amount,
        "time": "Just now",
        "hash": f"0x{hashlib.sha256(str(time.time()).encode()).hexdigest()[:8]}...{hashlib.sha256(str(time.time()).encode()).hexdigest()[-4:]}"
    }
    transactions.insert(0, new_tx)
    
    return {
        "success": True,
        "transaction_hash": new_tx["hash"],
        "block_index": block_index,
        "amount_traded": trade.amount,
        "total_cost": total_cost,
        "remaining_balance": wallet["balance"]
    }

@app.get("/blockchain")
async def get_blockchain():
    return blockchain.chain

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8001)
