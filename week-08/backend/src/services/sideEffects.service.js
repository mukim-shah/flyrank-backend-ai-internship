async function notifySubmission({ submission, widget }) {
  const webhookUrl = process.env.WEBHOOK_URL;
  if (!webhookUrl) {
    console.info('[notification:demo] New lead stored', {
      submissionId: submission.id,
      widget: widget.name,
      createdAt: submission.createdAt
    });
    return { delivered: false, mode: 'console-demo' };
  }

  try {
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        event: 'lead.created',
        widget: { id: widget.id, name: widget.name },
        submission: { id: submission.id, data: submission.data, createdAt: submission.createdAt }
      }),
      signal: AbortSignal.timeout(3000)
    });
    if (!response.ok) throw new Error(`Webhook returned ${response.status}`);
    return { delivered: true, mode: 'webhook' };
  } catch (error) {
    console.error('[notification] Non-critical webhook failed:', error.message);
    return { delivered: false, mode: 'webhook', error: error.message };
  }
}

module.exports = { notifySubmission };
