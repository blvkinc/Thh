import React, { useState } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import { 
  DollarSign, 
  TrendingUp, 
  CreditCard, 
  Download,
  Filter,
  Plus,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import DataTable from '../components/shared/DataTable';
import Button from '../components/shared/Button';
import Modal from '../components/shared/Modal';
import './FinancesPage.css';

const FinancesPage = () => {
  const navigate = useNavigate();
  const [selectedTransaction, setSelectedTransaction] = useState(null);
  const [showPayoutModal, setShowPayoutModal] = useState(false);

  // Mock financial data
  const transactions = [
    {
      id: 'TXN001',
      type: 'booking_payment',
      amount: 85.00,
      commission: 8.50,
      netAmount: 76.50,
      customerName: 'Sarah Johnson',
      practitionerName: 'Dr. Michael Chen',
      centerName: 'Wellness Hub London',
      date: '2024-02-15T14:30:00Z',
      status: 'completed',
      paymentMethod: 'card'
    },
    {
      id: 'TXN002',
      type: 'payout',
      amount: -450.00,
      practitionerName: 'Dr. Lisa Anderson',
      date: '2024-02-14T10:00:00Z',
      status: 'completed',
      paymentMethod: 'bank_transfer'
    },
    {
      id: 'TXN003',
      type: 'refund',
      amount: -75.00,
      customerName: 'James Brown',
      practitionerName: 'Dr. Sarah Thompson',
      date: '2024-02-13T16:45:00Z',
      status: 'completed',
      paymentMethod: 'card'
    },
    {
      id: 'TXN004',
      type: 'booking_payment',
      amount: 120.00,
      commission: 12.00,
      netAmount: 108.00,
      customerName: 'Emma Wilson',
      practitionerName: 'Dr. Lisa Anderson',
      centerName: 'Mindful Therapy Center',
      date: '2024-02-16T11:15:00Z',
      status: 'pending',
      paymentMethod: 'card'
    }
  ];

  const payouts = [
    {
      id: 'PO001',
      practitionerName: 'Dr. Michael Chen',
      amount: 680.00,
      period: 'January 2024',
      status: 'pending',
      requestDate: '2024-02-01',
      sessions: 8
    },
    {
      id: 'PO002',
      practitionerName: 'Dr. Lisa Anderson',
      amount: 920.00,
      period: 'January 2024',
      status: 'completed',
      requestDate: '2024-02-01',
      paidDate: '2024-02-05',
      sessions: 12
    },
    {
      id: 'PO003',
      centerName: 'Wellness Hub London',
      amount: 1250.00,
      period: 'January 2024',
      status: 'pending',
      requestDate: '2024-02-01',
      practitioners: 5
    }
  ];

  const transactionColumns = [
    {
      key: 'id',
      title: 'Transaction ID',
      sortable: true,
      render: (value) => (
        <span className="transaction-id">{value}</span>
      )
    },
    {
      key: 'type',
      title: 'Type',
      sortable: true,
      render: (value, row) => (
        <div className="transaction-type">
          <div className={`type-icon ${value}`}>
            {value === 'booking_payment' && <ArrowUpRight size={14} />}
            {value === 'payout' && <ArrowDownRight size={14} />}
            {value === 'refund' && <ArrowDownRight size={14} />}
          </div>
          <span className="type-label">
            {value === 'booking_payment' && 'Payment'}
            {value === 'payout' && 'Payout'}
            {value === 'refund' && 'Refund'}
          </span>
        </div>
      )
    },
    {
      key: 'amount',
      title: 'Amount',
      sortable: true,
      render: (value, row) => (
        <div className="amount-cell">
          <div className={`transaction-amount ${value < 0 ? 'negative' : 'positive'}`}>
            £{Math.abs(value).toFixed(2)}
          </div>
          {row.commission && (
            <div className="commission-amount">
              Commission: £{row.commission.toFixed(2)}
            </div>
          )}
        </div>
      )
    },
    {
      key: 'customerName',
      title: 'Customer/Recipient',
      sortable: true,
      render: (value, row) => (
        <div className="participant-cell">
          <div className="participant-name">
            {value || row.practitionerName || row.centerName}
          </div>
          {row.practitionerName && value && (
            <div className="participant-secondary">
              Practitioner: {row.practitionerName}
            </div>
          )}
        </div>
      )
    },
    {
      key: 'date',
      title: 'Date',
      sortable: true,
      render: (value) => new Date(value).toLocaleDateString()
    },
    {
      key: 'status',
      title: 'Status',
      sortable: true,
      render: (value) => (
        <span className={`transaction-status ${value}`}>
          {value.charAt(0).toUpperCase() + value.slice(1)}
        </span>
      )
    }
  ];

  const payoutColumns = [
    {
      key: 'id',
      title: 'Payout ID',
      sortable: true
    },
    {
      key: 'practitionerName',
      title: 'Recipient',
      sortable: true,
      render: (value, row) => value || row.centerName
    },
    {
      key: 'amount',
      title: 'Amount',
      sortable: true,
      render: (value) => `£${value.toFixed(2)}`
    },
    {
      key: 'period',
      title: 'Period',
      sortable: true
    },
    {
      key: 'sessions',
      title: 'Sessions/Practitioners',
      sortable: true,
      render: (value, row) => value || row.practitioners
    },
    {
      key: 'status',
      title: 'Status',
      sortable: true,
      render: (value) => (
        <span className={`payout-status ${value}`}>
          {value.charAt(0).toUpperCase() + value.slice(1)}
        </span>
      )
    }
  ];

  const getFinancialStats = () => {
    const totalRevenue = transactions
      .filter(t => t.type === 'booking_payment' && t.status === 'completed')
      .reduce((sum, t) => sum + t.amount, 0);
    
    const totalCommissions = transactions
      .filter(t => t.type === 'booking_payment' && t.status === 'completed')
      .reduce((sum, t) => sum + (t.commission || 0), 0);
    
    const pendingPayouts = payouts
      .filter(p => p.status === 'pending')
      .reduce((sum, p) => sum + p.amount, 0);
    
    const totalRefunds = Math.abs(transactions
      .filter(t => t.type === 'refund')
      .reduce((sum, t) => sum + t.amount, 0));

    return { totalRevenue, totalCommissions, pendingPayouts, totalRefunds };
  };

  const stats = getFinancialStats();

  const handleProcessPayouts = () => {
    setShowPayoutModal(true);
  };

  return (
    <div className="finances-page">
      <Routes>
        <Route path="/" element={
          <>
            <div className="page-header">
              <div className="header-content">
                <h1 className="page-title">Financial Management</h1>
                <p className="page-subtitle">
                  Monitor transactions, payouts, and financial reports
                </p>
              </div>
              <div className="header-actions">
                <Button
                  variant="secondary"
                  icon={Download}
                >
                  Export Report
                </Button>
                <Button
                  variant="primary"
                  icon={Plus}
                  onClick={() => navigate('/finances/payouts')}
                >
                  Process Payouts
                </Button>
              </div>
            </div>

            {/* Financial Stats */}
            <div className="financial-stats">
              <div className="stat-card revenue">
                <div className="stat-icon">
                  <TrendingUp size={24} />
                </div>
                <div className="stat-content">
                  <div className="stat-value">£{stats.totalRevenue.toFixed(0)}</div>
                  <div className="stat-label">Total Revenue</div>
                  <div className="stat-change positive">+12.5% this month</div>
                </div>
              </div>

              <div className="stat-card commissions">
                <div className="stat-icon">
                  <DollarSign size={24} />
                </div>
                <div className="stat-content">
                  <div className="stat-value">£{stats.totalCommissions.toFixed(0)}</div>
                  <div className="stat-label">Commissions Earned</div>
                  <div className="stat-change positive">+8.3% this month</div>
                </div>
              </div>

              <div className="stat-card payouts">
                <div className="stat-icon">
                  <CreditCard size={24} />
                </div>
                <div className="stat-content">
                  <div className="stat-value">£{stats.pendingPayouts.toFixed(0)}</div>
                  <div className="stat-label">Pending Payouts</div>
                  <div className="stat-meta">{payouts.filter(p => p.status === 'pending').length} requests</div>
                </div>
                <Button
                  variant="ghost"
                  size="small"
                  onClick={handleProcessPayouts}
                >
                  Process
                </Button>
              </div>

              <div className="stat-card refunds">
                <div className="stat-icon">
                  <ArrowDownRight size={24} />
                </div>
                <div className="stat-content">
                  <div className="stat-value">£{stats.totalRefunds.toFixed(0)}</div>
                  <div className="stat-label">Total Refunds</div>
                  <div className="stat-change negative">+2.1% this month</div>
                </div>
              </div>
            </div>

            {/* Recent Transactions */}
            <div className="transactions-section">
              <div className="section-header">
                <h2 className="section-title">Recent Transactions</h2>
                <Button
                  variant="ghost"
                  onClick={() => navigate('/finances/transactions')}
                >
                  View All
                </Button>
              </div>
              
              <DataTable
                data={transactions.slice(0, 10)}
                columns={transactionColumns}
                searchable={true}
                pagination={false}
                onRowClick={setSelectedTransaction}
              />
            </div>
          </>
        } />
        
        <Route path="/transactions" element={
          <div>
            <div className="page-header">
              <div className="header-content">
                <h1 className="page-title">All Transactions</h1>
                <p className="page-subtitle">Complete transaction history</p>
              </div>
            </div>
            <DataTable
              data={transactions}
              columns={transactionColumns}
              searchable={true}
              filterable={true}
              exportable={true}
              onRowClick={setSelectedTransaction}
            />
          </div>
        } />
        
        <Route path="/payouts" element={
          <div>
            <div className="page-header">
              <div className="header-content">
                <h1 className="page-title">Payouts</h1>
                <p className="page-subtitle">Manage practitioner and center payouts</p>
              </div>
              <div className="header-actions">
                <Button
                  variant="primary"
                  onClick={handleProcessPayouts}
                >
                  Process Pending Payouts
                </Button>
              </div>
            </div>
            <DataTable
              data={payouts}
              columns={payoutColumns}
              searchable={true}
              filterable={true}
              exportable={true}
            />
          </div>
        } />
      </Routes>

      {/* Process Payouts Modal */}
      <Modal
        isOpen={showPayoutModal}
        onClose={() => setShowPayoutModal(false)}
        title="Process Payouts"
        size="large"
      >
        <div className="payout-modal">
          <div className="payout-summary">
            <h3>Pending Payouts Summary</h3>
            <div className="summary-stats">
              <div className="summary-item">
                <span className="summary-label">Total Amount:</span>
                <span className="summary-value">£{stats.pendingPayouts.toFixed(2)}</span>
              </div>
              <div className="summary-item">
                <span className="summary-label">Recipients:</span>
                <span className="summary-value">{payouts.filter(p => p.status === 'pending').length}</span>
              </div>
            </div>
          </div>
          
          <div className="payout-list">
            {payouts.filter(p => p.status === 'pending').map(payout => (
              <div key={payout.id} className="payout-item">
                <div className="payout-info">
                  <div className="payout-recipient">
                    {payout.practitionerName || payout.centerName}
                  </div>
                  <div className="payout-details">
                    {payout.period} • {payout.sessions || payout.practitioners} {payout.sessions ? 'sessions' : 'practitioners'}
                  </div>
                </div>
                <div className="payout-amount">
                  £{payout.amount.toFixed(2)}
                </div>
              </div>
            ))}
          </div>
          
          <div className="payout-actions">
            <Button
              variant="secondary"
              onClick={() => setShowPayoutModal(false)}
            >
              Cancel
            </Button>
            <Button
              variant="primary"
              onClick={() => {
                console.log('Processing payouts...');
                setShowPayoutModal(false);
              }}
            >
              Process All Payouts
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default FinancesPage;