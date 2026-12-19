import React from 'react';

export default function OptimizationMatrix({ data }) {
  if (!data || !data.matrix) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center', color: '#94A3B8' }}>
        Loading retrieval benchmark dataset...
      </div>
    );
  }

  const matrix = data.matrix;
  const best = matrix.reduce((max, item) => (item.composite_score > max.composite_score ? item : max), matrix[0]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', background: '#FFFFFF', padding: '1.5rem', borderRadius: '16px', border: '1px solid #E2E8F0' }}>
      <div className="metrics-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
        <div style={{ background: '#F8FAFC', padding: '1.25rem', borderRadius: '12px', border: '1px solid #E2E8F0' }}>
          <div style={{ fontSize: '0.78rem', color: '#64748B', fontWeight: 600 }}>Optimal Chunk Size</div>
          <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#3B82F6', marginTop: '0.2rem' }}>{best.chunk_size} tokens</div>
        </div>

        <div style={{ background: '#F8FAFC', padding: '1.25rem', borderRadius: '12px', border: '1px solid #E2E8F0' }}>
          <div style={{ fontSize: '0.78rem', color: '#64748B', fontWeight: 600 }}>Optimal Overlap</div>
          <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#10B981', marginTop: '0.2rem' }}>{best.chunk_overlap} tokens</div>
        </div>

        <div style={{ background: '#F8FAFC', padding: '1.25rem', borderRadius: '12px', border: '1px solid #E2E8F0' }}>
          <div style={{ fontSize: '0.78rem', color: '#64748B', fontWeight: 600 }}>Context Relevance</div>
          <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#06B6D4', marginTop: '0.2rem' }}>{(best.context_relevance * 100).toFixed(1)}%</div>
        </div>

        <div style={{ background: '#F8FAFC', padding: '1.25rem', borderRadius: '12px', border: '1px solid #E2E8F0' }}>
          <div style={{ fontSize: '0.78rem', color: '#64748B', fontWeight: 600 }}>Retrieval Quality</div>
          <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#F59E0B', marginTop: '0.2rem' }}>{(best.retrieval_quality * 100).toFixed(1)}%</div>
        </div>
      </div>

      <div style={{ background: '#FFFFFF', padding: '1.25rem', borderRadius: '12px', border: '1px solid #E2E8F0' }}>
        <h3 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '1rem', color: '#1E293B' }}>
          3×3 Retrieval Parameter Optimization Matrix
        </h3>

        <div style={{ overflowX: 'auto' }}>
          <table className="custom-table" style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: '#F8FAFC', borderBottom: '2px solid #E2E8F0' }}>
                <th style={{ padding: '0.75rem', textAlign: 'left', fontSize: '0.8rem', color: '#475569' }}>Chunk Size</th>
                <th style={{ padding: '0.75rem', textAlign: 'left', fontSize: '0.8rem', color: '#475569' }}>Chunk Overlap</th>
                <th style={{ padding: '0.75rem', textAlign: 'left', fontSize: '0.8rem', color: '#475569' }}>Response Accuracy</th>
                <th style={{ padding: '0.75rem', textAlign: 'left', fontSize: '0.8rem', color: '#475569' }}>Context Relevance</th>
                <th style={{ padding: '0.75rem', textAlign: 'left', fontSize: '0.8rem', color: '#475569' }}>Retrieval Quality</th>
                <th style={{ padding: '0.75rem', textAlign: 'left', fontSize: '0.8rem', color: '#475569' }}>Avg Latency (s)</th>
                <th style={{ padding: '0.75rem', textAlign: 'left', fontSize: '0.8rem', color: '#475569' }}>Composite Score</th>
                <th style={{ padding: '0.75rem', textAlign: 'left', fontSize: '0.8rem', color: '#475569' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {matrix.map((row, idx) => {
                const isOptimal = row.chunk_size === best.chunk_size && row.chunk_overlap === best.chunk_overlap;
                return (
                  <tr key={idx} style={{ borderBottom: '1px solid #E2E8F0', background: isOptimal ? '#EFF6FF' : '#FFFFFF' }}>
                    <td style={{ padding: '0.75rem', fontWeight: 700, color: '#1E293B', fontSize: '0.82rem' }}>{row.chunk_size}</td>
                    <td style={{ padding: '0.75rem', color: '#64748B', fontSize: '0.82rem' }}>{row.chunk_overlap}</td>
                    <td style={{ padding: '0.75rem', color: '#334155', fontSize: '0.82rem' }}>{(row.response_accuracy * 100).toFixed(1)}%</td>
                    <td style={{ padding: '0.75rem', color: '#334155', fontSize: '0.82rem' }}>{(row.context_relevance * 100).toFixed(1)}%</td>
                    <td style={{ padding: '0.75rem', color: '#334155', fontSize: '0.82rem' }}>{(row.retrieval_quality * 100).toFixed(1)}%</td>
                    <td style={{ padding: '0.75rem', color: '#D97706', fontSize: '0.82rem', fontWeight: 600 }}>{row.avg_latency_sec}s</td>
                    <td style={{ padding: '0.75rem', fontWeight: 800, color: '#2563EB', fontSize: '0.85rem' }}>{row.composite_score}</td>
                    <td style={{ padding: '0.75rem' }}>
                      {isOptimal ? (
                        <span style={{ background: '#DCFCE7', color: '#15803D', padding: '0.2rem 0.5rem', borderRadius: '12px', fontSize: '0.72rem', fontWeight: 700 }}>🏆 OPTIMAL</span>
                      ) : (
                        <span style={{ color: '#94A3B8', fontSize: '0.75rem' }}>Evaluated</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
