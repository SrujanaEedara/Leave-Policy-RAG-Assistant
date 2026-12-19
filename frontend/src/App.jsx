import React, { useState, useEffect } from 'react';
import ChatPanel from './components/ChatPanel';
import RightInfoPanel from './components/RightInfoPanel';
import OptimizationMatrix from './components/OptimizationMatrix';
import EvaluationDashboard from './components/EvaluationDashboard';

const API_BASE = 'http://localhost:8000/api';

export default function App() {
  const [activeTab, setActiveTab] = useState('chat'); // 'chat', 'optimization', 'evaluation'
  const [healthData, setHealthData] = useState(null);
  const [optData, setOptData] = useState(null);
  const [evalData, setEvalData] = useState(null);
  const [loadingChat, setLoadingChat] = useState(false);

  const [messages, setMessages] = useState([
    {
      role: 'bot',
      content:
        'Hi! I am your Affine Offshore Leave Policy Assistant. Ask me any question about the leave policy.',
    },
  ]);

  useEffect(() => {
    fetchHealth();
    fetchOptimization();
    fetchEvaluation();
  }, []);

  const fetchHealth = async () => {
    try {
      const res = await fetch(`${API_BASE}/health`);
      if (res.ok) setHealthData(await res.json());
    } catch (e) {
      console.error(e);
    }
  };

  const fetchOptimization = async () => {
    try {
      const res = await fetch(`${API_BASE}/optimization`);
      if (res.ok) setOptData(await res.json());
    } catch (e) {
      console.error(e);
    }
  };

  const fetchEvaluation = async () => {
    try {
      const res = await fetch(`${API_BASE}/evaluation`);
      if (res.ok) setEvalData(await res.json());
    } catch (e) {
      console.error(e);
    }
  };

  const handleSendMessage = async (questionText) => {
    const userMsg = { role: 'user', content: questionText };
    setMessages((prev) => [...prev, userMsg]);
    setLoadingChat(true);

    try {
      const res = await fetch(`${API_BASE}/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: questionText }),
      });

      if (res.ok) {
        const data = await res.json();
        setMessages((prev) => [
          ...prev,
          {
            role: 'bot',
            content: data.answer,
            contexts: data.contexts,
            latency: data.latency,
          },
        ]);
      } else {
        const errJson = await res.json().catch(() => ({}));
        const errMsg = errJson.detail || 'Server error occurred.';
        setMessages((prev) => [
          ...prev,
          {
            role: 'bot',
            content: `Error from server: ${errMsg}`,
          },
        ]);
      }
    } catch (e) {
      console.error("Chat fetch error:", e);
      setMessages((prev) => [
        ...prev,
        {
          role: 'bot',
          content: 'Unable to reach backend server. Please check that FastAPI server is running on port 8000.',
        },
      ]);
    } finally {
      setLoadingChat(false);
    }
  };

  return (
    <div className="app-frame">
      {activeTab === 'chat' && (
        <>
          <ChatPanel
            messages={messages}
            onSendMessage={handleSendMessage}
            loading={loadingChat}
            activeTab={activeTab}
            setActiveTab={setActiveTab}
          />
          <RightInfoPanel
            healthData={healthData}
            optData={optData}
            evalData={evalData}
            setActiveTab={setActiveTab}
          />
        </>
      )}

      {activeTab !== 'chat' && (
        <div style={{ flex: 1, padding: '1.5rem', overflowY: 'auto', background: '#FAFAFC' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', alignItems: 'center' }}>
            <h2 style={{ fontSize: '1.2rem', color: '#1E293B', fontWeight: 700 }}>
              {activeTab === 'optimization' && 'Retrieval Optimization Benchmark (3x3 Matrix)'}
              {activeTab === 'evaluation' && 'RAG System Metric Evaluation Dashboard'}
            </h2>

            <button
              onClick={() => setActiveTab('chat')}
              style={{
                padding: '0.45rem 1rem',
                borderRadius: '8px',
                border: 'none',
                background: '#3B5998',
                color: '#fff',
                fontWeight: 600,
                cursor: 'pointer',
                fontSize: '0.85rem',
              }}
            >
              Back to Chat
            </button>
          </div>

          {activeTab === 'optimization' && <OptimizationMatrix data={optData} />}
          {activeTab === 'evaluation' && <EvaluationDashboard data={evalData} />}
        </div>
      )}
    </div>
  );
}
