import React, { useState } from 'react';
import { Tabs, TabsList, TabsTrigger } from '../components/Tabs';
import Button from '../components/Button';
import Badge from '../components/Badge';
import Icon from '../components/Icon';

const EmissionFactors = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory] = useState('All Categories');
  const [activeTab, setActiveTab] = useState('emission-factors');

  const emissionFactorsData = [
    {
      id: 'EF004',
      name: 'Air Travel - Long Haul',
      category: 'Transportation',
      value: '0.15',
      unit: 'kgCO2e/km',
      source: 'DEFRA001',
      year: '2023',
      lastUpdated: '2023-08-30',
      status: 'Badge',
      usage: '178'
    },
    {
      id: 'EF003',
      name: 'Diesel - Vehicle',
      category: 'Transportation',
      value: '2.68',
      unit: 'kgCO2e/L',
      source: 'GHG Protocol',
      year: '2022',
      lastUpdated: '2023-11-05',
      status: 'Active',
      usage: '245'
    },
    {
      id: 'EF001',
      name: 'Electricity - EU Mix',
      category: 'Energy',
      value: '0.275',
      unit: 'kgCO2e/kWh',
      source: 'European Environment Agency test 1 xyz98342',
      year: '2023',
      lastUpdated: '2023-10-15',
      status: 'Active',
      usage: '156'
    },
    {
      id: 'EF001',
      name: 'Electricity - EU Mix',
      category: 'Energy',
      value: '0.275',
      unit: 'kgCO2e/kWh',
      source: 'European Environment Agency test 1 xyz98342',
      year: '2023',
      lastUpdated: '2023-10-15',
      status: 'Active',
      usage: '156'
    },
    {
      id: 'EF002',
      name: 'Natural Gas Combustion',
      category: 'Energy',
      value: '0.185',
      unit: 'kgCO2e/kWh',
      source: 'IPCC Guidelines',
      year: '2021',
      lastUpdated: '2023-09-22',
      status: 'Active',
      usage: '89'
    },
    {
      id: 'EF005',
      name: 'Paper Production - Recycled',
      category: 'Materials',
      value: '0.8',
      unit: 'kgCO2e/kg',
      source: 'Environmental Paper Network',
      year: '2022',
      lastUpdated: '2023-07-12',
      status: 'Inactive',
      usage: '32'
    },
    {
      id: 'EF006',
      name: 'Waste - Landfill',
      category: 'Waste',
      value: '0.58',
      unit: 'kgCO2e/kg',
      source: 'EPA',
      year: '2023',
      lastUpdated: '2023-10-01',
      status: 'Active',
      usage: '67'
    },
    {
      id: 'EF006',
      name: 'Waste - Landfill',
      category: 'Waste',
      value: '0.58',
      unit: 'kgCO2e/kg',
      source: 'EPA',
      year: '2023',
      lastUpdated: '2023-10-01',
      status: 'Active',
      usage: '67'
    },
    {
      id: 'EF007',
      name: 'Water Supply',
      category: 'Water',
      value: '0.344',
      unit: 'kgCO2e/m³',
      source: 'Water Footprint Network',
      year: '2022',
      lastUpdated: '2023-09-15',
      status: 'Active',
      usage: '54'
    }
  ];

  // Filter data based on search term
  const filteredData = emissionFactorsData.filter(factor =>
    factor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    factor.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    factor.source.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex flex-col gap-6 p-6 bg-slate-50/20 min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-center gap-6">
        <div className="flex flex-col gap-0.5">
          <h1 className="text-2xl font-bold text-slate-900 leading-tight tracking-tight">
            Emission Factors
          </h1>
          <p className="text-sm text-slate-500">
            Manage and update emission factors used in carbon calculations.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="flex items-center gap-4 px-4 py-2.5 h-10">
            <Icon name="import" className="w-4 h-4" />
            <span>Import</span>
          </Button>
          <Button variant="outline" className="flex items-center gap-4 px-4 py-2.5 h-10">
            <Icon name="export" className="w-4 h-4" />
            <span>Export</span>
          </Button>
          <Button className="px-4 py-2 h-10">
            Save changes
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <Tabs defaultValue={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="emission-factors">Emission Factors</TabsTrigger>
          <TabsTrigger value="source-management">Source management</TabsTrigger>
        </TabsList>
      </Tabs>

      {/* Tab Panel */}
      <div className="bg-white border border-slate-200 rounded-lg shadow-sm p-6 flex flex-col gap-8">
        {/* Search and Filter Section */}
        <div className="flex justify-between items-center gap-3">
          <div className="flex flex-col gap-1.5">
            <h3 className="text-2xl font-semibold text-slate-900 tracking-tight">
              Emission Factors Database
            </h3>
            <p className="text-sm text-slate-500">
              Browse, search, and filter the complete database of emission factors.
            </p>
          </div>
          <div className="flex items-center gap-4">
            {/* Search Input */}
            <div className="relative w-[400px] h-10">
              <input
                type="text"
                placeholder="Search by name, ID, or source..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full h-full pl-8 pr-3 text-sm border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent"
                data-testid="search-input"
              />
              <div className="absolute left-2 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500">
                <Icon name="search" className="w-4 h-4" />
              </div>
            </div>

            {/* Category Filter */}
            <div className="relative">
              <button className="flex items-center gap-4 px-3 py-2.5 h-10 bg-white border border-slate-200 rounded-md text-sm hover:bg-slate-50 transition-colors">
                <Icon name="filter" className="w-4 h-4" />
                <span>{selectedCategory}</span>
                <Icon name="chevron-down" className="w-4 h-4 opacity-50" />
              </button>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="border border-slate-200 rounded-md overflow-hidden" data-testid="table-container">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1200px]" data-testid="emission-factors-table">
              <thead>
                <tr className="border-b border-slate-200">
                  <th scope="col" role="columnheader" className="px-4 py-3 text-sm font-medium text-slate-500 text-left">ID</th>
                  <th scope="col" role="columnheader" className="px-4 py-3 text-sm font-medium text-slate-500 text-left">
                    <div className="flex items-center gap-1">
                      Name
                      <Icon name="sort" className="w-4 h-4" />
                    </div>
                  </th>
                  <th scope="col" role="columnheader" className="px-4 py-3 text-sm font-medium text-slate-500 text-left">Category</th>
                  <th scope="col" role="columnheader" className="px-4 py-3 text-sm font-medium text-slate-500 text-left">Value</th>
                  <th scope="col" role="columnheader" className="px-4 py-3 text-sm font-medium text-slate-500 text-left">Unit</th>
                  <th scope="col" role="columnheader" className="px-4 py-3 text-sm font-medium text-slate-500 text-left">Source</th>
                  <th scope="col" role="columnheader" className="px-4 py-3 text-sm font-medium text-slate-500 text-left">Last Updated</th>
                  <th scope="col" role="columnheader" className="px-4 py-3 text-sm font-medium text-slate-500 text-left">Status</th>
                  <th scope="col" role="columnheader" className="px-4 py-3 text-sm font-medium text-slate-500 text-left">Usage</th>
                  <th scope="col" role="columnheader" className="px-4 py-3 text-sm font-medium text-slate-500 text-left">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredData.length === 0 ? (
                  <tr>
                    <td colSpan="10" className="px-4 py-12 text-center">
                      <div data-testid="no-data-message" className="text-slate-500">
                        ไม่พบข้อมูล
                      </div>
                    </td>
                  </tr>
                ) : (
                  filteredData.map((factor, index) => (
                    <tr key={index} className="border-b border-slate-200 last:border-b-0" data-testid="table-row">
                    <td className="px-4 py-6 text-sm text-slate-900" data-testid="cell-id">{factor.id}</td>
                    <td className="px-4 py-6 text-sm text-slate-900" data-testid="cell-name">{factor.name}</td>
                    <td className="px-4 py-6 text-sm text-slate-900" data-testid="cell-category">{factor.category}</td>
                    <td className="px-4 py-6 text-sm text-slate-900" data-testid="cell-value">{factor.value}</td>
                    <td className="px-4 py-6 text-sm text-slate-900" data-testid="cell-unit">{factor.unit}</td>
                    <td className="px-4 py-6" data-testid="cell-source">
                      <div className="flex items-center gap-2">
                        <button className="text-sm text-green-600 hover:text-green-700">
                          {factor.source}
                        </button>
                        <span className="px-3 py-0.5 text-sm border border-slate-200 rounded-full">
                          {factor.year}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-6 text-sm text-slate-900" data-testid="cell-last-updated">{factor.lastUpdated}</td>
                    <td className="px-4 py-6" data-testid="cell-status">
                      {factor.status === 'Badge' ? (
                        <Badge>Badge</Badge>
                      ) : factor.status === 'Active' ? (
                        <span className="px-3 py-0.5 text-sm border border-slate-200 rounded-full inline-block">
                          Active
                        </span>
                      ) : (
                        <span className="px-3 py-0.5 text-sm bg-slate-100 text-slate-900 rounded-full inline-block">
                          Inactive
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-6" data-testid="cell-usage">
                      <div className="flex items-center gap-0">
                        <span className="text-sm text-slate-900">{factor.usage}</span>
                        <button className="w-6 h-6 flex items-center justify-center rounded-md hover:bg-slate-100">
                          <Icon name="eye" className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                    <td className="px-4 py-6" data-testid="cell-actions">
                      <button className="w-10 h-10 flex items-center justify-center rounded-md hover:bg-slate-100">
                        <Icon name="more-horizontal" className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between" data-testid="pagination">
          <p className="text-sm text-slate-500">Showing 7 of 7 factors</p>
          <div className="flex items-center gap-0">
            <button className="w-10 h-10 flex items-center justify-center text-sm font-medium text-slate-900 rounded-lg hover:bg-slate-100" data-testid="pagination-prev">
              1
            </button>
            <button className="w-10 h-10 flex items-center justify-center text-sm font-medium text-slate-900 bg-slate-100 rounded-lg">
              2
            </button>
            <div className="w-10 h-10 flex items-center justify-center text-sm font-medium text-slate-900">
              ...
            </div>
            <button className="w-10 h-10 flex items-center justify-center text-sm font-medium text-slate-900 rounded-lg hover:bg-slate-100">
              56
            </button>
            <button className="w-10 h-10 flex items-center justify-center text-sm font-medium text-slate-900 rounded-lg hover:bg-slate-100" data-testid="pagination-next">
              57
            </button>
          </div>
        </div>
      </div>

      {/* Toast Notification */}
      <div className="fixed bottom-6 right-6 w-96 bg-white border border-slate-200 shadow-lg rounded-lg p-4 flex flex-col gap-2.5">
        <div className="flex items-center justify-between gap-2.5">
          <div className="flex flex-col gap-1.5">
            <h4 className="text-sm font-medium text-slate-900">Event has been scheduled</h4>
            <p className="text-sm text-slate-500 opacity-90">Sunday, December 03, 2023 at 9:00 AM</p>
          </div>
          <button className="px-2 py-0 h-6 bg-slate-900 text-white text-xs rounded hover:bg-slate-800 transition-colors">
            Undo
          </button>
        </div>
      </div>
    </div>
  );
};

export default EmissionFactors;
