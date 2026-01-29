import { useState } from 'react'
import { DollarSign } from 'lucide-react'

const SalaryRangeSlider = ({ filters, handleFilterChange }) => {
  const [minSalary, setMinSalary] = useState(filters?.minSalary || "");
  const [maxSalary, setMaxSalary] = useState(filters?.maxSalary || "");

  return (
    <div className='space-y-4 pt-2'>
      <div className='grid grid-cols-2 gap-3'>
        <div className='space-y-1.5'>
          <label className='text-xs font-bold text-gray-500 uppercase tracking-wider ml-1'>
            Min Salary
          </label>
          <div className='relative'>
            <DollarSign className='absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400' />
            <input
              type="number"
              placeholder='0'
              min="0"
              step="1000"
              className='w-full pl-8 pr-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all'
              value={minSalary}
              onChange={({ target }) => setMinSalary(target.value)}
              onBlur={() => handleFilterChange("minSalary", minSalary ? parseInt(minSalary) : "")}
            />
          </div>
        </div>

        <div className='space-y-1.5'>
          <label className='text-xs font-bold text-gray-500 uppercase tracking-wider ml-1'>
            Max Salary
          </label>
          <div className='relative'>
            <DollarSign className='absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400' />
            <input
              type="number"
              placeholder='Limit'
              min="0"
              step="1000"
              className='w-full pl-8 pr-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all'
              value={maxSalary}
              onChange={({ target }) => setMaxSalary(target.value)}
              onBlur={() => handleFilterChange("maxSalary", maxSalary ? parseInt(maxSalary) : "")}
            />
          </div>
        </div>
      </div>

      {(minSalary || maxSalary) ? (
        <div className='bg-blue-50/50 border border-blue-100 rounded-lg py-2 px-3 flex items-center justify-center'>
          <p className='text-[13px] font-semibold text-blue-700'>
            Range: <span className='text-blue-900'>
              {minSalary ? `$${Number(minSalary).toLocaleString()}` : "$0"}
            </span> 
            <span className='mx-2 opacity-50 text-blue-400'>—</span>
            <span className='text-blue-900'>
              {maxSalary ? `$${Number(maxSalary).toLocaleString()}` : "No Limit"}
            </span>
          </p>
        </div>
      ) : null}
    </div>
  )
}

export default SalaryRangeSlider