const express = require('express')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const { z } = require('zod')
const prisma = require('../../config/db')
const router = express.Router()

router.post('/register', async (req, res, next) => {
  try {
    const parsed = z.object({ name: z.string().trim().min(2).max(80), email: z.string().email().transform(v => v.toLowerCase()), password: z.string().min(8).max(100) }).safeParse(req.body)
    if (!parsed.success) return res.status(400).json({ error: 'Invalid registration details' })
    const { name, email, password } = parsed.data
    const exists = await prisma.user.findUnique({ where: { email } })
    if (exists) return res.status(409).json({ error: 'Email already registered' })
    const passwordHash = await bcrypt.hash(password, 12)
    const user = await prisma.user.create({ data: { name, email, passwordHash }, select: { id: true, name: true, email: true } })
    const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET, { expiresIn: '7d' })
    return res.status(201).json({ user, token })
  } catch (error) { return next(error) }
})

router.post('/login', async (req, res, next) => {
  try {
    const parsed = z.object({ email: z.string().email().transform(v => v.toLowerCase()), password: z.string().min(1) }).safeParse(req.body)
    if (!parsed.success) return res.status(400).json({ error: 'Email and password are required' })
    const user = await prisma.user.findUnique({ where: { email: parsed.data.email } })
    if (!user || !(await bcrypt.compare(parsed.data.password, user.passwordHash))) return res.status(401).json({ error: 'Invalid email or password' })
    const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET, { expiresIn: '7d' })
    return res.json({ user: { id: user.id, name: user.name, email: user.email }, token })
  } catch (error) { return next(error) }
})
module.exports = router
