import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
  Typography,
} from '@mui/material'

function getAriaSort(columnKey, sortKey, sortDirection) {
  if (columnKey !== sortKey) return 'none'
  return sortDirection === 'asc' ? 'ascending' : 'descending'
}

function isInteractiveTarget(event) {
  return event.target !== event.currentTarget
}

export default function DataTable({
  columns = [],
  rows = [],
  rowKey = 'id',
  sortKey,
  sortDirection = 'asc',
  onSort,
  onRowClick,
  isRowHighlighted,
  emptyMessage = 'Даних немає',
  ariaLabel,
}) {
  const getRowKey = typeof rowKey === 'function' ? rowKey : (row) => row[rowKey]

  function handleKeyDown(event, row) {
    if (!onRowClick || isInteractiveTarget(event)) return

    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      onRowClick(row)
    }
  }

  return (
    <TableContainer sx={{ overflowX: 'auto' }}>
      <Table size="small" aria-label={ariaLabel}>
        <TableHead>
          <TableRow>
            {columns.map((column) => (
              <TableCell
                key={column.key}
                align={column.align}
                sx={column.width ? { width: column.width } : undefined}
                aria-sort={
                  column.sortable
                    ? getAriaSort(column.key, sortKey, sortDirection)
                    : undefined
                }
              >
                {column.sortable ? (
                  <TableSortLabel
                    active={column.key === sortKey}
                    direction={column.key === sortKey ? sortDirection : 'asc'}
                    onClick={() => onSort?.(column.key)}
                  >
                    {column.label}
                  </TableSortLabel>
                ) : (
                  column.label
                )}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.length === 0 ? (
            <TableRow>
              <TableCell colSpan={columns.length} align="center">
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ py: 2 }}
                >
                  {emptyMessage}
                </Typography>
              </TableCell>
            </TableRow>
          ) : (
            rows.map((row) => {
              const key = getRowKey(row)
              const highlighted = isRowHighlighted?.(row)

              return (
                <TableRow
                  key={key}
                  hover={Boolean(onRowClick)}
                  tabIndex={onRowClick ? 0 : undefined}
                  onClick={onRowClick ? () => onRowClick(row) : undefined}
                  onKeyDown={
                    onRowClick ? (event) => handleKeyDown(event, row) : undefined
                  }
                  sx={{
                    cursor: onRowClick ? 'pointer' : undefined,
                    '&:focus-visible': {
                      outline: '2px solid',
                      outlineColor: 'primary.main',
                      outlineOffset: -2,
                    },
                    ...(highlighted && { bgcolor: 'action.hover' }),
                  }}
                >
                  {columns.map((column) => (
                    <TableCell key={column.key} align={column.align}>
                      {column.render
                        ? column.render(row)
                        : row[column.key]}
                    </TableCell>
                  ))}
                </TableRow>
              )
            })
          )}
        </TableBody>
      </Table>
    </TableContainer>
  )
}
