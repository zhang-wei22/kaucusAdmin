import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { CREATE_MARKET, UPDATE_MARKET, GET_MARKET } from '../lib/marketApi';
import type { CreateMarketPayload } from '../models/market.types';

export default function CreateMarket() {
  const navigate = useNavigate();
  const { marketId } = useParams();
  const isEditing = !!marketId;

  const [formData, setFormData] = useState<CreateMarketPayload>({
    marketName: '',
    baseCurrency: '',
    quoteCurrency: '',
    minPrice: 0,
    maxPrice: 0,
    minAmount: 0,
    pricePrecision: 0,
    amountPrecision: 0,
    totalPrecision: 0,
    position: 1,
    status: 'disabled',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<string | null>(null);

  useEffect(() => {
    if (isEditing && marketId) {
      loadMarketData(marketId);
    }
  }, [marketId, isEditing]);

  const loadMarketData = async (id: string) => {
    try {
      setLoading(true);
      const market = await GET_MARKET(id);
      setFormData({
        marketName: market.marketName,
        baseCurrency: market.baseCurrency,
        quoteCurrency: market.quoteCurrency,
        minPrice: market.minPrice,
        maxPrice: market.maxPrice,
        minAmount: market.minAmount,
        pricePrecision: market.pricePrecision,
        amountPrecision: market.amountPrecision,
        totalPrecision: market.totalPrecision,
        position: market.position,
        status: market.status,
      });
      setLastUpdated(new Date(market.updatedAt || market.createdAt).toLocaleString());
    } catch (err) {
      console.error('Failed to load market:', err);
      setError('Failed to load market data');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    const numFields = [
      'minPrice',
      'maxPrice',
      'minAmount',
      'pricePrecision',
      'amountPrecision',
      'totalPrecision',
      'position',
    ];

    setFormData((prev) => ({
      ...prev,
      [name]: numFields.includes(name) ? parseFloat(value) || 0 : value,
    }));
  };

  const handleStatusChange = (checked: boolean) => {
    setFormData((prev) => ({
      ...prev,
      status: checked ? 'enabled' : 'disabled',
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (!formData.marketName.trim()) {
      setError('Market name is required');
      return;
    }
    if (!formData.baseCurrency.trim()) {
      setError('Base currency is required');
      return;
    }
    if (!formData.quoteCurrency.trim()) {
      setError('Quote currency is required');
      return;
    }

    try {
      setLoading(true);
      setError(null);

      if (isEditing && marketId) {
        await UPDATE_MARKET({ id: marketId, ...formData });
      } else {
        await CREATE_MARKET(formData);
      }

      navigate('/market');
    } catch (err) {
      console.error('Failed to save market:', err);
      setError(isEditing ? 'Failed to update market' : 'Failed to create market');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-3 md:px-6 py-4 border-b border-border">
        <p className="text-sm text-muted-foreground">
          <span className="text-foreground">Exchange</span> / Markets /{' '}
          {isEditing ? 'Edit Market' : 'Create Market'}
        </p>
      </div>

      {/* Header */}
      <div className="max-w-7xl mx-auto px-3 md:px-6 py-6">
        <h1 className="text-3xl font-bold text-foreground">
          {isEditing ? 'Edit Market' : 'Create Market'}
        </h1>
      </div>

      {/* Form Section */}
      <div className="max-w-7xl mx-auto px-3 md:px-6 pb-8">
        <div className="bg-white border border-border rounded-lg p-6 md:p-8">
          {/* Header with Status Toggle */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8 pb-6 border-b border-border">
            <div>
              <h2 className="text-xl font-semibold text-foreground">Setting</h2>
              {lastUpdated && (
                <p className="text-sm text-muted-foreground mt-1">
                  Last updated: {lastUpdated}
                </p>
              )}
            </div>

            <div className="flex items-center gap-3">
              <span className="text-sm text-muted-foreground">Status</span>
              <Switch
                checked={formData.status === 'enabled'}
                onCheckedChange={handleStatusChange}
              />
              <span className="text-sm text-foreground font-medium w-20">
                {formData.status === 'enabled' ? 'Enabled' : 'Disabled'}
              </span>
            </div>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-sm text-red-800">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            {/* Form Grid - 3 columns on desktop, 1 on mobile */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {/* Market Name */}
              <div className="flex flex-col">
                <label className="text-sm font-medium text-foreground mb-2">
                  Market name
                </label>
                <input
                  type="text"
                  name="marketName"
                  value={formData.marketName}
                  onChange={handleInputChange}
                  placeholder="e.g., BTC/USDT"
                  title="Enter market name"
                  className="px-4 py-2 border border-border rounded-lg text-foreground bg-white 
                           focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent
                           placeholder:text-muted-foreground"
                />
              </div>

              {/* Base Currency */}
              <div className="flex flex-col">
                <label className="text-sm font-medium text-foreground mb-2">
                  Base currency
                </label>
                <select
                  name="baseCurrency"
                  value={formData.baseCurrency}
                  onChange={handleInputChange}
                  title="Select base currency"
                  className="px-4 py-2 border border-border rounded-lg text-foreground bg-white 
                           focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                >
                  <option value="">Select currency</option>
                  <option value="BTC">BTC</option>
                  <option value="ETH">ETH</option>
                  <option value="USD">USD</option>
                </select>
              </div>

              {/* Quote Currency */}
              <div className="flex flex-col">
                <label className="text-sm font-medium text-foreground mb-2">
                  Quote currency
                </label>
                <select
                  name="quoteCurrency"
                  value={formData.quoteCurrency}
                  title="Select quote currency"
                  onChange={handleInputChange}
                  className="px-4 py-2 border border-border rounded-lg text-foreground bg-white 
                           focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                >
                  <option value="">Select currency</option>
                  <option value="USDT">USDT</option>
                  <option value="USDC">USDC</option>
                  <option value="EUR">EUR</option>
                </select>
              </div>

              {/* Min Price */}
              <div className="flex flex-col">
                <label className="text-sm font-medium text-foreground mb-2">
                  Min price
                </label>
                <input
                  type="number"
                  name="minPrice"
                  title="Enter minimum price"
                  value={formData.minPrice}
                  onChange={handleInputChange}
                  className="px-4 py-2 border border-border rounded-lg text-foreground bg-white 
                           focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>

              {/* Max Price */}
              <div className="flex flex-col">
                <label className="text-sm font-medium text-foreground mb-2">
                  Max price
                </label>
                <input
                  type="number"
                  name="maxPrice"
                  title="Enter maximum price"
                  value={formData.maxPrice}
                  onChange={handleInputChange}
                  className="px-4 py-2 border border-border rounded-lg text-foreground bg-white 
                           focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>

              {/* Min Amount */}
              <div className="flex flex-col">
                <label className="text-sm font-medium text-foreground mb-2">
                  Min amount
                </label>
                <input
                  type="number"
                  title="Enter minimum amount"
                  name="minAmount"
                  value={formData.minAmount}
                  onChange={handleInputChange}
                  className="px-4 py-2 border border-border rounded-lg text-foreground bg-white 
                           focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>

              {/* Price Precision */}
              <div className="flex flex-col">
                <label className="text-sm font-medium text-foreground mb-2">
                  Price precision
                </label>
                <input
                  type="number"
                  name="pricePrecision"
                  title="Enter price precision"
                  value={formData.pricePrecision}
                  onChange={handleInputChange}
                  min="0"
                  className="px-4 py-2 border border-border rounded-lg text-foreground bg-white 
                           focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>

              {/* Amount Precision */}
              <div className="flex flex-col">
                <label className="text-sm font-medium text-foreground mb-2">
                  Amount precision
                </label>
                <input
                  type="number"
                  name="amountPrecision"
                  title="Enter amount precision"
                  value={formData.amountPrecision}
                  onChange={handleInputChange}
                  min="0"
                  className="px-4 py-2 border border-border rounded-lg text-foreground bg-white 
                           focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>

              {/* Total Precision */}
              <div className="flex flex-col">
                <label className="text-sm font-medium text-foreground mb-2">
                  Total precision
                </label>
                <input
                  type="number"
                  title="Enter total precision"
                  name="totalPrecision"
                  value={formData.totalPrecision}
                  onChange={handleInputChange}
                  min="0"
                  className="px-4 py-2 border border-border rounded-lg text-foreground bg-white 
                           focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>

              {/* Position */}
              <div className="flex flex-col">
                <label className="text-sm font-medium text-foreground mb-2">
                  Position
                </label>
                <input
                  type="number"
                  name="position"
                  value={formData.position}
                  onChange={handleInputChange}
                  min="1"
                  className="px-4 py-2 border border-border rounded-lg text-foreground bg-white 
                           focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
            </div>

            {/* Buttons */}
            <div className="flex flex-col md:flex-row gap-3 justify-end pt-6 border-t border-border">
              <Button
                type="button"
                onClick={() => navigate('/market')}
                className="border border-border text-foreground bg-white hover:bg-secondary order-2 md:order-1"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={loading}
                className="bg-primary text-primary-foreground hover:opacity-90 order-1 md:order-2"
              >
                {loading ? 'Submitting...' : 'Submit'}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

