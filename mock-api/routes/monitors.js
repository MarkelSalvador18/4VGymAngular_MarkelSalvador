const express = require('express');
const router = express.Router();
const monitors = require('../mock-data/monitors.json');
const activities = require('../mock-data/activities.json');

// GET /monitors
router.get('/', (req, res) => {
  res.json(monitors);
});

// POST /monitors
router.post('/', (req, res) => {
  const body = req.body;

  if (!body.name) {
    return res.status(400).json({ code: 21, description: 'The name is mandatory' });
  }

  const maxId = monitors.reduce((max, m) => (m.id > max ? m.id : max), 0);
  const newMonitor = {
    id: maxId + 1,
    name: body.name,
    email: body.email || '',
    phone: body.phone || '',
    photo: body.photo || ''
  };

  monitors.push(newMonitor);
  res.status(200).json(newMonitor);
});

// PUT /monitors/:monitorId
router.put('/:monitorId', (req, res) => {
  const id = Number(req.params.monitorId);
  const monitor = monitors.find(m => m.id === id);

  if (!monitor) {
    return res.status(404).json({ code: 404, description: 'Monitor not found' });
  }

  if (!req.body.name) {
    return res.status(400).json({ code: 21, description: 'The name is mandatory' });
  }

  monitor.name = req.body.name;
  monitor.email = req.body.email ?? monitor.email;
  monitor.phone = req.body.phone ?? monitor.phone;
  monitor.photo = req.body.photo ?? monitor.photo;

  res.status(200).json(monitor);
});

// DELETE /monitors/:monitorId
router.delete('/:monitorId', (req, res) => {
  const id = Number(req.params.monitorId);
  const index = monitors.findIndex(m => m.id === id);

  if (index === -1) {
    return res.status(404).json({ code: 404, description: 'Monitor not found' });
  }

  const tieneActividades = activities.some(act =>
    act.monitors.some(m => m.id === id)
  );

  if (tieneActividades) {
    return res.status(400).json({ code: 22, description: 'Monitor has assigned activities' });
  }

  monitors.splice(index, 1);
  res.status(200).json({ message: 'Monitor deleted' });
});

module.exports = router;