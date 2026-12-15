const express = require('express');
const rateLimit = require('express-rate-limit');
const { z } = require('zod');
const prisma = require('../../config/db');
const { enrichIp } = require('../../services/geo.service');
const { notifySubmission } = require('../../services/sideEffects.service');

const router = express.Router();
const publicLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: { error: 'Too many submissions. Please try again later.' }
});

router.get('/config/:publicKey', async (req, res, next) => {
  try {
    const widget = await prisma.widget.findUnique({ where: { publicKey: req.params.publicKey } });
    if (!widget || !widget.isActive) return res.status(404).json({ error: 'Widget unavailable' });
    res.set({
      'Cache-Control': 'public, max-age=60, stale-while-revalidate=300',
      'ETag': `"widget-${widget.id}-v${widget.version}"`
    });
    if (req.headers['if-none-match'] === `"widget-${widget.id}-v${widget.version}"`) return res.status(304).end();
    return res.json({
      id: widget.id, publicKey: widget.publicKey, version: widget.version,
      name: widget.name, config: widget.config
    });
  } catch (error) { return next(error); }
});

router.post('/:publicKey', publicLimiter, async (req, res, next) => {
  try {
    const widget = await prisma.widget.findUnique({ where: { publicKey: req.params.publicKey } });
    if (!widget || !widget.isActive) return res.status(404).json({ error: 'Widget unavailable' });

    // Honeypot: accept quietly but never persist bot-filled forms.
    if (typeof req.body.website === 'string' && req.body.website.trim()) {
      return res.status(202).json({ message: 'Submission received' });
    }

    const parsed = z.object({
      data: z.record(z.string(), z.string().max(2000)),
      website: z.string().max(500).optional()
    }).strict().safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: 'Invalid submission payload', details: parsed.error.flatten() });

    const fields = Array.isArray(widget.config.fields) ? widget.config.fields : [];
    const allowed = new Set(fields.map(field => field.name));
    if (Object.keys(parsed.data.data).some(key => !allowed.has(key))) {
      return res.status(400).json({ error: 'Unexpected form field' });
    }
    for (const field of fields) {
      const value = parsed.data.data[field.name];
      if (field.required && (!value || !value.trim())) return res.status(400).json({ error: `${field.label} is required` });
      if (field.type === 'email' && value && !z.string().email().safeParse(value).success) {
        return res.status(400).json({ error: 'Invalid email address' });
      }
    }

    const forwarded = req.headers['x-forwarded-for'];
    const ipAddress = (typeof forwarded === 'string' ? forwarded.split(',')[0].trim() : req.ip || '').slice(0, 64);
    const geo = await enrichIp(ipAddress);
    const submission = await prisma.submission.create({
      data: {
        widgetId: widget.id,
        data: parsed.data.data,
        ipAddress,
        country: geo.country,
        city: geo.city
      }
    });

    // The primary write has completed. Notifications are explicitly non-blocking.
    notifySubmission({ submission, widget }).catch(error => {
      console.error('[notification] Unexpected side-effect error:', error.message);
    });

    return res.status(201).json({
      message: 'Submission received successfully',
      submissionId: submission.id,
      enrichment: { country: geo.country, city: geo.city, provider: geo.provider }
    });
  } catch (error) { return next(error); }
});

module.exports = router;
