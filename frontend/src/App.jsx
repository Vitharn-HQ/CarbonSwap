import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Leaf, TrendingUp, Wallet, Globe, ArrowRight, Clock, CheckCircle, Zap } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts'
import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8001'

function App() {
  const [credits, setCredits] = useState([])
  const [transactions, setTransactions] = useState([])
  const [walletBalance, setWalletBalance] = useState(0)
  const [selectedCredit, setSelectedCredit] = useState(null)
  const [tradeAmount, setTradeAmount] = useState(0)

  useEffect(() => {
    fetchCredits()
    fetchTransactions()
    fetchWallet()
  }, [])

  const fetchCredits = async () => {
    try {
      const response = await axios.get(`${API_URL}/credits`)
      setCredits(response.data)
    } catch (error) {
      console.error('Failed to fetch credits:', error)
    }
  }

  const fetchTransactions = async () => {
    try {
      const response = await axios.get(`${API_URL}/transactions`)
      setTransactions(response.data)
    } catch (error) {
      console.error('Failed to fetch transactions:', error)
    }
  }

  const fetchWallet = async () => {
    try {
      const response = await axios.get(`${API_URL}/wallet`)
      setWalletBalance(response.data.balance)
    } catch (error) {
      console.error('Failed to fetch wallet:', error)
    }
  }

  const handleTrade = async (creditId) => {
    if (tradeAmount <= 0) return
    
    try {
      await axios.post(`${API_URL}/trade`, {
        credit_id: creditId,
        amount: tradeAmount
      })
      setTradeAmount(0)
      setSelectedCredit(null)
      fetchCredits()
      fetchTransactions()
      fetchWallet()
    } catch (error) {
      console.error('Trade failed:', error)
    }
  }

  const chartData = [
    { month: 'Jan', price: 45, volume: 1200 },
    { month: 'Feb', price: 52, volume: 1500 },
    { month: 'Mar', price: 48, volume: 1100 },
    { month: 'Apr', price: 61, volume: 1800 },
    { month: 'May', price: 58, volume: 1600 },
    { month: 'Jun', price: 67, volume: 2100 },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0a0f] via-[#0d1117] to-[#0a0a0f]">
      {/* Header */}
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="border-b border-green-500/20 bg-[#0a0a0f]/80 backdrop-blur-xl"
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Leaf className="w-8 h-8 text-green-400" />
            <h1 className="text-2xl font-bold bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent">
              CarbonSwap
            </h1>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 bg-green-500/10 border border-green-500/20 rounded-lg px-4 py-2">
              <Wallet className="w-4 h-4 text-green-400" />
              <span className="text-green-400 font-semibold">{walletBalance.toFixed(2)} CR</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <Globe className="w-4 h-4" />
              <span>Decentralized</span>
            </div>
          </div>
        </div>
      </motion.header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12"
        >
          <div className="bg-gradient-to-br from-green-500/10 to-green-500/5 border border-green-500/20 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <TrendingUp className="w-5 h-5 text-green-400" />
              <span className="text-gray-400 text-sm">Total Volume</span>
            </div>
            <p className="text-3xl font-bold text-green-400">$2.4M</p>
          </div>
          <div className="bg-gradient-to-br from-emerald-500/10 to-emerald-500/5 border border-emerald-500/20 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <Leaf className="w-5 h-5 text-emerald-400" />
              <span className="text-gray-400 text-sm">Credits Traded</span>
            </div>
            <p className="text-3xl font-bold text-emerald-400">847K</p>
          </div>
          <div className="bg-gradient-to-br from-teal-500/10 to-teal-500/5 border border-teal-500/20 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <CheckCircle className="w-5 h-5 text-teal-400" />
              <span className="text-gray-400 text-sm">Verified Projects</span>
            </div>
            <p className="text-3xl font-bold text-teal-400">1,234</p>
          </div>
          <div className="bg-gradient-to-br from-lime-500/10 to-lime-500/5 border border-lime-500/20 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <Zap className="w-5 h-5 text-lime-400" />
              <span className="text-gray-400 text-sm">CO2 Offset</span>
            </div>
            <p className="text-3xl font-bold text-lime-400">4.2M tons</p>
          </div>
        </motion.div>

        {/* Chart Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-[#0d1117] to-[#0a0a0f] border border-green-500/20 rounded-2xl p-6 mb-8"
        >
          <h2 className="text-xl font-semibold mb-6 text-green-400">Market Trends</h2>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1a1a2e" />
              <XAxis dataKey="month" stroke="#4a5568" />
              <YAxis stroke="#4a5568" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#0a0a0f', border: '1px solid #22c55e' }}
                itemStyle={{ color: '#e0e0e0' }}
              />
              <Area type="monotone" dataKey="price" stroke="#22c55e" fill="#22c55e" fillOpacity={0.3} />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Credits Marketplace */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-br from-[#0d1117] to-[#0a0a0f] border border-green-500/20 rounded-2xl p-8 mb-8"
        >
          <h2 className="text-xl font-semibold mb-6 text-green-400">Available Carbon Credits</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {credits.map((credit) => (
              <motion.div
                key={credit.id}
                whileHover={{ scale: 1.02 }}
                className="bg-[#0a0a0f]/50 border border-green-500/20 rounded-xl p-6 cursor-pointer hover:border-green-500/40 transition-colors"
                onClick={() => setSelectedCredit(credit)}
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm text-gray-400">{credit.project_type}</span>
                  <span className="px-2 py-1 bg-green-500/20 text-green-400 text-xs rounded-full">Verified</span>
                </div>
                <h3 className="text-lg font-semibold mb-2">{credit.name}</h3>
                <p className="text-gray-400 text-sm mb-4">{credit.location}</p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-400">Price</p>
                    <p className="text-2xl font-bold text-green-400">${credit.price}/ton</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Available</p>
                    <p className="text-xl font-semibold text-white">{credit.available} tons</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Trade Modal */}
        {selectedCredit && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 bg-black/80 flex items-center justify-center z-50"
            onClick={() => setSelectedCredit(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-gradient-to-br from-[#0d1117] to-[#0a0a0f] border border-green-500/20 rounded-2xl p-8 max-w-md w-full mx-4"
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="text-2xl font-bold mb-6 text-green-400">Trade Carbon Credits</h3>
              <div className="mb-6">
                <p className="text-gray-400 mb-2">Project</p>
                <p className="text-xl font-semibold">{selectedCredit.name}</p>
              </div>
              <div className="mb-6">
                <label className="text-gray-400 mb-2 block">Amount (tons)</label>
                <input
                  type="number"
                  value={tradeAmount}
                  onChange={(e) => setTradeAmount(parseFloat(e.target.value))}
                  max={selectedCredit.available}
                  className="w-full bg-[#0a0a0f] border border-green-500/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-green-500/60"
                />
              </div>
              <div className="mb-6 bg-[#0a0a0f]/50 rounded-lg p-4">
                <div className="flex justify-between mb-2">
                  <span className="text-gray-400">Price per ton</span>
                  <span className="text-white">${selectedCredit.price}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Total Cost</span>
                  <span className="text-green-400 font-bold">${(tradeAmount * selectedCredit.price).toFixed(2)}</span>
                </div>
              </div>
              <div className="flex gap-4">
                <button
                  onClick={() => setSelectedCredit(null)}
                  className="flex-1 px-6 py-3 border border-gray-600 rounded-lg text-gray-400 hover:bg-gray-800 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={() => handleTrade(selectedCredit.id)}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg font-semibold text-white hover:opacity-90 transition-opacity"
                >
                  Confirm Trade
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}

        {/* Recent Transactions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-gradient-to-br from-[#0d1117] to-[#0a0a0f] border border-green-500/20 rounded-2xl p-8"
        >
          <h2 className="text-xl font-semibold mb-6 text-green-400">Recent Transactions</h2>
          <div className="space-y-4">
            {transactions.map((tx) => (
              <div key={tx.id} className="flex items-center justify-between bg-[#0a0a0f]/50 rounded-lg p-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-green-500/20 rounded-full flex items-center justify-center">
                    <ArrowRight className="w-5 h-5 text-green-400" />
                  </div>
                  <div>
                    <p className="font-semibold">{tx.project}</p>
                    <p className="text-sm text-gray-400">{tx.type}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-green-400">{tx.amount} tons</p>
                  <p className="text-sm text-gray-400 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {tx.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </main>
    </div>
  )
}

export default App
