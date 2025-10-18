import React from 'react';
import { Users, TrendingUp, DollarSign, Heart, ArrowUp, ArrowDown } from 'lucide-react';
import { LineChart, Line, ResponsiveContainer, BarChart, Bar } from 'recharts';
import './KPISection.css';

const KPISection = () => {
  // Mock data for charts
  const conversionData = [
    { day: 1, rate: 22 },
    { day: 2, rate: 25 },
    { day: 3, rate: 23 },
    { day: 4, rate: 28 },
    { day: 5, rate: 24 },
    { day: 6, rate: 26 },
    { day: 7, rate: 25 }
  ];

  const revenueData = [
    { week: 1, revenue: 15000 },
    { week: 2, revenue: 18000 },
    { week: 3, revenue: 22000 },
    { week: 4, revenue: 25000 }
  ];

  const kpiCards = [
    {
      title: 'Total Active Users',
      value: '12,847',
      breakdown: [
        { label: 'Customers', count: '8,234' },
        { label: 'Practitioners', count: '3,891' },
        { label: 'Wellness Centers', count: '722' }
      ],
      trend: { direction: 'up', percentage: '12.5', period: 'vs. last month' },
      icon: Users,
      color: 'blue'
    },
    {
      title: 'Booking Conversion Rate',
      value: '24.5%',
      chart: conversionData,
      trend: { direction: 'up', percentage: '2.3', period: 'from last period' },
      icon: TrendingUp,
      color: 'green'
    },
    {
      title: 'Total Platform Revenue',
      value: '£124,567',
      period: 'This Month',
      chart: revenueData,
      trend: { direction: 'up', percentage: '18.2', period: 'vs. last month' },
      icon: DollarSign,
      color: 'purple'
    },
    {
      title: 'User Satisfaction (NPS)',
      value: '72',
      category: 'Excellent',
      gauge: 72,
      trend: { direction: 'up', percentage: '5.1', period: 'vs. last quarter' },
      icon: Heart,
      color: 'orange'
    }
  ];

  return (
    <div className="kpi-section">
      <div className="kpi-grid">
        {kpiCards.map((card, index) => (
          <div key={index} className={`kpi-card ${card.color}`}>
            <div className="kpi-header">
              <div className="kpi-icon">
                <card.icon size={24} />
              </div>
              <h3 className="kpi-title">{card.title}</h3>
            </div>

            <div className="kpi-content">
              <div className="kpi-value">{card.value}</div>
              
              {card.period && (
                <div className="kpi-period">{card.period}</div>
              )}

              {card.breakdown && (
                <div className="kpi-breakdown">
                  {card.breakdown.map((item, idx) => (
                    <div key={idx} className="breakdown-item">
                      <span className="breakdown-label">{item.label}</span>
                      <span className="breakdown-count">{item.count}</span>
                    </div>
                  ))}
                </div>
              )}

              {card.category && (
                <div className="kpi-category">{card.category}</div>
              )}

              {card.gauge && (
                <div className="kpi-gauge">
                  <div className="gauge-container">
                    <div 
                      className="gauge-fill" 
                      style={{ width: `${card.gauge}%` }}
                    ></div>
                  </div>
                  <div className="gauge-labels">
                    <span>0</span>
                    <span>50</span>
                    <span>100</span>
                  </div>
                </div>
              )}

              {card.chart && (
                <div className="kpi-chart">
                  <ResponsiveContainer width="100%" height={60}>
                    {card.title.includes('Conversion') ? (
                      <LineChart data={card.chart}>
                        <Line 
                          type="monotone" 
                          dataKey="rate" 
                          stroke="#16a34a" 
                          strokeWidth={2}
                          dot={false}
                        />
                      </LineChart>
                    ) : (
                      <BarChart data={card.chart}>
                        <Bar dataKey="revenue" fill="#8b5cf6" />
                      </BarChart>
                    )}
                  </ResponsiveContainer>
                </div>
              )}

              <div className="kpi-trend">
                <div className={`trend-indicator ${card.trend.direction}`}>
                  {card.trend.direction === 'up' ? (
                    <ArrowUp size={16} />
                  ) : (
                    <ArrowDown size={16} />
                  )}
                  <span>{card.trend.percentage}%</span>
                </div>
                <span className="trend-period">{card.trend.period}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default KPISection;