const compression = require('compression');
const cors = require('cors');
const mongoSanitize = require('express-mongo-sanitize');
const rateLimit = require('express-rate-limit');
const helmet = require('helmet');
const hpp = require('hpp');
const env = require('../config/env');

function applySecurity(app) {
  app.disable('x-powered-by');
  app.use(helmet());
  app.use(cors({ origin: env.corsOrigin === '*' ? '*' : env.corsOrigin.split(',') }));
  app.use(expressJsonLimit());
  app.use(mongoSanitize());
  app.use(hpp());
  app.use(compression());
  app.use(rateLimit({
    windowMs: env.rateLimitWindowMs,
    max: env.rateLimitMax,
    standardHeaders: true,
    legacyHeaders: false
  }));
}

function expressJsonLimit() {
  const express = require('express');
  return express.json({ limit: '20kb' });
}

module.exports = applySecurity;
