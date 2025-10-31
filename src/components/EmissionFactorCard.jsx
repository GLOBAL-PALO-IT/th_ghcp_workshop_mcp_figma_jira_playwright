import React from 'react';
import PropTypes from 'prop-types';
import Badge from './Badge';
import Icon from './Icon';

// การ์ดสำหรับแสดง Emission Factor บน mobile (< md)
// ตรงกับข้อมูลในตาราง: ID, Name, Category, Value + Unit, Source(+Year), Last Updated, Status, Usage, Actions

const EmissionFactorCard = ({ factor, onView, onMenu, getBadgeVariant }) => {
  const statusLabel = factor.status
    ? `${factor.status.charAt(0).toUpperCase()}${factor.status.slice(1)}`
    : '';

  const formattedUpdated = React.useMemo(() => {
    const rawValue = factor.lastUpdated || factor.updated;
    if (!rawValue) return '-';

    const parsed = new Date(rawValue);
    if (Number.isNaN(parsed.getTime())) {
      return rawValue;
    }

    return parsed.toLocaleDateString('th-TH', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  }, [factor.lastUpdated, factor.updated]);

  return (
    <div className="border border-slate-200 rounded-lg p-4 bg-white shadow-sm space-y-3">
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <button onClick={() => onView?.(factor)} className="text-blue-600 font-medium text-sm hover:underline truncate">
              {factor.id}
            </button>
            <Badge variant={getBadgeVariant(factor.status)}>{statusLabel}</Badge>
          </div>
          <h3 className="text-sm font-medium text-slate-900 truncate" title={factor.name}>{factor.name}</h3>
          <div className="text-xs text-slate-600 flex items-center gap-2 flex-wrap">
            <span className="truncate" title={factor.category}>{factor.category}</span>
            <span className="inline-block w-1 h-1 rounded-full bg-slate-300" />
            <span>{factor.value} {factor.unit}</span>
          </div>
        </div>
        <button onClick={() => onMenu?.(factor)} className="p-2 rounded hover:bg-slate-100 text-slate-500">
          <Icon name="menu" className="w-4 h-4" />
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className="text-green-600 truncate max-w-[140px]" title={factor.source}>{factor.source}</span>
        {factor.year && (
          <span className="px-2 py-0.5 border border-slate-200 rounded-full text-[10px] leading-none">{factor.year}</span>
        )}
        <span className="text-slate-400">•</span>
        <span className="text-slate-600">อัปเดต {formattedUpdated}</span>
        <span className="text-slate-400">•</span>
        <span className="text-slate-600">Usage {factor.usage}</span>
      </div>
    </div>
  );
};

EmissionFactorCard.propTypes = {
  factor: PropTypes.shape({
    id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    category: PropTypes.string.isRequired,
    value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    unit: PropTypes.string.isRequired,
    source: PropTypes.string.isRequired,
    year: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    updated: PropTypes.string,
    lastUpdated: PropTypes.string,
    status: PropTypes.string.isRequired,
    usage: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  }).isRequired,
  onView: PropTypes.func,
  onMenu: PropTypes.func,
  getBadgeVariant: PropTypes.func.isRequired,
};

export default EmissionFactorCard;
