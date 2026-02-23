

import React, { useState } from "react";
import { checkConnection, retrievePublicKey, getBalance, sendXLM } from "./Freighter";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=Syne:wght@400;600;800&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  .xlm-root {
    min-height: 100vh;
    background: #0a0a0a;
    font-family: 'Syne', sans-serif;
    color: #f0ece4;
    display: flex;
    flex-direction: column;
    position: relative;
    overflow-x: hidden;
  }

  .xlm-root::before {
    content: '';
    position: fixed;
    inset: 0;
    background:
      radial-gradient(ellipse 80% 60% at 20% 0%, rgba(0,255,163,0.07) 0%, transparent 60%),
      radial-gradient(ellipse 60% 50% at 80% 100%, rgba(0,163,255,0.06) 0%, transparent 55%);
    pointer-events: none;
    z-index: 0;
  }

  /* Grid overlay */
  .xlm-root::after {
    content: '';
    position: fixed;
    inset: 0;
    background-image:
      linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px);
    background-size: 48px 48px;
    pointer-events: none;
    z-index: 0;
  }

  /* NAV */
  .xlm-nav {
    position: relative;
    z-index: 10;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 20px 40px;
    border-bottom: 1px solid rgba(255,255,255,0.06);
  }

  .xlm-logo {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .xlm-logo-mark {
    width: 32px;
    height: 32px;
    border: 2px solid #00ffa3;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: 'Space Mono', monospace;
    font-size: 12px;
    color: #00ffa3;
    font-weight: 700;
  }

  .xlm-logo-text {
    font-size: 18px;
    font-weight: 800;
    letter-spacing: -0.5px;
    color: #f0ece4;
  }

  .xlm-logo-text span {
    color: #00ffa3;
  }

  .xlm-nav-pills {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .xlm-pill {
    padding: 7px 16px;
    border-radius: 40px;
    font-family: 'Space Mono', monospace;
    font-size: 11px;
    letter-spacing: 0.5px;
    border: 1px solid;
  }

  .xlm-pill-key {
    border-color: rgba(255,255,255,0.15);
    color: rgba(240,236,228,0.6);
    background: rgba(255,255,255,0.04);
  }

  .xlm-pill-bal {
    border-color: rgba(0,255,163,0.4);
    color: #00ffa3;
    background: rgba(0,255,163,0.06);
  }

  .xlm-pill-disco {
    border-color: rgba(255,80,80,0.4);
    color: #ff5050;
    background: rgba(255,80,80,0.06);
    cursor: pointer;
    transition: all 0.2s;
  }

  .xlm-pill-disco:hover {
    background: rgba(255,80,80,0.14);
  }

  /* MAIN */
  .xlm-main {
    flex: 1;
    position: relative;
    z-index: 1;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 40px 20px;
  }

  /* CONNECT SCREEN */
  .xlm-connect-wrap {
    width: 100%;
    max-width: 500px;
    text-align: center;
  }

  .xlm-eyebrow {
    font-family: 'Space Mono', monospace;
    font-size: 11px;
    letter-spacing: 3px;
    text-transform: uppercase;
    color: #00ffa3;
    margin-bottom: 24px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
  }

  .xlm-eyebrow::before, .xlm-eyebrow::after {
    content: '';
    width: 32px;
    height: 1px;
    background: #00ffa3;
    opacity: 0.5;
  }

  .xlm-h1 {
    font-size: clamp(36px, 6vw, 56px);
    font-weight: 800;
    line-height: 1.05;
    letter-spacing: -2px;
    margin-bottom: 16px;
    color: #f0ece4;
  }

  .xlm-h1 em {
    font-style: normal;
    color: #00ffa3;
  }

  .xlm-sub {
    font-size: 15px;
    color: rgba(240,236,228,0.45);
    margin-bottom: 40px;
    line-height: 1.6;
  }

  .xlm-connect-btn {
    display: inline-flex;
    align-items: center;
    gap: 12px;
    padding: 18px 36px;
    background: #00ffa3;
    color: #0a0a0a;
    border: none;
    border-radius: 4px;
    font-family: 'Syne', sans-serif;
    font-size: 15px;
    font-weight: 700;
    cursor: pointer;
    letter-spacing: 0.3px;
    transition: all 0.2s;
    position: relative;
    overflow: hidden;
  }

  .xlm-connect-btn::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, rgba(255,255,255,0.2), transparent);
    opacity: 0;
    transition: opacity 0.2s;
  }

  .xlm-connect-btn:hover::before { opacity: 1; }
  .xlm-connect-btn:hover { transform: translateY(-2px); box-shadow: 0 12px 40px rgba(0,255,163,0.25); }
  .xlm-connect-btn:active { transform: translateY(0); }

  .xlm-connect-btn svg {
    width: 18px;
    height: 18px;
  }

  .xlm-features {
    display: flex;
    justify-content: center;
    gap: 32px;
    margin-top: 48px;
    flex-wrap: wrap;
  }

  .xlm-feat {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
  }

  .xlm-feat-num {
    font-family: 'Space Mono', monospace;
    font-size: 22px;
    color: #f0ece4;
    font-weight: 700;
  }

  .xlm-feat-label {
    font-size: 11px;
    color: rgba(240,236,228,0.35);
    letter-spacing: 1px;
    text-transform: uppercase;
  }

  .xlm-feat-divider {
    width: 1px;
    height: 40px;
    background: rgba(255,255,255,0.08);
    align-self: center;
  }

  /* SEND SCREEN */
  .xlm-card {
    width: 100%;
    max-width: 520px;
    background: rgba(255,255,255,0.03);
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 2px;
    overflow: hidden;
  }

  .xlm-card-header {
    padding: 28px 32px 0;
    border-bottom: 1px solid rgba(255,255,255,0.06);
    padding-bottom: 20px;
  }

  .xlm-card-title {
    font-size: 11px;
    font-family: 'Space Mono', monospace;
    letter-spacing: 3px;
    text-transform: uppercase;
    color: rgba(240,236,228,0.35);
    margin-bottom: 8px;
  }

  .xlm-balance-display {
    display: flex;
    align-items: baseline;
    gap: 8px;
  }

  .xlm-balance-amount {
    font-size: 42px;
    font-weight: 800;
    letter-spacing: -2px;
    color: #00ffa3;
    line-height: 1;
  }

  .xlm-balance-unit {
    font-family: 'Space Mono', monospace;
    font-size: 14px;
    color: rgba(0,255,163,0.5);
    letter-spacing: 1px;
  }

  .xlm-card-body {
    padding: 28px 32px;
    display: flex;
    flex-direction: column;
    gap: 20px;
  }

  .xlm-field {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .xlm-label {
    font-family: 'Space Mono', monospace;
    font-size: 10px;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: rgba(240,236,228,0.4);
  }

  .xlm-input {
    width: 100%;
    padding: 14px 16px;
    background: rgba(255,255,255,0.04);
    border: 1px solid rgba(255,255,255,0.1);
    border-radius: 2px;
    color: #f0ece4;
    font-family: 'Space Mono', monospace;
    font-size: 13px;
    outline: none;
    transition: border-color 0.2s;
  }

  .xlm-input::placeholder { color: rgba(240,236,228,0.2); }

  .xlm-input:focus {
    border-color: rgba(0,255,163,0.4);
    background: rgba(0,255,163,0.03);
  }

  /* Remove number input arrows */
  .xlm-input[type="number"]::-webkit-outer-spin-button,
  .xlm-input[type="number"]::-webkit-inner-spin-button { -webkit-appearance: none; }
  .xlm-input[type="number"] { -moz-appearance: textfield; }

  .xlm-send-btn {
    width: 100%;
    padding: 16px;
    background: #00ffa3;
    color: #0a0a0a;
    border: none;
    border-radius: 2px;
    font-family: 'Syne', sans-serif;
    font-size: 14px;
    font-weight: 700;
    cursor: pointer;
    letter-spacing: 1px;
    text-transform: uppercase;
    transition: all 0.2s;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
  }

  .xlm-send-btn:hover:not(:disabled) {
    box-shadow: 0 8px 32px rgba(0,255,163,0.2);
    transform: translateY(-1px);
  }

  .xlm-send-btn:disabled {
    background: rgba(0,255,163,0.3);
    cursor: not-allowed;
    color: rgba(10,10,10,0.5);
  }

  .xlm-send-btn .spinner {
    width: 14px;
    height: 14px;
    border: 2px solid rgba(10,10,10,0.3);
    border-top-color: #0a0a0a;
    border-radius: 50%;
    animation: spin 0.7s linear infinite;
  }

  @keyframes spin { to { transform: rotate(360deg); } }

  /* TX RESULT */
  .xlm-tx {
    border-radius: 2px;
    padding: 16px;
    border: 1px solid;
  }

  .xlm-tx.success {
    background: rgba(0,255,163,0.06);
    border-color: rgba(0,255,163,0.25);
  }

  .xlm-tx.error {
    background: rgba(255,80,80,0.06);
    border-color: rgba(255,80,80,0.25);
  }

  .xlm-tx.pending {
    background: rgba(255,200,0,0.04);
    border-color: rgba(255,200,0,0.2);
  }

  .xlm-tx-status {
    font-size: 13px;
    font-weight: 600;
    margin-bottom: 10px;
  }

  .xlm-tx.success .xlm-tx-status { color: #00ffa3; }
  .xlm-tx.error .xlm-tx-status { color: #ff5050; }
  .xlm-tx.pending .xlm-tx-status { color: #ffc800; }

  .xlm-tx-hash-label {
    font-family: 'Space Mono', monospace;
    font-size: 9px;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: rgba(240,236,228,0.3);
    margin-bottom: 6px;
  }

  .xlm-tx-hash-link {
    font-family: 'Space Mono', monospace;
    font-size: 11px;
    color: rgba(0,255,163,0.7);
    word-break: break-all;
    text-decoration: none;
    line-height: 1.5;
  }

  .xlm-tx-hash-link:hover { color: #00ffa3; text-decoration: underline; }

  /* TICKER */
  .xlm-ticker {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    z-index: 10;
    border-top: 1px solid rgba(255,255,255,0.05);
    background: rgba(10,10,10,0.95);
    padding: 10px 0;
    overflow: hidden;
  }

  .xlm-ticker-inner {
    display: flex;
    gap: 48px;
    animation: ticker 25s linear infinite;
    white-space: nowrap;
    width: max-content;
  }

  @keyframes ticker { from { transform: translateX(0); } to { transform: translateX(-50%); } }

  .xlm-ticker-item {
    font-family: 'Space Mono', monospace;
    font-size: 10px;
    letter-spacing: 2px;
    color: rgba(240,236,228,0.2);
    text-transform: uppercase;
  }

  .xlm-ticker-item span { color: #00ffa3; margin-left: 8px; }
`;

const Header = () => {
  const [connected, setConnected] = useState(false);
  const [publicKey, setPublicKey] = useState("");
  const [balance, setBalance] = useState("0");
  const [destination, setDestination] = useState("");
  const [amount, setAmount] = useState("");
  const [txResult, setTxResult] = useState("");
  const [txHash, setTxHash] = useState("");
  const [loading, setLoading] = useState(false);

  const connectWallet = async () => {
    try {
      const allowed = await checkConnection();
      if (!allowed) {
        alert("Please allow Freighter access and make sure the wallet is set to Testnet.");
        return;
      }

      const key = await retrievePublicKey();
      if (!key) throw new Error("no public key returned from Freighter");

      let bal;
      try {
        bal = await getBalance();
      } catch (err) {
        if (err.message.includes("not found") || err.message.includes("400")) {
          alert(
            "Account does not exist or has no XLM. Fund it via Friendbot: " +
              `https://friendbot.stellar.org/?addr=${key}`
          );
        } else {
          alert("Unable to fetch balance: " + err.message);
        }
        return;
      }

      setPublicKey(key);
      setBalance(Number(bal).toFixed(2));
      if (Number(bal) === 0) {
        alert(
          "Connected account has 0 XLM. Use the Friendbot to fund it: " +
            `https://friendbot.stellar.org/?addr=${key}`
        );
      }
      setConnected(true);
    } catch (e) {
      alert("Failed to connect: " + e.message);
    }
  };

  const disconnectWallet = () => {
    setConnected(false);
    setPublicKey("");
    setBalance("0");
    setDestination("");
    setAmount("");
    setTxResult("");
    setTxHash("");
  };

  const handleSend = async () => {
    if (!destination || !amount) {
      alert("Please enter destination and amount.");
      return;
    }

    if (!publicKey) {
      alert("Wallet not connected. Please reconnect.");
      setConnected(false);
      return;
    }

    try {
      setLoading(true);
      setTxResult("Sending...");
      setTxHash("");
      const res = await sendXLM(destination, amount);
      setTxResult("Transaction Successful!");
      setTxHash(res.hash);
      const bal = await getBalance();
      setBalance(Number(bal).toFixed(2));
    } catch (e) {
      setTxResult("Transaction Failed: " + e.message);
    } finally {
      setLoading(false);
    }
  };

  const shortKey = publicKey ? publicKey.slice(0, 6) + "..." + publicKey.slice(-6) : "";

  const getTxClass = () => {
    if (txResult.includes("Successful")) return "success";
    if (txResult.includes("Failed")) return "error";
    return "pending";
  };

  const tickerItems = ["Stellar Network", "Testnet Active", "XLM · Lumen", "Fast Settlement", "Low Fees", "Decentralized"];

  return (
    <>
      <style>{styles}</style>
      <div className="xlm-root">

        {/* NAV */}
        <nav className="xlm-nav">
          <div className="xlm-logo">
            <div className="xlm-logo-mark">XL</div>
            <span className="xlm-logo-text">Stellar<span>Pay</span></span>
          </div>
          {connected && (
            <div className="xlm-nav-pills">
              <span className="xlm-pill xlm-pill-key">⬡ {shortKey}</span>
              <span className="xlm-pill xlm-pill-bal">{balance} XLM</span>
              <button className="xlm-pill xlm-pill-disco" onClick={disconnectWallet}>Disconnect</button>
            </div>
          )}
        </nav>

        {/* MAIN */}
        <main className="xlm-main">
          {!connected ? (
            <div className="xlm-connect-wrap">
              <div className="xlm-eyebrow">Stellar Testnet</div>
              <h1 className="xlm-h1">Send <em>XLM</em><br />Instantly.</h1>
              <p className="xlm-sub">Connect your Freighter wallet to send Lumens on the Stellar Testnet with near-zero fees.</p>
              <button className="xlm-connect-btn" onClick={connectWallet}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="7" width="20" height="14" rx="2"/>
                  <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/>
                  <line x1="12" y1="12" x2="12" y2="16"/>
                  <line x1="10" y1="14" x2="14" y2="14"/>
                </svg>
                Connect Freighter Wallet
              </button>
              <div className="xlm-features">
                <div className="xlm-feat">
                  <span className="xlm-feat-num">~5s</span>
                  <span className="xlm-feat-label">Settlement</span>
                </div>
                <div className="xlm-feat-divider" />
                <div className="xlm-feat">
                  <span className="xlm-feat-num">$0.00</span>
                  <span className="xlm-feat-label">Fees</span>
                </div>
                <div className="xlm-feat-divider" />
                <div className="xlm-feat">
                  <span className="xlm-feat-num">XLM</span>
                  <span className="xlm-feat-label">Native Asset</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="xlm-card">
              <div className="xlm-card-header">
                <div className="xlm-card-title">Available Balance</div>
                <div className="xlm-balance-display">
                  <span className="xlm-balance-amount">{balance}</span>
                  <span className="xlm-balance-unit">XLM</span>
                </div>
              </div>
              <div className="xlm-card-body">
                <div className="xlm-field">
                  <label className="xlm-label">Destination Address</label>
                  <input
                    className="xlm-input"
                    type="text"
                    placeholder="G... (Stellar address)"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                  />
                </div>
                <div className="xlm-field">
                  <label className="xlm-label">Amount (XLM)</label>
                  <input
                    className="xlm-input"
                    type="number"
                    placeholder="e.g. 10"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    min="0"
                  />
                </div>
                <button className="xlm-send-btn" onClick={handleSend} disabled={loading}>
                  {loading ? (
                    <><div className="spinner" /> Processing</>
                  ) : (
                    <>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="22" y1="2" x2="11" y2="13"/>
                        <polygon points="22 2 15 22 11 13 2 9 22 2"/>
                      </svg>
                      Send XLM
                    </>
                  )}
                </button>
                {txResult !== "" && (
                  <div className={`xlm-tx ${getTxClass()}`}>
                    <div className="xlm-tx-status">{txResult}</div>
                    {txHash !== "" && (
                      <>
                        <div className="xlm-tx-hash-label">Transaction Hash</div>
                        <a
                          className="xlm-tx-hash-link"
                          href={`https://stellar.expert/explorer/testnet/tx/${txHash}`}
                          target="_blank"
                          rel="noreferrer"
                        >
                          {txHash}
                        </a>
                      </>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}
        </main>

        {/* TICKER */}
        <div className="xlm-ticker">
          <div className="xlm-ticker-inner">
            {[...tickerItems, ...tickerItems].map((item, i) => (
              <span key={i} className="xlm-ticker-item">
                ◆ {item} <span>·</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
