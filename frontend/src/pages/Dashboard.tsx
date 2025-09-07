// Supply Chain Intelligence Platform - Dashboard Page

import React, { useEffect, useState } from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  CircularProgress,
  Alert,
  Chip,
  LinearProgress,
} from '@mui/material';
import {
  TrendingUp,
  TrendingDown,
  Business,
  LocalShipping,
  Warning,
  AttachMoney,
} from '@mui/icons-material';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
} from 'recharts';

// Services and Types
import apiService from '../services/api';
import { AnalyticsData } from '../types';

// Mock data for demonstration
const mockAnalyticsData: AnalyticsData = {
  totalSuppliers: 247,
  activeShipments: 89,
  riskAlerts: 12,
  avgRiskScore: 3.2,
  monthlySpend: 2450000,
  onTimeDeliveryRate: 94.2,
  supplierPerformance: {
    labels: ['Excellent', 'Good', 'Average', 'Poor'],
    data: [45, 32, 18, 5],
  },
  riskTrends: [
    { date: '2024-01', riskScore: 2.8 },
    { date: '2024-02', riskScore: 3.1 },
    { date: '2024-03', riskScore: 2.9 },
    { date: '2024-04', riskScore: 3.4 },
    { date: '2024-05', riskScore: 3.2 },
    { date: '2024-06', riskScore: 3.0 },
  ],
  spendByCategory: [
    { category: 'Electronics', amount: 850000 },
    { category: 'Raw Materials', amount: 620000 },
    { category: 'Components', amount: 480000 },
    { category: 'Packaging', amount: 320000 },
    { category: 'Services', amount: 180000 },
  ],
};

const COLORS = ['#1976d2', '#42a5f5', '#90caf9', '#bbdefb', '#e3f2fd'];

interface MetricCardProps {
  title: string;
  value: string | number;
  change?: number;
  icon: React.ReactNode;
  color: string;
  subtitle?: string;
}

const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  change,
  icon,
  color,
  subtitle,
}) => {
  const isPositive = change && change > 0;
  const isNegative = change && change < 0;

  return (
    <Card sx={{ height: '100%' }}>
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <Box
            sx={{
              p: 1,
              borderRadius: 2,
              backgroundColor: `${color}20`,
              color: color,
              mr: 2,
            }}
          >
            {icon}
          </Box>
          <Box sx={{ flexGrow: 1 }}>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              {title}
            </Typography>
            <Typography variant="h4" component="div" sx={{ fontWeight: 600 }}>
              {value}
            </Typography>
          </Box>
        </Box>
        
        {subtitle && (
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
            {subtitle}
          </Typography>
        )}

        {change !== undefined && (
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            {isPositive && <TrendingUp sx={{ color: 'success.main', mr: 0.5 }} />}
            {isNegative && <TrendingDown sx={{ color: 'error.main', mr: 0.5 }} />}
            <Typography
              variant="body2"
              sx={{
                color: isPositive ? 'success.main' : isNegative ? 'error.main' : 'text.secondary',
                fontWeight: 500,
              }}
            >
              {change > 0 ? '+' : ''}{change}% from last month
            </Typography>
          </Box>
        )}
      </CardContent>
    </Card>
  );
};

const Dashboard: React.FC = () => {
  const [analyticsData, setAnalyticsData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        setLoading(true);
        // For demo purposes, we'll use mock data
        // In production, uncomment the line below:
        // const data = await apiService.getAnalytics();
        
        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        setAnalyticsData(mockAnalyticsData);
      } catch (err) {
        setError('Failed to load analytics data');
        console.error('Analytics fetch error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, []);

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: 400 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Alert severity="error" sx={{ mb: 2 }}>
        {error}
      </Alert>
    );
  }

  if (!analyticsData) {
    return null;
  }

  return (
    <Box>
      <Typography variant="h4" gutterBottom sx={{ mb: 3, fontWeight: 600 }}>
        Supply Chain Dashboard
      </Typography>

      {/* Key Metrics */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Total Suppliers"
            value={analyticsData.totalSuppliers}
            change={5.2}
            icon={<Business />}
            color="#1976d2"
            subtitle="Active partnerships"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Active Shipments"
            value={analyticsData.activeShipments}
            change={-2.1}
            icon={<LocalShipping />}
            color="#2e7d32"
            subtitle="In transit"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Risk Alerts"
            value={analyticsData.riskAlerts}
            change={-15.3}
            icon={<Warning />}
            color="#ed6c02"
            subtitle="Requiring attention"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Monthly Spend"
            value={`$${(analyticsData.monthlySpend / 1000000).toFixed(1)}M`}
            change={8.7}
            icon={<AttachMoney />}
            color="#9c27b0"
            subtitle="Current month"
          />
        </Grid>
      </Grid>

      {/* Charts Section */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {/* Risk Trends */}
        <Grid item xs={12} md={8}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom sx={{ mb: 3 }}>
                Risk Score Trends
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={analyticsData.riskTrends}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis domain={[0, 5]} />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="riskScore"
                    stroke="#1976d2"
                    strokeWidth={3}
                    dot={{ fill: '#1976d2', strokeWidth: 2, r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Supplier Performance */}
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom sx={{ mb: 3 }}>
                Supplier Performance
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={analyticsData.supplierPerformance.labels.map((label, index) => ({
                      name: label,
                      value: analyticsData.supplierPerformance.data[index],
                    }))}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  >
                    {analyticsData.supplierPerformance.labels.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Spend by Category */}
      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom sx={{ mb: 3 }}>
                Spend by Category
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={analyticsData.spendByCategory}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="category" />
                  <YAxis tickFormatter={(value) => `$${(value / 1000)}K`} />
                  <Tooltip formatter={(value) => [`$${(value as number / 1000)}K`, 'Amount']} />
                  <Bar dataKey="amount" fill="#1976d2" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Performance Indicators */}
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom sx={{ mb: 3 }}>
                Key Performance Indicators
              </Typography>
              
              <Box sx={{ mb: 3 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2">On-Time Delivery</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    {analyticsData.onTimeDeliveryRate}%
                  </Typography>
                </Box>
                <LinearProgress
                  variant="determinate"
                  value={analyticsData.onTimeDeliveryRate}
                  sx={{ height: 8, borderRadius: 4 }}
                />
              </Box>

              <Box sx={{ mb: 3 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2">Average Risk Score</Typography>
                  <Chip
                    label={analyticsData.avgRiskScore.toFixed(1)}
                    color={analyticsData.avgRiskScore < 3 ? 'success' : analyticsData.avgRiskScore < 4 ? 'warning' : 'error'}
                    size="small"
                  />
                </Box>
                <LinearProgress
                  variant="determinate"
                  value={(analyticsData.avgRiskScore / 5) * 100}
                  color={analyticsData.avgRiskScore < 3 ? 'success' : analyticsData.avgRiskScore < 4 ? 'warning' : 'error'}
                  sx={{ height: 8, borderRadius: 4 }}
                />
              </Box>

              <Box>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  System Health: All systems operational
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <Box
                    sx={{
                      width: 12,
                      height: 12,
                      borderRadius: '50%',
                      backgroundColor: 'success.main',
                      mr: 1,
                    }}
                  />
                  <Typography variant="body2" sx={{ color: 'success.main', fontWeight: 500 }}>
                    Operational
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;
