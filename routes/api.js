'use strict';
const ConvertHandler = require('../controllers/convertHandler.js');

module.exports = function (app) {
  const convertHandler = new ConvertHandler();

  app.route('/api/convert').get((req, res) => {
    const input = req.query.input || '';
    const initNum = convertHandler.getNum(input);
    const initUnit = convertHandler.getUnit(input);

    const badNum = initNum === 'invalid number';
    const badUnit = initUnit === 'invalid unit';
    if (badNum && badUnit) return res.send('invalid number and unit');
    if (badNum) return res.send('invalid number');
    if (badUnit) return res.send('invalid unit');

    const returnUnit = convertHandler.getReturnUnit(initUnit);
    const returnNum = convertHandler.convert(initNum, initUnit);
    const string = convertHandler.getString(initNum, initUnit, returnNum, returnUnit);

    res.json({ initNum, initUnit, returnNum, returnUnit, string });
  });
};
