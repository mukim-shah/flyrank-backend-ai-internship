const express = require('express')
const { z } = require('zod')
const prisma = require('../../config/db')
const authenticate = require('../../middleware/auth')
const router = express.Router()
router.use(authenticate)

const widgetSchema = z.object({
  name: z.string().trim().min(2).max(100),
  type: z.enum(['contact', 'signup', 'cta']).default('contact'),
  config: z.object({
    title: z.string().max(120).default('Contact us'),
    fields: z.array(z.object({
      name: z.string().regex(/^[a-zA-Z][a-zA-Z0-9_]*$/).max(50),
      label: z.string().min(1).max(80),
      type: z.enum(['text', 'email', 'tel', 'textarea']),
      required: z.boolean().default(false),
    })).min(1).max(20),
  }),
})

router.post('/', async (req, res, next) => {
  try {
    const parsed = widgetSchema.safeParse(req.body)
    if (!parsed.success) return res.status(400).json({ error: 'Invalid widget configuration', details: parsed.error.flatten() })
    const widget = await prisma.widget.create({ data: { ...parsed.data, userId: req.user.userId } })
    return res.status(201).json({ widget })
  } catch (error) { return next(error) }
})

router.get('/', async (req, res, next) => {
  try {
    const widgets = await prisma.widget.findMany({ where: { userId: req.user.userId }, orderBy: { createdAt: 'desc' } })
    return res.json({ widgets })
  } catch (error) { return next(error) }
})

router.get('/:id', async (req, res, next) => {
  try {
    const widget = await prisma.widget.findFirst({ where: { id: req.params.id, userId: req.user.userId } })
    if (!widget) return res.status(404).json({ error: 'Widget not found' })
    return res.json({ widget })
  } catch (error) { return next(error) }
})

router.put('/:id', async (req, res, next) => {
  try {
    const parsed = widgetSchema.safeParse(req.body)
    if (!parsed.success) return res.status(400).json({ error: 'Invalid widget configuration', details: parsed.error.flatten() })
    const existing = await prisma.widget.findFirst({ where: { id: req.params.id, userId: req.user.userId } })
    if (!existing) return res.status(404).json({ error: 'Widget not found' })
    const widget = await prisma.widget.update({ where: { id: existing.id }, data: { ...parsed.data, version: { increment: 1 } } })
    return res.json({ widget })
  } catch (error) { return next(error) }
})

router.delete('/:id', async (req, res, next) => {
  try {
    const result = await prisma.widget.deleteMany({ where: { id: req.params.id, userId: req.user.userId } })
    if (!result.count) return res.status(404).json({ error: 'Widget not found' })
    return res.json({ message: 'Widget deleted successfully' })
  } catch (error) { return next(error) }
})
module.exports = router
