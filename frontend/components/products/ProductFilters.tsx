'use client';

import { useState } from 'react';

interface ProductFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  category: string;
  onCategoryChange: (value: string) => void;
  priceRange: { min: number; max: number };
  onPriceRangeChange: (range: { min: number; max: number }) => void;
  categories: string[];
}

export default function ProductFilters({
  search,
  onSearchChange,
  category,
  onCategoryChange,
  priceRange,
  onPriceRangeChange,
  categories,
}: ProductFiltersProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 sticky top-20">
      {/* Search */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-gray-900 mb-2">Search</label>
        <input
          type="text"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search products..."
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
        />
      </div>

      {/* Category */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-gray-900 mb-2">Category</label>
        <select
          value={category}
          onChange={(e) => onCategoryChange(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
        >
          <option value="">All Categories</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {/* Price Range */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-gray-900 mb-2">Price Range</label>
        <div className="space-y-2">
          <div>
            <label className="text-xs text-gray-600">Min: ${priceRange.min}</label>
            <input
              type="range"
              min="0"
              max="10000"
              step="50"
              value={priceRange.min}
              onChange={(e) =>
                onPriceRangeChange({ ...priceRange, min: parseInt(e.target.value) })
              }
              className="w-full"
            />
          </div>
          <div>
            <label className="text-xs text-gray-600">
              Max: ${priceRange.max === Infinity ? '∞' : priceRange.max}
            </label>
            <input
              type="range"
              min="0"
              max="10000"
              step="50"
              value={priceRange.max === Infinity ? 10000 : priceRange.max}
              onChange={(e) =>
                onPriceRangeChange({
                  ...priceRange,
                  max: parseInt(e.target.value) === 10000 ? Infinity : parseInt(e.target.value),
                })
              }
              className="w-full"
            />
          </div>
        </div>
      </div>

      {/* Clear Filters */}
      <button
        onClick={() => {
          onSearchChange('');
          onCategoryChange('');
          onPriceRangeChange({ min: 0, max: Infinity });
        }}
        className="w-full px-4 py-2 bg-gray-200 text-gray-900 rounded-lg hover:bg-gray-300"
      >
        Clear Filters
      </button>
    </div>
  );
}
