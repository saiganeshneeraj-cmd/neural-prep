const express = require('express');
const router = express.Router();
const { spawn } = require('child_process');
const path = require('path');

// POST /api/predict
router.post('/', async (req, res) => {
  const { examMode, diffLevel, startTime, endTime, subjects } = req.body;

  if (!subjects || subjects.length === 0) {
    return res.status(400).json({ error: 'No subjects provided.' });
  }

  try {
    // Try Python ML model first
    const result = await runPythonModel({ examMode, diffLevel, subjects });
    const maxMark = examMode === 'mid' ? 30 : 100;

    const predictions = subjects.map((sub, i) => ({
      subject: sub.name,
      color: sub.color,
      topics: sub.topics || [],
      predicted: result[i],
      maxMark
    }));

    return res.json({ predictions, maxMark });

  } catch (err) {
    // Fallback: JavaScript prediction
    console.log('Python model unavailable, using JS fallback:', err.message);
    const maxMark = examMode === 'mid' ? 30 : 100;
    const multiplier = diffLevel === 'easy' ? 0.75 : diffLevel === 'brutal' ? 1.15 : 1.0;

    const predictions = subjects.map(sub => {
      const dailyScore = sub.assign + sub.attend;
      const dailyPerc = (dailyScore / 15) * 100;
      const midTotal = examMode === 'mid'
        ? dailyPerc
        : ((Math.min(sub.written + sub.assign, 30) / 30) * 100);
      const avgPerc = (midTotal + dailyPerc) / 2;
      const predicted = Math.min(Math.round((avgPerc * multiplier / 100) * maxMark), maxMark);
      return {
        subject: sub.name,
        color: sub.color,
        topics: sub.topics || [],
        predicted,
        maxMark
      };
    });

    return res.json({ predictions, maxMark });
  }
});

// Run Python model as child process
function runPythonModel(data) {
  return new Promise((resolve, reject) => {
    const pyScript = path.join(__dirname, '../ml/model.py');
    const py = spawn('python3', [pyScript, JSON.stringify(data)]);

    let output = '';
    let errOutput = '';

    py.stdout.on('data', d => output += d.toString());
    py.stderr.on('data', d => errOutput += d.toString());

    py.on('close', code => {
      if (code !== 0 || !output.trim()) {
        return reject(new Error(errOutput || 'Python model failed'));
      }
      try {
        resolve(JSON.parse(output.trim()));
      } catch {
        reject(new Error('Invalid JSON from Python model'));
      }
    });

    setTimeout(() => { py.kill(); reject(new Error('Python model timeout')); }, 10000);
  });
}

module.exports = router;
