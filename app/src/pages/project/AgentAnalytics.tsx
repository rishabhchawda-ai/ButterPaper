import { css, Global } from "@emotion/react";
import React, { useMemo, useState } from "react";
import { graphql, useLazyLoadQuery } from "react-relay";
import { useParams } from "react-router";

import type { AgentAnalyticsQuery } from "./__generated__/AgentAnalyticsQuery.graphql";

const AGENT_ANALYTICS_QUERY = graphql`
  query AgentAnalyticsQuery($projectId: ID!) {
    project: node(id: $projectId) {
      __typename
      ... on Project {
        spans(first: 1000) {
          edges {
            node {
              id
              name
              startTime
              endTime
              attributes
              statusCode
            }
          }
        }
      }
    }
  }
`;

/**
 * Native ButterPaper Dark Theme Styling & Components
 */
const TW_SHIM = css`
  .overflow-hidden { overflow: hidden !important; }
  .truncate { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .scrollbar-hide::-webkit-scrollbar { display: none; }
`;

const safeParseAttributes = (attributes: any): any => {
  if (typeof attributes === "object" && attributes !== null) return attributes;
  if (typeof attributes !== "string") return {};
  try {
    return JSON.parse(attributes);
  } catch (e) {
    return {};
  }
};

const safeFormatDate = (dateStr: string | undefined | null): string => {
  if (!dateStr) return "N/A";
  try {
    const date = new Date(dateStr);
    if (isNaN(date.getTime())) return "Invalid Date";
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  } catch (e) {
    return "Date Error";
  }
};

const darkStyles = {
  container: {
    height: '100%',
    width: '100%',
    overflowY: 'auto' as const,
    paddingRight: '1rem',
    paddingBottom: '3rem',
    color: '#e0e0e0',
    backgroundColor: '#000000',
  },
  card: {
    backgroundColor: '#121212',
    border: '1px solid #2d2d2d',
    borderRadius: '12px',
    padding: '1.5rem',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    display: 'flex',
    flexDirection: 'column' as const,
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse' as const,
    backgroundColor: '#121212',
    border: '1px solid #2d2d2d',
    borderRadius: '8px',
    overflow: 'hidden',
  },
  th: {
    backgroundColor: '#1a1a1a',
    padding: '0.75rem',
    fontSize: '0.75rem',
    color: '#888',
    textAlign: 'left' as const,
    borderBottom: '1px solid #2d2d2d',
    textTransform: 'uppercase' as const,
    letterSpacing: '0.05em',
  },
  td: {
    padding: '0.75rem',
    fontSize: '0.875rem',
    color: '#e0e0e0',
    borderBottom: '1px solid #232323',
  },
  input: {
    backgroundColor: '#121212',
    border: '1px solid #2d2d2d',
    color: 'white',
    padding: '0.6rem 1rem',
    borderRadius: '8px',
    fontSize: '0.875rem',
    width: '100%',
    outline: 'none',
  }
};

export const AgentAnalytics: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();
  
  // -- Global State --
  const [activeView, setActiveView] = useState<'agent' | 'user'>('agent');
  const [selectedAgent, setSelectedAgent] = useState<string | null>(null);
  const [selectedUser, setSelectedUser] = useState<string | null>(null);
  const [filteredUserId, setFilteredUserId] = useState<string | null>(null);
  const [userSearchQuery, setUserSearchQuery] = useState("");
  const [isAgentHistoryOpen, setIsAgentHistoryOpen] = useState(false);
  const [isUserHistoryOpen, setIsUserHistoryOpen] = useState(false);

  const data = useLazyLoadQuery<AgentAnalyticsQuery>(AGENT_ANALYTICS_QUERY, {
    projectId: projectId || "",
  });

  const switchView = (view: 'agent' | 'user') => {
    setActiveView(view);
    setSelectedAgent(null);
    setSelectedUser(null);
    setFilteredUserId(null);
    setUserSearchQuery("");
  };

  // -- Data Processing --
  const allSpans = useMemo(() => {
    try {
      const edges = data?.project?.__typename === "Project" ? data.project.spans?.edges : [];
      return (edges || [])
        .filter(edge => !!edge?.node)
        .map((edge) => {
          const node = edge!.node;
          const attributes = safeParseAttributes(node.attributes);
          const agentName = attributes?.["agent.name"] || attributes?.agent?.name;
          const userId = attributes?.["user.id"] || attributes?.user?.id;
          const cost = attributes?.["custom.cost_usd"] || attributes?.custom?.cost_usd;
          const tokensAlternative = attributes?.["openinference.span.llm.token_count.total"];
          const tokens = attributes?.["llm.token_count.total"] || attributes?.llm?.token_count?.total || tokensAlternative;

          const start = new Date(node.startTime).getTime();
          const end = node.endTime ? new Date(node.endTime).getTime() : start;
          const durationSec = isNaN(start) || isNaN(end) ? 0 : Math.max(0, (end - start) / 1000);
          const isSuccess = node.statusCode !== "STATUS_CODE_ERROR";

          return {
            id: node.id,
            name: node.name,
            startTime: node.startTime,
            endTime: node.endTime,
            agentName: typeof agentName === "string" ? agentName : undefined,
            userId: typeof userId === "string" ? userId : "N/A",
            cost: Number(cost) || 0,
            tokens: Number(tokens) || 0,
            latency: durationSec,
            isSuccess,
          };
        })
        .filter((s): s is any => !!s.agentName);
    } catch (e) {
      return [];
    }
  }, [data]);

  // Agent-Perspective Aggregation
  const agentAgg = useMemo(() => {
    const map: Record<string, any> = {};
    allSpans.forEach((s) => {
      const name = s.agentName;
      if (!map[name]) map[name] = { agentName: name, runCount: 0, users: new Set<string>(), totalCost: 0 };
      map[name].runCount += 1;
      map[name].users.add(s.userId);
      map[name].totalCost += s.cost;
    });
    return Object.values(map)
      .map(v => ({ ...v, uniqueUsers: v.users.size }))
      .sort((a, b) => b.runCount - a.runCount);
  }, [allSpans]);

  // User-Perspective Aggregation
  const userAgg = useMemo(() => {
    const map: Record<string, any> = {};
    allSpans.forEach((s) => {
      const uid = s.userId;
      if (!map[uid]) map[uid] = { 
        userId: uid, 
        totalRuns: 0, 
        totalCost: 0, 
        lastActive: s.startTime,
        agents: {} as Record<string, { runs: number, cost: number, tokens: number, latencies: number[], successes: number }>
      };
      const user = map[uid];
      user.totalRuns += 1;
      user.totalCost += s.cost;
      if (new Date(s.startTime) > new Date(user.lastActive)) user.lastActive = s.startTime;
      
      if (!user.agents[s.agentName]) user.agents[s.agentName] = { runs: 0, cost: 0, tokens: 0, latencies: [], successes: 0 };
      user.agents[s.agentName].runs += 1;
      user.agents[s.agentName].cost += s.cost;
      user.agents[s.agentName].tokens += s.tokens;
      user.agents[s.agentName].latencies.push(s.latency);
      if (s.isSuccess) user.agents[s.agentName].successes += 1;
    });

    return Object.values(map).map(u => {
      const agentEntries = Object.entries(u.agents).map(([name, stats]: any) => {
        const avgLat = stats.latencies.length > 0 ? stats.latencies.reduce((a: number, b: number) => a + b, 0) / stats.latencies.length : 0;
        const successRate = stats.runs > 0 ? (stats.successes / stats.runs) * 100 : 100;
        return [name, { ...stats, avgLatency: avgLat, successRate }];
      });
      const favorite = agentEntries.sort((a: any, b: any) => b[1].runs - a[1].runs)[0];
      const expensive = agentEntries.sort((a: any, b: any) => b[1].cost - a[1].cost)[0];
      return {
        ...u,
        agents: Object.fromEntries(agentEntries),
        avgCost: u.totalRuns > 0 ? u.totalCost / u.totalRuns : 0,
        favoriteAgent: favorite ? { name: favorite[0], ...favorite[1] } : null,
        mostExpensiveAgent: expensive ? { name: expensive[0], ...expensive[1] } : null
      };
    }).sort((a, b) => b.totalRuns - a.totalRuns);
  }, [allSpans]);

  const filteredUsers = useMemo(() => {
    return userAgg.filter(u => u.userId.toLowerCase().includes(userSearchQuery.toLowerCase()));
  }, [userAgg, userSearchQuery]);

  // -- Event Handlers --
  const handleAgentClick = (name: string | null) => {
    setSelectedAgent(name);
    setFilteredUserId(null);
  };

  // -- Render Helpers --
  const renderNav = () => (
    <div style={{ display: 'flex', gap: '1px', backgroundColor: '#2d2d2d', padding: '2px', borderRadius: '8px', width: 'fit-content', marginBottom: '2rem' }}>
      <button 
        onClick={() => switchView('agent')}
        style={{
          padding: '0.5rem 1.25rem', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '0.875rem', fontWeight: 500,
          backgroundColor: activeView === 'agent' ? '#121212' : 'transparent',
          color: activeView === 'agent' ? 'white' : '#888',
        }}
      >Agent Analytics</button>
      <button 
        onClick={() => switchView('user')}
        style={{
          padding: '0.5rem 1.25rem', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '0.875rem', fontWeight: 500,
          backgroundColor: activeView === 'user' ? '#121212' : 'transparent',
          color: activeView === 'user' ? 'white' : '#888',
        }}
      >User Analytics</button>
    </div>
  );

  const renderAgentView = () => {
    if (selectedAgent) {
      const filtered = allSpans.filter(s => s.agentName === selectedAgent);
      const userMap: Record<string, number> = {};
      filtered.forEach(s => userMap[s.userId] = (userMap[s.userId] || 0) + 1);
      const topUsers = Object.entries(userMap).sort((a, b) => b[1] - a[1]).slice(0, 10);

      return (
        <div style={{ padding: '0 1rem' }}>
          <button onClick={() => setSelectedAgent(null)} style={{ marginBottom: '1.5rem', background: 'none', border: 'none', color: '#888', cursor: 'pointer', fontSize: '0.875rem' }}>⬅ Back to Agents</button>
          <h1 style={{ fontSize: '1.75rem', color: 'white', marginBottom: '1.5rem' }}>Agent Detail: <span style={{ color: '#0070f3' }}>{selectedAgent}</span></h1>
          <div style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: '2rem' }}>
             <div style={{ ...darkStyles.card, cursor: 'default' }}>
                <h3 style={{ fontSize: '1rem', marginBottom: '1rem' }}>Top Users</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                   {topUsers.map(([uid, runs]) => (
                     <div key={uid} onClick={() => setFilteredUserId(uid === filteredUserId ? null : uid)} style={{ padding: '0.6rem', border: `1px solid ${filteredUserId === uid ? '#0070f3' : '#232323'}`, borderRadius: '6px', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', backgroundColor: filteredUserId === uid ? '#1a1a1a' : 'transparent' }}>
                        <span style={{ fontSize: '0.875rem', color: filteredUserId === uid ? '#0070f3' : '#e0e0e0' }}>{uid}</span>
                        <span style={{ fontSize: '0.75rem', color: '#888' }}>{runs} runs</span>
                     </div>
                   ))}
                </div>
             </div>
             <div style={{ flex: 1 }}>
                <div 
                  onClick={() => setIsAgentHistoryOpen(!isAgentHistoryOpen)}
                  style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', alignItems: 'center', cursor: 'pointer', backgroundColor: '#161616', padding: '0.75rem 1rem', borderRadius: '8px', border: '1px solid #2d2d2d' }}
                >
                   <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 500 }}>{isAgentHistoryOpen ? '▼' : '▶'} View Raw Trace History</h3>
                   {filteredUserId && <span style={{ fontSize: '0.75rem', color: '#0070f3', backgroundColor: 'rgba(0,112,243,0.1)', padding: '2px 8px', borderRadius: '12px' }}>Filtered by {filteredUserId}</span>}
                </div>
                {isAgentHistoryOpen && (
                  <div style={darkStyles.table}>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                      <thead><tr><th style={darkStyles.th}>Date</th><th style={darkStyles.th}>User</th><th style={darkStyles.th}>Cost</th><th style={darkStyles.th}>Status</th></tr></thead>
                      <tbody>
                        {filtered
                          .filter(s => !filteredUserId || s.userId === filteredUserId)
                          .sort((a, b) => new Date(b.startTime).getTime() - new Date(a.startTime).getTime())
                          .slice(0, 100).map((s, i) => (
                          <tr key={i}>
                            <td style={darkStyles.td}>{safeFormatDate(s.startTime)}</td>
                            <td style={{ ...darkStyles.td, color: s.userId === filteredUserId ? '#0070f3' : '#e0e0e0' }}>{s.userId}</td>
                            <td style={darkStyles.td}>${s.cost.toFixed(4)}</td>
                            <td style={{ ...darkStyles.td, color: s.isSuccess ? '#4caf50' : '#f44336' }}>{s.isSuccess ? 'OK' : 'Error'}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
             </div>
          </div>
        </div>
      );
    }
    return (
      <div style={{ padding: '0 1rem' }}>
        <h1 style={{ fontSize: '1.75rem', color: 'white', marginBottom: '2rem' }}>Agent Performance</h1>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
          {agentAgg.map(a => (
            <div key={a.agentName} onClick={() => handleAgentClick(a.agentName)} style={darkStyles.card} onMouseEnter={e => { e.currentTarget.style.borderColor = '#0070f3'; e.currentTarget.style.backgroundColor = '#161616'; }} onMouseLeave={e => { e.currentTarget.style.borderColor = '#2d2d2d'; e.currentTarget.style.backgroundColor = '#121212'; }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}><h3 style={{ margin: 0, fontWeight: 500 }}>{a.agentName}</h3><span style={{ color: '#0070f3', fontSize: '0.75rem' }}>View &rarr;</span></div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.5rem' }}>
                <div><div style={{ fontSize: '0.65rem', color: '#888', textTransform: 'uppercase' }}>Runs</div><div style={{ fontWeight: 600 }}>{a.runCount}</div></div>
                <div><div style={{ fontSize: '0.65rem', color: '#888', textTransform: 'uppercase' }}>Users</div><div style={{ fontWeight: 600 }}>{a.uniqueUsers}</div></div>
                <div><div style={{ fontSize: '0.65rem', color: '#888', textTransform: 'uppercase' }}>Cost</div><div style={{ fontWeight: 600 }}>${a.totalCost.toFixed(4)}</div></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderUserView = () => {
    if (selectedUser) {
      const user = userAgg.find(u => u.userId === selectedUser);
      if (!user) return null;
      const history = allSpans.filter(s => s.userId === selectedUser);
      return (
        <div style={{ padding: '0 1rem' }}>
          <button onClick={() => setSelectedUser(null)} style={{ marginBottom: '1.5rem', background: 'none', border: 'none', color: '#888', cursor: 'pointer', fontSize: '0.875rem' }}>⬅ Back to Users</button>
          <h1 style={{ fontSize: '1.75rem', color: 'white', marginBottom: '1.5rem' }}>User Insights: <span style={{ color: '#0070f3' }}>{selectedUser}</span></h1>
          
          <h3 style={{ marginBottom: '1.25rem', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            Agent Performance Breakdown
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
            {Object.entries(user.agents).map(([name, stats]: any) => {
              const costPercent = user.totalCost > 0 ? (stats.cost / user.totalCost) * 100 : 0;
              return (
                <div key={name} style={{ ...darkStyles.card, cursor: 'default', position: 'relative', paddingBottom: '2.5rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                    <div style={{ fontWeight: 600, color: '#0070f3', fontSize: '1.1rem' }}>{name}</div>
                    <div style={{ fontSize: '0.75rem', color: stats.successRate < 100 ? '#f44336' : '#4caf50', fontWeight: 600, backgroundColor: stats.successRate < 100 ? 'rgba(244,67,54,0.1)' : 'rgba(76,175,80,0.1)', padding: '2px 8px', borderRadius: '4px' }}>
                      {stats.successRate.toFixed(0)}% Success
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', rowGap: '1rem', columnGap: '1.5rem', marginBottom: '1rem' }}>
                    <div>
                      <div style={{ fontSize: '0.65rem', color: '#888', textTransform: 'uppercase', marginBottom: '0.25rem' }}>Runs / Cost</div>
                      <div style={{ fontSize: '0.9rem' }}>{stats.runs} / <span style={{ color: '#aaa' }}>${stats.cost.toFixed(4)}</span></div>
                    </div>
                    <div>
                      <div style={{ fontSize: '0.65rem', color: '#888', textTransform: 'uppercase', marginBottom: '0.25rem' }}>Tokens</div>
                      <div style={{ fontSize: '0.9rem' }}>{stats.tokens.toLocaleString()}</div>
                    </div>
                    <div>
                      <div style={{ fontSize: '0.65rem', color: '#888', textTransform: 'uppercase', marginBottom: '0.25rem' }}>Avg Latency</div>
                      <div style={{ fontSize: '0.9rem' }}>{stats.avgLatency.toFixed(1)}s</div>
                    </div>
                  </div>

                  {/* Cost Proportion Bar */}
                  <div style={{ position: 'absolute', bottom: '1.25rem', left: '1.5rem', right: '1.5rem' }}>
                     <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem', fontSize: '0.65rem', color: '#888' }}>
                       <span>Cost Share</span>
                       <span>{costPercent.toFixed(1)}%</span>
                     </div>
                     <div style={{ width: '100%', backgroundColor: '#2d2d2d', height: '6px', borderRadius: '10px', overflow: 'hidden' }}>
                       <div style={{ backgroundColor: '#0070f3', height: '100%', width: `${costPercent}%`, transition: 'width 0.5s ease' }}></div>
                     </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div 
            onClick={() => setIsUserHistoryOpen(!isUserHistoryOpen)}
            style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', alignItems: 'center', cursor: 'pointer', backgroundColor: '#161616', padding: '0.75rem 1rem', borderRadius: '8px', border: '1px solid #2d2d2d' }}
          >
             <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 500 }}>{isUserHistoryOpen ? '▼' : '▶'} View User Trace History</h3>
          </div>
          
          {isUserHistoryOpen && (
            <div style={darkStyles.table}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead><tr><th style={darkStyles.th}>Date</th><th style={darkStyles.th}>Agent</th><th style={darkStyles.th}>Cost</th><th style={darkStyles.th}>Latency</th></tr></thead>
                <tbody>
                  {history
                    .sort((a, b) => new Date(b.startTime).getTime() - new Date(a.startTime).getTime())
                    .slice(0, 100).map((s, i) => (
                    <tr key={i}>
                      <td style={darkStyles.td}>{safeFormatDate(s.startTime)}</td>
                      <td style={darkStyles.td}>{s.agentName}</td>
                      <td style={darkStyles.td}>${s.cost.toFixed(4)}</td>
                      <td style={darkStyles.td}>{s.latency.toFixed(1)}s</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      );
    }
    return (
      <div style={{ padding: '0 1rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '1.75rem', color: 'white', margin: 0 }}>User Analytics</h1>
          <div style={{ width: '300px' }}>
            <input 
              type="text" 
              placeholder="Search User ID..." 
              value={userSearchQuery} 
              onChange={e => setUserSearchQuery(e.target.value)}
              style={darkStyles.input}
            />
          </div>
        </div>
        <div style={darkStyles.table}>
           <table style={{ width: '100%', borderCollapse: 'collapse' }}>
             <thead>
               <tr>
                 <th style={darkStyles.th}>User ID</th>
                 <th style={darkStyles.th}>Total Runs</th>
                 <th style={darkStyles.th}>Total Cost</th>
                 <th style={darkStyles.th}>Avg Cost/Run</th>
                 <th style={darkStyles.th}>Last Active</th>
               </tr>
             </thead>
             <tbody>
               {filteredUsers.map(u => (
                 <tr 
                   key={u.userId} 
                   onClick={() => setSelectedUser(u.userId)}
                   style={{ cursor: 'pointer', borderBottom: '1px solid #232323' }}
                   className="hover-row"
                   onMouseEnter={e => e.currentTarget.style.backgroundColor = '#1a1a1a'}
                   onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}
                 >
                   <td style={{ ...darkStyles.td, color: '#0070f3', fontWeight: 500 }}>{u.userId}</td>
                   <td style={darkStyles.td}>{u.totalRuns}</td>
                   <td style={darkStyles.td}>${u.totalCost.toFixed(4)}</td>
                   <td style={darkStyles.td}>${u.avgCost.toFixed(4)}</td>
                   <td style={darkStyles.td}>{safeFormatDate(u.lastActive)}</td>
                 </tr>
               ))}
               {filteredUsers.length === 0 && (
                 <tr><td colSpan={5} style={{ ...darkStyles.td, textAlign: 'center', padding: '4rem', color: '#888' }}>No users found matching '{userSearchQuery}'.</td></tr>
               )}
             </tbody>
           </table>
        </div>
      </div>
    );
  };

  return (
    <div style={darkStyles.container}>
      <Global styles={TW_SHIM} />
      <div style={{ padding: '1.5rem 1rem 0 1rem' }}>
        {renderNav()}
      </div>
      {activeView === 'agent' ? renderAgentView() : renderUserView()}
    </div>
  );
};

export default AgentAnalytics;
