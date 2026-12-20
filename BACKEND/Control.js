const Model = require('./Model');

function getQueue(req, res) {
  res.json({
    totalCallsDialed: Model.getCallCount(),
    rows: Model.getAllRows()
  });
}

async function approveRow(req, res) {
  const { rowId } = req.params;
  const simulateFailure = Boolean(req.body.simulateFailure);

  const row = Model.getRowById(rowId);
  if (!row) {
    return res.status(404).json({ error: `Row ${rowId} not found` });
  }

  if (row.approved && row.callId && row.sheetStatus === 'SYNCED') {
    return res.status(200).json({
      message: 'Idempotent replay: Already approved & synced. No duplicate call created.',
      totalCallsDialed: Model.getCallCount(),
      row
    });
  }

  try {
    let redialed = false;

    if (!row.callId) {
      const call = await Model.initiateVomyraCall(row);
      row.approved = true;
      row.callId = call.id;
      redialed = true;
    }

    await Model.updateGoogleSheet(row, { sheetStatus: 'SYNCED' }, simulateFailure);

    return res.status(200).json({
      message: redialed
        ? 'Success: Call initiated and Google Sheet updated.'
        : 'Retry Success: Sheet updated using saved callId without redialing.',
      totalCallsDialed: Model.getCallCount(),
      row
    });
  } catch (err) {
    row.sheetStatus = 'FAILED';

    return res.status(502).json({
      error: err.message,
      message: 'Call succeeded & callId saved, but Sheet update failed. Safe to retry.',
      totalCallsDialed: Model.getCallCount(),
      row
    });
  }
}

module.exports = { getQueue, approveRow };
