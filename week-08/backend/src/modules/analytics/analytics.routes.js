const express = require('express');
const prisma = require('../../config/db');
const authenticate = require('../../middleware/auth');

const router = express.Router();
router.use(authenticate);

router.get('/', async (req, res, next) => {
  try {
    const ownedWidgets = await prisma.widget.findMany({
      where: { userId: req.user.userId },
      select: { id: true, name: true, isActive: true, createdAt: true }
    });
    const ids = ownedWidgets.map(widget => widget.id);
    const since = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
    const [submissionCount, recentSubmissions, groupedByCountry, perWidget, last30Days] = await Promise.all([
      prisma.submission.count({ where: { widgetId: { in: ids } } }),
      prisma.submission.findMany({
        where: { widgetId: { in: ids } },
        include: { widget: { select: { name: true } } },
        orderBy: { createdAt: 'desc' },
        take: 50
      }),
      prisma.submission.groupBy({
        by: ['country'],
        where: { widgetId: { in: ids }, country: { not: null } },
        _count: { _all: true },
        orderBy: { _count: { country: 'desc' } },
        take: 10
      }),
      Promise.all(ownedWidgets.map(async widget => ({
        widgetId: widget.id,
        name: widget.name,
        isActive: widget.isActive,
        submissions: await prisma.submission.count({ where: { widgetId: widget.id } })
      }))),
      prisma.submission.findMany({
        where: { widgetId: { in: ids }, createdAt: { gte: since } },
        select: { createdAt: true }
      })
    ]);
    const dailyMap = new Map();
    for (const row of last30Days) {
      const day = row.createdAt.toISOString().slice(0, 10);
      dailyMap.set(day, (dailyMap.get(day) || 0) + 1);
    }
    const dailyCounts = Array.from(dailyMap, ([date, count]) => ({ date, count })).sort((a, b) => a.date.localeCompare(b.date));
    return res.json({
      totalWidgets: ownedWidgets.length,
      activeWidgets: ownedWidgets.filter(widget => widget.isActive).length,
      totalSubmissions: submissionCount,
      recentSubmissions,
      geoBreakdown: groupedByCountry.map(row => ({ country: row.country, count: row._count._all })),
      dailyCounts,
      perWidget
    });
  } catch (error) { return next(error); }
});

module.exports = router;
