const Table = ({ columns, data, darkMode }) => {
  return (
    <div className={`rounded-lg border overflow-hidden ${
      darkMode ? 'border-gray-700' : 'border-gray-200'
    }`}>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className={darkMode ? 'bg-gray-800' : 'bg-gray-50'}>
            <tr>
              {columns?.map((column, idx) => (
                <th
                  key={idx}
                  className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${
                    darkMode ? 'text-gray-300' : 'text-gray-700'
                  }`}
                >
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className={darkMode ? 'bg-gray-800 divide-gray-700' : 'bg-white divide-gray-200'}>
            {data?.map((row, rowIdx) => (
              <tr
                key={rowIdx}
                className={darkMode ? 'hover:bg-gray-750' : 'hover:bg-gray-50'}
              >
                {Array.isArray(row) ? (
                  row.map((cell, cellIdx) => (
                    <td
                      key={cellIdx}
                      className={`px-6 py-4 whitespace-nowrap text-sm ${
                        darkMode ? 'text-gray-300' : 'text-gray-700'
                      }`}
                    >
                      {cell}
                    </td>
                  ))
                ) : (
                  Object.values(row).map((cell, cellIdx) => (
                    <td
                      key={cellIdx}
                      className={`px-6 py-4 whitespace-nowrap text-sm ${
                        darkMode ? 'text-gray-300' : 'text-gray-700'
                      }`}
                    >
                      {cell}
                    </td>
                  ))
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Table
