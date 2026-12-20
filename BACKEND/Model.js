const crypto = require('crypto');

const rows = [
  { rowId: 'ROW-101', name: 'Aarav Sharma', phone: '+15550100101', approved: false, callId: '', sheetStatus: 'PENDING' },
  { rowId: 'ROW-102', name: 'Priya Verma', phone: '+15550100102', approved: false, callId: '', sheetStatus: 'PENDING' },
  { rowId: 'ROW-103', name: 'Rohan Mehta', phone: '+15550100103', approved: false, callId: '', sheetStatus: 'PENDING' }
];

let totalCallsDialed = 0;

function getAllRows() {
  return rows;
}

function getRowById(rowId) {
  return rows.find((r) => r.rowId === rowId);
}

function getCallCount() {
  return totalCallsDialed;
}

async function initiateVomyraCall(row) {
  await new Promise((resolve) => setTimeout(resolve, 150));
  totalCallsDialed += 1;

  return {
    id: 'call_' + crypto.randomBytes(4).toString('hex'),
    object: 'call',
    to_number: row.phone,
    from_number: '+15550190000',
    agent_id: 'agent_callback_v1',
    status: 'completed',
    outcome: 'callback_scheduled'
  };
}

async function updateGoogleSheet(row, updates, forceFail = false) {
  await new Promise((resolve) => setTimeout(resolve, 150));

  if (forceFail) {
    throw new Error('Google Sheets API 503: Simulated Write Failure');
  }

  Object.assign(row, updates);
  return { spreadsheetId: 'mock_sheet_vomyra_01', updatedRows: 1, row };
}

module.exports = {
  getAllRows,
  getRowById,
  getCallCount,
  initiateVomyraCall,
  updateGoogleSheet
};
