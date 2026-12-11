const express = require('express');
const router = express.Router();
const activities = require('../mock-data/activities.json');
const activityTypes = require('../mock-data/activity-types.json');
const monitors = require('../mock-data/monitors.json');

// GET /activities?date=dd-MM-yyyy
router.get('/', (req, res) => {
  const { date } = req.query;

  if (!date) {
    return res.json(activities);
  }

  const parts = date.split('-');
  const isoDate = parts[0].length === 2
    ? `${parts[2]}-${parts[1]}-${parts[0]}`
    : date;

  const filtered = activities.filter(a => a.date_start.startsWith(isoDate));
  res.json(filtered);
});

// POST /activities
router.post('/', (req, res) => {
  const body = req.body;

  if (!body.activity_type_id || !body.monitors_id || !body.date_start || !body.date_end) {
    return res.status(400).json({ code: 21, description: 'Missing mandatory fields' });
  }

  const activityType = activityTypes.find(t => t.id == body.activity_type_id);
  const selectedMonitors = body.monitors_id
    .map(id => monitors.find(m => m.id == id))
    .filter(Boolean);

  const existingIndex = activities.findIndex(a => a.date_start === body.date_start);
  if (existingIndex !== -1) {
    activities.splice(existingIndex, 1);
  }

  const maxId = activities.reduce((max, a) => (a.id > max ? a.id : max), 0);
  const newActivity = {
    id: maxId + 1,
    activity_type: activityType,
    monitors: selectedMonitors,
    date_start: body.date_start,
    date_end: body.date_end
  };

  activities.push(newActivity);
  res.status(200).json(newActivity);
});

// PUT /activities/:activityId
router.put('/:activityId', (req, res) => {
  const id = Number(req.params.activityId);
  const activity = activities.find(a => a.id === id);

  if (!activity) {
    return res.status(404).json({ code: 404, description: 'Activity not found' });
  }

  const body = req.body;
  const activityType = activityTypes.find(t => t.id == body.activity_type_id);
  const selectedMonitors = (body.monitors_id || [])
    .map(mId => monitors.find(m => m.id == mId))
    .filter(Boolean);

  if (activityType) activity.activity_type = activityType;
  activity.monitors = selectedMonitors;
  if (body.date_start) activity.date_start = body.date_start;
  if (body.date_end) activity.date_end = body.date_end;

  res.status(200).json(activity);
});

// DELETE /activities/:activityId
router.delete('/:activityId', (req, res) => {
  const id = Number(req.params.activityId);
  const index = activities.findIndex(a => a.id === id);

  if (index === -1) {
    return res.status(404).json({ code: 404, description: 'Activity not found' });
  }

  activities.splice(index, 1);
  res.status(200).json({ message: 'Activity deleted' });
});

module.exports = router;