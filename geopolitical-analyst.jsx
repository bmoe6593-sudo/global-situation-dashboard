import React, { useState, useEffect } from 'react';
import { AlertCircle, TrendingUp, Globe, RefreshCw, Calendar, Zap, BookOpen, ChevronRight, Filter, Clock, Eye } from 'lucide-react';

export default function GeopoliticalAnalyst() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedRegion, setSelectedRegion] = useState('all');
  const [analysisData, setAnalysisData] = useState(null);
  const [lastUpdate, setLastUpdate] = useState(new Date());

  // Simulate fetching and analyzing geopolitical data
  const fetchGeopoliticalData = async () => {
    setLoading(true);
    try {
      // Call Claude API to gather and analyze geopolitical intelligence
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          messages: [
            {
              role: 'user',
              content: `Generate a brief geopolitical intelligence briefing (JSON format only, no preamble) with this exact structure:
{
  "flashReports": [
    {"title": "Event Title", "region": "Region", "severity": "high|medium|low", "summary": "Brief summary", "ngoImpact": "How it affects NGOs", "economicIndicators": "Relevant economic data"}
  ],
  "weeklyThemes": ["Theme 1", "Theme 2", "Theme 3"],
  "riskMetrics": {"region": {"stability": 0-100, "ngoRisk": 0-100, "economicVolatility": 0-100}},
  "upcoming": [{"date": "Date", "event": "Event", "regions": ["Region"]}]
}`
            }
          ]
        })
      });

      const data = await response.json();
      const content = data.content[0].text;
      const jsonMatch = content.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]);
        setAnalysisData(parsed);
        // Transform into reports
        const newReports = parsed.flashReports.map((report, idx) => ({
          id: idx,
          type: 'flash',
          ...report
        }));
        setReports(newReports);
        setLastUpdate(new Date());
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchGeopoliticalData();
  }, []);

  // Mock data for initial render
  const mockAnalysis = {
    flashReports: [
      {
        title: "Middle East Escalation: Economic Reverberations",
        region: "Middle East",
        severity: "high",
        summary: "Regional tensions escalate with implications for oil markets and humanitarian access.",
        ngoImpact: "Increased vulnerability in conflict zones; restricted movement for aid operations.",
        economicIndicators: "Oil prices up 3.2%, regional credit spreads widening"
      },
      {
        title: "East African Drought: Agricultural Collapse Risk",
        region: "East Africa",
        severity: "high",
        summary: "Extended drought threatens food security across Ethiopia, Kenya, and Somalia.",
        ngoImpact: "Critical need for emergency food assistance; water scarcity affecting displacement patterns.",
        economicIndicators: "Commodity futures rising; regional GDP growth forecasts revised downward"
      },
      {
        title: "Myanmar Political Crisis: Humanitarian Corridor Closing",
        region: "Southeast Asia",
        severity: "medium",
        summary: "Political instability continues; military operations restrict humanitarian access.",
        ngoImpact: "Reduced access to conflict-affected populations; security risks for field teams.",
        economicIndicators: "Currency depreciation at 8-year low; FDI outflows"
      }
    ],
    weeklyThemes: ["Regional geopolitical tensions", "Climate-driven migration pressures", "Economic sanctions cascades"],
    riskMetrics: {
      "Middle East": { stability: 35, ngoRisk: 78, economicVolatility: 72 },
      "East Africa": { stability: 42, ngoRisk: 85, economicVolatility: 68 },
      "Southeast Asia": { stability: 55, ngoRisk: 65, economicVolatility: 58 }
    },
    upcoming: [
      { date: "May 25, 2026", event: "International humanitarian summit", regions: ["Global"] },
      { date: "May 28, 2026", event: "Regional trade negotiations", regions: ["Middle East", "Central Asia"] }
    ]
  };

  const currentAnalysis = analysisData || mockAnalysis;
  const filteredReports = selectedRegion === 'all' 
    ? (reports.length ? reports : currentAnalysis.flashReports)
    : (reports.length ? reports.filter(r => r.region === selectedRegion) : currentAnalysis.flashReports.filter(r => r.region === selectedRegion));

  const regions = ['all', 'Middle East', 'East Africa', 'Southeast Asia', 'Europe', 'Americas', 'Central Asia'];
  const severityColors = {
    high: '#ef4444',
    medium: '#f59e0b',
    low: '#10b981'
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
      color: '#e2e8f0',
      fontFamily: '"Instrument Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    }}>
      {/* Header */}
      <header style={{
        borderBottom: '1px solid rgba(148, 163, 184, 0.1)',
        padding: '24px 32px',
        background: 'rgba(15, 23, 42, 0.7)',
        backdropFilter: 'blur(10px)',
        position: 'sticky',
        top: 0,
        zIndex: 100
      }}>
        <div style={{ maxWidth: '1600px', margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Globe style={{ width: '28px', height: '28px', color: '#60a5fa' }} />
              <h1 style={{ fontSize: '24px', fontWeight: 700, margin: 0, letterSpacing: '-0.5px' }}>
                GEOPOLITICAL ANALYST
              </h1>
            </div>
            <button
              onClick={fetchGeopoliticalData}
              disabled={loading}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '10px 16px',
                background: loading ? 'rgba(96, 165, 250, 0.2)' : '#3b82f6',
                border: 'none',
                color: '#fff',
                borderRadius: '6px',
                cursor: loading ? 'not-allowed' : 'pointer',
                fontSize: '13px',
                fontWeight: 600,
                transition: 'all 0.2s'
              }}
            >
              <RefreshCw style={{ width: '16px', height: '16px', animation: loading ? 'spin 1s linear infinite' : 'none' }} />
              {loading ? 'Analyzing...' : 'Refresh Intelligence'}
            </button>
          </div>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '12px' }}>
            <div style={{ color: '#94a3b8' }}>
              {lastUpdate.toLocaleDateString()} · {lastUpdate.toLocaleTimeString()}
            </div>
            <div style={{ color: '#10b981', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <div style={{ width: '8px', height: '8px', background: '#10b981', borderRadius: '50%' }}></div>
              Live Intelligence Feed
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div style={{ maxWidth: '1600px', margin: '0 auto', padding: '32px' }}>
        {/* Navigation Tabs */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '32px', borderBottom: '1px solid rgba(148, 163, 184, 0.1)', paddingBottom: '16px' }}>
          {[
            { id: 'dashboard', label: 'Dashboard', icon: Globe },
            { id: 'flash', label: 'Flash Reports', icon: Zap },
            { id: 'briefing', label: 'Weekly Briefing', icon: Calendar },
            { id: 'analysis', label: 'Deep Analysis', icon: BookOpen }
          ].map(tab => {
            const TabIcon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '12px 16px',
                  background: activeTab === tab.id ? 'rgba(59, 130, 246, 0.1)' : 'transparent',
                  border: 'none',
                  color: activeTab === tab.id ? '#60a5fa' : '#94a3b8',
                  borderBottom: activeTab === tab.id ? '2px solid #3b82f6' : '2px solid transparent',
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontWeight: 600,
                  transition: 'all 0.2s'
                }}
              >
                <TabIcon style={{ width: '18px', height: '18px' }} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Region Filter */}
        <div style={{ display: 'flex', gap: '12px', marginBottom: '24px', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#94a3b8', fontSize: '13px' }}>
            <Filter style={{ width: '16px', height: '16px' }} />
            Filter by Region:
          </div>
          {regions.map(region => (
            <button
              key={region}
              onClick={() => setSelectedRegion(region)}
              style={{
                padding: '8px 12px',
                background: selectedRegion === region ? '#3b82f6' : 'rgba(59, 130, 246, 0.1)',
                border: '1px solid ' + (selectedRegion === region ? '#3b82f6' : 'rgba(148, 163, 184, 0.2)'),
                color: selectedRegion === region ? '#fff' : '#cbd5e1',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '13px',
                fontWeight: 500,
                transition: 'all 0.2s'
              }}
            >
              {region.charAt(0).toUpperCase() + region.slice(1)}
            </button>
          ))}
        </div>

        {/* Content Sections */}
        {(activeTab === 'dashboard' || activeTab === 'flash') && (
          <div>
            <h2 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Zap style={{ width: '20px', height: '20px', color: '#ef4444' }} />
              Flash Reports
            </h2>
            <div style={{ display: 'grid', gap: '16px' }}>
              {filteredReports.map((report, idx) => (
                <div
                  key={idx}
                  style={{
                    background: 'rgba(30, 41, 59, 0.8)',
                    border: '1px solid rgba(148, 163, 184, 0.1)',
                    borderLeft: `4px solid ${severityColors[report.severity]}`,
                    borderRadius: '8px',
                    padding: '20px',
                    transition: 'all 0.3s',
                    cursor: 'pointer',
                    backdropFilter: 'blur(10px)'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'rgba(30, 41, 59, 1)';
                    e.currentTarget.style.borderColor = 'rgba(148, 163, 184, 0.2)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(30, 41, 59, 0.8)';
                    e.currentTarget.style.borderColor = 'rgba(148, 163, 184, 0.1)';
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '12px' }}>
                    <div>
                      <h3 style={{ fontSize: '16px', fontWeight: 700, margin: '0 0 6px 0', color: '#f1f5f9' }}>
                        {report.title}
                      </h3>
                      <div style={{ display: 'flex', gap: '12px', alignItems: 'center', fontSize: '12px' }}>
                        <span style={{ color: '#94a3b8' }}>{report.region}</span>
                        <span style={{
                          padding: '4px 8px',
                          background: severityColors[report.severity],
                          color: '#fff',
                          borderRadius: '3px',
                          fontWeight: 600,
                          fontSize: '11px',
                          textTransform: 'uppercase'
                        }}>
                          {report.severity} severity
                        </span>
                      </div>
                    </div>
                    <AlertCircle style={{ width: '20px', height: '20px', color: severityColors[report.severity] }} />
                  </div>
                  
                  <p style={{ margin: '12px 0', color: '#cbd5e1', fontSize: '14px', lineHeight: 1.5 }}>
                    {report.summary}
                  </p>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '12px', marginTop: '16px' }}>
                    <div style={{ background: 'rgba(59, 130, 246, 0.1)', padding: '12px', borderRadius: '6px', borderLeft: '3px solid #3b82f6' }}>
                      <div style={{ fontSize: '11px', color: '#94a3b8', fontWeight: 600, marginBottom: '4px', textTransform: 'uppercase' }}>
                        NGO Impact
                      </div>
                      <div style={{ fontSize: '13px', color: '#cbd5e1' }}>{report.ngoImpact}</div>
                    </div>
                    <div style={{ background: 'rgba(34, 197, 94, 0.1)', padding: '12px', borderRadius: '6px', borderLeft: '3px solid #22c55e' }}>
                      <div style={{ fontSize: '11px', color: '#94a3b8', fontWeight: 600, marginBottom: '4px', textTransform: 'uppercase' }}>
                        Economic Indicators
                      </div>
                      <div style={{ fontSize: '13px', color: '#cbd5e1' }}>{report.economicIndicators}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {(activeTab === 'dashboard' || activeTab === 'briefing') && (
          <div style={{ marginTop: activeTab === 'dashboard' ? '40px' : 0 }}>
            <h2 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Calendar style={{ width: '20px', height: '20px', color: '#f59e0b' }} />
              Weekly Intelligence Themes
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
              {currentAnalysis.weeklyThemes.map((theme, idx) => (
                <div
                  key={idx}
                  style={{
                    background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.1) 0%, rgba(59, 130, 246, 0.1) 100%)',
                    border: '1px solid rgba(148, 163, 184, 0.1)',
                    borderRadius: '8px',
                    padding: '20px',
                    cursor: 'pointer',
                    transition: 'all 0.3s',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(148, 163, 184, 0.3)';
                    e.currentTarget.style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(148, 163, 184, 0.1)';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  <span style={{ fontSize: '15px', fontWeight: 600, color: '#f1f5f9' }}>{theme}</span>
                  <ChevronRight style={{ width: '18px', height: '18px', color: '#94a3b8' }} />
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'analysis' && (
          <div>
            <h2 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <TrendingUp style={{ width: '20px', height: '20px', color: '#10b981' }} />
              Risk Assessment Matrix
            </h2>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '2px solid rgba(148, 163, 184, 0.2)' }}>
                    <th style={{ textAlign: 'left', padding: '12px', color: '#94a3b8', fontWeight: 600, fontSize: '12px' }}>Region</th>
                    <th style={{ textAlign: 'center', padding: '12px', color: '#94a3b8', fontWeight: 600, fontSize: '12px' }}>Political Stability</th>
                    <th style={{ textAlign: 'center', padding: '12px', color: '#94a3b8', fontWeight: 600, fontSize: '12px' }}>NGO Risk</th>
                    <th style={{ textAlign: 'center', padding: '12px', color: '#94a3b8', fontWeight: 600, fontSize: '12px' }}>Economic Volatility</th>
                  </tr>
                </thead>
                <tbody>
                  {Object.entries(currentAnalysis.riskMetrics).map(([region, metrics]) => (
                    <tr key={region} style={{ borderBottom: '1px solid rgba(148, 163, 184, 0.1)' }}>
                      <td style={{ padding: '16px 12px', color: '#cbd5e1', fontWeight: 500 }}>{region}</td>
                      {Object.entries(metrics).map(([key, value]) => (
                        <td key={key} style={{ textAlign: 'center', padding: '16px 12px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                            <div style={{
                              width: '120px',
                              height: '8px',
                              background: 'rgba(148, 163, 184, 0.1)',
                              borderRadius: '4px',
                              overflow: 'hidden'
                            }}>
                              <div style={{
                                width: `${value}%`,
                                height: '100%',
                                background: value > 70 ? '#ef4444' : value > 40 ? '#f59e0b' : '#10b981',
                                borderRadius: '4px'
                              }}></div>
                            </div>
                            <span style={{ color: '#94a3b8', fontSize: '12px', fontWeight: 600, minWidth: '32px' }}>{value}</span>
                          </div>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h2 style={{ fontSize: '18px', fontWeight: 700, marginTop: '40px', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Clock style={{ width: '20px', height: '20px', color: '#8b5cf6' }} />
              Upcoming Events to Monitor
            </h2>
            <div style={{ display: 'grid', gap: '12px' }}>
              {currentAnalysis.upcoming.map((item, idx) => (
                <div key={idx} style={{
                  background: 'rgba(139, 92, 246, 0.1)',
                  border: '1px solid rgba(139, 92, 246, 0.2)',
                  borderRadius: '6px',
                  padding: '12px 16px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}>
                  <div>
                    <div style={{ color: '#cbd5e1', fontWeight: 600, marginBottom: '4px' }}>{item.event}</div>
                    <div style={{ color: '#94a3b8', fontSize: '13px' }}>{item.date}</div>
                  </div>
                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', justifyContent: 'flex-end' }}>
                    {item.regions.map(r => (
                      <span key={r} style={{
                        background: 'rgba(148, 163, 184, 0.1)',
                        padding: '4px 8px',
                        borderRadius: '3px',
                        fontSize: '12px',
                        color: '#cbd5e1'
                      }}>{r}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&display=swap');
        
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        * {
          box-sizing: border-box;
        }

        button:hover {
          transform: translateY(-1px);
        }

        button:active {
          transform: translateY(0);
        }
      `}</style>
    </div>
  );
}
